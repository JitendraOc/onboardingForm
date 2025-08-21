import { z } from 'zod';
import { onboardingSchema } from '@/lib/validators';

export type OnboardingData = z.infer<typeof onboardingSchema>;
