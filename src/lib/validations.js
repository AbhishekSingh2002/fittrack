import { z } from 'zod'

export const accountSchema = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string(),
}).refine(data => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
})

export const personalSchema = z.object({
  dob: z.string().min(1, 'Date of birth is required'),
  gender: z.string().min(1, 'Please select a gender'),
  height: z.number().min(100).max(250),
  weight: z.number().min(30).max(300),
  heightUnit: z.enum(['cm', 'ft']),
  weightUnit: z.enum(['kg', 'lbs']),
})

export const goalsSchema = z.object({
  goals: z.array(z.string()).min(1, 'Select at least one goal').max(3, 'Select up to 3 goals'),
})

export const activitySchema = z.object({
  activityLevel: z.string().min(1, 'Please select your activity level'),
})

export const profileSchema = z.object({
  username: z.string().min(3, 'Username must be at least 3 characters').regex(/^[a-zA-Z0-9_]+$/, 'Only letters, numbers, and underscores'),
  bio: z.string().max(160, 'Bio must be under 160 characters').optional(),
  notifications: z.object({
    workouts: z.boolean(),
    nutrition: z.boolean(),
    progress: z.boolean(),
    community: z.boolean(),
  }),
})