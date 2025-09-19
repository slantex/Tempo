import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_KEY')!;
const supabase = createClient(supabaseUrl, supabaseServiceKey);

async function verifyWebhookSignature(body: string, signature: string, secret: string): Promise<boolean> {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  
  const expectedSignature = await crypto.subtle.sign('HMAC', key, encoder.encode(body));
  const expectedHex = Array.from(new Uint8Array(expectedSignature))
    .map(b => b.toString(16).padStart(2, '0'))
    .join('');
  
  return signature === `sha256=${expectedHex}`;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const body = await req.text();
    const signature = req.headers.get('x-polar-webhook-signature');
    const webhookSecret = Deno.env.get('POLAR_WEBHOOK_SECRET');

    if (!signature || !webhookSecret) {
      return new Response('Missing signature or secret', { status: 400 });
    }

    // Verify webhook signature
    const isValid = await verifyWebhookSignature(body, signature, webhookSecret);
    if (!isValid) {
      return new Response('Invalid signature', { status: 401 });
    }

    const event = JSON.parse(body);
    console.log('Received Polar webhook:', event.type);

    switch (event.type) {
      case 'checkout.completed':
        await handleCheckoutCompleted(event.data);
        break;
      case 'subscription.created':
        await handleSubscriptionCreated(event.data);
        break;
      case 'subscription.updated':
        await handleSubscriptionUpdated(event.data);
        break;
      case 'subscription.cancelled':
        await handleSubscriptionCancelled(event.data);
        break;
      default:
        console.log('Unhandled event type:', event.type);
    }

    return new Response(JSON.stringify({ received: true }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 200,
    });
  } catch (error) {
    console.error('Webhook error:', error);
    return new Response(
      JSON.stringify({ error: 'Webhook processing failed' }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 500,
      }
    );
  }
});

async function handleCheckoutCompleted(data: any) {
  console.log('Processing checkout completed:', data);
  
  const { customer_email, metadata, product } = data;
  const plan = metadata?.plan || 'starter';
  
  // Find user by email and update subscription
  const { data: user, error } = await supabase
    .from('users')
    .select('*')
    .eq('email', customer_email)
    .single();

  if (error || !user) {
    console.error('User not found:', customer_email);
    return;
  }

  await supabase
    .from('users')
    .update({
      subscription_status: 'active',
      subscription_plan: plan,
      trial_ends_at: null,
      updated_at: new Date().toISOString()
    })
    .eq('id', user.id);
}

async function handleSubscriptionCreated(data: any) {
  console.log('Processing subscription created:', data);
  await handleCheckoutCompleted(data);
}

async function handleSubscriptionUpdated(data: any) {
  console.log('Processing subscription updated:', data);
  
  const { customer_email, status, product } = data;
  const plan = product?.metadata?.plan || 'starter';
  
  const { data: user, error } = await supabase
    .from('users')
    .select('*')
    .eq('email', customer_email)
    .single();

  if (error || !user) {
    console.error('User not found:', customer_email);
    return;
  }

  await supabase
    .from('users')
    .update({
      subscription_status: status === 'active' ? 'active' : 'cancelled',
      subscription_plan: plan,
      updated_at: new Date().toISOString()
    })
    .eq('id', user.id);
}

async function handleSubscriptionCancelled(data: any) {
  console.log('Processing subscription cancelled:', data);
  
  const { customer_email } = data;
  
  const { data: user, error } = await supabase
    .from('users')
    .select('*')
    .eq('email', customer_email)
    .single();

  if (error || !user) {
    console.error('User not found:', customer_email);
    return;
  }

  await supabase
    .from('users')
    .update({
      subscription_status: 'cancelled',
      updated_at: new Date().toISOString()
    })
    .eq('id', user.id);
}