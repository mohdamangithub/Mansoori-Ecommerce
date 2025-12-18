import jwt from "jsonwebtoken";

const adminAuth = async (req, res, next) => {
  // const token =  req.cookies && req.cookies.token ? req.cookies.token : null;
  try {
    const { token } = req.headers;
    if (!token)
      return res
        .status(401)
        .json({ success: false, message: "Not Authorized Login Again" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (decoded !== process.env.ADMIN_EMAIL + process.env.ADMIN_PASSWORD)
      return res
        .status(401)
        .json({ success: false, message: "Not Authorized Login Again" });
    next();

  } catch (err) {
    return res.status(401).json({ message: "Invalid or expired token." });
  }
};

export default adminAuth;
