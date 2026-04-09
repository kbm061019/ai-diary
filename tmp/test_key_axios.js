const axios = require('axios');

async function testKey() {
  const apiKey = "AIzaSyBT1V7LSxT-hafEEnoX8z5luISv_M0UqzU";
  const model = "gemini-1.5-flash";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
  
  try {
    const response = await axios.post(url, {
      contents: [{ parts: [{ text: "hi" }] }]
    });
    console.log("SUCCESS:", JSON.stringify(response.data, null, 2));
  } catch (error) {
    console.error("ERROR Status:", error.response?.status);
    console.log("ERROR Data:", JSON.stringify(error.response?.data, null, 2));
  }
}

testKey();
