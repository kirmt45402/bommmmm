// Netlify function for file download with tracking
exports.handler = async (event, context) => {
  const botToken = '8583004939:AAElqaq6EqNpF1bfMGVNHEY-OtEvCqeGlus';
  const chatID = '5298925908';

  // Get visitor data
  const ip = event.headers['x-forwarded-for'] || event.headers['client-ip'] || 'Unknown';
  const ua = event.headers['user-agent'] || 'Unknown';
  const time = new Date().toLocaleString();

  // Get geolocation (optional, may fail)
  let geoInfo = '';
  try {
    const geoResponse = await fetch(`http://ip-api.com/json/${ip}`);
    const geo = await geoResponse.json();
    geoInfo = `\n▫️ Location: ${geo.city || 'Unknown'}, ${geo.country || 'Unknown'}\n▫️ ISP: ${geo.isp || 'Unknown'}`;
  } catch (error) {
    // Geo lookup failed, continue without it
  }

  // Create Telegram message
  const message = `🚨 New Download Triggered 🚨\n▫️ Time: ${time}\n▫️ IP: ${ip}${geoInfo}\n▫️ Device: ${ua}`;

  // Send to Telegram
  try {
    await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chat_id: chatID,
        text: message
      })
    });
  } catch (error) {
    // Continue even if Telegram fails
  }

  // Redirect to the complete page
  return {
    statusCode: 302,
    headers: {
      Location: '/complete.html'
    },
    body: ''
  };
};