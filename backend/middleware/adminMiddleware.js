export const adminOnly = (req, res, next) => {
  if (req.user && (req.user.role === "admin" || req.user.role === "doctor")) {
    next();
  } else {
    res.status(403).json({ message: "Access denied. Only doctors or admins allowed." });
  }
};