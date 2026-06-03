const jwt=  require("jsonwebtoken")
const Product=require("../models/Product.js")
const User = require("../models/User.js")

const createSlug = (name) => {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
};

const getUniqueSlug = async (name, productId = null) => {
  const baseSlug = createSlug(name);
  let slug = baseSlug;
  let count = 1;

  while (true) {
    const existingProduct = await Product.findOne({ slug });

    if (!existingProduct || existingProduct._id.toString() === productId?.toString()) {
      return slug;
    }

    slug = `${baseSlug}-${count}`;
    count += 1;
  }
};

const normalizeImages = (images) => {
  if (!images) return [];
  if (Array.isArray(images)) return images;

  return String(images)
    .split(",")
    .map((image) => image.trim())
    .filter(Boolean);
};

const getAdminFromToken = async (req) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return null;
  }
  const token = authHeader.split(" ")[1];
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  const user = await User.findById(decoded.id).select("-password");

  return user?.role === "admin" ? user : null;
};

export const getProducts = async (req, res) => {
  try {
    const { search, category } = req.query;
    const query = { isActive: true };

    if (search) {
      query.name = { $regex: search, $options: "i" };
    }

    if (category) {
      query.category = category;
    }

    const products = await Product.find(query).sort({ createdAt: -1 });
    return res.json(products);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const getProductBySlug = async (req, res) => {
  try {
    const product = await Product.findOne({
      slug: req.params.slug,
      isActive: true
    });

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    return res.json(product);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const createProduct = async (req, res) => {
  try {
    const admin = await getAdminFromToken(req);

    if (!admin) {
      return res.status(403).json({ message: "Admin access required" });
    }

    const { name, description, price, discountPrice, stock, category, images } = req.body;

    if (!name || !description || price === undefined || stock === undefined || !category) {
      return res.status(400).json({ message: "All required product fields must be provided" });
    }

    const product = await Product.create({
      name,
      slug: await getUniqueSlug(name),
      description,
      price,
      discountPrice: discountPrice || null,
      stock,
      category,
      images: normalizeImages(images)
    });

    return res.status(201).json(product);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const admin = await getAdminFromToken(req);

    if (!admin) {
      return res.status(403).json({ message: "Admin access required" });
    }

    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    const { name, description, price, discountPrice, stock, category, images, isActive } = req.body;

    if (name !== undefined) {
      product.name = name;
      product.slug = await getUniqueSlug(name, product._id);
    }

    if (description !== undefined) product.description = description;
    if (price !== undefined) product.price = price;
    if (discountPrice !== undefined) product.discountPrice = discountPrice || null;
    if (stock !== undefined) product.stock = stock;
    if (category !== undefined) product.category = category;
    if (images !== undefined) product.images = normalizeImages(images);
    if (isActive !== undefined) product.isActive = isActive;

    const updatedProduct = await product.save();
    return res.json(updatedProduct);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const admin = await getAdminFromToken(req);

    if (!admin) {
      return res.status(403).json({ message: "Admin access required" });
    }

    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    product.isActive = false;
    await product.save();

    return res.json({ message: "Product deleted successfully" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
