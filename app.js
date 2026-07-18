const express = require("express");

const app = express();
const PORT = 3000;

const SECRET_KEY = "MySuperSecret123";

app.get("/", (req, res) => {
  res.send(`The secret key is: ${SECRET_KEY}`);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
