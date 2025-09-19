'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Check, Star, Loader2 } from 'lucide-react';

interface PricingPlan {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  popular: boolean;
  planId: 'starter' | 'professional' | 'enterprise';
}

const plans: PricingPlan[] = [
  {
    name: 'Starter',
    price: '$29',
    period: '/month',
    description: 'Perfect for individual service professionals',
    features: [
      'Up to 50 customers',
      'Up to 200 equipment items',
      'Basic service logging',
      'Email reminders',
      'PDF reports',
      'Mobile app access'
    ],
    popular: false,
    planId: 'starter'
  },
  {
    name: 'Professional',
    price: '$79',
    period: '/month',
    description: 'Ideal for growing service businesses',
    features: [
      'Up to 200 customers',
      'Up to 1,000 equipment items',
      'Advanced service logging',
      'SMS & email reminders',
      'Custom PDF reports',
      'Photo storage (10GB)',
      'Priority support',
      'API access'
    ],
    popular: true,
    planId: 'professional'
  },
  {
    name: 'Enterprise',
    price: '$199',
    period: '/month',
    description: 'For large service organizations',
    features: [
      'Unlimited customers',
      'Unlimited equipment',
      'Advanced analytics',
      'Multi-user access',
      'Custom integrations',
      'Unlimited photo storage',
      'Dedicated support',
      'White-label options'
    ],
    popular: false,
    planId: 'enterprise'
  }
];

interface PricingComponentProps {
  showTitle?: boolean;
}

export default function PricingComponent({ showTitle = true }: PricingComponentProps) {
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);

  const handleSubscribe = async (planId: 'starter' | 'professional' | 'enterprise') => {
    setLoadingPlan(planId);
    
    try {
      const { data, error } = await supabase.functions.invoke('supabase-functions-create-checkout', {
        body: {
          plan: planId,
          successUrl: `${window.location.origin}/dashboard?success=true`,
          cancelUrl: `${window.location.origin}/pricing?cancelled=true`
        }
      });

      if (error) throw error;

      if (data.checkoutUrl) {
        window.location.href = data.checkoutUrl;
      }
    } catch (error) {
      console.error('Error creating checkout:', error);
      alert('Failed to create checkout session. Please try again.');
    } finally {
      setLoadingPlan(null);
    }
  };

  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        {showTitle && (
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl font-bold text-gray-900">
              Simple, Transparent Pricing
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose the plan that fits your business size. All plans include a 14-day free trial.
            </p>
          </div>
        )}

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div 
              key={index} 
              className={`relative rounded-2xl border-2 p-8 ${
                plan.popular 
                  ? 'border-blue-500 bg-blue-50' 
                  : 'border-gray-200 bg-white'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-semibold flex items-center space-x-1">
                    <Star className="h-4 w-4" />
                    <span>Most Popular</span>
                  </div>
                </div>
              )}
              
              <div className="text-center space-y-4 mb-8">
                <h3 className="text-2xl font-bold text-gray-900">{plan.name}</h3>
                <div className="space-y-2">
                  <div className="flex items-baseline justify-center space-x-1">
                    <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                    <span className="text-gray-600">{plan.period}</span>
                  </div>
                  <p className="text-gray-600">{plan.description}</p>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-center space-x-3">
                    <Check className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>

              <button 
                onClick={() => handleSubscribe(plan.planId)}
                disabled={loadingPlan === plan.planId}
                className={`w-full py-3 px-6 rounded-lg font-semibold text-center transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2 ${
                  plan.popular
                    ? 'bg-blue-600 text-white hover:bg-blue-700'
                    : 'bg-gray-900 text-white hover:bg-gray-800'
                }`}
              >
                {loadingPlan === plan.planId ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Processing...</span>
                  </>
                ) : (
                  <span>Start Free Trial</span>
                )}
              </button>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600">
            All plans include 14-day free trial • No credit card required • Cancel anytime
          </p>
        </div>
      </div>
    </section>
  );
}