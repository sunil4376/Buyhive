const products = [
    // ---------------- MEN WEAR ----------------
    {
        id: 1,
        title: "UrbanFlex Premium Denim Jacket",
        price: 2499,
        category: "Men Wear",
        rating: 4.7,
        image: "/images/men/denim_jacket.webp",
        description: "Premium stretch-fit denim jacket with soft inner fleece. Stylish & perfect for winter casual wear."
    },
    {
        id: 2,
        title: "AeroFit Cotton Slim T-Shirt",
        price: 699,
        category: "Men Wear",
        rating: 4.4,
        image: "/images/men/slim_tshirt.webp",
        description: "Breathable 100% cotton slim-fit t-shirt for everyday comfort and stylish looks."
    },
    {
        id: 3,
        title: "RoyalStride Formal Blazer",
        price: 3999,
        category: "Men Wear",
        rating: 4.8,
        image: "/images/men/blazer.jpg",
        description: "Modern-cut premium blazer suitable for parties, corporate meetings & weddings."
    },
    {
        id: 4,
        title: "GlideEase Running Track Pants",
        price: 1199,
        category: "Men Wear",
        rating: 4.5,
        image: "/images/men/track_pants.jpg",
        description: "Lightweight breathable track pants with stretch comfort for workouts & daily wear."
    },
    {
        id: 5,
        title: "PureLinen Casual Shirt",
        price: 1690,
        category: "Men Wear",
        rating: 4.6,
        image: "/images/men/linen_shirt.webp",
        description: "Soft linen shirt for a comfortable modern look — ideal for summer occasions."
    },
    {
        id: 6,
        title: "Elite Edge Leather Biker Jacket",
        price: 5899,
        category: "Men Wear",
        rating: 4.9,
        image: "/images/men/leather_jacket.webp",
        description: "Premium genuine leather biker jacket with metallic zippers and smooth lining."
    },
    {
        id: 7,
        title: "SwiftSport Gym Vest Pack (2 pcs)",
        price: 899,
        category: "Men Wear",
        rating: 4.3,
        image: "/images/men/gym_vest.jpg",
        description: "Ultra-cool breathable gym vest pair designed for extreme workouts & sports."
    },
   
    // ---------------- WOMEN WEAR ----------------
    {
        id: 13,
        title: "SilkAura Party Saree",
        price: 3299,
        category: "Women Wear",
        rating: 4.8,
        image: "/images/women/silk_saree.webp",
        description: "Soft premium silk saree for weddings & festive functions."
    },
    {
        id: 14,
        title: "BlossomFit Floral Kurti",
        price: 1299,
        category: "Women Wear",
        rating: 4.5,
        image: "/images/women/floral_kurti.webp",
        description: "Beautiful rayon kurti with colourful floral prints."
    },
    {
        id: 15,
        title: "FlexiStretch Jeggings",
        price: 999,
        category: "Women Wear",
        rating: 4.4,
        image: "/images/women/jeggings.webp",
        description: "High elastic jeggings with soft breathable fabric."
    },
    {
        id: 16,
        title: "Classic Net Lehenga",
        price: 5499,
        category: "Women Wear",
        rating: 4.7,
        image: "/images/women/lehenga.jpg",
        description: "Designer net lehenga with embroidery and stone work."
    },
    {
        id: 17,
        title: "WinterGlow Woolen Shawl",
        price: 1399,
        category: "Women Wear",
        rating: 4.6,
        image: "/images/women/woolen_shawl.webp",
        description: "Ultra soft woolen shawl — light weight & warm."
    },
    {
        id: 18,
        title: "CozyDream Night Suit Set",
        price: 1590,
        category: "Women Wear",
        rating: 4.4,
        image: "/images/women/night_suit.jpg",
        description: "Comfortable long sleeve night suit set with cotton fabric."
    },
    {
        id: 19,
        title: "UrbanCharm Handbag",
        price: 1899,
        category: "Women Wear",
        rating: 4.5,
        image: "/images/women/handbag.jpg",
        description: "Elegant PU leather handbag with spacious storage."
    },


    // ---------------- KIDS WEAR ----------------
    {
        id: 25,
        title: "MiniRoar Dino Hoodie",
        price: 1190,
        category: "Kids Wear",
        rating: 4.6,
        image: "/images/kids/dino_hoodie.jpg",
        description: "Cute dinosaur printed winter hoodie for boys."
    },
    {
        id: 26,
        title: "LittlePrincess Frock",
        price: 1499,
        category: "Kids Wear",
        rating: 4.7,
        image: "/images/kids/frock.jpg",
        description: "Beautiful floral frock for birthday celebrations."
    },
    {
        id: 27,
        title: "PlayTime Cotton Shorts Pack (3)",
        price: 899,
        category: "Kids Wear",
        rating: 4.4,
        image: "/images/kids/shorts_pack.jpg",
        description: "Super soft kids shorts pack for daily play."
    },
    {
        id: 28,
        title: "Junior Sports Shoes",
        price: 1699,
        category: "Kids Wear",
        rating: 4.5,
        image: "/images/kids/sports_shoes.jpg",
        description: "Shock-absorb sneakers ideal for school & sports."
    },
    {
        id: 29,
        title: "Cartoon Pyjama Set",
        price: 1099,
        category: "Kids Wear",
        rating: 4.6,
        image: "/images/kids/pyjama_set.webp",
        description: "Soft cartoon printed nightwear pyjama suit."
    },
    {
        id: 30,
        title: "Kids Party Waistcoat Suit",
        price: 2499,
        category: "Kids Wear",
        rating: 4.7,
        image: "/images/kids/waistcoat_suit.webp",
        description: "Stylish 3-piece party suit for weddings & functions."
    },
    {
        id: 31,
        title: "Cute Bunny Wool Cap",
        price: 599,
        category: "Kids Wear",
        rating: 4.3,
        image: "/images/kids/wool_cap.jpg",
        description: "Adorable woolen cap with ear cover for winter."
    },
    

    // ---------------- FACE CARE & SKIN CARE ----------------
    {
        id: 37,
        title: "GlowBright Vitamin-C Face Wash",
        price: 499,
        category: "Face Care & Skin Care",
        rating: 4.7,
        image: "/images/face/vitamin_c_facewash.webp",
        description: "Deep cleansing foaming face wash for glowing and fresh skin."
    },
    {
        id: 38,
        title: "HydraBoost Daily Moisturiser",
        price: 699,
        category: "Face Care & Skin Care",
        rating: 4.6,
        image: "/images/face/moisturiser.webp",
        description: "24-hour hydration lock formula with lightweight feel."
    },
    {
        id: 39,
        title: "Charcoal Detox Peel-Off Mask",
        price: 399,
        category: "Face Care & Skin Care",
        rating: 4.4,
        image: "/images/face/charcoal_mask.webp",
        description: "Removes impurities and blackheads for deep detox."
    },
    {
        id: 40,
        title: "Aloe Vera Soothing Gel",
        price: 499,
        category: "Face Care & Skin Care",
        rating: 4.6,
        image: "/images/face/aloe_gel.webp",
        description: "Natural aloe gel for sunburn relief and skin hydration."
    },
    {
        id: 41,
        title: "Night Repair Serum",
        price: 1199,
        category: "Face Care & Skin Care",
        rating: 4.7,
        image: "/images/face/night_serum.webp",
        description: "Anti-aging serum that reduces wrinkles & enhances glow."
    },
    {
        id: 42,
        title: "SPF 50 Sunscreen Lotion",
        price: 699,
        category: "Face Care & Skin Care",
        rating: 4.5,
        image: "/images/face/sunscreen.webp",
        description: "Broad spectrum SPF formula suitable for all skin types."
    },
    {
        id: 43,
        title: "Coffee Face Scrub",
        price: 449,
        category: "Face Care & Skin Care",
        rating: 4.4,
        image: "/images/face/coffee_scrub.webp",
        description: "Exfoliating scrub for smooth skin and tan removal."
    },


    // ---------------- ELECTRONICS ----------------
    {
        id: 49,
        title: "SoundMax Wireless Earbuds",
        price: 1999,
        category: "Electronics",
        rating: 4.6,
        image: "/images/electronics/earbuds.jpg",
        description: "Bass-boost wireless earbuds with long battery life."
    },
    {
        id: 50,
        title: "VoltPro Smart Watch",
        price: 3499,
        category: "Electronics",
        rating: 4.7,
        image: "/images/electronics/smartwatch.jpg",
        description: "Fitness tracking smartwatch with AMOLED display."
    },
    {
        id: 51,
        title: "TurboCharge Power Bank 20000mAh",
        price: 1799,
        category: "Electronics",
        rating: 4.5,
        image: "/images/electronics/powerbank.webp",
        description: "Fast charging supported dual-output power bank."
    },
    {
        id: 52,
        title: "Flex Mechanical Keyboard",
        price: 3999,
        category: "Electronics",
        rating: 4.6,
        image: "/images/electronics/keyboard.jpg",
        description: "Tactile mechanical keyboard with RGB backlight."
    },
    {
        id: 53,
        title: "ProGamer Wireless Mouse",
        price: 899,
        category: "Electronics",
        rating: 4.4,
        image: "/images/electronics/mouse.webp",
        description: "Ergonomic gaming mouse with silent keys."
    },

    {
        id: 55,
        title: "BassBlaster Bluetooth Speaker",
        price: 2299,
        category: "Electronics",
        rating: 4.6,
        image: "/images/electronics/speaker.jpg",
        description: "Portable speaker with deep bass & stereo sound."
    },
  
    // ---------------- FOOTWEAR ----------------
    {
        id: 73,
        title: "StrideMax Running Shoes",
        price: 2499,
        category: "Footwear",
        rating: 4.6,
        image: "/images/footwear/running_shoes.webp",
        description: "Lightweight running shoes with advanced grip."
    },
    {
        id: 74,
        title: "UrbanWalk Sneakers",
        price: 1999,
        category: "Footwear",
        rating: 4.5,
        image: "/images/footwear/sneakers.webp",
        description: "Fashion sneakers with cushioned comfort."
    },
    {
        id: 75,
        title: "ComfortZone Office Sandals",
        price: 1599,
        category: "Footwear",
        rating: 4.4,
        image: "/images/footwear/office_sandals.jpg",
        description: "Anti-slip formal sandals for daily comfort."
    },
    {
        id: 76,
        title: "RoyalLeather Loafers",
        price: 2299,
        category: "Footwear",
        rating: 4.7,
        image: "/images/footwear/loafers.webp",
        description: "Premium PU loafers for classy fashion."
    },
    {
        id: 77,
        title: "FlipLite EVA Slippers",
        price: 449,
        category: "Footwear",
        rating: 4.3,
        image: "/images/footwear/slippers.jpg",
        description: "Soft EVA slippers ideal for home & outdoor use."
    },
    {
        id: 78,
        title: "GlideFit Sports Sandals",
        price: 1199,
        category: "Footwear",
        rating: 4.4,
        image: "/images/footwear/sports_sandals.jpg",
        description: "Tough sports sandals with super grip sole."
    },
  

    {
        id: 1,
        name: "RoyalLeather Loafers",
        price: 2299,
        image: "/images/footwear/loafers.webp",
        tag: "trending"
    },

    {
        id: 2,
        name: "BassBlaster Bluetooth Speaker",
        price: 2299,
        image: "/images/electronics/speaker.jpg",
        tag: "trending"
    },
        
    {
        id: 3,
        name: "SwiftSport Gym Vest Pack (2 pcs)",
        price: 899,
        image: "/images/men/gym_vest.jpg",
        tag: "trending"
    },
        

    {
        id: 4,
        name: "Luxury Face Serum",
        price: 1299,
        image: "/images/face/face-serum.webp",
        tag: "trending"
    },
    {
        id: 7,
        name: "Women Sneakers",
        price: 1799,
        discount: 15, // 15% discount
        image: "/images/footwear/shoes.jpg",
        category: "Footwear",
        tag: "flash"
    },
    {
        id: 41,
        name: "Men Premium Running Shoes",
        price: 2499,
        discount: 20,
        image: "/images/footwear/shoes-men-running.jpg",
        category: "Footwear",
        tag: "flash"
    },
    {
        id: 42,
        name: "Women Stylish Crop Jacket",
        price: 1899,
        discount: 10,
        image: "/images/women/women-crop-jacket.webp",
        category: "Women Wear",
        tag: "flash"
    },
    {
        id: 43,
        name: "Kids Winter Hoodie",
        price: 999,
        discount: 5,
        image: "/images/kids/kids-hoodie.jpg",
        category: "Kids Wear",
        tag: "flash"
    },
    {
        id: 44,
        name: "Luxury Face Serum",
        price: 1299,
        discount: 25,
        image: "/images/face/face-serum.webp",
        category: "Face Care & Skin Care",
        tag: "flash"
    },
    {
        id: 45,
        name: "Men Slim Fit Casual Shirt",
        price: 1149,
        discount: 15,
        image: "/images/men/men-casual-shirt.webp",
        category: "Men Wear",
        tag: "flash"
    },
    {
        id: 46,
        name: "Wireless Bluetooth Earbuds",
        price: 2199,
        discount: 30,
        image: "/images/electronics/earbuds.jpg",
        category: "Electronics",
        tag: "flash"
    },

    {
        id: 50,
        name: "VoltPro Smart Watch",
        price: 3499,
        discount: 30,
        category: "Electronics",
        image: "/images/electronics/smartwatch.jpg",
        tag: "flash"
    },
   



];

export default products;
