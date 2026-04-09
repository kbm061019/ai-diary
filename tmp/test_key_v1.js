async function testKey() {
  const apiKey = "AIzaSyBT1V7LSxT-hafEEnoX8z5luISv_M0UqzU";
  const model = "gemini-1.5-flash"; // Or use the one from the user
  const url = `https://generativelanguage.googleapis.com/v1/models/${model}:generateContent?key=${apiKey}`;
  
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: "hi" }] }]
      })
    });
    const data = await response.json();
    console.log("Status:", response.status);
    console.log("Data:", JSON.stringify(data, null, 2));
  } catch (error) {
    console.error("General Error:", error.message);
  }
}

testKey();
