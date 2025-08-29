"use client";

import {
  Dialog,
  DialogContent,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import Image from "next/image";

interface FileViewerDialogProps {
  file: File | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function FileViewerDialog({ file, isOpen, onClose }: FileViewerDialogProps) {
  if (!file) return null;

  const fileUrl = URL.createObjectURL(file);

  return (
    <Dialog open={isOpen} onOpenChange={(open) => { if (!open) { onClose(); URL.revokeObjectURL(fileUrl); } }}>
      <DialogContent className="oca-max-w-[90vw] oca-h-[90vh] oca-flex oca-flex-col oca-p-4">
        <div className="oca-relative oca-flex-grow oca-w-full oca-h-full">
          {file.type.startsWith('image/') ? (
            <Image
              src={fileUrl}
              alt={`${file.name} preview`}
              fill
              className="oca-object-contain"
            />
          ) : (
            <iframe
              src={fileUrl}
              title={file.name}
              className="oca-w-full oca-h-full"
            />
          )}
        </div>
        <DialogClose asChild>
            <Button variant="outline" className="oca-absolute oca-top-4 oca-right-4">
                <X className="oca-h-4 oca-w-4" />
                <span className="oca-sr-only">Close</span>
            </Button>
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
}
