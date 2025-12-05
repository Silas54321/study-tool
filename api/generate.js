export default async function handler(req, res) {
  const { topic } = req.query;

  // Replace YOUR_OPENAI_KEY below
  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "Write an essay using the user's preset structure (which will be provided later)."
        },
        {
          role: "user",
          content: `Write an essay about: ${topic}.`
        }
      ]
    })
  });

  const data = await response.json();
  res.status(200).json({ essay: data.choices[0].message.content });
}
