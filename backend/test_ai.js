fetch("http://127.0.0.1:5000/api/ai/ask-coach", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ question: "How do I type faster?" })
}).then(async r => {
  console.log("Ask Coach Status:", r.status);
  console.log("Body:", await r.text());
}).catch(console.error);

fetch("http://127.0.0.1:5000/api/ai/generate-practice", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ userId: null, length: "medium" })
}).then(async r => {
  console.log("Generate Practice Status:", r.status);
  console.log("Body:", await r.text());
}).catch(console.error);
