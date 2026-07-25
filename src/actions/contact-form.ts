'use server'

import { sendContactEmail } from '@/lib/mailer'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

type ActionState = { success: boolean; message: string }

const action = async (_: ActionState | null, formData: FormData): Promise<ActionState> => {
  const name = formData.get('name')?.toString().trim()
  if (!name) {
    return { success: false, message: 'Please provide your name.' }
  }

  const email = formData.get('email')?.toString().trim()
  if (!email) {
    return { success: false, message: 'Please provide your email address.' }
  }
  if (!EMAIL_REGEX.test(email)) {
    return { success: false, message: 'Please provide a valid email address.' }
  }

  const subject = formData.get('subject')?.toString().trim()

  const message = formData.get('message')?.toString().trim()
  if (!message) {
    return { success: false, message: 'Please provide a message.' }
  }

  try {
    await sendContactEmail({ name, email, subject, message })
    return { success: true, message: "Thanks for reaching out! I'll get back to you soon." }
  } catch (error) {
    console.error('Contact form submission error:', error)
    return {
      success: false,
      message: 'Oops! There was a problem sending your message. Please try again later.',
    }
  }
}

export default action
