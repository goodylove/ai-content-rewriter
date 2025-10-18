const { openai } = require("../config/openaiConfig");

async function transformText(content, mode) {
  const systemPrompt = `You are an AI assistant that helps with text transformation.
    Depending on the mode, you will either:
    - Summarize the text
    - Rephrase it
    - Simplify it into easier words.`;

  const userPrompt = `Mode: ${mode}. content: ${content}`;

  const completion = await openai.chat.completions.create({
    model: "openai/gpt-4o",
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: userPrompt },
    ],
  });

  return completion.choices[0].message.content;
}

module.exports = { transformText };
