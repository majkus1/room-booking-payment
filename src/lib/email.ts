import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export interface BookingEmailData {
  guestName: string;
  guestEmail: string;
  roomName: string;
  checkIn: string;
  checkOut: string;
  totalPrice: number;
  nights: number;
  paymentUrl?: string;
}

export async function sendPaymentConfirmationEmail(data: BookingEmailData) {
  const { guestName, guestEmail, roomName, checkIn, checkOut, totalPrice, nights } = data;

  const emailHtml = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #ddd; border-radius: 8px; }
        .header { background-color: #4CAF50; padding: 20px; text-align: center; border-bottom: 1px solid #ddd; color: white; }
        .content { padding: 20px; }
        .footer { background-color: #f4f4f4; padding: 10px 20px; text-align: center; border-top: 1px solid #ddd; font-size: 0.9em; color: #777; }
        .success-badge { background-color: #4CAF50; color: white; padding: 10px 20px; border-radius: 25px; display: inline-block; margin: 20px 0; }
        .payment-details { background-color: #f9f9f9; padding: 15px; border-radius: 5px; margin: 20px 0; }
        .highlight { color: #4CAF50; font-weight: bold; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h2>💳 Payment Confirmed - Your Hotel</h2>
        </div>
        <div class="content">
          <p>Hello ${guestName},</p>
          
          <div class="success-badge">
            ✅ PAYMENT COMPLETED SUCCESSFULLY
          </div>
          
          <p>Thank you for your payment! Your booking has been fully confirmed.</p>
          
          <div class="payment-details">
            <h3>Booking Details:</h3>
            <ul>
              <li><strong>Room:</strong> ${roomName}</li>
              <li><strong>Check-in:</strong> ${new Date(checkIn).toLocaleDateString('en-US')}</li>
              <li><strong>Check-out:</strong> ${new Date(checkOut).toLocaleDateString('en-US')}</li>
              <li><strong>Number of nights:</strong> ${nights}</li>
              <li><strong>Amount paid:</strong> <span class="highlight">€${totalPrice.toFixed(2)}</span></li>
            </ul>
          </div>
          
          <h3>What's next?</h3>
          <ul>
            <li>📧 Keep this email as your payment confirmation</li>
            <li>📱 Prepare your ID for check-in</li>
            <li>🕐 Check-in: from 3:00 PM, Check-out: until 11:00 AM</li>
            <li>📞 For questions: +1 555 123 4567</li>
          </ul>
          
          <p>See you at Your Hotel! 🏨</p>
          <p>Best regards,<br/>Your Hotel Team</p>
        </div>
        <div class="footer">
          <p>&copy; ${new Date().getFullYear()} Your Hotel. All rights reserved.</p>
        </div>
      </div>
    </body>
    </html>
  `;

  const result = await resend.emails.send({
        from: 'Your Hotel <onboarding@resend.dev>',
        to: [guestEmail],
        subject: `💳 Payment Confirmed - ${roomName} | Your Hotel`,
    html: emailHtml,
  });

  console.log('Payment confirmation email sent:', result);
  return { success: true, messageId: result.data?.id };
}

export async function sendBookingConfirmationEmail(data: BookingEmailData) {
  try {
    const { guestName, guestEmail, roomName, checkIn, checkOut, totalPrice, nights, paymentUrl } = data;
    
    const emailHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <title>Booking Confirmation - Your Hotel</title>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #1976d2; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
            .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 8px 8px; }
            .booking-details { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; }
            .detail-row { display: flex; justify-content: space-between; margin: 10px 0; padding: 8px 0; border-bottom: 1px solid #eee; }
            .detail-label { font-weight: bold; color: #666; }
            .detail-value { color: #333; }
            .total { font-size: 18px; font-weight: bold; color: #1976d2; border-top: 2px solid #1976d2; padding-top: 10px; }
            .payment-button { 
              background: #1976d2; 
              color: white; 
              padding: 15px 30px; 
              text-decoration: none; 
              border-radius: 8px; 
              display: inline-block; 
              margin: 20px 0;
              font-weight: bold;
            }
            .footer { text-align: center; margin-top: 30px; color: #666; font-size: 14px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>🏨 Your Hotel</h1>
              <h2>Booking Confirmation</h2>
            </div>
            
            <div class="content">
              <p>Dear <strong>${guestName}</strong>,</p>
              
              <p>Thank you for choosing Your Hotel! Your booking has been successfully created.</p>
              
              <div class="booking-details">
                <h3>📋 Booking Details</h3>
                <div class="detail-row">
                  <span class="detail-label">Room:</span>
                  <span class="detail-value">${roomName}</span>
                </div>
                <div class="detail-row">
                  <span class="detail-label">Check-in:</span>
                  <span class="detail-value">${new Date(checkIn).toLocaleDateString('en-US')}</span>
                </div>
                <div class="detail-row">
                  <span class="detail-label">Check-out:</span>
                  <span class="detail-value">${new Date(checkOut).toLocaleDateString('en-US')}</span>
                </div>
                <div class="detail-row">
                  <span class="detail-label">Number of nights:</span>
                  <span class="detail-value">${nights}</span>
                </div>
                <div class="detail-row total">
                  <span class="detail-label">Total amount:</span>
                  <span class="detail-value">€${totalPrice}</span>
                </div>
              </div>
              
              ${paymentUrl ? `
                <div style="text-align: center;">
                  <a href="${paymentUrl}" class="payment-button">
                    💳 Pay Online
                  </a>
                  <p style="font-size: 14px; color: #666;">
                    Click the button above to pay directly through Stripe. This link works on any device and doesn't require your cart.
                  </p>
                </div>
              ` : `
                <div style="background: #fff3cd; padding: 15px; border-radius: 8px; margin: 20px 0;">
                  <p style="margin: 0; color: #856404;">
                    <strong>⏳ Payment:</strong> Booking is pending payment.
                  </p>
                </div>
              `}
              
              <div style="background: #e3f2fd; padding: 15px; border-radius: 8px; margin: 20px 0;">
                <h4 style="margin-top: 0; color: #1976d2;">ℹ️ Important information:</h4>
                <ul style="margin: 0; padding-left: 20px;">
                  <li>Booking is valid for 24 hours</li>
                  <li>Contact us if you have any questions</li>
                  <li>Keep this email as confirmation</li>
                </ul>
              </div>
            </div>
            
            <div class="footer">
              <p>Your Hotel | 123 Main Street, New York, NY 10001</p>
              <p>Email: info@yourhotel.com | Tel: +1 555 123 4567</p>
            </div>
          </div>
        </body>
      </html>
    `;
    
    const result = await resend.emails.send({
      from: 'Your Hotel <onboarding@resend.dev>', // Test domain Resend
      to: [guestEmail],
      subject: `Booking Confirmation - ${roomName} | Your Hotel`,
      html: emailHtml,
    });
    
    console.log('Email sent:', result);
    return { success: true, messageId: result.data?.id };
    
  } catch (error) {
    console.error('Error sending email:', error);
    return { success: false, error: error };
  }
}
