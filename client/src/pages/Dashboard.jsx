import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import logoImg from '../assets/brand.png';
import './Dashboard.css';

const ecoCatalog = [
  { id: 101, brand: 'MittiCraft', title: 'Handcrafted Terracotta Kulhad Set (6 pcs)', category: 'Clay & Terracotta', price: 749, offer_price: 599, sizes: 'Set of 6', image: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=900&q=85', description: 'A set of six sun-fired terracotta kulhads shaped and finished by hand by rural potters.', specifications: '100% Biodegradable | Plastic-Free | Handmade by Rural Artisans' },
  { id: 102, brand: 'Ghar Mitti', title: 'Earthen Clay Water Matka with Brass Tap (5L)', category: 'Clay & Terracotta', price: 1699, offer_price: 1399, sizes: '5 Litre', image: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=900&q=85', description: 'Unglazed 5-litre earthen matka with a fitted brass tap for naturally cool drinking water.', specifications: 'Food-Safe Clay | Brass Tap | Handcrafted | Plastic-Free' },
  { id: 103, brand: 'Kala Earth', title: 'Traditional Black Clay Cooking Handi with Lid', category: 'Clay & Terracotta', price: 1999, offer_price: 1599, sizes: 'Medium, Large', image: 'https://images.unsplash.com/photo-1581783898377-1c85bf937427?auto=format&fit=crop&w=900&q=85', description: 'A naturally porous black clay handi with matching lid for slow, traditional cooking.', specifications: 'Natural Black Clay | Lead-Free Glaze | Handmade Cookware' },
  { id: 104, brand: 'MittiCraft', title: 'Terracotta Dahi / Curd Setter Pot', category: 'Clay & Terracotta', price: 899, offer_price: 699, sizes: '1 Litre, 1.5 Litre', image: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=900&q=85', description: 'An unglazed terracotta curd setter that helps cool and set dahi naturally.', specifications: 'Unglazed Terracotta | Food-Safe | Traditional Artisan Craft' },
  { id: 105, brand: 'Tawa Mitti', title: 'Unglazed Clay Tawa for Roti', category: 'Clay & Terracotta', price: 1099, offer_price: 849, sizes: '10 Inch, 12 Inch', image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=900&q=85', description: 'A heavy, unglazed clay tawa designed for evenly cooked traditional rotis.', specifications: 'Natural Clay | Gas and Tawa Safe | Chemical-Free' },
  { id: 106, brand: 'Kala Green', title: 'Hand-Painted Terracotta Table Planters (Set of 3)', category: 'Clay & Terracotta', price: 1299, offer_price: 999, sizes: 'Set of 3', image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=900&q=85', description: 'Three hand-painted terracotta table planters made in coordinated earthy colours.', specifications: 'Hand-Painted | Biodegradable | Natural Drainage Holes' },

  { id: 107, brand: 'KhadiVeda', title: 'Pure Handspun Khadi Cotton Mens Kurta (Off-White)', category: 'Handloom & Natural Fabrics', price: 2199, offer_price: 1699, sizes: 'S, M, L, XL', image: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=900&q=85', description: 'A breathable off-white mens kurta handwoven from pure handspun khadi cotton.', specifications: 'Pure Khadi Cotton | Handspun | Natural Colour | Artisan Made' },
  { id: 108, brand: 'EarthWeave', title: 'Organic Hemp & Cotton Everyday Tote Bag', category: 'Handloom & Natural Fabrics', price: 799, offer_price: 599, sizes: 'Medium, Large', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85', description: 'A sturdy everyday tote woven from organically grown hemp and cotton fibres.', specifications: 'Organic Cotton Hemp Blend | Reusable | Plastic-Free' },
  { id: 109, brand: 'Prakriti Looms', title: 'Handwoven Kala Cotton Dupatta / Stole', category: 'Handloom & Natural Fabrics', price: 1199, offer_price: 899, sizes: 'Standard', image: 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=900&q=85', description: 'An unbleached kala cotton stole handwoven with a soft, naturally textured finish.', specifications: 'Kala Cotton | Natural Fibre | Handwoven | Low-Impact Dye' },
  { id: 110, brand: 'Neel Aangan', title: 'Natural Indigo Dyed Block-Print Cotton Shirt', category: 'Handloom & Natural Fabrics', price: 1899, offer_price: 1499, sizes: 'S, M, L, XL', image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=900&q=85', description: 'Natural indigo block-print shirt made from breathable cotton by small artisan studios.', specifications: 'Natural Indigo | Hand Block-Printed | Plastic-Free Packaging' },
  { id: 111, brand: 'Saanjh Home', title: 'Unbleached Mulmul Cotton Bedsheet Set', category: 'Handloom & Natural Fabrics', price: 2499, offer_price: 1999, sizes: 'Double Bed', image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=85', description: 'A soft double-bed bedsheet set in unbleached mulmul cotton with two pillow covers.', specifications: 'Unbleached Mulmul | Natural Cotton | Skin-Safe | 3-Piece Set' },
  { id: 112, brand: 'Sabai Sutra', title: 'Handcrafted Sabai Grass & Cotton Table Mats', category: 'Handloom & Natural Fabrics', price: 999, offer_price: 749, sizes: 'Set of 4, Set of 6', image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=85', description: 'Woven sabai grass table mats bordered with leftover natural cotton yarn.', specifications: 'Sabai Grass | Cotton Border | Handwoven | Compostable' },

  { id: 113, brand: 'BambooRoot', title: 'Double-Wall Insulated Bamboo Water Bottle (500ml)', category: 'Bamboo & Woodcraft', price: 1499, offer_price: 1199, sizes: '500 ml', image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=85', description: 'A 500 ml double-wall reusable bottle with a responsibly sourced bamboo outer shell.', specifications: '500ml | BPA-Free | Reusable | Renewable Bamboo' },
  { id: 114, brand: 'VanUrja', title: 'Charcoal Bristle Bamboo Toothbrushes (Pack of 4)', category: 'Bamboo & Woodcraft', price: 499, offer_price: 349, sizes: 'Pack of 4', image: 'https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?auto=format&fit=crop&w=900&q=85', description: 'Four bamboo toothbrushes with charcoal-infused bristles and compostable handles.', specifications: 'Pack of 4 | Compostable Handle | BPA-Free Bristles' },
  { id: 115, brand: 'Neem Saara', title: 'Pure Neem Wood Anti-Static Comb Set', category: 'Bamboo & Woodcraft', price: 599, offer_price: 449, sizes: 'Set of 2', image: 'https://images.unsplash.com/photo-1563178406-4cdc2923acbc?auto=format&fit=crop&w=900&q=85', description: 'Two hand-cut neem wood combs designed to reduce static and gentle hair snagging.', specifications: 'Natural Neem Wood | Hand-Finished | Plastic-Free Set' },
  { id: 116, brand: 'BambooRoot', title: 'Handwoven Bamboo Laundry & Storage Basket', category: 'Bamboo & Woodcraft', price: 1799, offer_price: 1399, sizes: 'Large', image: 'https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=900&q=85', description: 'A handwoven bamboo basket for laundry, linens, toys or sustainable storage.', specifications: 'Natural Bamboo | Reinforced Base | Handwoven | Reusable' },
  { id: 117, brand: 'KaffiLeaf', title: 'Bamboo Fiber Reusable Coffee Travel Mug', category: 'Bamboo & Woodcraft', price: 899, offer_price: 699, sizes: '350 ml', image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=900&q=85', description: 'A 350 ml reusable bamboo-fibre coffee mug with a leak-resistant natural lid.', specifications: '350ml | BPA-Free | Reusable | Low-Waste Travel Mug' },
  { id: 118, brand: 'Vanakara', title: 'Handcrafted Acacia Wood Salad Bowl & Spoons', category: 'Bamboo & Woodcraft', price: 1599, offer_price: 1299, sizes: 'Bowl + 2 Spoons', image: 'https://images.unsplash.com/photo-1528712306091-ed0763094c98?auto=format&fit=crop&w=900&q=85', description: 'Acacia wood salad bowl with two smooth serving spoons, carved and polished by hand.', specifications: 'Natural Acacia | Hand-Carved | Food-Safe Oil Finish' },

  { id: 119, brand: 'Nari Nirmal', title: 'Polished Coconut Shell Soup Bowls (Set of 2)', category: 'Zero-Waste & Natural Essentials', price: 699, offer_price: 499, sizes: 'Set of 2', image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85', description: 'Two polished upcycled coconut-shell bowls for soups, desserts and snacks.', specifications: 'Upcycled Coconut Shell | Food-Safe Polish | Handmade' },
  { id: 120, brand: 'EarthWeave', title: 'Heavy-Duty Braided Jute Grocery Shopping Bag', category: 'Zero-Waste & Natural Essentials', price: 899, offer_price: 649, sizes: 'Large', image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=900&q=85', description: 'A reinforced braided jute grocery bag for repeated heavy-duty shopping trips.', specifications: '100% Jute | Reinforced Handles | Plastic-Free | Reusable' },
  { id: 121, brand: 'ZeroVriksh', title: 'Organic Beeswax Reusable Food Wraps (Assorted Sizes)', category: 'Zero-Waste & Natural Essentials', price: 999, offer_price: 749, sizes: 'Set of 3, Set of 5', image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=85', description: 'Cotton food wraps coated with organic beeswax, resin and jojoba oil for reusable food storage.', specifications: 'Assorted Sizes | Reusable | Compostable | Plastic-Free' },
  { id: 122, brand: 'Prakriti Care', title: 'Natural Ridge Gourd (Torai) Body Loofah (Pack of 3)', category: 'Zero-Waste & Natural Essentials', price: 549, offer_price: 399, sizes: 'Pack of 3', image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=900&q=85', description: 'Three fully dried, naturally grown ridge-gourd body loofahs for plastic-free bathing.', specifications: '100% Plant Fibre | Pack of 3 | Compostable | Zero Plastic' },
  { id: 123, brand: 'Neem Saara', title: 'Cold-Processed Neem & Tulsi Handmade Bathing Bars', category: 'Zero-Waste & Natural Essentials', price: 649, offer_price: 499, sizes: 'Pack of 3, Pack of 5', image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=900&q=85', description: 'Cold-processed bathing bars enriched with neem, tulsi and skin-friendly plant oils.', specifications: 'Vegan | Cold-Processed | Organic Herbs | Palm-Oil Free' },
  { id: 124, brand: 'ZeroVriksh', title: 'Copper Tongue Cleaner & Bamboo Earbuds Zero-Waste Kit', category: 'Zero-Waste & Natural Essentials', price: 599, offer_price: 449, sizes: '2-Piece Kit', image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=900&q=85', description: 'A reusable copper tongue cleaner paired with bamboo-stem earbuds for a low-waste daily kit.', specifications: 'Reusable Copper | Bamboo Stems | Plastic-Free | 2-Piece Kit' }
];

export const Dashboard = () => {
  const navigate = useNavigate();
  const ecoFallbackImage = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 600'%3E%3Crect width='800' height='600' fill='%23edf3e8'/%3E%3Cpath d='M400 430c-105-87-113-207-29-253 69 60 81 153 29 253Zm0 0c22-103 91-164 166-145-2 86-67 147-166 145Zm0 0c-27-91-93-139-165-111 11 76 74 119 165 111Z' fill='%236b8f5e'/%3E%3Cpath d='M400 430v-204' stroke='%234b6741' stroke-width='12' stroke-linecap='round'/%3E%3Ctext x='400' y='520' text-anchor='middle' font-family='Arial,sans-serif' font-size='28' fill='%234b6741'%3EEcoBazaar%3C/text%3E%3C/svg%3E";
  const handleImageError = (event) => {
    event.currentTarget.onerror = null;
    event.currentTarget.src = ecoFallbackImage;
  };
  const [currentSlide, setCurrentSlide] = useState(0);

  const [selectedSizes, setSelectedSizes] = useState({});

  // --- 1. User Greeting State ---
  const [userName, setUserName] = useState('Arybhatt');
  const [showWelcome, setShowWelcome] = useState(true);
  const [sellerNotice, setSellerNotice] = useState('');

  useEffect(() => {
    // 3 seconds (3000 ms) ke baad popup hide ho jayega
    const timer = setTimeout(() => {
      setShowWelcome(false);
    }, 6000);

    return () => clearTimeout(timer);
  }, []);

  // --- 2. Wishlist State & Logic ---
  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem('userWishlist');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  // --- 3. Flash Deals Countdown Timer State ---
  const [timeLeft, setTimeLeft] = useState({ hours: 4, minutes: 12, seconds: 35 });

  // --- 4. Recently Viewed Products State ---
  const [recentlyViewed, setRecentlyViewed] = useState(() => {
    try {
      const saved = localStorage.getItem('recentlyViewedProducts');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  // --- 5. Customer Reviews Data ---
  const reviewsData = [
    { id: 1, name: "Aarav Sharma", comment: "The terracotta kulhad set feels genuinely handmade. It arrived plastic-free and the clay finish is beautiful.", rating: 5 },
    { id: 2, name: "Priya Verma", comment: "The organic khadi kurta is soft, breathable, and clearly crafted by artisans. Sustainable packaging was a lovely touch.", rating: 5 },
    { id: 3, name: "Rahul Singh", comment: "My bamboo bottle and neem comb are excellent daily replacements for plastic. Good quality and honest eco-friendly materials.", rating: 5 }
  ];

  // --- 6. Sorting State ---
  const [sortBy, setSortBy] = useState('default');

  // --- 7. Quick View Modal State ---
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [showSizeGuide, setShowSizeGuide] = useState(false);

  // Sustainable artisan slides
  const slidesData = [
    {
      title: "SWITCH TO PURE CLAY",
      subtitle: "Handcrafted Terracotta & Clayware | 100% Plastic-Free Living",
      image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=1200&q=85"
    },
    {
      title: "HANDWOVEN NATURAL KHADI",
      subtitle: "Organic Cotton & Raw Linen | Made by Indian Weavers",
      image: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&w=1200&q=85"
    },
    {
      title: "BAMBOO EVERYDAY ESSENTIALS",
      subtitle: "Reusable Bottles, Toothbrushes & Storage | Plastic-Free Choices",
      image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=1200&q=85"
    },
    {
      title: "ZERO-WASTE DAILY ROUTINE",
      subtitle: "Jute, Coconut Shell & Beeswax | Natural Alternatives",
      image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1200&q=85"
    },
    {
      title: "ARTISAN CRAFTS WITH A PURPOSE",
      subtitle: "Handmade by Rural Artisans | Better for Earth and Livelihoods",
      image: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=1200&q=85"
    }
  ];

  // States for products, search, and category filtering
  const [products, setProducts] = useState(() => ecoCatalog);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Fetch user name from LocalStorage (Feature 1)
  useEffect(() => {
    const storedUser = localStorage.getItem('userName') || localStorage.getItem('user');
    if (storedUser) {
      try {
        const parsed = JSON.parse(storedUser);
        if (parsed.name) {
          setUserName(parsed.name);
        } else if (typeof storedUser === 'string') {
          setUserName(storedUser);
        }
      } catch (e) {
        setUserName(storedUser);
      }
    }
  }, []);

  // Save wishlist to LocalStorage (Feature 2)
  useEffect(() => {
    localStorage.setItem('userWishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Toggle Wishlist Function (Feature 2)
  const toggleWishlist = (productId) => {
    setWishlist((prev) => {
      if (prev.includes(productId)) {
        return prev.filter(id => id !== productId);
      } else {
        return [...prev, productId];
      }
    });
  };

  // Flash Deals Countdown Timer Effect (Feature 3)
  useEffect(() => {
    const timerInterval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return { hours: 0, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timerInterval);
  }, []);

  // Save Recently Viewed to LocalStorage (Feature 4)
  useEffect(() => {
    localStorage.setItem('recentlyViewedProducts', JSON.stringify(recentlyViewed));
  }, [recentlyViewed]);

  // Add to Recently Viewed Handler (Feature 4)
  const addToRecentlyViewed = (product) => {
    setRecentlyViewed(prev => {
      const filtered = prev.filter(item => item.id !== product.id);
      return [product, ...filtered].slice(0, 5); // Keep max 5 items
    });
  };

  // Auto slide change every 3.5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slidesData.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [slidesData.length]);

  // Fetch products from backend
  useEffect(() => {
    const fetchDashboardProducts = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/products');
        if (res.data && res.data.length > 0) {
          const formattedProducts = res.data.map(item => ({
            id: item.id || item._id,
            brand: item.brand || 'MittiCraft',
            title: item.title || item.name || 'Stylish Outfit',
            description: item.description || '',
            category: item.category || 'Clay & Terracotta',
            sizes: item.sizes || 'Standard, Medium, Large',
            price: item.price || 999,
            offer_price: item.offer_price || 499,
            rating: item.rating || '4.5',
            image: item.image ? (item.image.startsWith('http') ? item.image : `http://localhost:5000/${item.image}`) : ecoFallbackImage
          }));
          const existingTitles = new Set(
            formattedProducts.map(product => product.title.trim().toLowerCase())
          );
          setProducts([
            ...formattedProducts,
            ...ecoCatalog.filter(product => !existingTitles.has(product.title.trim().toLowerCase()))
          ]);
        } else {
          setProducts(ecoCatalog);
        }
      } catch (err) {
        console.error("Failed to fetch products from server, loading fallback", err);
        setProducts(ecoCatalog);
      }
    };

    fetchDashboardProducts();
  }, []);

  // Filter, Search & Sort Logic (Features 6)
  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'All' || product.category?.toLowerCase() === selectedCategory.toLowerCase();
    const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  }).sort((a, b) => {
    const priceA = a.offer_price || a.price;
    const priceB = b.offer_price || b.price;
    if (sortBy === 'lowToHigh') return priceA - priceB;
    if (sortBy === 'highToLow') return priceB - priceA;
    if (sortBy === 'rating') return b.rating - a.rating;
    return 0; // default
  });

  const wishlistedProducts = products
    .filter(product => wishlist.includes(product.id || product._id))
    .slice(0, 4);

  const addProductToCart = (product) => {
    try {
      const existingCart = JSON.parse(localStorage.getItem('cartItems')) || [];
      const productId = product.id || product._id;
      const productIndex = existingCart.findIndex(
        item => (item.id || item._id) === productId
      );

      if (productIndex > -1) {
        existingCart[productIndex].quantity =
          (existingCart[productIndex].quantity || 1) + 1;
      } else {
        existingCart.push({ ...product, quantity: 1 });
      }

      localStorage.setItem('cartItems', JSON.stringify(existingCart));
      alert(`${product.title || product.name} added to cart! 🛒`);
    } catch (err) {
      console.error('Cart error:', err);
      alert('Unable to add product to cart.');
    }
  };

  const handleNavCategory = (category) => {
    setSelectedCategory(category);
    setSearchTerm('');
    document.querySelector('.filter-search-section')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  };

  const handleSellerPortalClick = () => {
    let user = null;

    try {
      user = JSON.parse(localStorage.getItem('user'));
    } catch (err) {
      user = null;
    }

    const isSeller =
      localStorage.getItem('isSeller') === 'true' ||
      user?.role === 'seller';

    if (user?.id && isSeller) {
      navigate('/seller');
      return;
    }

    const message = user?.id
      ? 'Seller access needs a seller account. Please log in with a seller account.'
      : 'Please log in first to access the Seller Portal.';

    setSellerNotice(message);
    window.setTimeout(() => navigate('/login'), 1400);
  };

  const promoCards = [
    {
      image: 'https://images.unsplash.com/photo-1576020799627-aeac74d58064?auto=format&fit=crop&w=900&q=85',
      imageAlt: 'Handcrafted terracotta clayware',
      title: 'Mitti Kitchen',
      offer: 'FROM 20% OFF',
      brands: ['MittiCraft', 'Ghar Mitti']
    },
    {
      image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=85',
      imageAlt: 'Handwoven organic khadi fabric',
      title: 'Natural Textiles',
      offer: 'MIN. 25% OFF',
      brands: ['KhadiVeda', 'Prakriti Looms']
    },
    {
      image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=900&q=85',
      imageAlt: 'Reusable bamboo essentials',
      title: 'Bamboo Daily',
      offer: 'MIN. 30% OFF',
      brands: ['BambooRoot', 'VanUrja']
    },
    {
      image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=85',
      imageAlt: 'Natural coconut shell bowl',
      title: 'Coconut & Jute',
      offer: 'FROM 35% OFF',
      brands: ['Nari Nirmal', 'EarthWeave']
    },
    {
      image: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=900&q=85',
      imageAlt: 'Handmade biodegradable daily care',
      title: 'Earth-Friendly Care',
      offer: 'UNDER ₹599',
      brands: ['Neem Saara', 'Prakriti Care']
    },
    {
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85',
      imageAlt: 'Zero-waste reusable essentials',
      title: 'Plastic-Free Living',
      offer: 'MIN. 30% OFF',
      brands: ['ZeroVriksh', 'EarthSip']
    },
    {
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=85',
      imageAlt: 'Handcrafted artisan pottery',
      title: 'Artisan Home',
      offer: 'MIN. 35% OFF',
      brands: ['MittiCraft', 'Kala Green']
    },
    {
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=900&q=85',
      imageAlt: 'Natural handcrafted household goods',
      title: 'Green Travel',
      offer: 'MIN. 40% OFF',
      brands: ['EarthWeave', 'BambooRoot']
    }
  ];

  return (
    <div className="dashboard-wrapper" style={{ backgroundColor: '#ecd7c6' }}>

      <header className="eco-header">

        {/* LEFT */}
        <div className="nav-left">

          <Link to="/dashboard" className="logo-container">
            <img
              src={logoImg}
              alt="EcoBazaar Logo"
              className="nav-logo-img"
            />
          </Link>

          <ul className="nav-links">

            <li>
              <Link to="/dashboard" onClick={() => handleNavCategory('Clay & Terracotta')}>Clayware</Link>
            </li>
            <li>
              <Link to="/dashboard" onClick={() => handleNavCategory('Handloom & Natural Fabrics')}>Handloom</Link>
            </li>
            <li>
              <Link to="/dashboard" onClick={() => handleNavCategory('Bamboo & Woodcraft')}>Bamboo</Link>
            </li>

            <li>
              <button
                className="seller-portal-btn"
                onClick={handleSellerPortalClick}
              >
                <span>🏪</span>
                Seller Portal
              </button>
            </li>

          </ul>

        </div>


        {/* SEARCH */}
        <div className="nav-center">

          <div className="search-bar">

            <span className="search-icon">
              🔍
            </span>

            <input
              type="text"
              className="search-input"
              placeholder="Search for products, brands and more"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  document.querySelector('.filter-search-section')?.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                  });
                }
              }}
              aria-label="Search products, brands and more"
            />

            <button
              type="button"
              className="search-btn"
              onClick={() => {
                document.querySelector('.filter-search-section')?.scrollIntoView({
                  behavior: 'smooth',
                  block: 'start'
                });
              }}
            >
              Search
            </button>

          </div>

        </div>


        {/* RIGHT */}
        <div className="nav-right">

          <Link
            className="nav-profile"
            to="/checkout"
          >

            <span className="profile-icon">
              👤
            </span>

            <span className="profile-text">
              Profile
            </span>

          </Link>

        </div>

      </header>
      {sellerNotice && (
        <div className="dashboard-toast" role="status">
          <span className="dashboard-toast-icon">i</span>
          <span>{sellerNotice}</span>
        </div>
      )}
      {/* Feature 1: Auto-Hiding Welcome Popup Banner */}
      {showWelcome && (
        <div className="welcome-popup-banner">
          <div className="welcome-popup-text">
            <h1>Welcome back, {userName}! 🛒</h1>
            <p>Explore our latest eco-friendly collection.</p>
          </div>
          <div className="welcome-popup-badge">
            <span>🤵🏼 Member</span>
          </div>
        </div>
      )}

      {/* Main Container */}
      <div className="container">

        {/* Banner Slider Section */}
        <div className="banner-slider">
          {slidesData.map((slide, index) => (
            <div className={`slide ${currentSlide === index ? 'active' : ''}`} key={index}>
              <div className="banner-content">
                <h2>{slide.title}</h2>
                <p>{slide.subtitle}</p>
                <Link to="/checkout" className="explore-btn">EXPLORE NOW</Link>
              </div>
              <div className="banner-image">
                <img src={slide.image} alt={slide.title} onError={handleImageError} />
              </div>
            </div>
          ))}
        </div>
        <div className="weather-section">
          <h2 className="section-header-title">Natural Living for Every Season</h2>
          <div className="weather-grid">

            {/* Card 1: Summer */}
            <div className="weather-card" onClick={() => handleNavCategory('Clay & Terracotta')}>
              <img src="https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=900&q=85" alt="Handmade terracotta clayware" onError={handleImageError} />
              <div className="weather-overlay">
                <span>☀️ Summer Cool</span>
                <h3>Pure Clay & Matka</h3>
                <p>Natural cooling and handcrafted utility</p>
              </div>
            </div>

            {/* Card 2: Monsoon */}
            <div className="weather-card" onClick={() => handleNavCategory('Zero-Waste & Natural Essentials')}>
              <img src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=85" alt="Plastic-free monsoon essentials" onError={handleImageError} />
              <div className="weather-overlay">
                <span>🌧️ Rain Ready</span>
                <h3>Jute & Zero-Waste</h3>
                <p>Durable natural alternatives</p>
              </div>
            </div>

            {/* Card 3: Winter */}
            <div className="weather-card" onClick={() => handleNavCategory('Handloom & Natural Fabrics')}>
              <img src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85" alt="Natural handloom textiles" onError={handleImageError} />
              <div className="weather-overlay">
                <span>❄️ Earth Warmth</span>
                <h3>Raw Linen & Khadi</h3>
                <p>Warm, breathable natural layers</p>
              </div>
            </div>

          </div>
        </div>

        {/* Myntra Style WOW Deals Slider Section */}
        <div className="promo-slider-section">
          <div className="promo-section-title">
            <span>🤩</span> WOW DEALS <span style={{ fontSize: '13px', fontWeight: '400', color: '#64748b' }}>| Big Brands, Even Bigger Savings</span>
          </div>

          <div className="promo-slider-viewport">
            {[0, 1].map((copy) => (
              <div
                className="promo-slider-track"
                key={copy}
                aria-hidden={copy === 1}
              >
                {promoCards.map((card) => (
                  <div className="promo-banner-card" key={`${copy}-${card.title}`}>
                    <div className="promo-card-top">
                      <img src={card.image} alt={card.imageAlt} onError={handleImageError} />
                      <div className="promo-overlay-content">
                        <h3>{card.title}</h3>
                        <p>{card.offer}</p>
                      </div>
                    </div>
                    <div className="promo-brand-footer">
                      <span>{card.brands[0]}</span>
                      <span className="brand-divider">&</span>
                      <span>{card.brands[1]}</span>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
        {/* =====================================================
    FEATURE 3: PREMIUM FLASH DEALS
===================================================== */}

        <div className="flash-deals-section">

          <div className="flash-deals-content">

            {/* LEFT SIDE */}
            <div className="flash-deals-left">

              <div className="flash-live-badge">
                <span className="live-dot"></span>
                LIVE DEAL
              </div>

              <div className="flash-title-row">
                <span className="flash-bolt">⚡</span>

                <div>
                  <h2>Flash Deals</h2>

                  <p>
                    Limited-time sustainable offers.
                    Grab your favourites before they disappear!
                  </p>
                </div>
              </div>

            </div>


            {/* RIGHT SIDE */}
            <div className="flash-deals-right">

              <div className="ending-text">
                <span>ENDS IN</span>
                <strong>Hurry! Limited Time</strong>
              </div>


              <div className="countdown-timer">

                <div className="countdown-unit">
                  <span className="time-box">
                    {String(timeLeft.hours).padStart(2, '0')}
                  </span>
                  <small>HOURS</small>
                </div>

                <span className="timer-colon">:</span>

                <div className="countdown-unit">
                  <span className="time-box">
                    {String(timeLeft.minutes).padStart(2, '0')}
                  </span>
                  <small>MINUTES</small>
                </div>

                <span className="timer-colon">:</span>

                <div className="countdown-unit">
                  <span className="time-box">
                    {String(timeLeft.seconds).padStart(2, '0')}
                  </span>
                  <small>SECONDS</small>
                </div>

              </div>

            </div>

          </div>


          {/* BOTTOM DEAL INFO */}

          <div className="flash-deals-bottom">

            <span>🌱 Eco-friendly products</span>

            <span>♻️ Sustainable choices</span>

            <span>🔥 Limited stock</span>

            <span className="flash-shop-text">
              Shop Deals →
            </span>

          </div>

        </div>
        <div className="bento-banner-container">
          {/* Left Big Main Hero Banner */}
          <div className="bento-main-hero" onClick={() => handleNavCategory('Handloom & Natural Fabrics')}>
            <img src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=85" alt="Handwoven organic khadi textiles" onError={handleImageError} />
            <div className="bento-overlay">
              <span>🧵 Artisan Collection</span>
              <h2>Handwoven Khadi & Organic Cotton</h2>
              <p>Natural fabrics crafted by Indian weavers</p>
            </div>
          </div>

          {/* Right Stacked Mini Banners */}
          <div className="bento-side-stack">
            <div className="bento-sub-banner" onClick={() => handleNavCategory('Clay & Terracotta')}>
              <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85" alt="Handcrafted clay planters" onError={handleImageError} />
              <div className="bento-overlay" style={{ padding: '16px' }}>
                <span style={{ background: '#2e7d32' }}>🌿 Terracotta Living</span>
                <h3 style={{ fontSize: '16px', margin: '0 0 2px 0' }}>Clay Planters</h3>
                <p style={{ fontSize: '11px' }}>Handmade by Rural Artisans</p>
              </div>
            </div>

            <div className="bento-sub-banner" onClick={() => handleNavCategory('Bamboo & Woodcraft')}>
              <img src="https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=900&q=85" alt="Reusable bamboo essentials" onError={handleImageError} />
              <div className="bento-overlay" style={{ padding: '16px' }}>
                <span style={{ background: '#00acc1' }}>🎋 Bamboo Root</span>
                <h3 style={{ fontSize: '16px', margin: '0 0 2px 0' }}>Daily Bamboo</h3>
                <p style={{ fontSize: '11px' }}>Reusable & Plastic-Free</p>
              </div>
            </div>
          </div>
        </div>


        {/* =====================================================
    ECOBAZAAR — PREMIUM USP + TRENDING SECTION
===================================================== */}

        <div className="glass-usp-bar">

          <div className="usp-item">
            <div className="usp-icon-box">
              🌱
            </div>

            <div className="usp-content">
              <strong>100% Organic Cotton</strong>
              <span>Soft & planet friendly</span>
            </div>
          </div>


          <div className="usp-divider"></div>


          <div className="usp-item">
            <div className="usp-icon-box">
              ♻️
            </div>

            <div className="usp-content">
              <strong>Zero Plastic Packaging</strong>
              <span>Better for our planet</span>
            </div>
          </div>


          <div className="usp-divider"></div>


          <div className="usp-item">
            <div className="usp-icon-box">
              🔄
            </div>

            <div className="usp-content">
              <strong>7-Days Easy Return</strong>
              <span>Shop with confidence</span>
            </div>
          </div>

        </div>


        {/* =====================================================
    PREMIUM SEARCH + FILTER
===================================================== */}

        <div className="filter-search-section">

          {/* TOP SECTION */}

          <div className="filter-top-row">

            <div className="trending-heading">

              <span className="trending-eyebrow">
                ✦ ECOBAZAAR COLLECTION
              </span>

              <h2 className="section-title">
                EcoBazaar Artisan Collection
              </h2>

              <p>
                Discover handmade, biodegradable, and plastic-free essentials curated for conscious living.
              </p>

            </div>


            {/* SEARCH */}

            <div className="trending-search-box">

              <i className="fa-solid fa-magnifying-glass trending-search-icon"></i>

              <input
                type="text"
                className="trending-search-input"
                placeholder="Search products, brands..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />

              {searchTerm && (
                <button
                  className="trending-clear-btn"
                  onClick={() => setSearchTerm('')}
                  title="Clear search"
                >
                  <i className="fa-solid fa-xmark"></i>
                </button>
              )}

            </div>

          </div>


          {/* DIVIDER */}

          <div className="filter-main-divider"></div>


          {/* BOTTOM */}

          <div className="filter-bottom-row">


            {/* CATEGORY */}

            <div className="category-area">

              <span className="category-label">
                SHOP BY CATEGORY
              </span>

              <div className="category-filters">

                {[
                  'All',
                  'Clay & Terracotta',
                  'Handloom & Natural Fabrics',
                  'Bamboo & Woodcraft',
                  'Zero-Waste & Natural Essentials'
                ].map((cat) => (

                  <button
                    key={cat}
                    className={`filter-pill ${selectedCategory === cat ? 'active' : ''
                      }`}
                    onClick={() => setSelectedCategory(cat)}
                  >
                    {cat}
                  </button>

                ))}

              </div>

            </div>


            {/* SORT */}

            <div className="sorting-container">

              <span className="sort-label">
                SORT BY
              </span>

              <div className="sort-select-wrapper">

                <i className="fa-solid fa-sliders sort-icon"></i>

                <select
                  id="sortSelect"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="sort-dropdown"
                >
                  <option value="default">
                    Recommended
                  </option>

                  <option value="lowToHigh">
                    Price: Low to High
                  </option>

                  <option value="highToLow">
                    Price: High to Low
                  </option>

                  <option value="rating">
                    Customer Rating
                  </option>

                </select>

              </div>

            </div>

          </div>

        </div>

        {wishlistedProducts.length > 0 && (
          <section className="wishlist-preview-section" aria-labelledby="wishlist-preview-title">
            <div className="wishlist-preview-heading">
              <div>
                <span className="wishlist-preview-eyebrow">YOUR SAVED PICKS</span>
                <h2 id="wishlist-preview-title">Wishlist Preview</h2>
              </div>
              <span className="wishlist-preview-count">{wishlist.length} saved</span>
            </div>

            <div className="wishlist-preview-grid">
              {wishlistedProducts.map((product) => {
                const productId = product.id || product._id;
                const currentPrice = product.offer_price || product.price;

                return (
                  <article className="wishlist-preview-card" key={productId}>
                    <img
                      src={product.image}
                      alt={product.title || product.name || 'Saved product'}
                      onError={handleImageError}
                    />
                    <div className="wishlist-preview-details">
                      <span>{product.brand || 'EcoBazaar'}</span>
                      <h3>{product.title || product.name}</h3>
                      <strong>₹{Number(currentPrice).toFixed(2)}</strong>
                      <div className="wishlist-preview-actions">
                        <button
                          type="button"
                          className="wishlist-cart-btn"
                          onClick={() => addProductToCart(product)}
                        >
                          🛒 Add
                        </button>
                        <button
                          type="button"
                          className="wishlist-remove-btn"
                          onClick={() => toggleWishlist(productId)}
                          title="Remove from wishlist"
                        >
                          ♥
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {/* =========================================================
    PREMIUM PRODUCT GRID
========================================================= */}

        <div className="product-grid">

          {filteredProducts.length > 0 ? (

            filteredProducts.map((product) => {

              const productId = product.id || product._id;

              const hasOffer =
                product.offer_price &&
                Number(product.offer_price) < Number(product.price);

              const currentPrice = hasOffer
                ? Number(product.offer_price)
                : Number(product.price);

              const originalPrice = Number(product.price);

              const discount =
                hasOffer && originalPrice > 0
                  ? Math.round(
                    ((originalPrice - currentPrice) / originalPrice) * 100
                  )
                  : 0;

              const productSizes = product.sizes
                ? String(product.sizes)
                  .split(',')
                  .map((size) => size.trim())
                  .filter(Boolean)
                : [];

              return (

                <article
                  className="eco-product-card"
                  key={productId}
                >

                  {/* =================================================
              IMAGE
          ================================================= */}

                  <div className="eco-product-image-wrap">

                    <img
                      src={
                        product.image?.startsWith('http')
                          ? product.image
                          : `http://localhost:5000/${product.image}`
                      }
                      alt={product.title || product.name || 'Product'}
                      className="eco-product-image"
                      onError={handleImageError}
                    />

                    {/* Eco Badge */}

                    <div className="eco-product-badge">
                      🌿 100% ECO
                    </div>


                    {/* Wishlist */}

                    <button
                      type="button"
                      className={`eco-wishlist-btn ${wishlist.includes(productId)
                        ? 'wishlist-active'
                        : ''
                        }`}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleWishlist(productId);
                      }}
                      title={
                        wishlist.includes(productId)
                          ? 'Remove from Wishlist'
                          : 'Add to Wishlist'
                      }
                    >
                      {wishlist.includes(productId) ? '♥' : '♡'}
                    </button>


                    {/* Rating */}

                    <div className="eco-rating">
                      <span>★</span>
                      {product.rating || '4.5'}
                    </div>

                  </div>


                  {/* =================================================
              PRODUCT CONTENT
          ================================================= */}

                  <div className="eco-product-content">


                    {/* Brand */}

                    <div className="eco-product-brand">
                      {product.brand || 'EcoBazaar'}
                    </div>


                    {/* Product Name */}

                    <h3 className="eco-product-title">
                      {product.title || product.name}
                    </h3>


                    {/* =================================================
                SIZE SELECTOR
            ================================================= */}

                    {productSizes.length > 0 && (

                      <div className="eco-size-section">

                        <div className="eco-size-header">
                          <span>SELECT SIZE</span>

                          <button
                            type="button"
                            className="eco-size-guide"
                            onClick={() => setShowSizeGuide(true)}
                            title="Open size guide"
                            aria-label="Open size guide"
                          >
                            📏
                          </button>
                        </div>


                        <div className="eco-size-options">

                          {productSizes.map((size) => (

                            <button
                              key={size}
                              type="button"
                              className={`eco-size-btn ${selectedSizes?.[productId] === size
                                ? 'size-selected'
                                : ''
                                }`}
                              onClick={(e) => {
                                e.stopPropagation();

                                setSelectedSizes((prev) => ({
                                  ...prev,
                                  [productId]: size
                                }));
                              }}
                            >
                              {size}
                            </button>

                          ))}

                        </div>

                      </div>

                    )}


                    {/* =================================================
                PRICE
            ================================================= */}

                    <div className="eco-price-row">

                      <div className="eco-price-main">

                        <span className="eco-current-price">
                          ₹{currentPrice.toFixed(2)}
                        </span>

                        {hasOffer && (

                          <span className="eco-old-price">
                            ₹{originalPrice.toFixed(2)}
                          </span>

                        )}

                      </div>


                      {hasOffer && (

                        <span className="eco-discount">
                          {discount}% OFF
                        </span>

                      )}

                    </div>


                    {/* =================================================
                ACTION BUTTONS
            ================================================= */}

                    <div className="eco-product-actions">


                      {/* Add Cart */}

                      <button
                        type="button"
                        className="eco-add-cart-btn"
                        onClick={(e) => {

                          e.stopPropagation();

                          try {

                            const existingCart =
                              JSON.parse(
                                localStorage.getItem('cartItems')
                              ) || [];


                            const productIndex =
                              existingCart.findIndex(
                                (item) =>
                                  (item.id || item._id) === productId
                              );


                            if (productIndex > -1) {

                              existingCart[productIndex].quantity =
                                (existingCart[productIndex].quantity || 1) + 1;

                            } else {

                              existingCart.push({
                                ...product,
                                selectedSize:
                                  selectedSizes?.[productId] || null,
                                quantity: 1
                              });

                            }


                            localStorage.setItem(
                              'cartItems',
                              JSON.stringify(existingCart)
                            );


                            alert(
                              `${product.title || product.name} added to cart! 🛒`
                            );

                          } catch (err) {

                            console.error(
                              'Cart error:',
                              err
                            );

                            alert(
                              'Unable to add product to cart.'
                            );

                          }

                        }}
                      >
                        <span>🛒</span>
                        Add to Cart
                      </button>


                      {/* Buy Now */}

                      <button
                        type="button"
                        className="eco-buy-now-btn"
                        onClick={async (e) => {

                          e.stopPropagation();

                          try {

                            const user =
                              JSON.parse(
                                localStorage.getItem('user')
                              );


                            if (!user || !user.id) {

                              alert('Please login first!');

                              navigate('/login');

                              return;

                            }


                            const existingCart =
                              JSON.parse(
                                localStorage.getItem('cartItems')
                              ) || [];


                            const productIndex =
                              existingCart.findIndex(
                                (item) =>
                                  (item.id || item._id) === productId
                              );


                            if (productIndex > -1) {

                              existingCart[productIndex].quantity =
                                (existingCart[productIndex].quantity || 1) + 1;

                            } else {

                              existingCart.push({
                                ...product,
                                selectedSize:
                                  selectedSizes?.[productId] || null,
                                quantity: 1
                              });

                            }


                            localStorage.setItem(
                              'cartItems',
                              JSON.stringify(existingCart)
                            );


                            navigate('/checkout');

                          } catch (err) {

                            console.error(
                              'Buy Now error:',
                              err
                            );

                            alert(
                              'Something went wrong!'
                            );

                          }

                        }}
                      >
                        Buy Now
                        <span>→</span>
                      </button>

                    </div>
                  </div>

                </article>

              );

            })

          ) : (

            /* =====================================================
               NO PRODUCTS
            ===================================================== */

            <div className="eco-no-products">

              <div className="eco-no-products-icon">
                📦
              </div>

              <h3>
                No products found
              </h3>

              <p>
                Try another search or select a different category.
              </p>

            </div>

          )}

        </div>
      </div>
      {/* Feature 5: Customer Reviews & Testimonials Section */}
      <div className="testimonials-section">
        <h3 className="section-title">⭐ What Our Eco-Buyers Say</h3>
        <div className="testimonials-grid">
          {reviewsData.map((review) => (
            <div key={review.id} className="testimonial-card">
              <div className="testimonial-rating">
                {"⭐".repeat(review.rating)}
              </div>
              <p className="testimonial-comment">"{review.comment}"</p>
              <h5 className="testimonial-author">- {review.name}</h5>
            </div>
          ))}
        </div>
        {/* Feature 7: Interactive Quick View Modal */}
        {quickViewProduct && (
          <div className="quick-view-overlay" onClick={() => setQuickViewProduct(null)}>
            <div className="quick-view-modal" onClick={(e) => e.stopPropagation()}>
              <button className="modal-close-btn" onClick={() => setQuickViewProduct(null)}>&times;</button>
              <div className="modal-content-grid">
                <div className="modal-image-box">
                  <img src={quickViewProduct.image} alt={quickViewProduct.title} onError={handleImageError} />
                </div>
                <div className="modal-details-box">
                  <span className="modal-brand">{quickViewProduct.brand}</span>
                  <h2>{quickViewProduct.title}</h2>
                  <div className="modal-rating">⭐ {quickViewProduct.rating}</div>
                  <div className="modal-price-box">
                    <span className="modal-offer-price">₹{quickViewProduct.offer_price || quickViewProduct.price}</span>
                    {quickViewProduct.offer_price && (
                      <span className="modal-original-price">₹{quickViewProduct.price}</span>
                    )}
                  </div>
                  <p className="modal-desc">{quickViewProduct.description || "An authentic, artisan-crafted eco-friendly essential made with natural or renewable materials."}</p>

                  <div className="modal-sizes">
                    <label>Available Sizes:</label>
                    <div className="size-pills">
                      {(quickViewProduct.sizes || "Standard, Medium, Large").split(',').map(size => (
                        <span key={size.trim()} className="size-badge">{size.trim()}</span>
                      ))}
                    </div>
                  </div>

                  <button className="modal-add-to-cart-btn" onClick={() => {
                    alert(`Added ${quickViewProduct.title} to cart successfully! 🛒`);
                    setQuickViewProduct(null);
                  }}>
                    Add to Cart 🛒
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
        {showSizeGuide && (
          <div className="size-guide-overlay" onClick={() => setShowSizeGuide(false)}>
            <div className="size-guide-modal" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setShowSizeGuide(false)}
                aria-label="Close size guide"
              >
                &times;
              </button>
              <span className="size-guide-eyebrow">FIND YOUR FIT</span>
              <h2>Size Guide</h2>
              <p>Use these body measurements to choose the best fit.</p>
              <div className="size-guide-table-wrap">
                <table className="size-guide-table">
                  <thead>
                    <tr>
                      <th>Size</th>
                      <th>Chest</th>
                      <th>Waist</th>
                      <th>Hip</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td>XS</td><td>32 in</td><td>26 in</td><td>34 in</td></tr>
                    <tr><td>S</td><td>34 in</td><td>28 in</td><td>36 in</td></tr>
                    <tr><td>M</td><td>36 in</td><td>30 in</td><td>38 in</td></tr>
                    <tr><td>L</td><td>38 in</td><td>32 in</td><td>40 in</td></tr>
                    <tr><td>XL</td><td>40 in</td><td>34 in</td><td>42 in</td></tr>
                  </tbody>
                </table>
              </div>
              <small>Measurements are approximate. Check the product description for fit details.</small>
            </div>
          </div>
        )}
      </div>

      <footer className="eco-footer">
        <div className="footer-container">

          {/* Column 1: Online Shopping */}
          <div className="footer-section">
            <h3>ONLINE SHOPPING</h3>
            <ul>
              <li><Link to="/dashboard" onClick={() => handleNavCategory('Clay & Terracotta')}>Clay & Terracotta</Link></li>
              <li><Link to="/dashboard" onClick={() => handleNavCategory('Handloom & Natural Fabrics')}>Handloom & Natural Fabrics</Link></li>
              <li><Link to="/dashboard" onClick={() => handleNavCategory('Bamboo & Woodcraft')}>Bamboo & Woodcraft</Link></li>
              <li>
                <button
                  onClick={handleSellerPortalClick}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#696e79', fontSize: '13px', padding: 0, textAlign: 'left' }}
                >
                  Seller Portal
                </button>
              </li>
            </ul>
          </div>

          {/* Column 2: Customer Policies */}
          <div className="footer-section">
            <h3>CUSTOMER POLICIES</h3>
            <ul>
              <li><a href="#contact">Contact Us</a></li>
              <li><a href="#faq">FAQ</a></li>
              <li><a href="#terms">Terms Of Use</a></li>
              <li><a href="#shipping">Shipping & Returns</a></li>
            </ul>
          </div>

          {/* Column 3: Contact & Office Details */}
          <div className="footer-section">
            <h3>OFFICE & CONTACT</h3>
            <p className="footer-text">📍 Office: Sector 62, Noida, Uttar Pradesh</p>
            <p className="footer-text">📞 Phone: +91 9517471194</p>
            <p className="footer-text">✉️ Email: bhattarya4533@gmail.com</p>
          </div>

          {/* Column 4: Experience App */}
          <div className="footer-section">
            <h3>EXPERIENCE APP</h3>
            <p className="footer-text">Get real-time order tracking and exclusive fashion offers right on your device.</p>
          </div>

        </div>

        <div className="footer-bottom">
          <p>© 2026 EcoBazaar Inc. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};