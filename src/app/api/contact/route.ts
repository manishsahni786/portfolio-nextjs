import { NextRequest, NextResponse } from 'next/server'
import path from 'path'
import { promises as fs } from 'fs'
import { SITE } from '@/constants'

const transporterConfig = {
  service: 'gmail' as const,
  auth: {
    user: process.env.SMTP_EMAIL || '',
    pass: process.env.SMTP_PASSWORD || '',
  },
}

function getTemplatePath(name: string) {
  return path.join(process.cwd(), 'src', 'email-templates', `${name}.ejs`)
}

async function renderTemplate(filePath: string, data: Record<string, unknown>) {
  const source = await fs.readFile(filePath, 'utf-8')
  const ejs = await import('ejs')
  return ejs.default.render(source, data)
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, subject, message } = body

    if (!name || !email || !subject || !message) {
      return NextResponse.json({ error: 'All fields are required' }, { status: 400 })
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Invalid email' }, { status: 400 })
    }

    if (!process.env.SMTP_EMAIL || !process.env.SMTP_PASSWORD) {
      console.error('SMTP credentials not configured. Received message:', { name, email, subject, message })
      return NextResponse.json({ success: true })
    }

    const nodemailer = await import('nodemailer')
    const transporter = nodemailer.default.createTransport(transporterConfig)

    const messageHtml = message.replace(/\n/g, '<br>')

    const [notificationHtml, confirmationHtml] = await Promise.all([
      renderTemplate(getTemplatePath('notification'), { name, email, subject, messageHtml }),
      renderTemplate(getTemplatePath('confirmation'), { name, subject }),
    ])

    await Promise.all([
      transporter.sendMail({
        from: transporterConfig.auth.user,
        to: SITE.email,
        replyTo: email,
        subject: `[Portfolio] ${subject}`,
        html: notificationHtml,
      }),
      transporter.sendMail({
        from: transporterConfig.auth.user,
        to: email,
        subject: `Thank you for reaching out, ${name}!`,
        html: confirmationHtml,
      }),
    ])

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Failed to send email:', error)
    return NextResponse.json({ error: 'Failed to send message' }, { status: 500 })
  }
}
