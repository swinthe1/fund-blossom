function createTransporter() {
  // Try multiple ways Cloudflare/Nitro might expose the variables
  const host = process.env.SMTP_HOST || process.env['SMTP_HOST'] || 'smtp.hostinger.com'
  const port = Number(process.env.SMTP_PORT || process.env['SMTP_PORT'] || 465)
  const user = process.env.SMTP_USER || process.env['SMTP_USER']
  const pass = process.env.SMTP_PASS || process.env['SMTP_PASS']

  if (!user || !pass) {
    console.error('Available env keys:', Object.keys(process.env).filter(k => k.includes('SMTP') || k.includes('SUPABASE')))
    throw new Error('SMTP_USER and SMTP_PASS must be set')
  }

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  })
}
