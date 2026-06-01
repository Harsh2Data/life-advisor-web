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
