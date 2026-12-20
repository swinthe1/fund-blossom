// @ts-nocheck
import * as React from 'react'
import { render } from '@react-email/render'
import { TEMPLATES } from './registry'

export async function sendTemplateEmail(
  templateName: string,
  to: string,
  options: any = {}
) {
  const template = TEMPLATES[templateName]
  if (!template) throw new Error(`Template '${templateName}' not found`)

  const recipient = template.to || to
  const templateData = options.templateData ?? {}
  const element = React.createElement(template.component, templateData)
  const html = await render(element)
  const text = await render(element, { plainText: true })
  const subject = typeof template.subject === 'function'
    ? template.subject(templateData)
    : template.subject

  const supabaseUrl = process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL
  const supabaseKey = process.env.VITE_SUPABASE_PUBLISHABLE_KEY || process.env.SUPABASE_PUBLISHABLE_KEY

  const res = await fetch(`${supabaseUrl}/functions/v1/send-email`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${supabaseKey}`,
    },
    body: JSON.stringify({ to: recipient, subject, html, text }),
  })

  if (!res.ok) {
    const err = await res.text()
    throw new Error(`Email function failed: ${err}`)
  }

  return { sent: true }
}
