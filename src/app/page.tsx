"use client";

import { useState } from 'react';
import type { OnboardingData } from '@/types';
import OnboardingForm from '@/components/onboarding-form';
import ReviewStep from '@/components/review-step';
import SuccessStep from '@/components/success-step';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Gem } from 'lucide-react';

type Step = 'form' | 'review' | 'success';

export default function Home() {
  const [step, setStep] = useState<Step>('form');
  const [formData, setFormData] = useState<OnboardingData | null>(null);

  const handleFormSubmit = (data: OnboardingData) => {
    setFormData(data);
    setStep('review');
  };

  const handleBackToForm = () => {
    setStep('form');
  };

  const handleFinalSubmit = async () => {
    if (!formData) return;
    
    // Here you would typically send the data to a backend
    // For this example, we'll just simulate a successful submission
    console.log("Submitting data:", formData);
    
    setStep('success');
  };
  
  const handleStartOver = () => {
    setFormData(null);
    setStep('form');
  }

  const getStepComponent = () => {
    switch (step) {
      case 'form':
        return <OnboardingForm data-testid="onboarding-form" initialData={formData} onSubmit={handleFormSubmit} />;
      case 'review':
        return <ReviewStep data-testid="review-step" data={formData!} onEdit={handleBackToForm} onSubmit={handleFinalSubmit} />;
      case 'success':
        return <SuccessStep data-testid="success-step" onStartOver={handleStartOver} />;
      default:
        return null;
    }
  };
  
  const getTitleForStep = () => {
    switch (step) {
      case 'form':
        return "Doctor Onboarding";
      case 'review':
        return "Review Your Details";
      case 'success':
        return "Submission Successful";
      default:
        return "DocOnBoard";
    }
  }

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8">
       <div className="w-full max-w-4xl mx-auto">
        <header className="flex items-center justify-center mb-6">
          <Gem className="h-8 w-8 text-primary mr-3" />
          <h1 className="text-3xl md:text-4xl font-bold text-center text-primary">DocOnBoard</h1>
        </header>

        <Card className="w-full shadow-3xl">
          <CardHeader>
            <CardTitle className="text-2xl text-center text-black-100">{getTitleForStep()}</CardTitle>
          </CardHeader>
          <CardContent>
            {getStepComponent()}
          </CardContent>
        </Card>

        <footer className="text-center mt-8 text-muted-foreground text-sm">
          <p>&copy; {new Date().getFullYear()} DocOnBoard. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
}
