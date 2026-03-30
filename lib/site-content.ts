export const siteContent = {
  brandName: "Eat N Play",
  productName: "Premium Dining & Entertainment Experience",
  headline: "Where Food Meets Fun",
  tagline: "Taste, vibes, and entertainment in one destination.",
  story: "Rajahmundry's premium spot for dining, ambience, and joyful moments.",
  menuShowcaseImage: "/frames/ezgif-frame-120.jpg",
  features: [
    {
      eyebrow: "01",
      title: "Multi-Cuisine Delight",
      copy: "Indian, Chinese, and Continental plates curated with a polished, occasion-worthy finish."
    },
    {
      eyebrow: "02",
      title: "Live Entertainment & Gaming",
      copy: "An immersive mix of music, energy, and playful experiences that turns every visit into an event."
    },
    {
      eyebrow: "03",
      title: "Premium Ambience",
      copy: "A refined social setting designed for families, friends, celebrations, and long evenings well spent."
    }
  ],
  details: [
    {
      label: "Chicken Mughlai Biryani",
      price: "Rs. 399",
      image:
        "https://images.pexels.com/photos/32825909/pexels-photo-32825909.jpeg?auto=compress&cs=tinysrgb&w=800",
      value:
        "Signature biryani layered with chicken, eggs, and Mughlai gravy. Popular menu item listed at Eat'nPlay Rajahmundry."
    },
    {
      label: "Chicken Fry Piece Biryani",
      price: "Rs. 369",
      image:
        "https://images.pexels.com/photos/4224304/pexels-photo-4224304.jpeg?auto=compress&cs=tinysrgb&w=800",
      value:
        "Andhra-style pulao topped with spicy chicken fry for a richer, more robust biryani plate."
    },
    {
      label: "Prawn Fry Piece Biryani",
      price: "Rs. 429",
      image:
        "https://images.pexels.com/photos/34217290/pexels-photo-34217290.jpeg?auto=compress&cs=tinysrgb&w=800",
      value:
        "Fragrant rice paired with spicy prawn fry for a seafood-forward signature biryani option."
    },
    {
      label: "Mixed Mughlai Biryani",
      price: "Rs. 429",
      image:
        "https://images.pexels.com/photos/32986470/pexels-photo-32986470.jpeg?auto=compress&cs=tinysrgb&w=800",
      value:
        "A loaded Mughlai-style biryani with mutton, chicken, prawns, and egg in one indulgent serving."
    },
    {
      label: "Tangadi Kebab",
      price: "Rs. 259",
      image:
        "https://images.pexels.com/photos/29173124/pexels-photo-29173124.jpeg?auto=compress&cs=tinysrgb&w=800",
      value:
        "Marinated chicken legs grilled with tandoori flavour for a richer starter-style plate."
    },
    {
      label: "Chicken Tikka",
      price: "Rs. 499",
      image:
        "https://images.pexels.com/photos/30749024/pexels-photo-30749024.jpeg?auto=compress&cs=tinysrgb&w=800",
      value:
        "Tender boneless chicken, marinated and grilled for a classic tandoori-style platter."
    },
    {
      label: "Tandoori Chicken",
      price: "Rs. 440",
      image:
        "https://images.pexels.com/photos/30749027/pexels-photo-30749027.jpeg?auto=compress&cs=tinysrgb&w=800",
      value:
        "Succulent chicken pieces cooked in a spiced yogurt marinade for a full-flavour grill option."
    },
    {
      label: "Apollo Fish",
      price: "Rs. 399",
      image:
        "https://images.pexels.com/photos/32154819/pexels-photo-32154819.jpeg?auto=compress&cs=tinysrgb&w=800",
      value:
        "Crunchy fried fish tossed with yogurt sauce, green chilies, and curry leaves for a bold Andhra-style bite."
    },
    {
      label: "Loose Prawns",
      price: "Rs. 440",
      image:
        "https://images.pexels.com/photos/29905220/pexels-photo-29905220.jpeg?auto=compress&cs=tinysrgb&w=800",
      value:
        "Crispy prawn pieces tossed with onion and chilies for a punchy seafood starter."
    },
    {
      label: "Pachi Mirchi Kodi Pulav",
      price: "Rs. 399",
      image:
        "https://images.pexels.com/photos/12737817/pexels-photo-12737817.jpeg?auto=compress&cs=tinysrgb&w=800",
      value:
        "A spicy fusion pulav with green-chili chicken fry, featured as one of the standout rice dishes on the menu."
    },
    {
      label: "Chicken Fried Rice",
      price: "Rs. 310",
      image:
        "https://images.pexels.com/photos/4940832/pexels-photo-4940832.jpeg?auto=compress&cs=tinysrgb&w=800",
      value:
        "A quick favourite with stir-fried rice and chicken, suited for lighter sharing or individual dining."
    },
    {
      label: "Chicken Schezwan Noodles",
      price: "Rs. 300",
      image:
        "https://images.pexels.com/photos/34599519/pexels-photo-34599519.jpeg?auto=compress&cs=tinysrgb&w=800",
      value:
        "Soft noodles tossed in schezwan sauce with chicken for a spicy Indo-Chinese option."
    },
    {
      label: "Butter Chicken Curry",
      price: "Rs. 350",
      image:
        "https://images.pexels.com/photos/29685054/pexels-photo-29685054.jpeg?auto=compress&cs=tinysrgb&w=800",
      value:
        "Chicken cooked in tomato puree, cream, and butter for a richer North Indian-style main course."
    }
  ],
  ctaHeadline: "Ready to Experience Eat N Play?",
  ctaMessage:
    "Book your table now and enjoy a perfect blend of food, fun, and unforgettable memories.",
  ctaButtonText: "Reserve Your Table",
  venueInfo: {
    address:
      "Road, Y Junction Park, Beside HP Petrol Bunk Jampeta, Kambala Peta, Rajamahendravaram, Andhra Pradesh 533103, India",
    hours: "Open daily: 11:00 AM - 11:00 PM",
    website: "http://www.eatnplay.in/",
    mapsLabel: "Rajahmundry, Andhra Pradesh",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=Eat+N+Play+Rajahmundry+Andhra+Pradesh",
    region: "Rajamahendravaram, Andhra Pradesh 533103",
    serviceNote: "Dining, entertainment, family outings, and celebration nights."
  }
} as const;

export type SiteContent = typeof siteContent;
