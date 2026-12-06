const pool = require('../db');

const ecoProductSeed = [
  { id: 101, brand: 'MittiCraft', title: 'Handcrafted Terracotta Kulhad Set (6 pcs)', category: 'Clay & Terracotta', price: 749, offer_price: 599, sizes: 'Set of 6', image: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=900&q=85', description: 'A set of six sun-fired terracotta kulhads shaped and finished by hand by rural potters.', specifications: '100% Biodegradable | Plastic-Free | Handmade by Rural Artisans', seller_id: 1 },
  { id: 102, brand: 'Ghar Mitti', title: 'Earthen Clay Water Matka with Brass Tap (5L)', category: 'Clay & Terracotta', price: 1699, offer_price: 1399, sizes: '5 Litre', image: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=900&q=85', description: 'Unglazed 5-litre earthen matka with a fitted brass tap for naturally cool drinking water.', specifications: 'Food-Safe Clay | Brass Tap | Handcrafted | Plastic-Free', seller_id: 1 },
  { id: 103, brand: 'Kala Earth', title: 'Traditional Black Clay Cooking Handi with Lid', category: 'Clay & Terracotta', price: 1999, offer_price: 1599, sizes: 'Medium, Large', image: 'https://images.unsplash.com/photo-1581783898377-1c85bf937427?auto=format&fit=crop&w=900&q=85', description: 'A naturally porous black clay handi with matching lid for slow, traditional cooking.', specifications: 'Natural Black Clay | Lead-Free Glaze | Handmade Cookware', seller_id: 1 },
  { id: 104, brand: 'MittiCraft', title: 'Terracotta Dahi / Curd Setter Pot', category: 'Clay & Terracotta', price: 899, offer_price: 699, sizes: '1 Litre, 1.5 Litre', image: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=900&q=85', description: 'An unglazed terracotta curd setter that helps cool and set dahi naturally.', specifications: 'Unglazed Terracotta | Food-Safe | Traditional Artisan Craft', seller_id: 1 },
  { id: 105, brand: 'Tawa Mitti', title: 'Unglazed Clay Tawa for Roti', category: 'Clay & Terracotta', price: 1099, offer_price: 849, sizes: '10 Inch, 12 Inch', image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=900&q=85', description: 'A heavy, unglazed clay tawa designed for evenly cooked traditional rotis.', specifications: 'Natural Clay | Gas and Tawa Safe | Chemical-Free', seller_id: 1 },
  { id: 106, brand: 'Kala Green', title: 'Hand-Painted Terracotta Table Planters (Set of 3)', category: 'Clay & Terracotta', price: 1299, offer_price: 999, sizes: 'Set of 3', image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=900&q=85', description: 'Three hand-painted terracotta table planters made in coordinated earthy colours.', specifications: 'Hand-Painted | Biodegradable | Natural Drainage Holes', seller_id: 1 },
  { id: 107, brand: 'KhadiVeda', title: 'Pure Handspun Khadi Cotton Mens Kurta (Off-White)', category: 'Handloom & Natural Fabrics', price: 2199, offer_price: 1699, sizes: 'S, M, L, XL', image: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=900&q=85', description: 'A breathable off-white mens kurta handwoven from pure handspun khadi cotton.', specifications: 'Pure Khadi Cotton | Handspun | Natural Colour | Artisan Made', seller_id: 1 },
  { id: 108, brand: 'EarthWeave', title: 'Organic Hemp & Cotton Everyday Tote Bag', category: 'Handloom & Natural Fabrics', price: 799, offer_price: 599, sizes: 'Medium, Large', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85', description: 'A sturdy everyday tote woven from organically grown hemp and cotton fibres.', specifications: 'Organic Cotton Hemp Blend | Reusable | Plastic-Free', seller_id: 1 },
  { id: 109, brand: 'Prakriti Looms', title: 'Handwoven Kala Cotton Dupatta / Stole', category: 'Handloom & Natural Fabrics', price: 1199, offer_price: 899, sizes: 'Standard', image: 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=900&q=85', description: 'An unbleached kala cotton stole handwoven with a soft, naturally textured finish.', specifications: 'Kala Cotton | Natural Fibre | Handwoven | Low-Impact Dye', seller_id: 1 },
  { id: 110, brand: 'Neel Aangan', title: 'Natural Indigo Dyed Block-Print Cotton Shirt', category: 'Handloom & Natural Fabrics', price: 1899, offer_price: 1499, sizes: 'S, M, L, XL', image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=900&q=85', description: 'Natural indigo block-print shirt made from breathable cotton by small artisan studios.', specifications: 'Natural Indigo | Hand Block-Printed | Plastic-Free Packaging', seller_id: 1 },
  { id: 111, brand: 'Saanjh Home', title: 'Unbleached Mulmul Cotton Bedsheet Set', category: 'Handloom & Natural Fabrics', price: 2499, offer_price: 1999, sizes: 'Double Bed', image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=85', description: 'A soft double-bed bedsheet set in unbleached mulmul cotton with two pillow covers.', specifications: 'Unbleached Mulmul | Natural Cotton | Skin-Safe | 3-Piece Set', seller_id: 1 },
  { id: 112, brand: 'Sabai Sutra', title: 'Handcrafted Sabai Grass & Cotton Table Mats', category: 'Handloom & Natural Fabrics', price: 999, offer_price: 749, sizes: 'Set of 4, Set of 6', image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=85', description: 'Woven sabai grass table mats bordered with leftover natural cotton yarn.', specifications: 'Sabai Grass | Cotton Border | Handwoven | Compostable', seller_id: 1 },
  { id: 113, brand: 'BambooRoot', title: 'Double-Wall Insulated Bamboo Water Bottle (500ml)', category: 'Bamboo & Woodcraft', price: 1499, offer_price: 1199, sizes: '500 ml', image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=85', description: 'A 500 ml double-wall reusable bottle with a responsibly sourced bamboo outer shell.', specifications: '500ml | BPA-Free | Reusable | Renewable Bamboo', seller_id: 1 },
  { id: 114, brand: 'VanUrja', title: 'Charcoal Bristle Bamboo Toothbrushes (Pack of 4)', category: 'Bamboo & Woodcraft', price: 499, offer_price: 349, sizes: 'Pack of 4', image: 'https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?auto=format&fit=crop&w=900&q=85', description: 'Four bamboo toothbrushes with charcoal-infused bristles and compostable handles.', specifications: 'Pack of 4 | Compostable Handle | BPA-Free Bristles', seller_id: 1 },
  { id: 115, brand: 'Neem Saara', title: 'Pure Neem Wood Anti-Static Comb Set', category: 'Bamboo & Woodcraft', price: 599, offer_price: 449, sizes: 'Set of 2', image: 'https://images.unsplash.com/photo-1563178406-4cdc2923acbc?auto=format&fit=crop&w=900&q=85', description: 'Two hand-cut neem wood combs designed to reduce static and gentle hair snagging.', specifications: 'Natural Neem Wood | Hand-Finished | Plastic-Free Set', seller_id: 1 },
  { id: 116, brand: 'BambooRoot', title: 'Handwoven Bamboo Laundry & Storage Basket', category: 'Bamboo & Woodcraft', price: 1799, offer_price: 1399, sizes: 'Large', image: 'https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=900&q=85', description: 'A handwoven bamboo basket for laundry, linens, toys or sustainable storage.', specifications: 'Natural Bamboo | Reinforced Base | Handwoven | Reusable', seller_id: 1 },
  { id: 117, brand: 'KaffiLeaf', title: 'Bamboo Fiber Reusable Coffee Travel Mug', category: 'Bamboo & Woodcraft', price: 899, offer_price: 699, sizes: '350 ml', image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=900&q=85', description: 'A 350 ml reusable bamboo-fibre coffee mug with a leak-resistant natural lid.', specifications: '350ml | BPA-Free | Reusable | Low-Waste Travel Mug', seller_id: 1 },
  { id: 118, brand: 'Vanakara', title: 'Handcrafted Acacia Wood Salad Bowl & Spoons', category: 'Bamboo & Woodcraft', price: 1599, offer_price: 1299, sizes: 'Bowl + 2 Spoons', image: 'https://images.unsplash.com/photo-1528712306091-ed0763094c98?auto=format&fit=crop&w=900&q=85', description: 'Acacia wood salad bowl with two smooth serving spoons, carved and polished by hand.', specifications: 'Natural Acacia | Hand-Carved | Food-Safe Oil Finish', seller_id: 1 },
  { id: 119, brand: 'Nari Nirmal', title: 'Polished Coconut Shell Soup Bowls (Set of 2)', category: 'Zero-Waste & Natural Essentials', price: 699, offer_price: 499, sizes: 'Set of 2', image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85', description: 'Two polished upcycled coconut-shell bowls for soups, desserts and snacks.', specifications: 'Upcycled Coconut Shell | Food-Safe Polish | Handmade', seller_id: 1 },
  { id: 120, brand: 'EarthWeave', title: 'Heavy-Duty Braided Jute Grocery Shopping Bag', category: 'Zero-Waste & Natural Essentials', price: 899, offer_price: 649, sizes: 'Large', image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=900&q=85', description: 'A reinforced braided jute grocery bag for repeated heavy-duty shopping trips.', specifications: '100% Jute | Reinforced Handles | Plastic-Free | Reusable', seller_id: 1 },
  { id: 121, brand: 'ZeroVriksh', title: 'Organic Beeswax Reusable Food Wraps (Assorted Sizes)', category: 'Zero-Waste & Natural Essentials', price: 999, offer_price: 749, sizes: 'Set of 3, Set of 5', image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=85', description: 'Cotton food wraps coated with organic beeswax, resin and jojoba oil for reusable food storage.', specifications: 'Assorted Sizes | Reusable | Compostable | Plastic-Free', seller_id: 1 },
  { id: 122, brand: 'Prakriti Care', title: 'Natural Ridge Gourd (Torai) Body Loofah (Pack of 3)', category: 'Zero-Waste & Natural Essentials', price: 549, offer_price: 399, sizes: 'Pack of 3', image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=900&q=85', description: 'Three fully dried, naturally grown ridge-gourd body loofahs for plastic-free bathing.', specifications: '100% Plant Fibre | Pack of 3 | Compostable | Zero Plastic', seller_id: 1 },
  { id: 123, brand: 'Neem Saara', title: 'Cold-Processed Neem & Tulsi Handmade Bathing Bars', category: 'Zero-Waste & Natural Essentials', price: 649, offer_price: 499, sizes: 'Pack of 3, Pack of 5', image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=900&q=85', description: 'Cold-processed bathing bars enriched with neem, tulsi and skin-friendly plant oils.', specifications: 'Vegan | Cold-Processed | Organic Herbs | Palm-Oil Free', seller_id: 1 },
  { id: 124, brand: 'ZeroVriksh', title: 'Copper Tongue Cleaner & Bamboo Earbuds Zero-Waste Kit', category: 'Zero-Waste & Natural Essentials', price: 599, offer_price: 449, sizes: '2-Piece Kit', image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=900&q=85', description: 'A reusable copper tongue cleaner paired with bamboo-stem earbuds for a low-waste daily kit.', specifications: 'Reusable Copper | Bamboo Stems | Plastic-Free | 2-Piece Kit', seller_id: 1 }
];

// Get All Products (with optional seller filter)
exports.getProducts = async (req, res) => {
  try {
    const sellerId = req.query.seller_id;
    let query = 'SELECT * FROM products ORDER BY id DESC';
    let values = [];

    if (sellerId) {
      query = 'SELECT * FROM products WHERE seller_id = $1 ORDER BY id DESC';
      values = [sellerId];
    }

    const products = await pool.query(query, values);
    if (products.rows.length === 0) {
      const seed = sellerId
        ? ecoProductSeed.filter(product => String(product.seller_id) === String(sellerId))
        : ecoProductSeed;
      return res.json(seed);
    }
    res.json(products.rows);
  } catch (err) {
    console.error("Fetch Error:", err);
    res.status(500).json({ error: err.message });
  }
};

// Add Product
exports.addProduct = async (req, res) => {
  try {
    if (!req.body) {
      return res.status(400).json({ success: false, error: "Request body is missing" });
    }

    const { 
      brand = '', 
      title = '', 
      category = '', 
      price = 0, 
      offer_price = null, 
      sizes = '', 
      description = '', 
      specifications = '', 
      seller_id = 1 
    } = req.body;
    
    // Handle image path from multer upload
    const imagePath = req.file ? `uploads/${req.file.filename}` : (req.body.image_url || '');

    const query = `
      INSERT INTO products 
      (brand, title, category, price, offer_price, sizes, image, description, specifications, seller_id) 
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10) 
      RETURNING *
    `;

    const values = [
      brand, 
      title, 
      category, 
      price, 
      offer_price || null, 
      sizes, 
      imagePath, 
      description, 
      specifications, 
      seller_id
    ];

    const newProduct = await pool.query(query, values);
    res.status(201).json({ success: true, product: newProduct.rows[0] });

  } catch (err) {
    console.error("Database Insert Error:", err);
    res.status(500).json({ success: false, error: err.message });
  }
};

// Update / Edit Product
exports.updateProduct = async (req, res) => {
  try {
    const productId = req.params.id;
    const { 
      brand = '', 
      title = '', 
      category = '', 
      price = 0, 
      offer_price = null, 
      sizes = '', 
      description = '', 
      specifications = '' 
    } = req.body;

    // Check if product exists and get old image
    const existing = await pool.query('SELECT image FROM products WHERE id = $1', [productId]);
    if (existing.rows.length === 0) {
      return res.status(404).json({ success: false, error: "Product not found" });
    }

    // Agar nayi image upload ki hai toh wo use karo, nahi toh purani wali rehne do
    const imagePath = req.file ? `uploads/${req.file.filename}` : existing.rows[0].image;

    const query = `
      UPDATE products 
      SET brand = $1, title = $2, category = $3, price = $4, offer_price = $5, 
          sizes = $6, image = $7, description = $8, specifications = $9
      WHERE id = $10 
      RETURNING *
    `;

    const values = [
      brand, 
      title, 
      category, 
      price, 
      offer_price || null, 
      sizes, 
      imagePath, 
      description, 
      specifications, 
      productId
    ];

    const updatedProduct = await pool.query(query, values);
    res.json({ success: true, product: updatedProduct.rows[0], message: "Product updated successfully!" });

  } catch (err) {
    console.error("Database Update Error:", err);
    res.status(500).json({ success: false, error: err.message });
  }
};

// Delete Product
exports.deleteProduct = async (req, res) => {
  try {
    const productId = req.params.id;
    const deletedProduct = await pool.query('DELETE FROM products WHERE id = $1 RETURNING *', [productId]);

    if (deletedProduct.rows.length === 0) {
      return res.status(404).json({ success: false, error: "Product not found" });
    }

    res.json({ success: true, message: "Product deleted successfully!" });

  } catch (err) {
    console.error("Database Delete Error:", err);
    res.status(500).json({ success: false, error: err.message });
  }
};