async function testKey() {
  const apiKey = "AIzaSyBT1V7LSxT-hafEEnoX8z5luISv_M0UqzU";
  const model = "gemini-1.5-flash";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
  
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: "hi" }] }]
      })
    });
    const data = await response.json();
    if (response.ok) {
      console.log("SUCCESS:", JSON.stringify(data, null, 2));
    } else {
      console.error("ERROR Status:", response.status);
      console.log("ERROR Data:", JSON.stringify(data, null, 2));
    }
  } catch (error) {
    console.error("General Error:", error.message);
  }
}

testKey();
