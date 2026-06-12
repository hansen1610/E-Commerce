const jwt = require("jsonwebtoken");
const User = require("../models/User");

/**
 * Production Auth Middleware
 * Verifies JWT and injects real User object.
 */
exports.protect = async (req, res, next) => {
  try {
    let token;
    if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
      return res.status(401).json({ status: "fail", message: "Login required." });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || "fallback-secret-for-demo-12345");
    const currentUser = await User.findById(decoded.id);

    if (!currentUser) {
      return res.status(401).json({ status: "fail", message: "User no longer exists." });
    }

    req.user = currentUser;
    next();
  } catch (err) {
    return res.status(401).json({ status: "fail", message: "Invalid session." });
  }
};

/**
 * Role-based Authorization
 * @param {...string} roles - Allowed roles (e.g. 'seller', 'admin')
 */
exports.restrictTo = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        status: "fail",
        message: "You do not have permission to perform this action.",
      });
    }
    next();
  };
};
