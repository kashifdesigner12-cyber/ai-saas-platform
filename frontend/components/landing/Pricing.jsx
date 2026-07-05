'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { CheckIcon } from '@heroicons/react/24/solid';
import Container from '../ui/Container';
import SectionTitle from '../ui/SectionTitle';
import Card from '../ui/Card';
import Button from '../ui/Button';
import Badge from '../ui/Badge';

const plans = [
  {
    name: 'Starter',
    price: '$29',
    description: 'Perfect for small teams and startups',
    features: [
      'Up to 5 team members',
      '10,000 AI requests/month',
      'Basic analytics',
      'Email support',
      '1 integration',
      '7-day data retention',
    ],
    cta: 'Start Free Trial',
    popular: false,
  },
  {
    name: 'Professional',
    price: '$99',
    description: 'For growing businesses with advanced needs',
    features: [
      'Up to 25 team members',
      '100,000 AI requests/month',
      'Advanced analytics & insights',
      'Priority support',
      '10 integrations',
      '30-day data retention',
      'Custom AI models',
      'API access',
    ],
    cta: 'Start Free Trial',
    popular: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'For large organizations with custom requirements',
    features: [
      'Unlimited team members',
      'Unlimited AI requests',
      'Enterprise analytics',
      '24/7 dedicated support',
      'Unlimited integrations',
      'Unlimited data retention',
      'Custom AI development',
      'Dedicated infrastructure',
      'SLA guarantee',
      'On-premise deployment',
    ],
    cta: 'Contact Sales',
    popular: false,
  },
];

const Pricing = () => {
  const [billingCycle, setBillingCycle] = useState('monthly');

  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <Container>
        <SectionTitle
          title="Simple, Transparent Pricing"
          subtitle="Choose the plan that works best for your team"
          centered
        />

        {/* Billing Toggle */}
        <div className="flex justify-center items-center gap-4 mb-12">
          <span className={`text-sm ${billingCycle === 'monthly' ? 'text-gray-900 font-semibold' : 'text-gray-500'}`}>
            Monthly
          </span>
          <button
            onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')}
            className="relative w-14 h-8 bg-primary-600 rounded-full transition-colors duration-300"
          >
            <div
              className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-transform duration-300 ${
                billingCycle === 'yearly' ? 'translate-x-7' : 'translate-x-1'
              }`}
            />
          </button>
          <span className={`text-sm ${billingCycle === 'yearly' ? 'text-gray-900 font-semibold' : 'text-gray-500'}`}>
            Yearly
            <span className="ml-2 text-xs text-green-600 font-medium">Save 20%</span>
          </span>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card
                hover={!plan.popular}
                className={`relative h-full flex flex-col ${
                  plan.popular ? 'border-2 border-primary-500 shadow-xl' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <Badge variant="primary" className="text-xs">
                      Most Popular
                    </Badge>
                  </div>
                )}
                
                <Card.Body className="flex-grow">
                  <div className="text-center mb-6">
                    <h3 className="text-xl font-bold text-gray-900">{plan.name}</h3>
                    <p className="text-gray-500 text-sm mt-1">{plan.description}</p>
                    <div className="mt-4">
                      <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                      {plan.price !== 'Custom' && (
                        <span className="text-gray-500 text-sm ml-1">
                          /{billingCycle === 'monthly' ? 'mo' : 'yr'}
                        </span>
                      )}
                    </div>
                  </div>

                  <ul className="space-y-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <CheckIcon className="w-5 h-5 text-primary-500 flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-gray-600">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </Card.Body>

                <Card.Footer>
                  <Link href="/register">
                    <Button
                      variant={plan.popular ? 'primary' : 'outline'}
                      className="w-full"
                    >
                      {plan.cta}
                    </Button>
                  </Link>
                </Card.Footer>
              </Card>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Pricing;