export const sendVerificationEmail = ({ name, email, verificationUrl, companyName = "Vertica HealthCare" }) => {
  return `
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Verify Your Email Address</title>
    <style>
      /* Reset and base styles */
      * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
      }

      body {
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
        line-height: 1.6;
        color: #333;
        background-color: #f5f5f5;
        padding: 20px 0;
      }

      /* Email container */
      .email-container {
        max-width: 600px;
        margin: 0 auto;
        background-color: #ffffff;
        border-radius: 8px;
        overflow: hidden;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
      }

      /* Header */
      .header {
        background: linear-gradient(135deg, #059669 0%, #047857 100%);
        padding: 40px 24px;
        text-align: center;
      }

      .header h1 {
        color: #ffffff;
        font-size: 28px;
        font-weight: bold;
        margin-bottom: 8px;
      }

      .header p {
        color: #d1fae5;
        font-size: 16px;
      }

      /* Main content */
      .main-content {
        padding: 40px 24px;
      }

      /* Verification icon */
      .verification-icon {
        text-align: center;
        margin-bottom: 32px;
      }

      .icon-circle {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 80px;
        height: 80px;
        background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
        border-radius: 50%;
        margin-bottom: 20px;
      }

      .icon-circle svg {
        width: 40px;
        height: 40px;
        color: #ffffff;
      }

      /* Greeting */
      .greeting {
        text-align: center;
        margin-bottom: 32px;
      }

      .greeting h2 {
        font-size: 24px;
        font-weight: bold;
        color: #111827;
        margin-bottom: 12px;
      }

      .greeting p {
        color: #6b7280;
        font-size: 16px;
        margin-bottom: 8px;
      }

      .greeting p:last-child {
        margin-bottom: 0;
      }

      .email-highlight {
        color: #059669;
        font-weight: 600;
      }

      /* Verification section */
      .verification-section {
        background-color: #f8fafc;
        border: 2px dashed #cbd5e1;
        border-radius: 12px;
        padding: 30px;
        text-align: center;
        margin-bottom: 32px;
      }

      .verification-section h3 {
        font-size: 20px;
        font-weight: 600;
        color: #111827;
        margin-bottom: 16px;
      }

      .verification-section p {
        color: #64748b;
        font-size: 14px;
        margin-bottom: 24px;
        line-height: 1.5;
      }

      /* Verify button */
      .verify-button {
        display: inline-block;
        background: linear-gradient(135deg, #059669 0%, #047857 100%);
        color: #ffffff;
        text-decoration: none;
        padding: 16px 32px;
        border-radius: 8px;
        font-weight: 600;
        font-size: 16px;
        transition: all 0.3s ease;
        box-shadow: 0 4px 12px rgba(5, 150, 105, 0.3);
      }

      .verify-button:hover {
        transform: translateY(-2px);
        box-shadow: 0 6px 16px rgba(5, 150, 105, 0.4);
        color: #ffffff;
        text-decoration: none;
      }

      /* Alternative link section */
      .alternative-link {
        background-color: #fef3c7;
        border: 1px solid #f59e0b;
        border-radius: 8px;
        padding: 20px;
        margin-bottom: 32px;
      }

      .alternative-link h4 {
        font-size: 16px;
        font-weight: 600;
        color: #92400e;
        margin-bottom: 12px;
      }

      .alternative-link p {
        color: #92400e;
        font-size: 14px;
        margin-bottom: 12px;
      }

      .link-text {
        background-color: #ffffff;
        border: 1px solid #d97706;
        border-radius: 4px;
        padding: 8px 12px;
        font-family: 'Courier New', monospace;
        font-size: 12px;
        color: #059669;
        word-break: break-all;
        line-height: 1.4;
      }

      /* Security notice */
      .security-notice {
        background-color: #eff6ff;
        border: 1px solid #bfdbfe;
        border-radius: 8px;
        padding: 20px;
        margin-bottom: 32px;
      }

      .security-notice h4 {
        display: flex;
        align-items: center;
        font-size: 16px;
        font-weight: 600;
        color: #1e40af;
        margin-bottom: 12px;
      }

      .security-notice h4 svg {
        width: 20px;
        height: 20px;
        margin-right: 8px;
      }

      .security-notice ul {
        list-style: none;
        color: #1e40af;
        font-size: 14px;
        line-height: 1.6;
        margin: 0;
        padding: 0;
      }

      .security-notice li {
        margin-bottom: 8px;
        position: relative;
        padding-left: 20px;
      }

      .security-notice li:last-child {
        margin-bottom: 0;
      }

      .security-notice li:before {
        content: "•";
        position: absolute;
        left: 0;
        color: #3b82f6;
        font-weight: bold;
      }

      /* Footer */
      .footer {
        text-align: center;
        border-top: 1px solid #e5e7eb;
        padding-top: 24px;
      }

      .footer p {
        color: #6b7280;
        font-size: 14px;
        margin-bottom: 8px;
      }

      .footer p:last-child {
        margin-bottom: 0;
      }

      .footer a {
        color: #2563eb;
        text-decoration: none;
      }

      .footer a:hover {
        text-decoration: underline;
      }

      .footer .company-info {
        margin-top: 16px;
        padding-top: 16px;
        border-top: 1px solid #f3f4f6;
        color: #9ca3af;
        font-size: 12px;
      }

      .footer .company-info p {
        margin-bottom: 4px;
      }

      .footer .company-info p:last-child {
        margin-bottom: 0;
      }

      /* Responsive */
      @media (max-width: 640px) {
        body {
          padding: 10px 0;
        }

        .email-container {
          margin: 0 10px;
        }

        .header {
          padding: 30px 16px;
        }

        .header h1 {
          font-size: 24px;
        }

        .main-content {
          padding: 30px 16px;
        }

        .verification-section {
          padding: 20px;
          margin-bottom: 24px;
        }

        .alternative-link {
          margin-bottom: 24px;
        }

        .security-notice {
          margin-bottom: 24px;
        }

        .verification-icon {
          margin-bottom: 24px;
        }

        .greeting {
          margin-bottom: 24px;
        }

        .verify-button {
          padding: 14px 24px;
          font-size: 14px;
        }

        .greeting h2 {
          font-size: 20px;
        }
      }
    </style>
  </head>

  <body>
    <div class="email-container">
      <!-- Header -->
      <div class="header">
        <h1>${companyName}</h1>
        <p>Secure Account Verification</p>
      </div>

      <!-- Main Content -->
      <div class="main-content">
        <!-- Verification Icon -->
        <div class="verification-icon">
          <div class="icon-circle">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </div>

        <!-- Greeting -->
        <div class="greeting">
          <h2>Welcome${name ? `, ${name}` : ''}!</h2>
          <p>Thank you for creating your account with us.</p>
          <p>Please verify your email address: <span class="email-highlight">${email}</span></p>
        </div>

        <!-- Verification Section -->
        <div class="verification-section">
          <h3>Verify Your Email Address</h3>
          <p>
            To complete your account setup and ensure the security of your account,
            please click the button below to verify your email address.
          </p>

          <a href="${verificationUrl}" class="verify-button">
            Verify Email Address
          </a>
        </div>

        <!-- Alternative Link -->
        <div class="alternative-link">
          <h4>Having trouble with the button?</h4>
          <p>Copy and paste the following link into your browser:</p>
          <div class="link-text">${verificationUrl}</div>
        </div>

        <!-- Security Notice -->
        <div class="security-notice">
          <h4>
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            Security Information
          </h4>
          <ul>
            <li>This verification link will expire in 24 hours for security purposes</li>
            <li>If you didn't create this account, you can safely ignore this email</li>
            <li>Never share this verification link with others</li>
            <li>If you have concerns, contact our support team immediately</li>
          </ul>
        </div>

        <!-- Footer -->
        <div class="footer">
          <p>Need help or have questions?</p>
          <p>
            Contact us at <a href="mailto:support@healthcare.com">support@healthcare.com</a>
            or call <a href="tel:+1234567890">(123) 456-7890</a>
          </p>

          <div class="company-info">
            <p>© 2024 ${companyName}. All rights reserved.</p>
            <p>This is an automated message, please do not reply to this email.</p>
          </div>
        </div>
      </div>
    </div>
  </body>
</html>
`;
};