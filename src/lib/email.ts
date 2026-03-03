import { Resend } from 'resend'
import { env } from '@/env'

export const resend = new Resend(env.RESEND_API_KEY)

export interface ContactEmailPayload {
  name: string
  email: string
  company?: string
  phone?: string
  projectType?: string
  budget?: string
  message: string
}

export async function sendContactEmail(
  data: ContactEmailPayload,
): Promise<{ success: boolean; error?: string }> {
  try {
    const { error } = await resend.emails.send({
      from: env.RESEND_FROM_EMAIL,
      to: env.RESEND_TO_EMAIL,
      replyTo: data.email,
      subject: `New project enquiry from ${data.name}${data.company ? ` (${data.company})` : ''}`,
      html: buildContactEmailHtml(data),
    })

    if (error) {
      console.error('[sendContactEmail] Resend error:', error)
      return { success: false, error: 'Failed to send email. Please try again.' }
    }

    return { success: true }
  } catch (err) {
    console.error('[sendContactEmail] Unexpected error:', err)
    return { success: false, error: 'An unexpected error occurred.' }
  }
}

function buildContactEmailHtml(data: ContactEmailPayload): string {
  const row = (label: string, value: string) => `
    <tr>
      <td style="padding: 8px 12px 8px 0; font-weight: 600; color: #9CA3AF; white-space: nowrap; vertical-align: top;">${label}</td>
      <td style="padding: 8px 0; color: #F9FAFB;">${escapeHtml(value)}</td>
    </tr>`

  return `
    <!DOCTYPE html>
    <html lang="en">
    <head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" /></head>
    <body style="font-family: system-ui, -apple-system, sans-serif; background: #0D0D14; padding: 32px; margin: 0;">
      <div style="max-width: 580px; margin: 0 auto; background: #181824; border-radius: 12px; padding: 36px; border: 1px solid #28283A;">
        <div style="margin-bottom: 28px;">
          <span style="font-size: 13px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: #6366F1;">bitsandbytes.</span>
          <h1 style="font-size: 22px; color: #F9FAFB; margin: 8px 0 0;">New Project Enquiry</h1>
        </div>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
          ${row('Name', data.name)}
          ${row('Email', data.email)}
          ${data.company ? row('Company', data.company) : ''}
          ${data.phone ? row('Phone', data.phone) : ''}
          ${data.projectType ? row('Project Type', data.projectType) : ''}
          ${data.budget ? row('Budget', data.budget) : ''}
        </table>
        <hr style="border: none; border-top: 1px solid #28283A; margin: 24px 0;" />
        <h2 style="font-size: 14px; font-weight: 600; color: #9CA3AF; margin: 0 0 12px; text-transform: uppercase; letter-spacing: 0.05em;">Message</h2>
        <p style="color: #F9FAFB; line-height: 1.7; white-space: pre-wrap; margin: 0;">${escapeHtml(data.message)}</p>
        <div style="margin-top: 32px; padding-top: 20px; border-top: 1px solid #28283A;">
          <p style="font-size: 12px; color: #444458; margin: 0;">Sent via bitsandbytes. contact form</p>
        </div>
      </div>
    </body>
    </html>
  `
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}
