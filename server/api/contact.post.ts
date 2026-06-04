import nodemailer from 'nodemailer'

// In-memory rate limiting store
const rateLimitStore = new Map<string, { count: number; resetTime: number }>()

// Rate limit configuration
const RATE_LIMIT_MAX = 3 // Max requests per window
const RATE_LIMIT_WINDOW = 60 * 60 * 1000 // 1 hour in milliseconds

// Clean up old entries periodically
setInterval(() => {
  const now = Date.now()
  for (const [ip, data] of rateLimitStore.entries()) {
    if (now > data.resetTime) {
      rateLimitStore.delete(ip)
    }
  }
}, 60 * 1000) // Clean up every minute

// Helper function to sanitize input
function sanitizeInput(input: string): string {
  if (typeof input !== 'string') return ''
  return input
    .trim()
    .replace(/[<>]/g, '') // Remove potential HTML tags
    .slice(0, 1000) // Limit length
}

// Helper function to validate email format
function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// Helper function to validate German postal code
function isValidGermanPostalCode(plz: string): boolean {
  return /^\d{5}$/.test(plz)
}

export default defineEventHandler(async (event) => {
  // Get client IP for rate limiting
  const clientIp = getRequestHeader(event, 'x-forwarded-for')?.split(',')[0]?.trim()
    || getRequestHeader(event, 'x-real-ip')
    || 'unknown'

  // Check rate limit
  const now = Date.now()
  const rateData = rateLimitStore.get(clientIp)

  if (rateData) {
    if (now < rateData.resetTime) {
      if (rateData.count >= RATE_LIMIT_MAX) {
        throw createError({
          statusCode: 429,
          message: 'Zu viele Anfragen. Bitte versuchen Sie es später erneut.',
        })
      }
      rateData.count++
    } else {
      // Reset the window
      rateLimitStore.set(clientIp, { count: 1, resetTime: now + RATE_LIMIT_WINDOW })
    }
  } else {
    rateLimitStore.set(clientIp, { count: 1, resetTime: now + RATE_LIMIT_WINDOW })
  }

  // Parse request body
  const body = await readBody(event)

  // Honeypot check - if website field is filled, it's likely a bot
  if (body.website) {
    // Silently "succeed" to fool the bot
    return { success: true }
  }

  // Time-based check - if form was submitted too quickly (less than 3 seconds)
  if (body._timestamp) {
    const timeElapsed = now - body._timestamp
    if (timeElapsed < 3000) {
      throw createError({
        statusCode: 400,
        message: 'Bitte nehmen Sie sich einen Moment Zeit, um das Formular auszufüllen.',
      })
    }
  }

  // Validate required fields
  const { marke, zustand, adresse, plz, ort, name, email, telefon, nachricht, datenschutz } = body

  if (!marke || !zustand || !adresse || !plz || !ort || !name || !email || !telefon) {
    throw createError({
      statusCode: 400,
      message: 'Bitte füllen Sie alle Pflichtfelder aus.',
    })
  }

  if (!datenschutz) {
    throw createError({
      statusCode: 400,
      message: 'Bitte stimmen Sie der Datenschutzerklärung zu.',
    })
  }

  // Validate email format
  if (!isValidEmail(email)) {
    throw createError({
      statusCode: 400,
      message: 'Bitte geben Sie eine gültige E-Mail-Adresse an.',
    })
  }

  // Validate German postal code
  if (!isValidGermanPostalCode(plz)) {
    throw createError({
      statusCode: 400,
      message: 'Bitte geben Sie eine gültige PLZ (5 Ziffern) an.',
    })
  }

  // Sanitize all inputs
  const sanitizedData = {
    marke: sanitizeInput(marke),
    erstzulassung: sanitizeInput(String(body.erstzulassung || '')),
    zustand: sanitizeInput(zustand),
    adresse: sanitizeInput(adresse),
    plz: sanitizeInput(plz),
    ort: sanitizeInput(ort),
    name: sanitizeInput(name),
    email: sanitizeInput(email),
    telefon: sanitizeInput(telefon),
    nachricht: sanitizeInput(nachricht || ''),
  }

  // Map condition values to German labels
  const zustandLabels: Record<string, string> = {
    unfall: 'Unfallschaden',
    motorschaden: 'Motorschaden',
    nicht_fahrbereit: 'Nicht fahrbereit',
    schrottreif: 'Schrottreif',
    sonstiges: 'Sonstiges',
  }


  // Create email content
  const emailContent = `
Neue Entsorgungsanfrage von roller-entsorgen-deutschland.de

═══════════════════════════════════════════════════
FAHRZEUGINFORMATIONEN
═══════════════════════════════════════════════════
Marke/Modell: ${sanitizedData.marke}
Erstzulassung: ${sanitizedData.erstzulassung || 'Nicht angegeben'}
Zustand: ${zustandLabels[sanitizedData.zustand] || sanitizedData.zustand}

═══════════════════════════════════════════════════
ABHOLADRESSE
═══════════════════════════════════════════════════
Adresse: ${sanitizedData.adresse}
PLZ/Ort: ${sanitizedData.plz} ${sanitizedData.ort}

═══════════════════════════════════════════════════
KONTAKTDATEN
═══════════════════════════════════════════════════
Name: ${sanitizedData.name}
E-Mail: ${sanitizedData.email}
Telefon: ${sanitizedData.telefon}

═══════════════════════════════════════════════════
ZUSÄTZLICHE INFORMATIONEN
═══════════════════════════════════════════════════
${sanitizedData.nachricht || 'Keine zusätzlichen Informationen angegeben.'}

═══════════════════════════════════════════════════
TECHNISCHE INFORMATIONEN
═══════════════════════════════════════════════════
IP-Adresse: ${clientIp}
Zeitpunkt: ${new Date().toLocaleString('de-DE', { timeZone: 'Europe/Berlin' })}
Datenschutz akzeptiert: Ja
`

  // HTML email content
  const htmlContent = `
<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="background: linear-gradient(135deg, #16a34a, #15803d); color: white; padding: 20px; border-radius: 8px 8px 0 0;">
    <h1 style="margin: 0; font-size: 24px;">Neue Entsorgungsanfrage</h1>
    <p style="margin: 5px 0 0; opacity: 0.9;">roller-entsorgen-deutschland.de</p>
  </div>

  <div style="background: #f8fafc; padding: 20px; border: 1px solid #e2e8f0;">
    <h2 style="color: #16a34a; border-bottom: 2px solid #16a34a; padding-bottom: 10px; margin-top: 0;">Fahrzeuginformationen</h2>
    <table style="width: 100%; border-collapse: collapse;">
      <tr>
        <td style="padding: 8px 0; font-weight: bold; width: 40%;">Marke/Modell:</td>
        <td style="padding: 8px 0;">${sanitizedData.marke}</td>
      </tr>
      <tr>
        <td style="padding: 8px 0; font-weight: bold;">Erstzulassung:</td>
        <td style="padding: 8px 0;">${sanitizedData.erstzulassung || 'Nicht angegeben'}</td>
      </tr>
      <tr>
        <td style="padding: 8px 0; font-weight: bold;">Zustand:</td>
        <td style="padding: 8px 0;">${zustandLabels[sanitizedData.zustand] || sanitizedData.zustand}</td>
      </tr>
    </table>

    <h2 style="color: #16a34a; border-bottom: 2px solid #16a34a; padding-bottom: 10px;">Abholadresse</h2>
    <table style="width: 100%; border-collapse: collapse;">
      <tr>
        <td style="padding: 8px 0; font-weight: bold; width: 40%;">Adresse:</td>
        <td style="padding: 8px 0;">${sanitizedData.adresse}</td>
      </tr>
      <tr>
        <td style="padding: 8px 0; font-weight: bold;">PLZ/Ort:</td>
        <td style="padding: 8px 0;">${sanitizedData.plz} ${sanitizedData.ort}</td>
      </tr>
    </table>

    <h2 style="color: #16a34a; border-bottom: 2px solid #16a34a; padding-bottom: 10px;">Kontaktdaten</h2>
    <table style="width: 100%; border-collapse: collapse;">
      <tr>
        <td style="padding: 8px 0; font-weight: bold; width: 40%;">Name:</td>
        <td style="padding: 8px 0;">${sanitizedData.name}</td>
      </tr>
      <tr>
        <td style="padding: 8px 0; font-weight: bold;">E-Mail:</td>
        <td style="padding: 8px 0;"><a href="mailto:${sanitizedData.email}" style="color: #16a34a;">${sanitizedData.email}</a></td>
      </tr>
      <tr>
        <td style="padding: 8px 0; font-weight: bold;">Telefon:</td>
        <td style="padding: 8px 0;"><a href="tel:${sanitizedData.telefon}" style="color: #16a34a;">${sanitizedData.telefon}</a></td>
      </tr>
    </table>

    ${sanitizedData.nachricht ? `
    <h2 style="color: #16a34a; border-bottom: 2px solid #16a34a; padding-bottom: 10px;">Zusätzliche Informationen</h2>
    <p style="background: white; padding: 15px; border-radius: 4px; border-left: 4px solid #16a34a;">${sanitizedData.nachricht}</p>
    ` : ''}
  </div>

  <div style="background: #1e293b; color: #94a3b8; padding: 15px; border-radius: 0 0 8px 8px; font-size: 12px;">
    <p style="margin: 0;">IP-Adresse: ${clientIp}</p>
    <p style="margin: 5px 0 0;">Zeitpunkt: ${new Date().toLocaleString('de-DE', { timeZone: 'Europe/Berlin' })}</p>
    <p style="margin: 5px 0 0;">Datenschutz akzeptiert: Ja</p>
  </div>
</body>
</html>
`

  try {
    // Read SMTP config directly from environment variables at runtime
    const smtpHost = process.env.NUXT_SMTP_HOST || process.env.SMTP_HOST
    const smtpPort = process.env.NUXT_SMTP_PORT || process.env.SMTP_PORT || '587'
    const smtpUser = process.env.NUXT_SMTP_USER || process.env.SMTP_USER
    const smtpPass = process.env.NUXT_SMTP_PASS || process.env.SMTP_PASS
    const contactEmail = process.env.NUXT_CONTACT_EMAIL || process.env.CONTACT_EMAIL || smtpUser

    // Log config for debugging (remove in production)
    console.log('SMTP Config:', { host: smtpHost, port: smtpPort, user: smtpUser, contactEmail })

    if (!smtpHost || !smtpUser || !smtpPass) {
      console.error('SMTP configuration missing:', { smtpHost, smtpUser, hasPass: !!smtpPass })
      throw new Error('SMTP configuration incomplete')
    }

    // Create transporter
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: Number(smtpPort),
      secure: Number(smtpPort) === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    })

    // Send email
    await transporter.sendMail({
      from: `"Roller Entsorgen Deutschland" <${smtpUser}>`,
      to: contactEmail,
      replyTo: sanitizedData.email,
      subject: `Neue Entsorgungsanfrage: ${sanitizedData.marke} in ${sanitizedData.plz} ${sanitizedData.ort}`,
      text: emailContent,
      html: htmlContent,
    })

    return { success: true }
  } catch (error) {
    console.error('Email sending failed:', error)

    // In development, still return success if SMTP is not configured
    if (process.env.NODE_ENV === 'development') {
      console.log('Development mode: Email would have been sent with content:', emailContent)
      return { success: true }
    }

    throw createError({
      statusCode: 500,
      message: 'Es ist ein Fehler beim Senden aufgetreten. Bitte versuchen Sie es später erneut oder kontaktieren Sie uns telefonisch.',
    })
  }
})
