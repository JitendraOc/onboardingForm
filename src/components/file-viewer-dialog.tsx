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
      <DialogContent className="max-w-[90vw] h-[90vh] flex flex-col p-4">
        <div className="relative flex-grow w-full h-full">
          {file.type.startsWith('image/') ? (
            <Image
              src={fileUrl}
              alt={`${file.name} preview`}
              fill
              className="object-contain"
            />
          ) : (
            <iframe
              src={fileUrl}
              title={file.name}
              className="w-full h-full"
            />
          )}
        </div>
        <DialogClose asChild>
            <Button variant="outline" className="absolute top-4 right-4">
                <X className="h-4 w-4" />
                <span className="sr-only">Close</span>
            </Button>
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
}
