// checkModels.js
import OpenAI from "openai";
const AI = new OpenAI({
  apiKey: 'AIzaSyAhrgtxWx761SUoJIwNLW1X4aPlJYSlLA0',
  baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/",
});

async function listModels() {
  try {
    const models = await AI.models.list();
    console.log("Available models:", models);
  } catch (err) {
    console.error("Error listing models:", err.response?.data || err.message);
  }
}

listModels();
