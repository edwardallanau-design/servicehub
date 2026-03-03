'use server'

import { z } from 'zod'
import { sendContactEmail } from '@/lib/email'

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().email('Please enter a valid email address'),
  company: z.string().max(100).optional(),
  phone: z.string().max(30).optional(),
  projectType: z.enum(['website', 'webapp', 'integration', 'other']).optional(),
  budget: z.enum(['under-5k', '5k-15k', '15k-50k', '50k-plus', 'not-sure']).optional(),
  message: z.string().min(10, 'Message must be at least 10 characters').max(2000),
})

export type ContactFormState = {
  status: 'idle' | 'success' | 'error'
  errors?: Partial<Record<keyof z.infer<typeof contactSchema>, string[]>>
  message?: string
}

const projectTypeLabels: Record<string, string> = {
  website: 'Website',
  webapp: 'Web App',
  integration: 'App Integration',
  other: 'Other',
}

const budgetLabels: Record<string, string> = {
  'under-5k': 'Under $5,000',
  '5k-15k': '$5,000 – $15,000',
  '15k-50k': '$15,000 – $50,000',
  '50k-plus': '$50,000+',
  'not-sure': 'Not sure yet',
}

export async function submitContactForm(
  _prevState: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  const rawData = {
    name: formData.get('name'),
    email: formData.get('email'),
    company: formData.get('company') ?? undefined,
    phone: formData.get('phone') ?? undefined,
    projectType: formData.get('projectType') ?? undefined,
    budget: formData.get('budget') ?? undefined,
    message: formData.get('message'),
  }

  const result = contactSchema.safeParse(rawData)
  if (!result.success) {
    return {
      status: 'error',
      errors: result.error.flatten().fieldErrors as ContactFormState['errors'],
    }
  }

  const emailResult = await sendContactEmail({
    name: result.data.name,
    email: result.data.email,
    company: result.data.company,
    phone: result.data.phone,
    projectType: result.data.projectType ? projectTypeLabels[result.data.projectType] : undefined,
    budget: result.data.budget ? budgetLabels[result.data.budget] : undefined,
    message: result.data.message,
  })

  if (!emailResult.success) {
    return {
      status: 'error',
      message: emailResult.error ?? 'Failed to send message. Please try again.',
    }
  }

  return {
    status: 'success',
    message: "Thank you for reaching out! We'll be in touch within 1–2 business days.",
  }
}
