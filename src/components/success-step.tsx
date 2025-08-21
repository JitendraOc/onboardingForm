"use client";

import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";

interface SuccessStepProps {
  onStartOver: () => void;
}

export default function SuccessStep({ onStartOver }: SuccessStepProps) {
  return (
    <div className="flex flex-col items-center justify-center text-center space-y-6 py-12">
      <CheckCircle className="h-20 w-20 text-green-500" />
      <h2 className="text-2xl font-bold text-black-100">Application Submitted!</h2>
      <p className="text-muted-foreground max-w-md">
        Thank you for submitting your details. Your onboarding application is now under review. We will get back to you shortly.
      </p>
      <Button onClick={onStartOver} size="lg" variant="outline" className="mt-4">
        Start New Application
      </Button>
    </div>
  );
}
