import ProductModel from "../models/productModel.js";
import { v2 as cloudinary } from "cloudinary";

//ADD Product
const addProduct = async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      category,
      subCategory,
      sizes,
      bestSeller,
    } = req.body;

    if (!name || !description || !price || !category || !subCategory || !sizes)
      return res.json({ success: false, message: "All Fields are Required" });

    const image1 = req.files?.image1 && req.files?.image1[0];
    const image2 = req.files?.image2 && req.files?.image2[0];
    const image3 = req.files?.image3 && req.files?.image3[0];
    const image4 = req.files?.image4 && req.files?.image4[0];

    const images = [image1, image2, image3, image4].filter(
      (item) => item !== undefined
    );

    if (images.length === 0)
      return res.json({
        success: false,
        message: "At least one image are required",
      });

    let imagesURL = await Promise.all(
      images.map(async (item) => {
        let result = await cloudinary.uploader.upload(item.path, {
          resource_type: "image",
        });
        return result.secure_url;
      })
    );

    const productData = {
      name,
      description,
      category,
      price: Number(price),
      subCategory,
      bestSeller: bestSeller === "true" ? true : false,
      sizes: JSON.parse(sizes),
      image: imagesURL,
      date: Date.now(),
    };

    const product = new ProductModel(productData);
    await product.save();

    res.json({ success: true, product, message: "Product Add succesfully" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

//List Product
const listProducts = async (req, res) => {
  try {
    const products = await ProductModel.find();
    if (!products)
      return res.status(404).json({ success: false, message: "No Products" });
    res.status(200).json({
      success: true,
      products,
      message: "Products Fetched Successfully!",
    });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

//Remove Product
const removeProduct = async (req, res) => {
  try {
    const product = await ProductModel.findById(req.body.id);
    if (!product) {
      return res.json({ success: false, message: "Product not found" });
    }

    // 🟢 Filter out invalid images
    const validImages = (product.image || []).filter(
      (img) => typeof img === "string" && img.trim() !== ""
    );

    if (validImages.length > 0) {
      await Promise.all(
        validImages.map(async (url) => {
          try {
            // ✅ Extract public_id properly
            const match = url.match(/upload\/(?:v\d+\/)?(.+)\.[a-zA-Z0-9]+$/);
            const publicId = match ? match[1] : null;

            if (publicId) {
              await cloudinary.uploader.destroy(publicId);
              // console.log(`🗑️ Deleted from Cloudinary: ${publicId}`);
            } else {
              console.log("⚠️ Could not extract public_id for:", url);
            }
          } catch (err) {
            console.error("❌ Error deleting image:", err.message);
          }
        })
      );
    } else {
      console.log("ℹ️ No valid images found for this product");
    }

    await ProductModel.findByIdAndDelete(req.body.id);

    res.json({ success: true, message: "✅ Product deleted successfully" });
  } catch (error) {
    console.error("❌ Error removing product:", error.message);
    res.json({ success: false, message: error.message });
  }
};


//Single Product Info
const singleProduct = async (req, res) => {
  try {
    const { productId } = req.body;

    const product = await ProductModel.findById(productId);
    res.json({ success: true, product });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

export {
  addProduct,
  listProducts,
  removeProduct,
  singleProduct,
};
