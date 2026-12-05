
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({
      success: false,
      message: 'Method not allowed'
    });
  }

  const apiUrl = process.env.QHSE_GOOGLE_API_URL;

  if (!apiUrl) {
    return res.status(500).json({
      success: false,
      message: 'Backend URL belum dikonfigurasi.'
    });
  }

  try {
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8'
      },
      body: JSON.stringify(req.body)
    });

    const result = await response.json();

    return res.status(200).json(result);

  } catch (error) {
    console.error('QHSE API error:', error);

    return res.status(502).json({
      success: false,
      message: 'Tidak dapat menghubungi Google Apps Script.'
    });
  }
}
