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
    <div className="oca-min-h-screen oca-bg-background oca-flex oca-flex-col oca-items-center oca-justify-center oca-p-4">
      <div className="oca-w-full oca-max-w-md oca-mx-auto oca-text-center oca-space-y-8">
        <div>
            <h1 className="oca-text-3xl oca-font-bold oca-mb-2">Application Status</h1>
            <p className="oca-text-muted-foreground">Click the button below to check your application status.</p>
        </div>
        
        <Button onClick={() => handleOpenDialog('approved')} size="lg">Check Status</Button>
        
        <div className="oca-text-center">
            <p className="oca-text-sm oca-text-muted-foreground oca-mb-4">Or test other states:</p>
            <div className="oca-flex oca-justify-center oca-gap-4">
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
