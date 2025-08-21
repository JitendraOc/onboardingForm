"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { CheckCircle2, XCircle, AlertTriangle } from "lucide-react";

export type ApplicationStatus =
  | { type: "approved" }
  | { type: "pending" }
  | { type: "not-approved"; reason: string };

interface StatusDialogProps {
  status: ApplicationStatus | null;
  isOpen: boolean;
  onClose: () => void;
}

const statusConfig = {
  approved: {
    title: "Application Approved",
    Icon: CheckCircle2,
    iconClassName: "text-green-500",
    description: "Congratulations! Your application has been approved.",
  },
  pending: {
    title: "Application Pending",
    Icon: AlertTriangle,
    iconClassName: "text-yellow-500",
    description: "Your application is currently under review. We will notify you once there is an update.",
  },
  "not-approved": {
    title: "Application Not Approved",
    Icon: XCircle,
    iconClassName: "text-destructive",
    description: "We were unable to approve your application for the following reason:",
  },
};

export default function StatusDialog({ status, isOpen, onClose }: StatusDialogProps) {
  if (!status) return null;

  const config = statusConfig[status.type];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <div className="flex justify-center mb-4">
            <config.Icon className={`h-16 w-16 ${config.iconClassName}`} />
          </div>
          <DialogTitle className="text-center text-2xl">{config.title}</DialogTitle>
          <DialogDescription className="text-center pt-2">
            {config.description}
          </DialogDescription>
          {status.type === 'not-approved' && (
             <p className="text-center font-semibold text-muted-foreground pt-2">
                &quot;{status.reason}&quot;
            </p>
          )}
        </DialogHeader>
        <DialogFooter className="flex-col-reverse sm:flex-row sm:justify-center gap-2 pt-4">
          {status.type === 'not-approved' && (
            <Button asChild>
              <a href="mailto:support@doconboard.com">Contact Support</a>
            </Button>
          )}
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
