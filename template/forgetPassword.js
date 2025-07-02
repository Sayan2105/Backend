export const forgetPasswordTemplate = ({ email, name, url }) => {
    return `
      <!DOCTYPE html>
      <html lang="en">
      <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Reset Your Password - Vertica Healthcare</title>
          <style>
              * {
                  margin: 0;
                  padding: 0;
                  box-sizing: border-box;
              }

              body {
                  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                  line-height: 1.6;
                  color: #333;
                  background-color: #f8f9fa;
              }

              .email-container {
                  max-width: 600px;
                  margin: 0 auto;
                  background-color: #ffffff;
                  border-radius: 12px;
                  overflow: hidden;
                  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
              }

              .header {
                  background: linear-gradient(135deg, #2c5aa0 0%, #1e3a8a 100%);
                  color: white;
                  padding: 40px 30px;
                  text-align: center;
                  position: relative;
              }

              .header::before {
                  content: '';
                  position: absolute;
                  top: 0;
                  left: 0;
                  right: 0;
                  bottom: 0;
                  background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M 10 0 L 0 0 0 10" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="0.5"/></pattern></defs><rect width="100" height="100" fill="url(%23grid)"/></svg>');
                  opacity: 0.3;
              }

              .logo {
                  position: relative;
                  z-index: 1;
              }

              .logo h1 {
                  font-size: 28px;
                  font-weight: 700;
                  margin-bottom: 8px;
                  letter-spacing: -0.5px;
              }

              .logo p {
                  font-size: 14px;
                  opacity: 0.9;
                  font-weight: 400;
              }

              .content {
                  padding: 40px 30px;
              }

              .icon-container {
                  text-align: center;
                  margin-bottom: 30px;
              }

              .icon-container img {
                  width: 100px;
                  height: 100px;
                  object-fit: cover;
                  border-radius: 100%;
              }

              .lock-icon {
                  width: 60px;
                  height: 60px;
                  background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
                  border-radius: 50%;
                  display: inline-flex;
                  align-items: center;
                  justify-content: center;
                  margin-bottom: 20px;
              }

              .lock-icon svg {
                  width: 24px;
                  height: 24px;
                  fill: white;
              }

              .greeting {
                  font-size: 18px;
                  font-weight: 600;
                  color: #1f2937;
                  margin-bottom: 20px;
              }

              .message {
                  font-size: 16px;
                  color: #4b5563;
                  margin-bottom: 30px;
                  line-height: 1.7;
              }

              .reset-button {
                  display: inline-block;
                  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
                  color: white;
                  text-decoration: none;
                  padding: 16px 32px;
                  border-radius: 8px;
                  font-size: 16px;
                  font-weight: 600;
                  text-align: center;
                  transition: all 0.3s ease;
                  box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3);
                  margin-bottom: 30px;
              }

              .reset-button:hover {
                  transform: translateY(-2px);
                  box-shadow: 0 6px 16px rgba(16, 185, 129, 0.4);
              }

              .button-container {
                  text-align: center;
                  margin: 30px 0;
              }

              .alternative-text {
                  font-size: 14px;
                  color: #6b7280;
                  margin-bottom: 10px;
              }

              .url-text {
                  font-size: 12px;
                  color: #9ca3af;
                  word-break: break-all;
                  background-color: #f3f4f6;
                  padding: 12px;
                  border-radius: 6px;
                  border-left: 4px solid #2c5aa0;
                  margin-bottom: 30px;
              }

              .security-notice {
                  background-color: #fef3c7;
                  border: 1px solid #fbbf24;
                  border-radius: 8px;
                  padding: 16px;
                  margin-bottom: 30px;
              }

              .security-notice h3 {
                  color: #92400e;
                  font-size: 14px;
                  font-weight: 600;
                  margin-bottom: 8px;
              }

              .security-notice p {
                  color: #b45309;
                  font-size: 13px;
                  line-height: 1.5;
              }

              .footer {
                  background-color: #f9fafb;
                  padding: 30px;
                  text-align: center;
                  border-top: 1px solid #e5e7eb;
              }

              .footer p {
                  color: #6b7280;
                  font-size: 13px;
                  margin-bottom: 10px;
              }

              .footer .company-info {
                  color: #9ca3af;
                  font-size: 12px;
              }

              .divider {
                  height: 1px;
                  background: linear-gradient(90deg, transparent, #e5e7eb, transparent);
                  margin: 30px 0;
              }

              @media (max-width: 600px) {
                  .email-container {
                      margin: 10px;
                      border-radius: 8px;
                  }

                  .header {
                      padding: 30px 20px;
                  }

                  .content {
                      padding: 30px 20px;
                  }

                  .footer {
                      padding: 20px;
                  }

                  .logo h1 {
                      font-size: 24px;
                  }

                  .reset-button {
                      padding: 14px 28px;
                      font-size: 15px;
                  }
              }
          </style>
      </head>
      <body>
          <div class="email-container">
              <div class="header">
                      <h1>Vertica Healthcare</h1>
                      <p>Your Health, Our Priority</p>
              </div>

              <div class="content">
                  <div class="icon-container">
                      <img src="https://tvshospital.tvsvpsserver.in/logo.png" alt="Vertica Healthcare Logo">
                  </div>

                  <div class="greeting">
                      Hello ${name || 'Valued Patient'},
                  </div>

                  <div class="message">
                      We received a request to reset the password for your Vertica Healthcare account associated with <strong>${email}</strong>.
                      <br><br>
                      If you made this request, please click the button below to reset your password. This link will expire in 25 minutes for your security.
                  </div>

                  <div class="button-container">
                      <a href="${url}" class="reset-button">Reset My Password</a>
                  </div>

                  <div class="alternative-text">
                      If the button doesn't work, you can copy and paste this link into your browser:
                  </div>

                  <div class="url-text">
                      ${url}
                  </div>

                  <div class="security-notice">
                      <h3>🔒 Security Notice</h3>
                      <p>
                          If you didn't request this password reset, please ignore this email. Your account remains secure and no changes have been made.
                          For additional security concerns, please contact our support team immediately.
                      </p>
                  </div>

                  <div class="divider"></div>

                  <div class="message">
                      Need help? Our support team is available 24/7 to assist you with any questions about your account or our healthcare services.
                  </div>
              </div>

              <div class="footer">
                  <p><strong>Vertica Healthcare</strong></p>
                  <p>Providing exceptional healthcare solutions with cutting-edge technology</p>
                  <div class="company-info">
                      <p>This email was sent from a notification-only address. Please do not reply to this email.</p>
                      <p>© 2024 Vertica Healthcare. All rights reserved.</p>
                  </div>
              </div>
          </div>
      </body>
      </html>
    `;
};