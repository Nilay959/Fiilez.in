const nodemailer = require('nodemailer');

// Setup transporter
// If SMTP_USER and SMTP_PASS are provided in .env, it uses them (e.g. Gmail).
// Otherwise, it creates a mock test account on the fly (Ethereal) which prints a preview link.
const createTransporter = async () => {
  const user = process.env.GMAIL_USER || process.env.SMTP_USER;
  const pass = process.env.GMAIL_APP_PASSWORD || process.env.SMTP_PASS;
  if (user && pass) {
    return {
      transporter: nodemailer.createTransport({
        service: 'gmail',
        auth: { user, pass },
      }),
      sender: user,
      isMock: false,
    };
  }

  if (process.env.NODE_ENV === 'production') {
    throw new Error('SMTP credentials (GMAIL_USER/GMAIL_APP_PASSWORD or SMTP_USER/SMTP_PASS) are not configured.');
  }

  // Development-only mock email (Ethereal)
  const testAccount = await nodemailer.createTestAccount();
  return {
    transporter: nodemailer.createTransport({
      host: 'smtp.ethereal.email',
      port: 587,
      secure: false,
      auth: {
        user: testAccount.user,
        pass: testAccount.pass,
      },
    }),
    sender: testAccount.user,
    isMock: true,
  };
};

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const CATEGORY_LABELS = {
  bug: 'Bug Report',
  feature: 'Feature Suggestion',
  general: 'General Feedback',
};

const sendFeedbackNotificationEmail = async (feedback, screenshotBuffer = null) => {
  try {
    const gmailUser = process.env.GMAIL_USER || process.env.SMTP_USER;
    const toAddress = process.env.FEEDBACK_EMAIL_TO || gmailUser;
    const fromAddress = process.env.FEEDBACK_EMAIL_FROM || gmailUser || 'noreply@fileshare.local';

    if (!toAddress) {
      return { ok: false, error: 'FEEDBACK_EMAIL_TO / GMAIL_USER is not configured' };
    }

    const { transporter } = await createTransporter();
    const categoryLabel = CATEGORY_LABELS[feedback.category] || 'Feedback';
    const subject = `[FileShare ${categoryLabel}] ${feedback.title}`;

    const rows = [
      ['Submission ID', feedback.referenceId],
      ['Category', categoryLabel],
      ['Title', feedback.title],
      ['Description', feedback.description],
      ['User Email', feedback.email || 'Not provided (Guest)'],
      ['Authenticated User ID', feedback.userId ? String(feedback.userId) : 'Guest'],
    ];

    if (feedback.category === 'bug') {
      rows.push(
        ['Severity', feedback.severity || 'Medium'],
        ['Trying To Do', feedback.tryingToDo || '—'],
        ['Reproduction Steps', feedback.reproductionSteps || '—'],
        ['Expected Behaviour', feedback.expectedBehaviour || '—'],
        ['Actual Behaviour', feedback.actualBehaviour || '—']
      );
    } else if (feedback.category === 'feature') {
      rows.push(
        ['Problem Solved', feedback.featureProblem || '—'],
        ['Use Case / Example', feedback.featureUseCase || '—']
      );
    }

    rows.push(
      ['Browser', feedback.browserInfo || '—'],
      ['Operating System', feedback.operatingSystem || '—'],
      ['Screen', feedback.screenDimensions || '—'],
      ['Route', feedback.currentRoute || '—'],
      ['App Version', feedback.appVersion || '—'],
      ['Screenshot Ref', feedback.screenshotReference || 'None'],
      ['Submitted At', new Date(feedback.createdAt || Date.now()).toISOString()]
    );

    const htmlRows = rows
      .map(
        ([k, v]) => `
          <tr>
            <td style="padding:8px 12px;border-bottom:1px solid #262626;color:#A0A0A0;font-weight:600;width:190px;vertical-align:top;">${escapeHtml(k)}</td>
            <td style="padding:8px 12px;border-bottom:1px solid #262626;color:#FFFFFF;white-space:pre-wrap;word-break:break-word;">${escapeHtml(v)}</td>
          </tr>`
      )
      .join('');

    const html = `
      <div style="background:#090909;color:#FFFFFF;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;padding:24px;">
        <div style="max-width:680px;margin:0 auto;background:#151515;border:1px solid #303030;border-radius:12px;overflow:hidden;">
          <div style="padding:18px 22px;border-bottom:1px solid #303030;background:#1A1A1A;">
            <span style="display:inline-block;padding:3px 10px;border-radius:999px;background:#FF8500;color:#090909;font-size:12px;font-weight:700;margin-bottom:8px;">
              ${escapeHtml(categoryLabel.toUpperCase())}
            </span>
            <h2 style="margin:4px 0 0;font-size:18px;color:#FFFFFF;">${escapeHtml(feedback.title)}</h2>
          </div>
          <table style="width:100%;border-collapse:collapse;font-size:13.5px;">
            ${htmlRows}
          </table>
        </div>
      </div>
    `;

    const mailOptions = {
      from: `"FileShare Feedback" <${fromAddress}>`,
      to: toAddress,
      subject,
      text: rows.map(([k, v]) => `${k}: ${v}`).join('\n'),
      html,
    };

    if (feedback.email) {
      mailOptions.replyTo = feedback.email;
    }

    if (screenshotBuffer && feedback.screenshotMimeType) {
      const ext = feedback.screenshotMimeType.split('/')[1] || 'png';
      mailOptions.attachments = [
        {
          filename: `${feedback.referenceId}-screenshot.${ext}`,
          content: screenshotBuffer,
          contentType: feedback.screenshotMimeType,
        },
      ];
    }

    const info = await transporter.sendMail(mailOptions);
    return { ok: true, messageId: info.messageId || '' };
  } catch (error) {
    console.error('[Feedback Email] Failed to send:', error.message);
    return { ok: false, error: error.message || 'Email delivery failed' };
  }
};

