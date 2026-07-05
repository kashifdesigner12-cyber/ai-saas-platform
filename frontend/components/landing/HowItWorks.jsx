'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  UserPlusIcon, 
  CpuChipIcon, 
  ChartBarIcon 
} from '@heroicons/react/24/outline';
import Container from '../ui/Container';
import SectionTitle from '../ui/SectionTitle';

const steps = [
  {
    icon: UserPlusIcon,
    title: 'Sign Up',
    description: 'Create your account and set up your workspace in minutes.',
    color: 'primary',
  },
  {
    icon: CpuChipIcon,
    title: 'Connect & Configure',
    description: 'Integrate your tools and configure AI models for your needs.',
    color: 'secondary',
  },
  {
    icon: ChartBarIcon,
    title: 'Go Live',
    description: 'Launch your AI-powered solutions and start seeing results.',
    color: 'primary',
  },
];

const HowItWorks = () => {
  return (
    <section className="py-16 md:py-24 bg-white">
      <Container>
        <SectionTitle
          title="How It Works"
          subtitle="Get started in three simple steps"
          centered
        />

        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connecting Line */}
          <div className="hidden md:block absolute top-16 left-1/3 right-1/3 h-0.5 bg-gradient-to-r from-primary-200 via-secondary-200 to-primary-200" />
          
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="relative"
              >
                <div className="flex flex-col items-center text-center">
                  <div className={`w-20 h-20 rounded-2xl bg-${step.color}-100 flex items-center justify-center mb-6 relative`}>
                    <Icon className={`w-10 h-10 text-${step.color}-600`} />
                    <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-${step.color}-600 text-white text-sm font-bold flex items-center justify-center">
                      {index + 1}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 max-w-sm">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

export default HowItWorks;