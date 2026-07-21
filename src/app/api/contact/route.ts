import { NextRequest, NextResponse } from 'next/server'
import path from 'path'
import { promises as fs } from 'fs'
import { SITE, CONTACT_EMAIL, CONTACT_VALIDATION } from '@/constants'

const transporterConfig = {
  service: CONTACT_EMAIL.service,
  auth: {
    user: process.env.SMTP_EMAIL || '',
    pass: process.env.SMTP_PASSWORD || '',
  },
}

function getTemplatePath(name: string) {
  return path.join(process.cwd(), 'src', CONTACT_EMAIL.templateDir, `${name}${CONTACT_EMAIL.templateExtension}`)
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
      return NextResponse.json({ error: CONTACT_VALIDATION.allFieldsRequired }, { status: 400 })
    }

    if (!CONTACT_VALIDATION.emailRegex.test(email)) {
      return NextResponse.json({ error: CONTACT_VALIDATION.invalidEmail }, { status: 400 })
    }

    if (!process.env.SMTP_EMAIL || !process.env.SMTP_PASSWORD) {
      console.error('SMTP credentials not configured. Received message:', { name, email, subject, message })
      return NextResponse.json({ success: true })
    }

    const nodemailer = await import('nodemailer')
    const transporter = nodemailer.default.createTransport(transporterConfig)

    const messageHtml = message.replace(/\n/g, CONTACT_EMAIL.newlineReplacement)

    const [notificationHtml, confirmationHtml] = await Promise.all([
      renderTemplate(getTemplatePath(CONTACT_EMAIL.templates.notification), { name, email, subject, messageHtml }),
      renderTemplate(getTemplatePath(CONTACT_EMAIL.templates.confirmation), { name, subject }),
    ])

    await Promise.all([
      transporter.sendMail({
        from: transporterConfig.auth.user,
        to: SITE.email,
        replyTo: email,
        subject: `${CONTACT_EMAIL.subjectPrefix}${subject}`,
        html: notificationHtml,
      }),
      transporter.sendMail({
        from: transporterConfig.auth.user,
        to: email,
        subject: CONTACT_EMAIL.confirmationSubject(name),
        html: confirmationHtml,
      }),
    ])

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Failed to send email:', error)
    return NextResponse.json({ error: CONTACT_VALIDATION.failedToSend }, { status: 500 })
  }
}
