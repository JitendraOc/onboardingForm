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
    <div className="oca-min-h-screen oca-bg-background oca-flex oca-flex-col oca-items-center oca-justify-center oca-p-4 sm:oca-p-6 lg:oca-p-8">
       <div className="oca-w-full oca-max-w-4xl oca-mx-auto">
        <header className="oca-flex oca-items-center oca-justify-center oca-mb-6">
          <Gem className="oca-h-8 oca-w-8 oca-text-primary oca-mr-3" />
          <h1 className="oca-text-3xl md:oca-text-4xl oca-font-bold oca-text-center oca-text-primary">DocOnBoard</h1>
        </header>

        <Card className="oca-w-full oca-shadow-3xl">
          <CardHeader>
            <CardTitle className="oca-text-2xl oca-text-center oca-text-black-100">{getTitleForStep()}</CardTitle>
          </CardHeader>
          <CardContent>
            {getStepComponent()}
          </CardContent>
        </Card>

        <footer className="oca-text-center oca-mt-8 oca-text-muted-foreground oca-text-sm">
          <p>&copy; {new Date().getFullYear()} DocOnBoard. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
}
