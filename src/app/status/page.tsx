"use client";

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import StatusDialog from "@/components/status-dialog";
import type { ApplicationStatus } from '@/components/status-dialog';

export default function StatusPage() {
  const [status, setStatus] = useState<ApplicationStatus | null>(null);

  const handleOpenDialog = (statusType: ApplicationStatus['type']) => {
    if (statusType === 'not-approved') {
        setStatus({ type: 'not-approved', reason: 'PAN card details did not match the uploaded document.' });
    } else {
        setStatus({ type: statusType });
    }
  };

  const handleCloseDialog = () => {
    setStatus(null);
  }

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md mx-auto text-center space-y-8">
        <div>
            <h1 className="text-3xl font-bold mb-2">Application Status</h1>
            <p className="text-muted-foreground">Click the button below to check your application status.</p>
        </div>
        
        <Button onClick={() => handleOpenDialog('approved')} size="lg">Check Status</Button>
        
        <div className="text-center">
            <p className="text-sm text-muted-foreground mb-4">Or test other states:</p>
            <div className="flex justify-center gap-4">
                <Button variant="outline" onClick={() => handleOpenDialog('approved')}>
                    Show Approved
                </Button>
                <Button variant="outline" onClick={() => handleOpenDialog('pending')}>
                    Show Pending
                </Button>
                <Button variant="outline" onClick={() => handleOpenDialog('not-approved')}>
                    Show Not Approved
                </Button>
            </div>
        </div>
      </div>
      
      {status && (
        <StatusDialog
          status={status}
          isOpen={!!status}
          onClose={handleCloseDialog}
        />
      )}
    </div>
  );
}
