import { z } from 'zod';

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
const ACCEPTED_FILE_TYPES = ["image/jpeg", "image/jpg", "image/png", "application/pdf"];

const fileSchema = z.any()
  .refine((files) => files?.[0], "File is required.")
  .refine((files) => files?.[0]?.size <= MAX_FILE_SIZE, `Max file size is 10MB.`)
  .refine(
    (files) => ACCEPTED_FILE_TYPES.includes(files?.[0]?.type),
    ".jpg, .jpeg, .png, and .pdf files are accepted."
  );
  
const optionalFileSchema = z.any()
  .optional()
  .refine((files) => !files || files.length === 0 || files?.[0]?.size <= MAX_FILE_SIZE, `Max file size is 10MB.`)
  .refine(
    (files) => !files || files.length === 0 || ACCEPTED_FILE_TYPES.includes(files?.[0]?.type),
    ".jpg, .jpeg, .png, and .pdf files are accepted."
  );

export const onboardingSchema = z.object({
  name: z.string().min(1, "Name is required").max(200, "Name must be 200 characters or less").regex(/^[a-zA-Z\s]+$/, "Only alphabets and spaces are allowed"),
  address: z.string().min(1, "Address is required"),
  city: z.string().min(1, "City is required").max(100, "City must be 100 characters or less"),
  pincode: z.string().length(6, "Pincode must be 6 digits").regex(/^\d{6}$/, "Pincode must contain only digits"),
  state: z.string().min(1, "State is required"),
  email: z.string().min(1, "Email is required").email("Invalid email address"),
  mobile: z.string().min(1, "Mobile number is required").regex(/^(?:(?:\+|0{0,2})91(\s*[\-]\s*)?|[0]?)?[6789]\d{9}$/, "Invalid Indian mobile number"),
  medicalRegNo: z.string().min(1, "Medical Registration Number is required"),
  panNo: z.string().min(1, "PAN Number is required").regex(/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/, "Invalid PAN number format"),
  aadharNo: z.string().min(1, "Aadhar Number is required").regex(/^\d{12}$/, "Aadhar must be 12 digits"),
  gstNo: z.string().optional().or(z.literal('')).refine(val => !val || /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/.test(val), "Invalid GST number format"),
  medicalRegCertificate: fileSchema,
  panCard: fileSchema,
  aadharCard: fileSchema,
  gstCopy: optionalFileSchema,
}).refine(data => {
  if (data.gstNo && !data.gstCopy?.[0]) {
    return false;
  }
  return true;
}, {
  message: "GST Copy is required when GST Number is provided.",
  path: ["gstCopy"],
});
