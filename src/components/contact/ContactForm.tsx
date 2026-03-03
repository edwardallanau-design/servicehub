'use client'

import { useActionState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Select } from '@/components/ui/select'
import { submitContactForm, type ContactFormState } from '@/lib/actions/contact'
import { CheckCircle2, AlertCircle } from 'lucide-react'

const initialState: ContactFormState = { status: 'idle' }

export function ContactForm() {
  const [state, formAction, isPending] = useActionState(submitContactForm, initialState)

  if (state.status === 'success') {
    return (
      <div className="flex flex-col items-center justify-center rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface)] p-10 text-center gap-4">
        <CheckCircle2 size={40} className="text-[var(--color-accent)]" />
        <h3 className="text-lg font-bold text-[var(--color-foreground)]" style={{ fontFamily: 'var(--font-display)' }}>
          Message sent!
        </h3>
        <p className="text-sm text-[var(--color-muted)] max-w-sm">{state.message}</p>
      </div>
    )
  }

  return (
    <form action={formAction} noValidate className="flex flex-col gap-5">
      {/* Global error */}
      {state.status === 'error' && state.message && (
        <div className="flex items-center gap-2 rounded-[var(--radius)] border border-red-800/50 bg-red-900/20 px-4 py-3 text-sm text-red-400">
          <AlertCircle size={15} />
          {state.message}
        </div>
      )}

      {/* Row: name + email */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="name">Name *</Label>
          <Input id="name" name="name" placeholder="Alex Smith" required />
          {state.errors?.name && <p className="text-xs text-red-400">{state.errors.name[0]}</p>}
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="email">Email *</Label>
          <Input id="email" name="email" type="email" placeholder="alex@company.com" required />
          {state.errors?.email && <p className="text-xs text-red-400">{state.errors.email[0]}</p>}
        </div>
      </div>

      {/* Row: company + phone */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="company">Company</Label>
          <Input id="company" name="company" placeholder="Acme Inc." />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="phone">Phone</Label>
          <Input id="phone" name="phone" type="tel" placeholder="+61 400 000 000" />
        </div>
      </div>

      {/* Row: project type + budget */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="projectType">Project Type</Label>
          <Select id="projectType" name="projectType">
            <option value="">Select…</option>
            <option value="website">Website</option>
            <option value="webapp">Web App</option>
            <option value="integration">App Integration</option>
            <option value="other">Other</option>
          </Select>
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="budget">Budget</Label>
          <Select id="budget" name="budget">
            <option value="">Select…</option>
            <option value="under-5k">Under $5,000</option>
            <option value="5k-15k">$5,000 – $15,000</option>
            <option value="15k-50k">$15,000 – $50,000</option>
            <option value="50k-plus">$50,000+</option>
            <option value="not-sure">Not sure yet</option>
          </Select>
        </div>
      </div>

      {/* Message */}
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="message">Message *</Label>
        <Textarea
          id="message"
          name="message"
          placeholder="Tell us about your project…"
          required
          className="min-h-[140px]"
        />
        {state.errors?.message && <p className="text-xs text-red-400">{state.errors.message[0]}</p>}
      </div>

      <Button type="submit" size="lg" disabled={isPending} className="w-full sm:w-auto glow-primary">
        {isPending ? 'Sending…' : 'Send Message'}
      </Button>
    </form>
  )
}
