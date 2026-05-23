fetch("http://localhost:5000/api/auth/register", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ username: "testapp", password: "123" })
}).then(async r => {
   console.log("STATUS:", r.status);
   console.log("HEADERS:", r.headers);
   console.log("BODY:", await r.text());
}).catch(console.error);
