const jwt = require("jsonwebtoken");
const { env } = require("../../../config/env");

async function login(req, res) {
  const { username, password } = req.body || {};

  if (!username || !password) {
    return res.status(400).json({ error: "username_and_password_required" });
  }

  if (username !== env.demoUser || password !== env.demoPass) {
    return res.status(401).json({ error: "invalid_credentials" });
  }

  // demo user payload
  const token = jwt.sign(
    { sub: username, role: "user" },
    env.jwtSecret,
    { expiresIn: "2h" }
  );

  return res.json({ token, tokenType: "Bearer", expiresIn: 7200 });
}

module.exports = { login };