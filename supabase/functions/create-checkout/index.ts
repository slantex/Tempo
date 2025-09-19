const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface CheckoutRequest {
  plan: 'starter' | 'professional' | 'enterprise';
  successUrl: string;
  cancelUrl: string;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const { plan, successUrl, cancelUrl }: CheckoutRequest = await req.json();
    
    // Map plans to prices (in cents)
    const planPrices = {
      starter: 2900, // $29.00
      professional: 7900, // $79.00
      enterprise: 19900 // $199.00
    };

    const planNames = {
      starter: 'TrackMint Starter',
      professional: 'TrackMint Professional', 
      enterprise: 'TrackMint Enterprise'
    };

    // Create a simple checkout with Polar
    const checkoutData = {
      amount: planPrices[plan],
      currency: 'USD',
      product_name: planNames[plan],
      success_url: successUrl,
      cancel_url: cancelUrl,
      customer_email: '', // Will be filled by Polar checkout
      metadata: {
        plan: plan,
        source: 'trackmint',
        subscription_type: 'monthly'
      }
    };

    console.log('Creating checkout with data:', checkoutData);

    const checkoutResponse = await fetch('https://api.polar.sh/v1/checkouts', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${Deno.env.get('POLAR_ACCESS_TOKEN')}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(checkoutData),
    });

    console.log('Polar API response status:', checkoutResponse.status);

    if (!checkoutResponse.ok) {
      const errorText = await checkoutResponse.text();
      console.error('Polar API error response:', errorText);
      throw new Error(`Polar API error (${checkoutResponse.status}): ${errorText}`);
    }

    const checkout = await checkoutResponse.json();
    console.log('Checkout created successfully:', checkout);

    return new Response(
      JSON.stringify({ 
        checkoutUrl: checkout.url || checkout.checkout_url,
        checkoutId: checkout.id 
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      }
    );
  } catch (error) {
    console.error('Checkout creation error:', error);
    return new Response(
      JSON.stringify({ 
        error: 'Failed to create checkout session',
        details: error.message 
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 500,
      }
    );
  }
});