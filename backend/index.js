import express from "express";
import cors from "cors";
import { Configuration, OpenAIApi } from "openai";
import fs from "fs";

const app = express();
app.use(cors());
app.use(express.json());

// Load world bible (your JSON file)
let world = JSON.parse(fs.readFileSync("./world.json", "utf-8"));

// AI setup
const configuration = new Configuration({
  apiKey: process.env.OPENAI_API_KEY, // put your API key in an .env file
});
const openai = new OpenAIApi(configuration);

// Route: player input → AI DM response
app.post("/api/ai", async (req, res) => {
  const { playerInput } = req.body;

  const systemPrompt = `
  You are the Dungeon Master for a D&D campaign.
  The world is defined as follows:
  ${JSON.stringify(world, null, 2)}
  Respond in immersive narrative text.
  `;

  const response = await openai.createChatCompletion({
    model: "gpt-4",
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: playerInput }
    ]
  });

  res.json({ dmResponse: response.data.choices[0].message.content });
});

app.listen(5000, () => console.log("Backend running at http://localhost:5000"));
