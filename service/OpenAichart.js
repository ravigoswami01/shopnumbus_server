import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

async function getHaiku() {
  const response = await openai.chat.completions.create({
    model: "gpt-4o", 
    messages: [
      { role: "user", content: "write a haiku about AI" },
    ],
  });

  console.log(response.choices[0].message.content);
}

getHaiku();