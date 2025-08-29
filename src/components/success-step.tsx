"use client";

import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";

interface SuccessStepProps {
  onStartOver: () => void;
}

export default function SuccessStep({ onStartOver }: SuccessStepProps) {
  return (
    <div className="oca-flex oca-flex-col oca-items-center oca-justify-center oca-text-center oca-space-y-6 oca-py-12">
      <CheckCircle className="oca-h-20 oca-w-20 oca-text-green" />
      <h2 className="oca-text-2xl oca-font-bold oca-text-black-100">Application Submitted!</h2>
      <p className="oca-text-muted-foreground oca-max-w-md">
        Thank you for submitting your details. Your onboarding application is now under review. We will get back to you shortly.
      </p>
      <Button onClick={onStartOver} size="lg" variant="outline" className="oca-mt-4">
        Start New Application
      </Button>
    </div>
  );
}
