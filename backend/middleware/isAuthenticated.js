const jwt = require("jsonwebtoken");

const secretKey=process.env.JWT_SECRET;
module.exports = async function isAuthenticated(req, res, next) {
  const token = req.headers["authorization"]?.split(" ")[1];
  console.log(token)
  jwt.verify(token, secretKey, (err, user) => {
    if (err) {
      return res.status(401).json({
        message: err,
      });
    } else {
      req.user = user;
      next();
    }
  });
};
