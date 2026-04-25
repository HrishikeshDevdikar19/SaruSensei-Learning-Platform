async function test() {
  try {
    const res = await fetch('http://localhost:5000/api/tutor/onboard', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        topic: "React",
        reason: "fun",
        confidence: 3
      })
    });
    const data = await res.json();
    console.log("Status:", res.status);
    console.log("Success:", data);
  } catch (err) {
    console.error("Error:", err);
  }
}

test();
