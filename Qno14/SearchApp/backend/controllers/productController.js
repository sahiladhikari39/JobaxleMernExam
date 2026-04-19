import Product from "../models/Product.js";

export const getProducts = async (req, res) => {
  try {
    const search = req.query.search || "";
    const page = parseInt(req.query.page) || 1;
    const limit = 10;

    const products = await Product.find({
      name: { $regex: search, $options: "i" }
    })
      .skip((page - 1) * limit)
      .limit(limit);

    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};