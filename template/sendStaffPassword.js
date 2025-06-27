import { config } from "dotenv";
config();

export const sendStaffPasswordEmail = ({
  staffName,
  email,
  password,
  companyName = "Vertica HealthCare",
  role = "Staff Member",
  departmentName = "",
  supportEmail = "support@healthcare.com",
  supportPhone = "(123) 456-7890"
}) => {
  return `
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Your Account Credentials - ${companyName}</title>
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
        padding: 40px 0;
      }

      /* Email container */
      .email-container {
        max-width: 600px;
        margin: 0 auto;
        background-color: #ffffff;
        border-radius: 12px;
        overflow: hidden;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
      }

      /* Header */
      .header {
        background: linear-gradient(135deg, #1e40af 0%, #1e3a8a 100%);
        padding: 50px 24px;
        text-align: center;
        position: relative;
      }

      .header h1 {
        color: #ffffff;
        font-size: 28px;
        font-weight: bold;
        margin-bottom: 12px;
      }

      .header p {
        color: #bfdbfe;
        font-size: 16px;
      }

      /* Company logo placeholder */
      .company-logo {
        width: 60px;
        height: 60px;
        background-color: rgba(255, 255, 255, 0.2);
        border-radius: 12px;
        margin: 0 auto 20px;
        display: flex;
        align-items: center;
        justify-content: center;
        backdrop-filter: blur(10px);
        border: 1px solid rgba(255, 255, 255, 0.3);
        font-size: 24px;
        font-weight: bold;
        color: white;
      }

      /* Main content */
      .main-content {
        padding: 50px 24px;
      }

      /* Welcome section */
      .welcome-section {
        text-align: center;
        margin-bottom: 40px;
        padding: 30px;
        background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%);
        border-radius: 12px;
        border: 2px solid #0ea5e9;
      }

      .welcome-section h2 {
        font-size: 24px;
        font-weight: bold;
        color: #111827;
        margin-bottom: 16px;
      }

      .welcome-section p {
        color: #374151;
        font-size: 16px;
        margin-bottom: 12px;
      }

      .role-highlight {
        color: #1e40af;
        font-weight: 600;
        background-color: #dbeafe;
        padding: 4px 12px;
        border-radius: 6px;
        display: inline-block;
      }

      /* Credentials section */
      .credentials-section {
        background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
        border: 2px solid #e2e8f0;
        border-radius: 12px;
        padding: 36px;
        margin-bottom: 40px;
      }

      .credentials-section h3 {
        font-size: 20px;
        font-weight: 600;
        color: #111827;
        margin-bottom: 28px;
        text-align: center;
        background-color: #1e40af;
        color: white;
        padding: 12px;
        border-radius: 8px;
        margin: -20px -20px 28px -20px;
      }

      .credential-item {
        background-color: #ffffff;
        border: 1px solid #d1d5db;
        border-radius: 8px;
        padding: 20px;
        margin-bottom: 20px;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
      }

      .credential-item:last-child {
        margin-bottom: 0;
      }

      .credential-label {
        font-size: 14px;
        font-weight: 600;
        color: #374151;
        margin-bottom: 12px;
        display: block;
        text-transform: uppercase;
        letter-spacing: 0.5px;
      }

      .credential-value {
        font-family: 'Courier New', monospace;
        font-size: 16px;
        color: #1e40af;
        font-weight: 600;
        background-color: #f8fafc;
        padding: 12px 16px;
        border-radius: 6px;
        border: 1px solid #e5e7eb;
        display: block;
        word-break: break-all;
      }

      .password-value {
        background-color: #dcfce7;
        color: #166534;
        border-color: #22c55e;
      }

      /* Login section */
      .login-section {
        text-align: center;
        margin-bottom: 40px;
        background-color: #f9fafb;
        padding: 30px;
        border-radius: 12px;
        border: 1px solid #e5e7eb;
      }

      .login-button {
        display: inline-block;
        background: linear-gradient(135deg, #1e40af 0%, #1e3a8a 100%);
        color: #ffffff;
        text-decoration: none;
        padding: 18px 36px;
        border-radius: 8px;
        font-weight: 600;
        font-size: 16px;
        transition: all 0.3s ease;
        box-shadow: 0 4px 12px rgba(30, 64, 175, 0.3);
        margin-bottom: 20px;
      }

      .login-button:hover {
        transform: translateY(-2px);
        box-shadow: 0 6px 16px rgba(30, 64, 175, 0.4);
        color: #ffffff;
        text-decoration: none;
      }

      .login-url {
        background-color: #f3f4f6;
        border: 1px solid #d1d5db;
        border-radius: 6px;
        padding: 12px 16px;
        font-family: 'Courier New', monospace;
        font-size: 12px;
        color: #1e40af;
        word-break: break-all;
        line-height: 1.4;
        margin-top: 16px;
      }

      /* Important notice */
      .important-notice {
        background-color: #fef2f2;
        border: 2px solid #f87171;
        border-radius: 8px;
        padding: 24px;
        margin-bottom: 40px;
      }

      .important-notice h4 {
        font-size: 16px;
        font-weight: 600;
        color: #dc2626;
        margin-bottom: 16px;
        text-transform: uppercase;
        letter-spacing: 0.5px;
      }

      .important-notice ul {
        list-style: none;
        color: #7f1d1d;
        font-size: 14px;
        line-height: 1.6;
      }

      .important-notice li {
        margin-bottom: 12px;
        position: relative;
        padding-left: 20px;
      }

      .important-notice li:before {
        content: "•";
        position: absolute;
        left: 0;
        font-weight: bold;
        color: #dc2626;
        font-size: 16px;
      }

      /* Instructions */
      .instructions {
        background-color: #f0fdf4;
        border: 2px solid #22c55e;
        border-radius: 8px;
        padding: 24px;
        margin-bottom: 40px;
      }

      .instructions h4 {
        font-size: 16px;
        font-weight: 600;
        color: #166534;
        margin-bottom: 16px;
        text-transform: uppercase;
        letter-spacing: 0.5px;
      }

      .instructions ol {
        color: #166534;
        font-size: 14px;
        line-height: 1.6;
        padding-left: 20px;
      }

      .instructions li {
        margin-bottom: 12px;
      }

      /* Staff info */
      .staff-info {
        background-color: #fefce8;
        border: 2px solid #facc15;
        border-radius: 8px;
        padding: 24px;
        margin-bottom: 40px;
      }

      .staff-info h4 {
        font-size: 16px;
        font-weight: 600;
        color: #a16207;
        margin-bottom: 16px;
        text-transform: uppercase;
        letter-spacing: 0.5px;
      }

      .info-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 16px;
      }

      .info-item {
        background-color: white;
        padding: 16px;
        border-radius: 8px;
        border: 1px solid #fbbf24;
      }

      .info-label {
        font-size: 12px;
        font-weight: 600;
        color: #92400e;
        text-transform: uppercase;
        letter-spacing: 0.5px;
        margin-bottom: 6px;
        display: block;
      }

      .info-value {
        font-size: 14px;
        color: #92400e;
        font-weight: 500;
      }

      /* Footer */
      .footer {
        text-align: center;
        border-top: 1px solid #e5e7eb;
        padding-top: 32px;
        background-color: #f9fafb;
        margin: 0 -24px -50px -24px;
        padding: 32px 24px 24px;
      }

      .footer p {
        color: #6b7280;
        font-size: 14px;
        margin-bottom: 12px;
      }

      .footer a {
        color: #2563eb;
        text-decoration: none;
        font-weight: 600;
      }

      .footer a:hover {
        text-decoration: underline;
      }

      .footer .company-info {
        margin-top: 24px;
        padding-top: 20px;
        border-top: 1px solid #e5e7eb;
        color: #9ca3af;
        font-size: 12px;
      }

      /* Responsive */
      @media (max-width: 640px) {
        body {
          padding: 20px 0;
        }

        .email-container {
          margin: 0 10px;
        }

        .header {
          padding: 40px 16px;
        }

        .header h1 {
          font-size: 24px;
        }

        .main-content {
          padding: 40px 16px;
        }

        .credentials-section {
          padding: 24px;
        }

        .credentials-section h3 {
          margin: -8px -8px 28px -8px;
        }

        .login-section {
          padding: 20px;
        }

        .login-button {
          padding: 16px 28px;
          font-size: 14px;
          display: block;
          width: 100%;
        }

        .welcome-section h2 {
          font-size: 20px;
        }

        .info-grid {
          grid-template-columns: 1fr;
          gap: 20px;
        }

        .important-notice {
          padding: 20px;
        }

        .instructions {
          padding: 20px;
        }

        .staff-info {
          padding: 20px;
        }

        .footer {
          margin: 0 -16px -40px -16px;
          padding: 32px 16px 24px;
        }
      }
    </style>
  </head>
  <body>
    <div class="email-container">
      <!-- Header -->
      <div class="header">
        <h1>${companyName}</h1>
        <p>Staff Account Setup</p>
      </div>

      <!-- Main Content -->
      <div class="main-content">
        <!-- Welcome Section -->
        <div class="welcome-section">
          <h2>Welcome to the Team, ${staffName}!</h2>
          <p>Your staff account has been created and is ready to use.</p>
          <p>Role: <span class="role-highlight">${role}</span>${departmentName ? ` - ${departmentName}` : ''}</p>
        </div>

        <!-- Staff Information -->
        <div class="staff-info">
          <h4>Account Information</h4>
          <div class="info-grid">
            <div class="info-item">
              <span class="info-label">Full Name</span>
              <span class="info-value">${staffName}</span>
            </div>
            <div class="info-item">
              <span class="info-label">Email Address</span>
              <span class="info-value">${email}</span>
            </div>
            <div class="info-item">
              <span class="info-label">Role</span>
              <span class="info-value">${role}</span>
            </div>
            ${departmentName ? `
            <div class="info-item">
              <span class="info-label">Department</span>
              <span class="info-value">${departmentName}</span>
            </div>
            ` : ''}
          </div>
        </div>

        <!-- Credentials Section -->
        <div class="credentials-section">
          <h3>Your Login Credentials</h3>

          <div class="credential-item">
            <span class="credential-label">Email / Username:</span>
            <span class="credential-value">${email}</span>
          </div>

          <div class="credential-item">
            <span class="credential-label">Password:</span>
            <span class="credential-value password-value">${password}</span>
          </div>
        </div>

        <!-- Login Section -->
        <div class="login-section">
          <a href="${process.env.ORIGIN + '/signin'}" class="login-button">
            Access Your Account
          </a>
          <p style="color: #6b7280; font-size: 14px; margin-bottom: 8px;">
            Or copy and paste this URL into your browser:
          </p>
          <div class="login-url">${process.env.ORIGIN + '/signin'}</div>
        </div>

        <!-- Important Security Notice -->
        <div class="important-notice">
          <h4>Security Best Practices</h4>
          <ul>
            <li>Keep your login credentials secure and never share them with anyone</li>
            <li>Always log out when finished using the system, especially on shared devices</li>
            <li>Report any suspicious activity or security concerns immediately</li>
            <li>Use a secure network when accessing your account</li>
            <li>This email contains sensitive information - please handle securely</li>
          </ul>
        </div>

        <!-- Getting Started Instructions -->
        <div class="instructions">
          <h4>Getting Started</h4>
          <ol>
            <li>Click the "Access Your Account" button above or visit the login URL</li>
            <li>Enter your email address and password provided above</li>
            <li>Complete your profile setup if required</li>
            <li>Explore the system features and familiarize yourself with the interface</li>
            <li>Review any company policies and procedures available in the system</li>
            <li>Contact IT support if you need any assistance</li>
          </ol>
        </div>

        <!-- Footer -->
        <div class="footer">
          <p><strong>Need help getting started?</strong></p>
          <p>
            Contact IT Support: <a href="mailto:${supportEmail}">${supportEmail}</a>
            or call <a href="tel:${supportPhone.replace(/[^\d]/g, '')}">${supportPhone}</a>
          </p>

          <div class="company-info">
            <p>© 2024 ${companyName}. All rights reserved.</p>
            <p>This email contains confidential information. Please handle securely.</p>
          </div>
        </div>
      </div>
    </div>
  </body>
</html>
  `;
};