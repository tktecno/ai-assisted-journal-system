import axios from "axios";

export const analyzeText = async (text) => {

const prompt = `
Analyze the following journal entry.

Return ONLY JSON in this format:

{
"emotion": "string",
"keywords": ["word","word"],
"summary": "short summary"
}

Journal: ${text}
`;

const response = await axios.post(
  "https://api.groq.com/openai/v1/chat/completions",
  {
    model: "llama-3.1-8b-instant",
    messages: [{ role: "user", content: prompt }]
  },
  {
    headers: {
      Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
      "Content-Type": "application/json"
    }
  }
);

let content = response.data.choices[0].message.content;

// extract JSON safely
const jsonMatch = content.match(/\{[\s\S]*\}/);

if (!jsonMatch) {
  throw new Error("No JSON returned from LLM");
}

return JSON.parse(jsonMatch[0]);
};