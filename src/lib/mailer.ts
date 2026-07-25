import nodemailer from 'nodemailer'

interface ContactEmailInput {
  name: string
  email: string
  subject?: string
  message: string
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

let transporter: nodemailer.Transporter | null = null

function getTransporter(): nodemailer.Transporter {
  if (transporter) return transporter

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD } = process.env

  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASSWORD) {
    throw new Error('SMTP environment variables are not fully configured.')
  }

  transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT),
    secure: Number(SMTP_PORT) === 465,
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASSWORD,
    },
  })

  return transporter
}

export async function sendContactEmail({ name, email, subject, message }: ContactEmailInput) {
  const destination = process.env.CONTACT_EMAIL
  if (!destination) {
    throw new Error('CONTACT_EMAIL environment variable is not configured.')
  }

  const mailSubject = subject ? `Portfolio contact: ${subject}` : `New portfolio contact from ${name}`

  await getTransporter().sendMail({
    from: `"Portfolio Contact Form" <${process.env.SMTP_USER}>`,
    to: destination,
    replyTo: email,
    subject: mailSubject,
    text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    html: `
      <p><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p><strong>Message:</strong></p>
      <p>${escapeHtml(message).replace(/\n/g, '<br />')}</p>
    `,
  })
}
