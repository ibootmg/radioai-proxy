export default async function handler(req, res) {
  // CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, apikey');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  try {
    const { idpage, token, endpoint = 'chat', requestBody } = req.body;

    if (!idpage || !token) {
      return res.status(400).json({
        success: false,
        error: 'Missing parameters'
      });
    }

    let url = `https://api.lovable.dev/projects/${idpage}`;
    if (endpoint === 'chat') url += '/chat';
    else if (endpoint === 'presence') url += '/presence';

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: requestBody ? JSON.stringify(requestBody) : undefined
    });

    const text = await response.text();
    let data;
    try { 
      data = JSON.parse(text); 
    } catch { 
      data = { message: text }; 
    }

    return res.status(response.status).json({
      success: response.ok,
      status: response.status,
      data: data
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message
    });
  }
}
