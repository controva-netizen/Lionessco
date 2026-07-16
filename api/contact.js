export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { name, email, business, website, role, about, success, goals, help, gain } = req.body;

  if (!name || !email || !business || !role || !about) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: 'Contact Form <onboarding@resend.dev>',
        to: [process.env.CONTACT_EMAIL || 'emma@thelionessco.com.au'],
        subject: `New Pre-Consultation Form from ${name}`,
        html: `
          <h2>New Pre-Consultation Submission</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Business:</strong> ${business}</p>
          <p><strong>Website:</strong> ${website || 'N/A'}</p>
          <p><strong>Role:</strong> ${role}</p>
          <br/>
          <h3>Tell me about your business/company?</h3>
          <p>${about}</p>
          <h3>How do you define success?</h3>
          <p>${success || 'N/A'}</p>
          <h3>What are your goals?</h3>
          <p>${goals || 'N/A'}</p>
          <h3>Where can I be of most help?</h3>
          <p>${help || 'N/A'}</p>
          <h3>What do you hope to gain from my expertise?</h3>
          <p>${gain || 'N/A'}</p>
        `,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(400).json({ error: data.message || 'Error sending email' });
    }

    return res.status(200).json({ success: true, data });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}
