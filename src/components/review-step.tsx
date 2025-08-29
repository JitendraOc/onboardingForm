"use client";

import type { OnboardingData } from "@/types";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useEffect, useState } from "react";
import FileViewerDialog from "./file-viewer-dialog";

interface ReviewStepProps {
  data: OnboardingData;
  onEdit: () => void;
  onSubmit: () => void;
}

const DetailItem = ({ label, value }: { label: string; value?: string | number | null }) => (
  <div className="oca-flex oca-flex-col">
    <p className="oca-text-sm oca-text-muted-foreground">{label}</p>
    <p className="oca-font-semibold oca-text-black-100">{value || "N/A"}</p>
  </div>
);

const FilePreviewItem = ({ label, file, onFileClick }: { label: string; file?: File | null, onFileClick: (file: File) => void }) => {
  const [preview, setPreview] = useState<string | null>(null);

  useEffect(() => {
    if (file && file.type.startsWith('image/')) {
      const objectUrl = URL.createObjectURL(file);
      setPreview(objectUrl);
      return () => URL.revokeObjectURL(objectUrl);
    }
  }, [file]);

  return (
    <div className="oca-flex oca-flex-col">
      <p className="oca-text-sm oca-text-muted-foreground">{label}</p>
      <button
        type="button"
        className="oca-text-left oca-w-full oca-mt-2"
        onClick={() => file && onFileClick(file)}
        disabled={!file}
      >
        {preview && file ? (
          <Image
            src={preview}
            alt={`${label} preview`}
            width={200}
            height={120}
            className="oca-rounded-lg oca-object-cover oca-border"
          />
        ) : (
          <p className="oca-font-semibold oca-text-black-100 oca-underline-offset-4 hover:oca-underline">{file?.name || "N/A"}</p>
        )}
      </button>
    </div>
  );
};

export default function ReviewStep({ data, onEdit, onSubmit }: ReviewStepProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isViewerOpen, setIsViewerOpen] = useState(false);

  const handleFileClick = (file: File) => {
    setSelectedFile(file);
    setIsViewerOpen(true);
  };

  const handleCloseViewer = () => {
    setIsViewerOpen(false);
    setSelectedFile(null);
  }

  if (!data) return null;

  return (
    <>
      <div className="oca-space-y-8">
        <div className="oca-space-y-6 oca-p-6 oca-rounded-lg oca-border oca-bg-muted/50">
          <h3 className="oca-text-lg oca-font-semibold oca-text-black-100">Personal & Contact Information</h3>
          <div className="oca-grid oca-grid-cols-1 sm:oca-grid-cols-2 md:oca-grid-cols-3 oca-gap-6">
            <DetailItem label="Full Name" value={data.name} />
            <DetailItem label="Email ID" value={data.email} />
            <DetailItem label="Mobile Number" value={data.mobile} />
            <DetailItem label="Address" value={data.address} />
            <DetailItem label="City" value={data.city} />
            <DetailItem label="Pincode" value={data.pincode} />
            <DetailItem label="State" value={data.state} />
          </div>
        </div>
        
        <div className="oca-space-y-6 oca-p-6 oca-rounded-lg oca-border oca-bg-muted/50">
          <h3 className="oca-text-lg oca-font-semibold oca-text-black-100">Professional & Tax Information</h3>
          <div className="oca-grid oca-grid-cols-1 sm:oca-grid-cols-2 md:oca-grid-cols-3 oca-gap-6">
            <DetailItem label="Medical Registration No." value={data.medicalRegNo} />
            <DetailItem label="PAN Number" value={data.panNo} />
            <DetailItem label="Aadhar Number" value={data.aadharNo} />
            <DetailItem label="GST Number" value={data.gstNo} />
          </div>
        </div>

        <div className="oca-space-y-6 oca-p-6 oca-rounded-lg oca-border oca-bg-muted/50">
          <h3 className="oca-text-lg oca-font-semibold oca-text-black-100">Uploaded Documents</h3>
          <div className="oca-grid oca-grid-cols-1 sm:oca-grid-cols-2 md:oca-grid-cols-3 oca-gap-6">
            <FilePreviewItem label="Medical Registration Certificate / License" file={data.medicalRegCertificate?.[0]} onFileClick={handleFileClick} />
            <FilePreviewItem label="PAN Card" file={data.panCard?.[0]} onFileClick={handleFileClick} />
            <FilePreviewItem label="Aadhar Card" file={data.aadharCard?.[0]} onFileClick={handleFileClick} />
            {data.gstNo && <FilePreviewItem label="GST Copy" file={data.gstCopy?.[0]} onFileClick={handleFileClick} />}
          </div>
        </div>

        <div className="oca-flex oca-justify-between oca-items-center oca-pt-6">
          <Button variant="outline" onClick={onEdit}>
            Edit Details
          </Button>
          <Button onClick={onSubmit} size="lg">
            Confirm & Submit
          </Button>
        </div>
      </div>

      <FileViewerDialog 
        isOpen={isViewerOpen}
        onClose={handleCloseViewer}
        file={selectedFile}
      />
    </>
  );
}
