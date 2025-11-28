const jwt = require("jsonwebtoken");

const getToken = async (email, user) => {
  const payload = {
    sub: user._id, // Matches jwt_payload.sub
    email: user.email,
  };

  const token = jwt.sign(payload, "ThisISScretkey", { expiresIn: "1h" });
  return token;
};

module.exports = { getToken };
