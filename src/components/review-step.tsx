"use client";

import type { OnboardingData } from "@/types";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useEffect, useState } from "react";

interface ReviewStepProps {
  data: OnboardingData;
  onEdit: () => void;
  onSubmit: () => void;
}

const DetailItem = ({ label, value }: { label: string; value?: string | number | null }) => (
  <div className="flex flex-col">
    <p className="text-sm text-muted-foreground">{label}</p>
    <p className="font-semibold text-black-100">{value || "N/A"}</p>
  </div>
);

const FilePreviewItem = ({ label, file }: { label: string; file?: File | null }) => {
  const [preview, setPreview] = useState<string | null>(null);

  useEffect(() => {
    if (file) {
      if (file.type.startsWith('image/')) {
        const objectUrl = URL.createObjectURL(file);
        setPreview(objectUrl);
        return () => URL.revokeObjectURL(objectUrl);
      } else {
        setPreview(null); // It's a PDF or other file, don't generate preview URL
      }
    }
  }, [file]);

  return (
    <div className="flex flex-col">
      <p className="text-sm text-muted-foreground">{label}</p>
      {preview ? (
        <Image
          src={preview}
          alt={`${label} preview`}
          width={200}
          height={120}
          className="rounded-lg mt-2 object-cover border"
        />
      ) : (
        <p className="font-semibold text-black-100">{file?.name || "N/A"}</p>
      )}
    </div>
  );
};

export default function ReviewStep({ data, onEdit, onSubmit }: ReviewStepProps) {
  if (!data) return null;

  return (
    <div className="space-y-8">
      <div className="space-y-6 p-6 rounded-lg border bg-muted/50">
        <h3 className="text-lg font-semibold text-black-100">Personal & Contact Information</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <DetailItem label="Full Name" value={data.name} />
          <DetailItem label="Email ID" value={data.email} />
          <DetailItem label="Mobile Number" value={data.mobile} />
          <DetailItem label="Address" value={data.address} />
          <DetailItem label="City" value={data.city} />
          <DetailItem label="Pincode" value={data.pincode} />
          <DetailItem label="State" value={data.state} />
        </div>
      </div>
      
      <div className="space-y-6 p-6 rounded-lg border bg-muted/50">
        <h3 className="text-lg font-semibold text-black-100">Professional & Tax Information</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <DetailItem label="Medical Registration No." value={data.medicalRegNo} />
          <DetailItem label="PAN Number" value={data.panNo} />
          <DetailItem label="Aadhar Number" value={data.aadharNo} />
          <DetailItem label="GST Number" value={data.gstNo} />
        </div>
      </div>

      <div className="space-y-6 p-6 rounded-lg border bg-muted/50">
        <h3 className="text-lg font-semibold text-black-100">Uploaded Documents</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <FilePreviewItem label="Medical Registration Certificate / License" file={data.medicalRegCertificate?.[0]} />
          <FilePreviewItem label="PAN Card" file={data.panCard?.[0]} />
          <FilePreviewItem label="Aadhar Card" file={data.aadharCard?.[0]} />
          {data.gstNo && <FilePreviewItem label="GST Copy" file={data.gstCopy?.[0]} />}
        </div>
      </div>

      <div className="flex justify-between items-center pt-6">
        <Button variant="outline" onClick={onEdit}>
          Edit Details
        </Button>
        <Button onClick={onSubmit} size="lg">
          Confirm & Submit
        </Button>
      </div>
    </div>
  );
}
