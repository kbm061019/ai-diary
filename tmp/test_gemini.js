const { GoogleGenerativeAI } = require("@google/generative-ai");

async function test() {
  const apiKey = "AIzaSyBT1V7LSxT-hafEEnoX8z5luISv_M0UqzU";
  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

  try {
    const result = await model.generateContent("Hi, say hello in one word.");
    const response = await result.response;
    console.log("Success:", response.text());
  } catch (error) {
    console.error("Error details:", error);
    if (error.response) {
      console.error("Response data:", error.response);
    }
  }
}

test();
