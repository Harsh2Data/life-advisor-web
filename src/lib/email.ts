import sgMail from "@sendgrid/mail";

sgMail.setApiKey(process.env.SENDGRID_API_KEY || "");

interface ApplicationEmailData {
  fullName: string;
  mobile: string;
  email?: string;
  address: string;
  qualification: string;
  reason: string;
}

export async function sendConfirmationEmail(data: ApplicationEmailData) {
  if (!data.email || !process.env.SENDGRID_API_KEY) return;

  await sgMail.send({
    to: data.email,
    from: process.env.FROM_EMAIL || "no-reply@lifeadvisorcareers.com",
    subject: "Your Career Guidance Session is Booked!",
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #0ea5e9;">Welcome, ${data.fullName}!</h2>
        <p>Thank you for taking the first step toward a rewarding career as a Life Advisor.</p>
        <p>Our team will contact you within <strong>24 hours</strong> to schedule your personal career guidance session.</p>
        <hr />
        <p style="font-size: 13px; color: #64748b;">Your submitted details:<br/>
          Mobile: ${data.mobile}<br/>
          Qualification: ${data.qualification}
        </p>
        <p style="color: #0ea5e9; font-weight: bold;">Life Advisor Careers Team</p>
      </div>
    `,
  });
}

export async function sendMeetingInvite(data: {
  fullName: string;
  email: string;
  scheduledAt: string;
  meetingLink: string;
}) {
  if (!process.env.SENDGRID_API_KEY) return;

  const date = new Date(data.scheduledAt);
  const formatted = date.toLocaleString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Kolkata",
  });

  await sgMail.send({
    to: data.email,
    from: process.env.FROM_EMAIL || "no-reply@lifeadvisorcareers.com",
    subject: "Your Career Guidance Session is Confirmed!",
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #f8fafc; padding: 20px; border-radius: 16px;">
        <div style="background: white; border-radius: 12px; padding: 32px;">
          <h2 style="color: #0ea5e9; margin-top: 0;">Hi ${data.fullName}!</h2>
          <p style="color: #475569;">Great news — your career guidance session has been scheduled. Please save the details below.</p>

          <div style="background: #f0f9ff; border-left: 4px solid #0ea5e9; border-radius: 8px; padding: 20px; margin: 24px 0;">
            <p style="margin: 0 0 10px; color: #1e293b;"><strong>📅 Date & Time:</strong><br/>${formatted} (IST)</p>
            <p style="margin: 0; color: #1e293b;"><strong>🔗 Meeting Link:</strong><br/>
              <a href="${data.meetingLink}" style="color: #0ea5e9; word-break: break-all;">${data.meetingLink}</a>
            </p>
          </div>

          <a href="${data.meetingLink}" style="display: inline-block; background: #0ea5e9; color: white; padding: 14px 28px; border-radius: 50px; text-decoration: none; font-weight: bold; font-size: 16px; margin-bottom: 24px;">
            Join Meeting
          </a>

          <p style="color: #64748b; font-size: 14px; margin-bottom: 4px;">Please join a few minutes early. If you need to reschedule, reply to this email.</p>
          <p style="color: #0ea5e9; font-weight: bold; margin: 0;">Life Advisor Careers Team</p>
        </div>
      </div>
    `,
  });
}

export async function sendAdminNotification(data: ApplicationEmailData) {
  const adminEmail = process.env.ADMIN_EMAIL;
  if (!adminEmail || !process.env.SENDGRID_API_KEY) return;

  await sgMail.send({
    to: adminEmail,
    from: process.env.FROM_EMAIL || "no-reply@lifeadvisorcareers.com",
    subject: `New Lead: ${data.fullName} – ${data.mobile}`,
    html: `
      <div style="font-family: Arial, sans-serif;">
        <h2>New Application Received</h2>
        <table style="border-collapse: collapse; width: 100%;">
          <tr><td style="padding: 8px; border: 1px solid #e2e8f0;"><strong>Name</strong></td><td style="padding: 8px; border: 1px solid #e2e8f0;">${data.fullName}</td></tr>
          <tr><td style="padding: 8px; border: 1px solid #e2e8f0;"><strong>Mobile</strong></td><td style="padding: 8px; border: 1px solid #e2e8f0;">${data.mobile}</td></tr>
          <tr><td style="padding: 8px; border: 1px solid #e2e8f0;"><strong>Email</strong></td><td style="padding: 8px; border: 1px solid #e2e8f0;">${data.email || "—"}</td></tr>
          <tr><td style="padding: 8px; border: 1px solid #e2e8f0;"><strong>Address</strong></td><td style="padding: 8px; border: 1px solid #e2e8f0;">${data.address}</td></tr>
          <tr><td style="padding: 8px; border: 1px solid #e2e8f0;"><strong>Qualification</strong></td><td style="padding: 8px; border: 1px solid #e2e8f0;">${data.qualification}</td></tr>
          <tr><td style="padding: 8px; border: 1px solid #e2e8f0;"><strong>Reason</strong></td><td style="padding: 8px; border: 1px solid #e2e8f0;">${data.reason}</td></tr>
        </table>
      </div>
    `,
  });
}
