const express = require("express");

function helloResponse(secret) {
  // Say only WHETHER the secret is there. Never send the secret itself.
  return { message: "Hello World from the backend", secretLoaded: Boolean(secret) };
}

const app = express();

app.get("/api/hello", (req, res) => {
  res.json(helloResponse(process.env.API_SECRET));
});

if (require.main === module) {
  app.listen(3000, (error) => {
    if (error) throw error;
    console.log("Backend running on port 3000");
  });
}

module.exports = { app, helloResponse };
