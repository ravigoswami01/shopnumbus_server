import transporter from "../config/nodemonConfig.js";

export const sendPromotionEmail = async (recipientEmail, name) => {
  const mailOptions = {
    from: '"Shopnumbus" <deals@shopnumbus.com>',
    to: recipientEmail,
    subject: "⚡ Flash Sale Alert: Up to 70% Off Electronics | 24 Hours Only",
    text: `Hi there! 

Our biggest flash sale of the year is LIVE! Get up to 70% off on electronics + FREE shipping on orders above ₹499.

🔥 Top Deals:
- Smartphones: Up to 60% off
- Smart Watches: Up to 55% off  
- Headphones: Up to 65% off
- Laptops & Tablets: Up to 50% off

Use code: FLASH70 for extra 10% off
Valid for 24 hours only!

Shop now: https://shopnumbus.com/flash-sale

Happy Shopping!
Team Shopnumbus`,
    html: `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <title>Flash Sale - Up to 70% Off | Shopnumbus</title>
  <!--[if mso]>
  <noscript>
    <xml>
      <o:OfficeDocumentSettings>
        <o:PixelsPerInch>96</o:PixelsPerInch>
      </o:OfficeDocumentSettings>
    </xml>
  </noscript>
  <![endif]-->
  <style>
    /* Reset Styles */
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body, table, td { -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
    table, td { mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
    img { -ms-interpolation-mode: bicubic; border: 0; outline: none; text-decoration: none; }
    
    /* Animations */
    @keyframes flash {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.7; }
    }
    
    @keyframes slideInDown {
      from { transform: translate3d(0, -100%, 0); opacity: 0; }
      to { transform: translate3d(0, 0, 0); opacity: 1; }
    }
    
    .flash-text { animation: flash 2s infinite; }
    .slide-in { animation: slideInDown 0.8s ease-out; }
    
    /* Responsive Styles */
    @media screen and (max-width: 600px) {
      .container { width: 100% !important; max-width: 100% !important; }
      .mobile-padding { padding: 20px 15px !important; }
      .mobile-text { font-size: 14px !important; line-height: 1.4 !important; }
      .mobile-header { font-size: 24px !important; }
      .mobile-cta { font-size: 18px !important; padding: 15px 30px !important; }
      .product-grid { width: 100% !important; display: block !important; }
      .product-item { width: 100% !important; display: block !important; margin-bottom: 15px !important; }
      .timer-item { margin: 5px !important; padding: 8px !important; }
      .hide-mobile { display: none !important; }
    }
    
    /* Dark mode support */
    @media (prefers-color-scheme: dark) {
      .dark-mode-bg { background-color: #1a1a1a !important; }
      .dark-mode-text { color: #ffffff !important; }
    }
  </style>
</head>
<body style="margin: 0; padding: 0; background-color: #f5f7fa; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
  
  <!-- Hidden Preheader -->
  <div style="display: none; font-size: 1px; color: #fefefe; line-height: 1px; max-height: 0; max-width: 0; opacity: 0; overflow: hidden;">
    ⚡ FLASH SALE: Up to 70% off electronics! Limited time offer ending soon. Free shipping included.
  </div>
  
  <!-- Main Wrapper -->
  <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: #f5f7fa;">
    <tr>
      <td align="center" style="padding: 20px 0;">
        
        <!-- Main Container -->
        <table class="container" role="presentation" cellspacing="0" cellpadding="0" border="0" width="600" style="background-color: #ffffff; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); overflow: hidden;">
          
          <!-- Header Section -->
          <tr>
            <td style="background: linear-gradient(135deg, #ff6b35 0%, #f7931e 100%); padding: 30px 20px; text-align: center; position: relative;">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                <tr>
                  <td align="center">
                    <!-- Logo -->
                    <img src="https://via.placeholder.com/180x50/ffffff/000000?text=SHOPNUMBUS" alt="Shopnumbus" width="180" height="50" style="display: block; margin: 0 auto 20px;">
                    
                    <!-- Main Headline -->
                    <h1 class="slide-in" style="margin: 0 0 10px; font-size: 32px; font-weight: 700; color: #ffffff; text-shadow: 0 2px 4px rgba(0,0,0,0.3); letter-spacing: -0.5px;">
                      ⚡ FLASH SALE LIVE!
                    </h1>
                    
                    <p style="margin: 0 0 25px; font-size: 18px; color: rgba(255,255,255,0.95); font-weight: 400;">
                      Up to <strong style="font-size: 22px;">70% OFF</strong> on Electronics
                    </p>
                    
                    <!-- Countdown Timer -->
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin: 0 auto;">
                      <tr>
                        <td style="background: rgba(0,0,0,0.2); border-radius: 8px; padding: 12px 16px; margin: 0 5px; text-align: center; backdrop-filter: blur(10px);">
                          <div style="font-size: 24px; font-weight: 800; color: #ffffff; line-height: 1;">23</div>
                          <div style="font-size: 11px; color: rgba(255,255,255,0.9); text-transform: uppercase; letter-spacing: 1px;">Hours</div>
                        </td>
                        <td style="color: #ffffff; font-size: 20px; padding: 0 8px;">:</td>
                        <td style="background: rgba(0,0,0,0.2); border-radius: 8px; padding: 12px 16px; margin: 0 5px; text-align: center; backdrop-filter: blur(10px);">
                          <div style="font-size: 24px; font-weight: 800; color: #ffffff; line-height: 1;">45</div>
                          <div style="font-size: 11px; color: rgba(255,255,255,0.9); text-transform: uppercase; letter-spacing: 1px;">Mins</div>
                        </td>
                        <td style="color: #ffffff; font-size: 20px; padding: 0 8px;">:</td>
                        <td style="background: rgba(0,0,0,0.2); border-radius: 8px; padding: 12px 16px; margin: 0 5px; text-align: center; backdrop-filter: blur(10px);">
                          <div class="flash-text" style="font-size: 24px; font-weight: 800; color: #ffffff; line-height: 1;">30</div>
                          <div style="font-size: 11px; color: rgba(255,255,255,0.9); text-transform: uppercase; letter-spacing: 1px;">Secs</div>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          
          <!-- Promo Banner -->
          <tr>
            <td style="background: #2c3e50; padding: 15px; text-align: center;">
              <p style="margin: 0; color: #ffffff; font-size: 16px; font-weight: 600;">
                🎯 <span style="color: #f39c12;">FREE SHIPPING</span> on orders above ₹499 | 
                <span style="color: #e74c3c;">Easy Returns</span> within 30 days
              </p>
            </td>
          </tr>
          
          <!-- Product Categories -->
          <tr>
            <td class="mobile-padding" style="padding: 40px 30px;">
              <h2 style="margin: 0 0 30px; font-size: 28px; color: #2c3e50; text-align: center; font-weight: 700;">
                🔥 Hottest Deals Today
              </h2>
              
              <!-- Product Grid -->
              <table class="product-grid" role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                <tr>
                  <!-- Product 1 -->
                  <td class="product-item" width="50%" style="vertical-align: top; padding: 0 10px 20px 0;">
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background: #f8f9fa; border-radius: 12px; border: 1px solid #e9ecef; transition: transform 0.3s ease;">
                      <tr>
                        <td style="padding: 25px 20px; text-align: center;">
                          <div style="background: #ffffff; border-radius: 8px; padding: 15px; margin-bottom: 15px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
                            <img src="https://via.placeholder.com/120x120/007bff/ffffff?text=📱" alt="Smartphones" width="80" height="80" style="display: block; margin: 0 auto;">
                          </div>
                          <h3 style="margin: 0 0 8px; font-size: 18px; color: #2c3e50; font-weight: 600;">Premium Smartphones</h3>
                          <p style="margin: 0 0 10px; color: #e74c3c; font-size: 20px; font-weight: 700;">Up to 60% OFF</p>
                          <p style="margin: 0; font-size: 14px; color: #6c757d;">Starting from ₹8,999</p>
                          <div style="margin-top: 15px;">
                            <span style="background: #28a745; color: white; padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: 600;">Best Seller</span>
                          </div>
                        </td>
                      </tr>
                    </table>
                  </td>
                  
                  <!-- Product 2 -->
                  <td class="product-item" width="50%" style="vertical-align: top; padding: 0 0 20px 10px;">
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background: #f8f9fa; border-radius: 12px; border: 1px solid #e9ecef;">
                      <tr>
                        <td style="padding: 25px 20px; text-align: center;">
                          <div style="background: #ffffff; border-radius: 8px; padding: 15px; margin-bottom: 15px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
                            <img src="https://via.placeholder.com/120x120/28a745/ffffff?text=⌚" alt="Smart Watches" width="80" height="80" style="display: block; margin: 0 auto;">
                          </div>
                          <h3 style="margin: 0 0 8px; font-size: 18px; color: #2c3e50; font-weight: 600;">Smart Watches</h3>
                          <p style="margin: 0 0 10px; color: #e74c3c; font-size: 20px; font-weight: 700;">Up to 55% OFF</p>
                          <p style="margin: 0; font-size: 14px; color: #6c757d;">Starting from ₹1,999</p>
                          <div style="margin-top: 15px;">
                            <span style="background: #dc3545; color: white; padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: 600;">Limited Stock</span>
                          </div>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
                
                <tr>
                  <!-- Product 3 -->
                  <td class="product-item" width="50%" style="vertical-align: top; padding: 0 10px 0 0;">
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background: #f8f9fa; border-radius: 12px; border: 1px solid #e9ecef;">
                      <tr>
                        <td style="padding: 25px 20px; text-align: center;">
                          <div style="background: #ffffff; border-radius: 8px; padding: 15px; margin-bottom: 15px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
                            <img src="https://www.google.com/imgres?q=earbuds&imgurl=https%3A%2F%2Fm.media-amazon.com%2Fimages%2FI%2F51fkoZe-K6L.jpg&imgrefurl=https%3A%2F%2Fwww.amazon.in%2FBluetooth-Microphone-Canceling-Earphones-Headphone%2Fdp%2FB0B92ZFQ6D&docid=DsWTcMGplz7KIM&tbnid=NU2-Nv1a_42IrM&vet=12ahUKEwj4g7_YrdWOAxXiR2wGHcykBaUQM3oECAoQAA..i&w=1600&h=1600&hcb=2&ved=2ahUKEwj4g7_YrdWOAxXiR2wGHcykBaUQM3oECAoQAA🎧" alt="Headphones" width="80" height="80" style="display: block; margin: 0 auto;">
                          </div>
                          <h3 style="margin: 0 0 8px; font-size: 18px; color: #2c3e50; font-weight: 600;">Wireless Headphones</h3>
                          <p style="margin: 0 0 10px; color: #e74c3c; font-size: 20px; font-weight: 700;">Up to 65% OFF</p>
                          <p style="margin: 0; font-size: 14px; color: #6c757d;">Starting from ₹899</p>
                          <div style="margin-top: 15px;">
                            <span style="background: #17a2b8; color: white; padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: 600;">New Arrival</span>
                          </div>
                        </td>
                      </tr>
                    </table>
                  </td>
                  
                  <!-- Product 4 -->
                  <td class="product-item" width="50%" style="vertical-align: top; padding: 0 0 0 10px;">
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background: #f8f9fa; border-radius: 12px; border: 1px solid #e9ecef;">
                      <tr>
                        <td style="padding: 25px 20px; text-align: center;">
                          <div style="background: #ffffff; border-radius: 8px; padding: 15px; margin-bottom: 15px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
                            <img src="https://www.google.com/imgres?q=loptop&imgurl=https%3A%2F%2Fimage.made-in-china.com%2F202f0j00pqRgPawlIErb%2FComputer-Hardware-Intel-Core-I7-Win10-Loptop-15-6-Inch-USB-WiFi-Laptop.webp&imgrefurl=https%3A%2F%2Fcloverindustrial.en.made-in-china.com%2Fproduct%2FqOwTMrDyEnRh%2FChina-Computer-Hardware-Intel-Core-I7-Win10-Loptop-15-6-Inch-USB-WiFi-Laptop.html&docid=ALsNF8uahMtD_M&tbnid=V7gJMy5uf20OiM&vet=12ahUKEwin5PbBrdWOAxVJSGwGHd-AMN8QM3oECBEQAA..i&w=550&h=550&hcb=2&ved=2ahUKEwin5PbBrdWOAxVJSGwGHd-AMN8QM3oECBEQAA💻" alt="Laptops" width="80" height="80" style="display: block; margin: 0 auto;">
                          </div>
                          <h3 style="margin: 0 0 8px; font-size: 18px; color: #2c3e50; font-weight: 600;">Laptops & Tablets</h3>
                          <p style="margin: 0 0 10px; color: #e74c3c; font-size: 20px; font-weight: 700;">Up to 50% OFF</p>
                          <p style="margin: 0; font-size: 14px; color: #6c757d;">Starting from ₹19,999</p>
                          <div style="margin-top: 15px;">
                            <span style="background: #ffc107; color: #212529; padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: 600;">Top Rated</span>
                          </div>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          
          <!-- Coupon Section -->
          <tr>
            <td class="mobile-padding" style="padding: 0 30px 40px;">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 16px; overflow: hidden;">
                <tr>
                  <td style="padding: 35px 30px; text-align: center; position: relative;">
                    <h2 style="margin: 0 0 15px; font-size: 28px; color: #ffffff; font-weight: 700; text-shadow: 0 2px 4px rgba(0,0,0,0.3);">
                      💰 EXTRA SAVINGS
                    </h2>
                    <p style="margin: 0 0 20px; font-size: 18px; color: rgba(255,255,255,0.95);">
                      Get additional <strong>10% OFF</strong> with coupon code
                    </p>
                    <div style="background: #ffffff; display: inline-block; padding: 15px 35px; border-radius: 50px; box-shadow: 0 4px 15px rgba(0,0,0,0.2); margin-bottom: 20px;">
                      <span style="font-size: 24px; font-weight: 800; color: #667eea; letter-spacing: 2px; font-family: 'Courier New', monospace;">FLASH70</span>
                    </div>
                    <p style="margin: 0; font-size: 14px; color: rgba(255,255,255,0.9);">
                      ✅ Valid on all products | ✅ No minimum order value
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          
          <!-- CTA Section -->
          <tr>
            <td style="padding: 30px; text-align: center; background: #f8f9fa;">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin: 0 auto;">
                <tr>
                  <td style="background: linear-gradient(45deg, #ff6b35, #f7931e); border-radius: 50px; box-shadow: 0 8px 25px rgba(255,107,53,0.4);">
                    <a href="https://shopnumbus.com/flash-sale" style="display: block; padding: 18px 45px; color: #ffffff; text-decoration: none; font-size: 20px; font-weight: 700; letter-spacing: 0.5px; text-transform: uppercase;">
                      🛒 Shop Flash Sale Now
                    </a>
                  </td>
                </tr>
              </table>
              <p style="margin: 20px 0 0; font-size: 14px; color: #6c757d;">
                ⏰ Hurry! Sale ends in 24 hours
              </p>
            </td>
          </tr>
          
          <!-- Trust Indicators -->
          <tr>
            <td style="padding: 30px; background: #ffffff; border-top: 1px solid #dee2e6;">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                <tr>
                  <td width="33.33%" style="text-align: center; padding: 0 15px;">
                    <div style="color: #28a745; font-size: 24px; margin-bottom: 8px;">✅</div>
                    <p style="margin: 0; font-size: 14px; color: #2c3e50; font-weight: 600;">Genuine Products</p>
                    <p style="margin: 5px 0 0; font-size: 12px; color: #6c757d;">100% Authentic</p>
                  </td>
                  <td width="33.33%" style="text-align: center; padding: 0 15px;">
                    <div style="color: #007bff; font-size: 24px; margin-bottom: 8px;">🚚</div>
                    <p style="margin: 0; font-size: 14px; color: #2c3e50; font-weight: 600;">Fast Delivery</p>
                    <p style="margin: 5px 0 0; font-size: 12px; color: #6c757d;">Next Day Delivery</p>
                  </td>
                  <td width="33.33%" style="text-align: center; padding: 0 15px;">
                    <div style="color: #dc3545; font-size: 24px; margin-bottom: 8px;">🔒</div>
                    <p style="margin: 0; font-size: 14px; color: #2c3e50; font-weight: 600;">Secure Payment</p>
                    <p style="margin: 5px 0 0; font-size: 12px; color: #6c757d;">256-bit SSL</p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          
          <!-- Customer Review -->
          <tr>
            <td style="padding: 30px; background: #f8f9fa;">
              <div style="background: #ffffff; border-radius: 12px; padding: 25px; border-left: 4px solid #ff6b35; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
                <div style="display: flex; align-items: center; margin-bottom: 15px;">
                  <div style="color: #ffc107; font-size: 18px; margin-right: 8px;">⭐⭐⭐⭐⭐</div>
                  <span style="font-size: 14px; color: #6c757d;">5.0/5</span>
                </div>
                <p style="margin: 0 0 15px; font-size: 16px; color: #2c3e50; line-height: 1.5; font-style: italic;">
                  "Amazing deals! Got the latest iPhone at 40% off during their flash sale. Super fast delivery and excellent packaging. Shopnumbus has become my go-to for electronics!"
                </p>
                <div style="display: flex; align-items: center;">
                  <div style="width: 40px; height: 40px; background: #667eea; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold; margin-right: 12px;">R</div>
                  <div>
                    <p style="margin: 0; font-weight: 600; color: #2c3e50; font-size: 14px;">Rahul Sharma</p>
                    <p style="margin: 2px 0 0; font-size: 12px; color: #6c757d;">Verified Purchase • Mumbai</p>
                  </div>
                </div>
              </div>
            </td>
          </tr>
          
          <!-- Footer -->
          <tr>
            <td style="background: #2c3e50; padding: 40px 30px; color: #ecf0f1;">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                <tr>
                  <td align="center">
                    <!-- Logo -->
                    <img src="https://via.placeholder.com/150x40/ffffff/2c3e50?text=SHOPNUMBUS" alt="Shopnumbus" width="150" height="40" style="display: block; margin: 0 auto 20px;">
                    
                    <p style="margin: 0 0 15px; font-size: 16px; font-weight: 600; color: #f39c12;">India's Trusted Electronics Store</p>
                    
                    <!-- Contact Info -->
                    <p style="margin: 0 0 10px; font-size: 14px;">
                      📍 123 Tech Plaza, Connaught Place, New Delhi - 110001
                    </p>
                    <p style="margin: 0 0 20px; font-size: 14px;">
                      📞 <a href="tel:+911234567890" style="color: #3498db; text-decoration: none;">+91-1234-567-890</a> | 
                      ✉️ <a href="mailto:support@shopnumbus.com" style="color: #3498db; text-decoration: none;">support@shopnumbus.com</a>
                    </p>
                    
                    <!-- Social Icons -->
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin: 0 auto 25px;">
                      <tr>
                        <td style="padding: 0 8px;">
                          <a href="#" style="display: block; width: 40px; height: 40px; background: #3b5998; border-radius: 50%; text-align: center; line-height: 40px; color: white; text-decoration: none; font-size: 18px;">f</a>
                        </td>
                        <td style="padding: 0 8px;">
                          <a href="#" style="display: block; width: 40px; height: 40px; background: #1da1f2; border-radius: 50%; text-align: center; line-height: 40px; color: white; text-decoration: none; font-size: 18px;">t</a>
                        </td>
                        <td style="padding: 0 8px;">
                          <a href="#" style="display: block; width: 40px; height: 40px; background: #e1306c; border-radius: 50%; text-align: center; line-height: 40px; color: white; text-decoration: none; font-size: 18px;">i</a>
                        </td>
                        <td style="padding: 0 8px;">
                          <a href="#" style="display: block; width: 40px; height: 40px; background: #ff0000; border-radius: 50%; text-align: center; line-height: 40px; color: white; text-decoration: none; font-size: 18px;">y</a>
                        </td>
                      </tr>
                    </table>
                    
                    <!-- Footer Links -->
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin: 0 auto 20px;">
                      <tr>
                        <td style="padding: 0 15px; border-right: 1px solid #7f8c8d;">
                          <a href="#" style="color: #bdc3c7; text-decoration: none; font-size: 13px;">Privacy Policy</a>
                        </td>
                        <td style="padding: 0 15px; border-right: 1px solid #7f8c8d;">
                          <a href="#" style="color: #bdc3c7; text-decoration: none; font-size: 13px;">Terms of Service</a>
                        </td>
                        <td style="padding: 0 15px; border-right: 1px solid #7f8c8d;">
                          <a href="#" style="color: #bdc3c7; text-decoration: none; font-size: 13px;">Track Order</a>
                        </td>
                        <td style="padding: 0 15px;">
                          <a href="#" style="color: #bdc3c7; text-decoration: none; font-size: 13px;">Unsubscribe</a>
                        </td>
                      </tr>
                    </table>
                    
                    <div style="border-top: 1px solid #7f8c8d; padding-top: 20px;">
                      <p style="margin: 0; font-size: 12px; color: #95a5a6;">
                        © 2025 Shopnumbus Private Limited. All rights reserved.
                      </p>
                      <p style="margin: 5px 0 0; font-size: 11px; color: #7f8c8d;">
                        This email was sent to {{recipientEmail}}. If you don't want to receive these emails, you can <a href="#" style="color: #7f8c8d;">unsubscribe</a>.
                      </p>
                    </div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
`,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log("Email sent:", info.response);
  } catch (error) {
    console.error("Error sending email:", error);
  }
};

export default sendPromotionEmail;
