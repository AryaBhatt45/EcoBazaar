const pool = require('./db');

const ecoProducts = [
  ['MittiCraft', 'Handcrafted Terracotta Kulhad Set (6 pcs)', 'Clay & Terracotta', 749, 599, 'Set of 6', 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=900&q=85', 'A set of six sun-fired terracotta kulhads shaped and finished by hand by rural potters.', '100% Biodegradable | Plastic-Free | Handmade by Rural Artisans', 1],
  ['Ghar Mitti', 'Earthen Clay Water Matka with Brass Tap (5L)', 'Clay & Terracotta', 1699, 1399, '5 Litre', 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=900&q=85', 'Unglazed 5-litre earthen matka with a fitted brass tap for naturally cool drinking water.', 'Food-Safe Clay | Brass Tap | Handcrafted | Plastic-Free', 1],
  ['Kala Earth', 'Traditional Black Clay Cooking Handi with Lid', 'Clay & Terracotta', 1999, 1599, 'Medium, Large', 'https://images.unsplash.com/photo-1581783898377-1c85bf937427?auto=format&fit=crop&w=900&q=85', 'A naturally porous black clay handi with matching lid for slow, traditional cooking.', 'Natural Black Clay | Lead-Free Glaze | Handmade Cookware', 1],
  ['MittiCraft', 'Terracotta Dahi / Curd Setter Pot', 'Clay & Terracotta', 899, 699, '1 Litre, 1.5 Litre', 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=900&q=85', 'An unglazed terracotta curd setter that helps cool and set dahi naturally.', 'Unglazed Terracotta | Food-Safe | Traditional Artisan Craft', 1],
  ['Tawa Mitti', 'Unglazed Clay Tawa for Roti', 'Clay & Terracotta', 1099, 849, '10 Inch, 12 Inch', 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=900&q=85', 'A heavy, unglazed clay tawa designed for evenly cooked traditional rotis.', 'Natural Clay | Gas and Tawa Safe | Chemical-Free', 1],
  ['Kala Green', 'Hand-Painted Terracotta Table Planters (Set of 3)', 'Clay & Terracotta', 1299, 999, 'Set of 3', 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=900&q=85', 'Three hand-painted terracotta table planters made in coordinated earthy colours.', 'Hand-Painted | Biodegradable | Natural Drainage Holes', 1],
  ['KhadiVeda', 'Pure Handspun Khadi Cotton Mens Kurta (Off-White)', 'Handloom & Natural Fabrics', 2199, 1699, 'S, M, L, XL', 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=900&q=85', 'A breathable off-white mens kurta handwoven from pure handspun khadi cotton.', 'Pure Khadi Cotton | Handspun | Natural Colour | Artisan Made', 1],
  ['EarthWeave', 'Organic Hemp & Cotton Everyday Tote Bag', 'Handloom & Natural Fabrics', 799, 599, 'Medium, Large', 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85', 'A sturdy everyday tote woven from organically grown hemp and cotton fibres.', 'Organic Cotton Hemp Blend | Reusable | Plastic-Free', 1],
  ['Prakriti Looms', 'Handwoven Kala Cotton Dupatta / Stole', 'Handloom & Natural Fabrics', 1199, 899, 'Standard', 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=900&q=85', 'An unbleached kala cotton stole handwoven with a soft, naturally textured finish.', 'Kala Cotton | Natural Fibre | Handwoven | Low-Impact Dye', 1],
  ['Neel Aangan', 'Natural Indigo Dyed Block-Print Cotton Shirt', 'Handloom & Natural Fabrics', 1899, 1499, 'S, M, L, XL', 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=900&q=85', 'Natural indigo block-print shirt made from breathable cotton by small artisan studios.', 'Natural Indigo | Hand Block-Printed | Plastic-Free Packaging', 1],
  ['Saanjh Home', 'Unbleached Mulmul Cotton Bedsheet Set', 'Handloom & Natural Fabrics', 2499, 1999, 'Double Bed', 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=85', 'A soft double-bed bedsheet set in unbleached mulmul cotton with two pillow covers.', 'Unbleached Mulmul | Natural Cotton | Skin-Safe | 3-Piece Set', 1],
  ['Sabai Sutra', 'Handcrafted Sabai Grass & Cotton Table Mats', 'Handloom & Natural Fabrics', 999, 749, 'Set of 4, Set of 6', 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=85', 'Woven sabai grass table mats bordered with leftover natural cotton yarn.', 'Sabai Grass | Cotton Border | Handwoven | Compostable', 1],
  ['BambooRoot', 'Double-Wall Insulated Bamboo Water Bottle (500ml)', 'Bamboo & Woodcraft', 1499, 1199, '500 ml', 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=85', 'A 500 ml double-wall reusable bottle with a responsibly sourced bamboo outer shell.', '500ml | BPA-Free | Reusable | Renewable Bamboo', 1],
  ['VanUrja', 'Charcoal Bristle Bamboo Toothbrushes (Pack of 4)', 'Bamboo & Woodcraft', 499, 349, 'Pack of 4', 'https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?auto=format&fit=crop&w=900&q=85', 'Four bamboo toothbrushes with charcoal-infused bristles and compostable handles.', 'Pack of 4 | Compostable Handle | BPA-Free Bristles', 1],
  ['Neem Saara', 'Pure Neem Wood Anti-Static Comb Set', 'Bamboo & Woodcraft', 599, 449, 'Set of 2', 'https://images.unsplash.com/photo-1563178406-4cdc2923acbc?auto=format&fit=crop&w=900&q=85', 'Two hand-cut neem wood combs designed to reduce static and gentle hair snagging.', 'Natural Neem Wood | Hand-Finished | Plastic-Free Set', 1],
  ['BambooRoot', 'Handwoven Bamboo Laundry & Storage Basket', 'Bamboo & Woodcraft', 1799, 1399, 'Large', 'https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=900&q=85', 'A handwoven bamboo basket for laundry, linens, toys or sustainable storage.', 'Natural Bamboo | Reinforced Base | Handwoven | Reusable', 1],
  ['KaffiLeaf', 'Bamboo Fiber Reusable Coffee Travel Mug', 'Bamboo & Woodcraft', 899, 699, '350 ml', 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=900&q=85', 'A 350 ml reusable bamboo-fibre coffee mug with a leak-resistant natural lid.', '350ml | BPA-Free | Reusable | Low-Waste Travel Mug', 1],
  ['Vanakara', 'Handcrafted Acacia Wood Salad Bowl & Spoons', 'Bamboo & Woodcraft', 1599, 1299, 'Bowl + 2 Spoons', 'https://images.unsplash.com/photo-1528712306091-ed0763094c98?auto=format&fit=crop&w=900&q=85', 'Acacia wood salad bowl with two smooth serving spoons, carved and polished by hand.', 'Natural Acacia | Hand-Carved | Food-Safe Oil Finish', 1],
  ['Nari Nirmal', 'Polished Coconut Shell Soup Bowls (Set of 2)', 'Zero-Waste & Natural Essentials', 699, 499, 'Set of 2', 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85', 'Two polished upcycled coconut-shell bowls for soups, desserts and snacks.', 'Upcycled Coconut Shell | Food-Safe Polish | Handmade', 1],
  ['EarthWeave', 'Heavy-Duty Braided Jute Grocery Shopping Bag', 'Zero-Waste & Natural Essentials', 899, 649, 'Large', 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=900&q=85', 'A reinforced braided jute grocery bag for repeated heavy-duty shopping trips.', '100% Jute | Reinforced Handles | Plastic-Free | Reusable', 1],
  ['ZeroVriksh', 'Organic Beeswax Reusable Food Wraps (Assorted Sizes)', 'Zero-Waste & Natural Essentials', 999, 749, 'Set of 3, Set of 5', 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=85', 'Cotton food wraps coated with organic beeswax, resin and jojoba oil for reusable food storage.', 'Assorted Sizes | Reusable | Compostable | Plastic-Free', 1],
  ['Prakriti Care', 'Natural Ridge Gourd (Torai) Body Loofah (Pack of 3)', 'Zero-Waste & Natural Essentials', 549, 399, 'Pack of 3', 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=900&q=85', 'Three fully dried, naturally grown ridge-gourd body loofahs for plastic-free bathing.', '100% Plant Fibre | Pack of 3 | Compostable | Zero Plastic', 1],
  ['Neem Saara', 'Cold-Processed Neem & Tulsi Handmade Bathing Bars', 'Zero-Waste & Natural Essentials', 649, 499, 'Pack of 3, Pack of 5', 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=900&q=85', 'Cold-processed bathing bars enriched with neem, tulsi and skin-friendly plant oils.', 'Vegan | Cold-Processed | Organic Herbs | Palm-Oil Free', 1],
  ['ZeroVriksh', 'Copper Tongue Cleaner & Bamboo Earbuds Zero-Waste Kit', 'Zero-Waste & Natural Essentials', 599, 449, '2-Piece Kit', 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=900&q=85', 'A reusable copper tongue cleaner paired with bamboo-stem earbuds for a low-waste daily kit.', 'Reusable Copper | Bamboo Stems | Plastic-Free | 2-Piece Kit', 1]
];

async function seedEcoProducts() {
  try {
    for (const product of ecoProducts) {
      await pool.query(
        `INSERT INTO products
          (brand, title, category, price, offer_price, sizes, image, description, specifications, seller_id)
         SELECT $1, $2, $3, $4, $5, $6, $7, $8, $9, $10
         WHERE NOT EXISTS (
           SELECT 1 FROM products WHERE title = $2 AND seller_id = $10
         )`,
        product
      );
    }
    console.log(`EcoBazaar seed complete: ${ecoProducts.length} unique sustainable products checked.`);
  } catch (error) {
    console.error('EcoBazaar seed failed:', error.message);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

seedEcoProducts();
