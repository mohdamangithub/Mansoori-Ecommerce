import jwt from "jsonwebtoken";


const authUser = async (req, res, next) => {
  const { token } = req.headers;
  if (!token)
    return res.json({ success: false, message: "Not Authorized Login Again" });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    // const user = await UserModel.findById(decoded.id);
    // if (!user){
    //   return res.json({
    //     success: false,
    //     message: "Not Authorized Login Again",
    //   });}
    // req.user = user;
    req.body.userId = decoded.id
    next();
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

export default authUser;
