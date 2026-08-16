'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { Resend } from 'resend';

export async function submitContactMessageAction(formData: FormData) {
  try {
    // 1. Anti-spam: Honeypot check
    const honeypot = formData.get('_gotcha') as string;
    if (honeypot) {
      console.warn('Bot detected via honeypot field.');
      return { success: true, message: 'Message submitted successfully.' };
    }

    // 2. Anti-spam: Speed check (bots submit instantaneously)
    const timestampStr = formData.get('_timestamp') as string;
    if (timestampStr) {
      const submissionDuration = Date.now() - parseInt(timestampStr, 10);
      if (submissionDuration < 1000) {
        console.warn('Bot detected via sub-second submission duration.');
        return { success: true, message: 'Message submitted successfully.' };
      }
    }

    const name = (formData.get('name') as string)?.trim();
    const email = (formData.get('email') as string)?.trim().toLowerCase();
    const subject = (formData.get('subject') as string)?.trim();
    const message = (formData.get('message') as string)?.trim();

    if (!name || !email || !subject || !message) {
      return { success: false, error: 'All fields are required.' };
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return { success: false, error: 'Please enter a valid email address.' };
    }

    if (name.length < 2 || name.length > 100) {
      return { success: false, error: 'Name must be between 2 and 100 characters.' };
    }

    if (message.length < 10 || message.length > 3000) {
      return { success: false, error: 'Message must be between 10 and 3,000 characters.' };
    }

    // Check if contact form is enabled in site settings
    const settings = await prisma.siteSetting.findFirst();
    if (settings && !settings.allowContactForm) {
      return { success: false, error: 'The contact form is temporarily disabled by the administrator.' };
    }

    // 3. Save message to database
    const savedMessage = await prisma.contactMessage.create({
      data: {
        name,
        email,
        subject,
        message,
      },
    });

    // 4. Optional Email Notification via Resend if RESEND_API_KEY is configured
    if (process.env.RESEND_API_KEY) {
      try {
        const resend = new Resend(process.env.RESEND_API_KEY);
        const recipientEmail = process.env.CONTACT_NOTIFICATION_EMAIL || 'rajatpotdar.dev@gmail.com';

        await resend.emails.send({
          from: process.env.RESEND_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>',
          to: recipientEmail,
          subject: `⚡ New Portfolio Message: ${subject} (from ${name})`,
          html: `
            <div style="font-family: sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 12px;">
              <h2 style="color: #0f172a; margin-top: 0;">New Inquiry for Rajat Potdar</h2>
              <p style="font-size: 14px; color: #475569;">You received a message via your portfolio website contact form:</p>
              <hr style="border: 0; border-top: 1px solid #e2e8f0; margin: 16px 0;" />
              <p><strong>From:</strong> ${name} (&lt;${email}&gt;)</p>
              <p><strong>Subject:</strong> ${subject}</p>
              <div style="background-color: #f8fafc; padding: 16px; border-radius: 8px; font-size: 14px; color: #1e293b; white-space: pre-wrap;">
                ${message}
              </div>
              <p style="font-size: 12px; color: #94a3b8; margin-top: 20px;">
                You can reply directly to <a href="mailto:${email}">${email}</a> or view this message in your <a href="${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/admin/messages">Admin Inbox</a>.
              </p>
            </div>
          `,
        });
        console.log('✅ Email notification dispatched via Resend.');
      } catch (emailErr) {
        console.warn('Could not dispatch Resend email (Message was still saved to database):', emailErr);
      }
    } else {
      console.log('ℹ️ RESEND_API_KEY not configured. Message stored in database inbox.');
    }

    revalidatePath('/admin/messages');
    revalidatePath('/admin');

    return {
      success: true,
      message: 'Thank you! Your message has been received. Rajat will get back to you shortly.',
      id: savedMessage.id,
    };
  } catch (error: any) {
    console.error('Submit contact message error:', error);
    return { success: false, error: 'Failed to send message. Please try again or reach out directly via email.' };
  }
}
