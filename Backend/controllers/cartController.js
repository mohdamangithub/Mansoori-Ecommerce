import UserModel from "../models/userModel.js";
// add products to user cart
const addToCart = async (req, res) => {
  try {
    const { userId, itemId, size } = req.body;

    if (!userId, !itemId || !size) {
      return res.json({ success: false, message: "Missing fields" });
    }

    const user = await UserModel.findById(userId);

    if (!user) {
      return res.json({ success: false, message: "User not found" });
    }

    // Safe cart object
    const cartData = user.cartData || {};

    // Initialize product entry
    cartData[itemId] = cartData[itemId] || {};

    // Update quantity
    cartData[itemId][size] = (cartData[itemId][size] || 0) + 1;

    // Save updated cart
    const updatedUser = await UserModel.findByIdAndUpdate(
      userId,
      { cartData },
      { new: true }
    );

    return res.json({
      success: true,
      message: "Added to cart",
      cartData: updatedUser.cartData,
    });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

// const addToCart = async (req, res) => {
//   try {
//     const { userId, itemId, size } = req.body;
//     const userData = await UserModel.findById(userId);
//     let cartData = await userData.cartData;
//     if (cartData[itemId]) {
//       if (cartData[itemId][size]) {
//         cartData[itemId][size] += 1;
//       } else {
//         cartData[itemId][size] = 1;
//       }
//     } else {
//       cartData[itemId] = {};
//       cartData[itemId][size] = 1;
//     }

//     await UserModel.findByIdAndUpdate(userId, { cartData });
//     return res.json({ success: true, message: "Added to cart", cartData });
//   } catch (error) {
//     return res.json({ success: false, message: error.message });
//   }
// };


// update products to user cart
const updateCart = async (req, res) => {
  try {
    const {userId, itemId, size, quantity } = req.body;

    if (!itemId || !size) {
      return res.json({ success: false, message: "Missing fields" });
    }
    const user = await UserModel.findById(userId);

    if (!user) {
      return res.json({ success: false, message: "User not found" });
    }

    let cartData = user.cartData || {};

    // Create product entry if not exists
    if (!cartData[itemId]) {
      cartData[itemId] = {};
    }

    // If quantity is 0 → remove size
    if (quantity === 0) {
      delete cartData[itemId][size];

      // If product has 0 sizes → remove product
      if (Object.keys(cartData[itemId]).length === 0) {
        delete cartData[itemId];
      }
    } else {
      cartData[itemId][size] = quantity;
    }

    const updatedUser = await UserModel.findByIdAndUpdate(
      userId,
      { cartData },
      { new: true }
    );

    return res.json({
      success: true,
      message: "Cart updated successfully",
      cartData: updatedUser.cartData,
    });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

// const updateCart = async (req, res) => {
//   try {
//     const { userId, itemId, size, quantity } = req.body;
//     const userData = await UserModel.findById(userId);
//     let cartData = await userData.cartData;
//     cartData[itemId][size] = quantity;
//     await UserModel.findByIdAndUpdate(userId, { cartData });
//     return res.json({ success: true, message: "Added to cart", cartData });
//   } catch (error) {
//     return res.json({ success: false, message: error.message });
//   }
// };

// get user cart data
const getUserCart = async (req, res) => {
  try {
    const { userId } = req.body;
    const userData = await UserModel.findById(userId);
    let cartData = await userData.cartData;
    res.json({ success: true, cartData });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

export { addToCart, updateCart, getUserCart };
