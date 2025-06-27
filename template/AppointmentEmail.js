export const sendAppointmentEmail = ({ patient, doctor, date, shift, type, status }) => {
  return `
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Appointment Status Update</title>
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
        background-color: #059669;
        padding: 32px 24px;
        text-align: center;
      }

      .header h1 {
        color: #ffffff;
        font-size: 24px;
        font-weight: bold;
        margin-bottom: 8px;
      }

      .header p {
        color: #d1fae5;
        font-size: 14px;
      }

      /* Main content */
      .main-content {
        padding: 32px 24px;
      }

      /* Status badges */
      .status-badge {
        display: inline-flex;
        align-items: center;
        padding: 8px 16px;
        border-radius: 20px;
        font-size: 14px;
        font-weight: 600;
        text-align: center;
      }

      .status-confirmed {
        background-color: #dcfce7;
        color: #166534;
      }

      .status-pending {
        background-color: #fef3c7;
        color: #92400e;
      }

      .status-cancelled {
        background-color: #fee2e2;
        color: #991b1b;
      }

      .status-container {
        text-align: center;
        margin-bottom: 32px;
      }

      .status-icon {
        width: 16px;
        height: 16px;
        margin-right: 8px;
        vertical-align: middle;
      }

      /* Greeting */
      .greeting {
        margin-bottom: 32px;
      }

      .greeting h2 {
        font-size: 24px;
        font-weight: bold;
        color: #111827;
        margin-bottom: 8px;
      }

      .greeting p {
        color: #6b7280;
        font-size: 16px;
      }

      /* Appointment details card */
      .details-card {
        background-color: #f9fafb;
        border-radius: 8px;
        padding: 24px;
        margin-bottom: 32px;
      }

      .details-card h3 {
        font-size: 18px;
        font-weight: 600;
        color: #111827;
        margin-bottom: 20px;
      }

      .detail-item {
        display: flex;
        align-items: center;
        margin-bottom: 16px;
      }

      .detail-item:last-child {
        margin-bottom: 0;
      }

      .detail-icon {
        width: 20px;
        height: 20px;
        color: #9ca3af;
        margin-right: 12px;
        flex-shrink: 0;
      }

      .detail-content {
        display: flex;
        flex-direction: column;
      }

      .detail-label {
        font-size: 14px;
        color: #6b7280;
        margin-bottom: 2px;
      }

      .detail-value {
        font-weight: 500;
        color: #111827;
        font-size: 14px;
      }

      /* Status messages */
      .status-message {
        border-radius: 8px;
        padding: 16px;
        margin-bottom: 32px;
        font-size: 14px;
        line-height: 1.5;
      }

      .status-message-confirmed {
        background-color: #f0fdf4;
        border: 1px solid #bbf7d0;
        color: #166534;
      }

      .status-message-pending {
        background-color: #fffbeb;
        border: 1px solid #fed7aa;
        color: #92400e;
      }

      .status-message-cancelled {
        background-color: #fef2f2;
        border: 1px solid #fecaca;
        color: #991b1b;
      }

      /* Additional information */
      .additional-info {
        background-color: #eff6ff;
        border: 1px solid #bfdbfe;
        border-radius: 8px;
        padding: 16px;
        margin-bottom: 32px;
      }

      .additional-info h4 {
        font-weight: 600;
        color: #1e40af;
        margin-bottom: 12px;
        font-size: 14px;
      }

      .additional-info ul {
        list-style: none;
        color: #1e40af;
        font-size: 14px;
        margin: 0;
        padding: 0;
      }

      .additional-info li {
        margin-bottom: 8px;
        line-height: 1.4;
      }

      .additional-info li:last-child {
        margin-bottom: 0;
      }

      /* Contact information */
      .contact-info {
        text-align: center;
        padding-top: 24px;
        border-top: 1px solid #e5e7eb;
      }

      .contact-info p {
        margin-bottom: 8px;
        font-size: 14px;
      }

      .contact-info p:last-child {
        margin-bottom: 0;
      }

      .contact-info .contact-label {
        color: #6b7280;
        margin-bottom: 12px;
      }

      .contact-info .contact-value {
        color: #111827;
        font-weight: 500;
      }

      .contact-info a {
        color: #2563eb;
        text-decoration: none;
      }

      .contact-info a:hover {
        text-decoration: underline;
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
          padding: 24px 16px;
        }

        .main-content {
          padding: 24px 16px;
        }

        .details-card {
          padding: 16px;
        }

        .greeting {
          margin-bottom: 24px;
        }

        .status-container {
          margin-bottom: 24px;
        }

        .details-card {
          margin-bottom: 24px;
        }

        .status-message {
          margin-bottom: 24px;
        }

        .additional-info {
          margin-bottom: 24px;
        }
      }
    </style>
  </head>

  <body>
    <div class="email-container">
      <!-- Header -->
      <div class="header">
        <h1>Vertica HealthCare</h1>
        <p>Your health is important to us</p>
      </div>

      <!-- Main Content -->
      <div class="main-content">
        <!-- Status Badge -->
        <div class="status-container">
          ${status === "Approved"
            ? `
            <span class="status-badge status-confirmed">
              <svg class="status-icon" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
              </svg>
              Appointment Confirmed
            </span>
          `
            : status === "Pending"
            ? `
            <span class="status-badge status-pending">
              <svg class="status-icon" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clip-rule="evenodd"></path>
              </svg>
              Appointment Pending
            </span>
          `
            : `
            <span class="status-badge status-cancelled">
              <svg class="status-icon" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm2.121-10.121a1 1 0 00-1.414 0L10 8.586 8.293 6.879a1 1 0 00-1.414 1.414L8.586 10l-1.707 1.707a1 1 0 001.414 1.414L10 11.414l1.707 1.707a1 1 0 001.414-1.414L11.414 10l1.707-1.707a1 1 0 000-1.414z" clip-rule="evenodd"></path>
              </svg>
              Appointment Cancelled
            </span>
          `
          }
        </div>

        <!-- Greeting -->
        <div class="greeting">
          <h2>Hello, ${patient}!</h2>
          <p>We're writing to update you about your upcoming appointment.</p>
        </div>

        <!-- Appointment Details Card -->
        <div class="details-card">
          <h3>Appointment Details</h3>

          <div class="detail-item">
            <svg class="detail-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              ></path>
            </svg>
            <div class="detail-content">
              <span class="detail-label">Doctor:</span>
              <span class="detail-value">${doctor}</span>
            </div>
          </div>

          <div class="detail-item">
            <svg class="detail-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              ></path>
            </svg>
            <div class="detail-content">
              <span class="detail-label">Date:</span>
              <span class="detail-value">${date}</span>
            </div>
          </div>

          <div class="detail-item">
            <svg class="detail-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            <div class="detail-content">
              <span class="detail-label">Shift:</span>
              <span class="detail-value">${shift}</span>
            </div>
          </div>

          <div class="detail-item">
            <svg class="detail-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
              ></path>
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
            </svg>
            <div class="detail-content">
              <span class="detail-label">Location:</span>
              <span class="detail-value">New Market, Purwa Tulsipur, Balrampur, UP</span>
            </div>
          </div>

          <div class="detail-item">
            <svg class="detail-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              ></path>
            </svg>
            <div class="detail-content">
              <span class="detail-label">Type:</span>
              <span class="detail-value">${type}</span>
            </div>
          </div>
        </div>

        <!-- Status Messages -->
        ${status === "Approved"
          ? `
          <div class="status-message status-message-confirmed">
            <strong>✅ Good news!</strong> Your appointment has been confirmed. Please arrive 15 minutes early for check-in.
          </div>
        `
          : status === "Pending"
          ? `
          <div class="status-message status-message-pending">
            <strong>⌛ Please wait!</strong> Your appointment has been booked. We will send you a confirmation email shortly.
          </div>
        `
          : `
          <div class="status-message status-message-cancelled">
            <strong>❌ Appointment Cancelled!</strong> Your appointment has been cancelled. Please reschedule at your convenience.
          </div>
        `
        }

        <!-- Additional Information (only for confirmed appointments) -->
        ${status === "Approved"
          ? `
          <div class="additional-info">
            <h4>Important Reminders:</h4>
            <ul>
              <li>• Please bring a valid ID and insurance card</li>
              <li>• Arrive 15 minutes before your appointment time</li>
              <li>• Bring any relevant medical records or test results</li>
              <li>• Wear a mask and maintain social distancing</li>
            </ul>
          </div>
        `
          : ""
        }

        <!-- Contact Information -->
        <div class="contact-info">
          <p class="contact-label">Need to reschedule or have questions?</p>
          <p class="contact-value">
            Call us at <a href="tel:+1234567890">(123) 456-7890</a>
          </p>
          <p class="contact-value">
            Email: <a href="mailto:appointments@healthcare.com">appointments@healthcare.com</a>
          </p>
        </div>
      </div>
    </div>
  </body>
</html>
  `;
};