const sendOtpEmail = async (toEmail, otp, { purpose = 'registration' } = {}) => {
  try {
    const { transporter, sender } = await createTransporter();
    const fromAddress =
      process.env.EMAIL_FROM ||
      process.env.FEEDBACK_EMAIL_FROM ||
      sender;

    const actionTitle =
      purpose === 'password_reset'
        ? 'Password Reset Verification'
        : purpose === 'email_change'
        ? 'Confirm Your New Email Address'
        : 'Verify Your FileShare Account';

    const subject =
      purpose === 'password_reset'
        ? 'FileShare Password Reset Code'
        : purpose === 'email_change'
        ? 'FileShare Email Change Verification Code'
        : 'Your FileShare Verification Code';

    const html = `
      <div style="background:#090909;color:#FFFFFF;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;padding:24px;">
        <div style="max-width:520px;margin:0 auto;background:#151515;border:1px solid #303030;border-radius:12px;overflow:hidden;">
          <div style="padding:20px 24px;border-bottom:1px solid #262626;background:#1A1A1A;">
            <span style="display:inline-block;padding:3px 10px;border-radius:999px;background:#FF8500;color:#090909;font-size:11px;font-weight:700;letter-spacing:0.04em;">FILESHARE</span>
            <h2 style="margin:10px 0 0;font-size:18px;font-weight:600;color:#FFFFFF;">${escapeHtml(actionTitle)}</h2>
          </div>
          <div style="padding:24px;">
            <p style="margin:0 0 16px;font-size:14px;line-height:1.5;color:#D4D4D4;">
              Use the 6-digit verification code below to complete your verification. This code expires in <strong>10 minutes</strong>.
            </p>
            <div style="margin:20px 0;padding:16px;border-radius:10px;background:#0D0D0D;border:1px solid #303030;text-align:center;">
              <span style="font-family:'JetBrains Mono',ui-monospace,SFMono-Regular,Menlo,monospace;font-size:30px;font-weight:700;letter-spacing:8px;color:#FF8500;">${escapeHtml(otp)}</span>
            </div>
            <p style="margin:0 0 10px;font-size:12.5px;line-height:1.5;color:#A0A0A0;">
              For your security, never share this code with anyone. FileShare support will never ask for your verification code.
            </p>
            <p style="margin:0;font-size:12.5px;line-height:1.5;color:#737373;">
              If you did not request this code, you can safely ignore this email.
            </p>
          </div>
        </div>
      </div>
    `.trim();

    await transporter.sendMail({
      from: `"FileShare" <${fromAddress}>`,
      to: toEmail,
      subject,
      text: `Your FileShare verification code is: ${otp}. It expires in 10 minutes. Never share this code with anyone. If you did not request this, you can safely ignore this email.`,
      html,
    });

    return { ok: true };
  } catch (error) {
    console.error(`[OTP Email] Delivery failed (purpose=${purpose}):`, error?.code || error?.message || 'Unknown error');
    return { ok: false, error: error?.message || 'Email delivery failed' };
  }
};

module.exports = { sendOtpEmail, sendFeedbackNotificationEmail };
