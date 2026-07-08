export type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
  category: string;
};

export const products: Product[] = [
  {
    id: 1,
    name: "Sport T-shirt",
    price: 299,
    image: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=500&auto=format&fit=crop&q=60",
    description: "En ventilerande t-shirt för högintensiv träning.",
    category: "Herr"
  },
  {
    id: 2,
    name: "Löparshorts",
    price: 399,
    image: "https://images.unsplash.com/photo-1594381898411-846e7d193883?w=500&auto=format&fit=crop&q=60",
    description: "Lätta shorts med god rörelsefrihet.",
    category: "Herr"
  },
  {
    id: 3,
    name: "Träningshoodie",
    price: 599,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&auto=format&fit=crop&q=60",
    description: "Håll dig varm före och efter passet.",
    category: "Unisex"
  },
  {
    id: 4,
    name: "Yoga-tights",
    price: 499,
    image: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=500&auto=format&fit=crop&q=60",
    description: "Stretchiga tights med hög midja.",
    category: "Dam"
  },
  {
    id: 5,
    name: "Sport-BH",
    price: 349,
    image: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?w=500&auto=format&fit=crop&q=60",
    description: "Maximal support för tuffa pass.",
    category: "Dam"
  },
  {
    id: 6,
    name: "Löparskor",
    price: 1299,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&auto=format&fit=crop&q=60",
    description: "Responsiv dämpning för asfalt och skog.",
    category: "Skor"
  }
];
