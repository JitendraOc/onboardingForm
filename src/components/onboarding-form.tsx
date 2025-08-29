"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { onboardingSchema } from "@/lib/validators";
import type { OnboardingData } from "@/types";
import { indianStates } from "@/lib/indian-states";
import { getStateFromPincode } from "@/lib/pincode-util";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { AlertCircle, CheckCircle2, Upload } from "lucide-react";
import React, { useEffect } from "react";

interface OnboardingFormProps {
  initialData: OnboardingData | null;
  onSubmit: (data: OnboardingData) => void;
}

const FormInput = ({ name, label, placeholder, form, type = "text", ...props }: { name: keyof OnboardingData; label: string | React.ReactNode; placeholder: string; form: any, type?: string, onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void }) => {
  const { formState: { touchedFields, errors }, getFieldState, watch } = form;
  const fieldState = getFieldState(name);
  const isTouched = touchedFields[name];
  const hasError = !!errors[name];
  const value = watch(name);
  const isOptional = name === 'gstNo';
  const showCheck = (isTouched && !hasError && !!value);


  return (
    <FormField
      control={form.control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel>{label}</FormLabel>
          <div className="oca-relative">
            <FormControl>
              <Input
                type={type}
                placeholder={placeholder}
                {...field}
                onChange={(e) => {
                  if (props.onChange) {
                    props.onChange(e);
                  }
                  field.onChange(e);
                }}
                className={`oca-pr-10 ${hasError ? 'oca-border-destructive' : ''} ${showCheck ? 'oca-border-green-500' : ''}`}
              />
            </FormControl>
            <div className="oca-absolute oca-inset-y-0 oca-right-0 oca-pr-3 oca-flex oca-items-center oca-pointer-events-none">
              {showCheck && <CheckCircle2 className="oca-h-5 oca-w-5 oca-text-green" />}
              {hasError && <AlertCircle className="oca-h-5 oca-w-5 oca-text-destructive" />}
            </div>
          </div>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

const FormSelect = ({ name, label, placeholder, options, form }: { name: keyof OnboardingData; label: string | React.ReactNode; placeholder: string; options: {value: string, label: string}[]; form: any }) => {
  const { formState: { touchedFields, errors }, getFieldState } = form;
  const fieldState = getFieldState(name);
  const isTouched = touchedFields[name];
  const hasError = !!errors[name];
  const isValid = isTouched && !hasError;
  
  return (
    <FormField
      control={form.control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel>{label}</FormLabel>
          <div className="oca-relative">
            <Select onValueChange={field.onChange} defaultValue={field.value}>
              <FormControl>
                <SelectTrigger className={`${hasError ? 'oca-border-destructive' : ''} ${isValid ? 'oca-border-green-500' : ''}`}>
                  <SelectValue placeholder={placeholder} />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                {options.map(option => (
                  <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <div className="oca-absolute oca-inset-y-0 oca-right-0 oca-pr-10 oca-flex oca-items-center oca-pointer-events-none">
              {isValid && <CheckCircle2 className="oca-h-5 oca-w-5 oca-text-green" />}
              {hasError && <AlertCircle className="oca-h-5 oca-w-5 oca-text-destructive" />}
            </div>
          </div>
          <FormMessage />
        </FormItem>
      )}
    />
  )
}

const FormFile = ({ name, label, form, onChange }: { name: keyof OnboardingData; label: string | React.ReactNode; form: any, onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void }) => {
  const { formState: { errors }, getFieldState } = form;
  const fileList = form.watch(name);
  const fieldState = getFieldState(name);
  const hasError = !!errors[name];
  const isValid = fileList && fileList.length > 0 && !hasError;

  return (
    <FormField
      control={form.control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel>{label}</FormLabel>
          <FormControl>
             <label htmlFor={name as string} className={`oca-relative oca-flex oca-items-center oca-justify-between oca-p-2 oca-rounded-md oca-border oca-cursor-pointer oca-w-full oca-h-10 ${hasError ? 'oca-border-destructive' : ''} ${isValid ? 'oca-border-green-500' : ''}`}>
              <Input
                id={name as string}
                type="file"
                className="oca-hidden"
                onChange={(e) => {
                  field.onChange(e.target.files);
                  if (onChange) {
                    onChange(e);
                  }
                }}
                accept="image/png, image/jpeg, image/jpg, application/pdf" />
              <div className="oca-flex oca-items-center oca-gap-2 oca-text-sm oca-text-muted-foreground">
                <Upload className="oca-h-4 oca-w-4" />
                <span>{fileList?.[0]?.name || 'Upload file'}</span>
              </div>
               {isValid && <CheckCircle2 className="oca-h-5 oca-w-5 oca-text-green" />}
               {hasError && <AlertCircle className="oca-h-5 oca-w-5 oca-text-destructive" />}
            </label>
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  )
}

const RequiredLabel = ({ children }: { children: React.ReactNode }) => (
  <span>
    {children}
    <span className="oca-text-destructive">*</span>
  </span>
);

export default function OnboardingForm({ initialData, onSubmit }: OnboardingFormProps) {
  const form = useForm<OnboardingData>({
    resolver: zodResolver(onboardingSchema),
    defaultValues: initialData || {
      name: '',
      address: '',
      city: '',
      pincode: '',
      state: '',
      email: '',
      mobile: '',
      medicalRegNo: '',
      panNo: '',
      aadharNo: '',
      gstNo: '',
      medicalRegCertificate: undefined,
      panCard: undefined,
      aadharCard: undefined,
      gstCopy: undefined,
    },
    mode: 'onTouched',
  });

  const pincode = form.watch("pincode");
  const gstNo = form.watch("gstNo");

  useEffect(() => {
    if (pincode && pincode.length === 6) {
      const state = getStateFromPincode(pincode);
      if (state && indianStates.some(s => s.value === state)) {
        form.setValue("state", state, { shouldValidate: true, shouldTouch: true });
      }
    }
  }, [pincode, form]);

  useEffect(() => {
    if (gstNo) {
        form.trigger("gstCopy");
    }
  }, [gstNo, form]);

  const onFormSubmit = (data: OnboardingData) => {
    onSubmit(data);
  };
  
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onFormSubmit)} className="oca-space-y-6">
        <div className="oca-grid oca-grid-cols-1 md:oca-grid-cols-2 oca-gap-6">
          <FormInput name="name" label={<RequiredLabel>Full Name</RequiredLabel>} placeholder="Enter your full name" form={form} />
          <FormInput name="email" label={<RequiredLabel>Email ID</RequiredLabel>} placeholder="Enter your email" form={form} type="email" />
          <FormInput name="mobile" label={<RequiredLabel>Mobile Number</RequiredLabel>} placeholder="Enter your mobile number" form={form} type="tel" />
          <FormInput name="medicalRegNo" label={<RequiredLabel>Medical Registration Number</RequiredLabel>} placeholder="Enter registration number" form={form} />
          <FormInput name="address" label={<RequiredLabel>Address</RequiredLabel>} placeholder="Enter your address" form={form} />
          <FormInput name="city" label={<RequiredLabel>City</RequiredLabel>} placeholder="Enter your city" form={form} />
          <FormInput name="pincode" label={<RequiredLabel>Pincode</RequiredLabel>} placeholder="Enter 6-digit pincode" form={form} />
          <FormSelect name="state" label={<RequiredLabel>State</RequiredLabel>} placeholder="Select your state" options={indianStates} form={form} />
          <FormInput 
            name="panNo" 
            label={<RequiredLabel>PAN Number</RequiredLabel>} 
            placeholder="Enter 10-digit PAN" 
            form={form} 
            onChange={(e) => {
                const upperCaseValue = e.target.value.toUpperCase();
                form.setValue("panNo", upperCaseValue, { shouldValidate: true, shouldTouch: true });
            }}
          />
          <FormInput name="aadharNo" label={<RequiredLabel>Aadhar Number</RequiredLabel>} placeholder="Enter 12-digit Aadhar" form={form} />
          <FormInput name="gstNo" label="GST Number (Optional)" placeholder="Enter 15-digit GSTIN" form={form} />
        </div>
        
        <div className="oca-grid oca-grid-cols-1 md:oca-grid-cols-2 oca-gap-6 oca-pt-4">
          <FormFile name="medicalRegCertificate" label={<RequiredLabel>Medical Registration Certificate / License</RequiredLabel>} form={form} />
          <FormFile name="panCard" label={<RequiredLabel>Upload PAN Card</RequiredLabel>} form={form} />
          <FormFile name="aadharCard" label={<RequiredLabel>Upload Aadhar Card</RequiredLabel>} form={form} />
          {gstNo && (
            <FormFile 
                name="gstCopy" 
                label={<RequiredLabel>Upload GST Copy</RequiredLabel>} 
                form={form} 
                onChange={() => {
                    if (gstNo) {
                        form.trigger("gstCopy");
                    }
                }}
            />
          )}
        </div>

        <div className="oca-flex oca-justify-end oca-pt-6">
          <Button type="submit" size="lg">Review & Proceed</Button>
        </div>
      </form>
    </Form>
  );
}
