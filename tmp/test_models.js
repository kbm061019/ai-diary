const { GoogleGenerativeAI } = require("@google/generative-ai");

async function listModels() {
  const apiKey = "AIzaSyBT1V7LSxT-hafEEnoX8z5luISv_M0UqzU";
  const genAI = new GoogleGenerativeAI(apiKey);
  
  try {
    // There isn't a direct listModels in the client, usually we use the REST API for that
    // but let's try a different known model name
    const models = ["gemini-pro", "gemini-1.5-flash", "gemini-1.5-pro"];
    for (const modelName of models) {
      try {
        const model = genAI.getGenerativeModel({ model: modelName });
        const result = await model.generateContent("test");
        console.log(`Model ${modelName} works!`);
        return;
      } catch (e) {
        console.log(`Model ${modelName} failed: ${e.message}`);
      }
    }
  } catch (error) {
    console.error("General error:", error);
  }
}

listModels();
