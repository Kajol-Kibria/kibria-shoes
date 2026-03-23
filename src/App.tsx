import { type FormEvent, useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ClipboardList,
  Facebook,
  Heart,
  Instagram,
  LayoutDashboard,
  LogOut,
  Menu,
  Minus,
  Package,
  Plus,
  Search,
  ShieldCheck,
  ShoppingCart,
  Star,
  Trash2,
  Users,
} from "lucide-react";
import {
  BrowserRouter,
  Link,
  Navigate,
  Outlet,
  Route,
  Routes,
  useNavigate,
  useParams,
} from "react-router-dom";

type Audience = "Man" | "Woman" | "Boy" | "Child";
type OrderStatus = "Pending" | "Paid" | "Shipped" | "Delivered" | "Cancelled";

type Product = {
  id: number;
  name: string;
  description: string;
  price: number;
  salePrice?: number;
  sku: string;
  stock: number;
  image: string;
  audience: Audience;
  category: string;
  sizes: string[];
  colors: string[];
  isNew?: boolean;
};

type CartItem = {
  productId: number;
  quantity: number;
  size: string;
  color: string;
};

type ShippingInfo = {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zip: string;
};

type Order = {
  id: string;
  items: CartItem[];
  total: number;
  status: OrderStatus;
  shipping: ShippingInfo;
  paymentMethod: string;
  createdAt: string;
};

const INITIAL_PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Kibria Air Swift",
    description: "Lightweight running shoe for all-day comfort and speed.",
    price: 4599,
    salePrice: 3999,
    sku: "KIB-MAN-001",
    stock: 18,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=900&auto=format&fit=crop",
    audience: "Man",
    category: "Running",
    sizes: ["7", "8", "9", "10"],
    colors: ["Black", "White"],
    isNew: true,
  },
  {
    id: 2,
    name: "Kibria Urban Drift",
    description: "Street-ready sneaker with a modern silhouette.",
    price: 4999,
    salePrice: 4299,
    sku: "KIB-MAN-002",
    stock: 12,
    image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=900&auto=format&fit=crop",
    audience: "Man",
    category: "Casual",
    sizes: ["8", "9", "10", "11"],
    colors: ["Grey", "Blue"],
    isNew: true,
  },
  {
    id: 3,
    name: "Kibria Bloom Step",
    description: "Soft-cushion everyday pair for a clean minimal look.",
    price: 3899,
    sku: "KIB-WOM-001",
    stock: 15,
    image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=900&auto=format&fit=crop",
    audience: "Woman",
    category: "Lifestyle",
    sizes: ["5", "6", "7", "8"],
    colors: ["Cream", "Pink"],
    isNew: true,
  },
  {
    id: 4,
    name: "Kibria Motion Flex",
    description: "Performance trainer made for dynamic movement.",
    price: 5399,
    salePrice: 4699,
    sku: "KIB-WOM-002",
    stock: 10,
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=900&auto=format&fit=crop",
    audience: "Woman",
    category: "Training",
    sizes: ["6", "7", "8", "9"],
    colors: ["White", "Sky"],
  },
  {
    id: 5,
    name: "Kibria Junior Jet",
    description: "Durable everyday shoe for active kids.",
    price: 2899,
    salePrice: 2499,
    sku: "KIB-BOY-001",
    stock: 24,
    image: "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?q=80&w=900&auto=format&fit=crop",
    audience: "Boy",
    category: "School",
    sizes: ["2", "3", "4", "5"],
    colors: ["Grey", "Yellow"],
    isNew: true,
  },
  {
    id: 6,
    name: "Kibria Mini Blaze",
    description: "Lightweight pair with extra grip and breathability.",
    price: 2799,
    sku: "KIB-BOY-002",
    stock: 17,
    image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?q=80&w=900&auto=format&fit=crop",
    audience: "Boy",
    category: "Sports",
    sizes: ["2", "3", "4", "5"],
    colors: ["Black", "Red"],
  },
  {
    id: 7,
    name: "Kibria Little Comet",
    description: "Easy-slip, soft inner lining shoe for children.",
    price: 2399,
    salePrice: 1999,
    sku: "KIB-CHD-001",
    stock: 7,
    image: "https://images.unsplash.com/photo-1514989940723-e8e51635b782?q=80&w=900&auto=format&fit=crop",
    audience: "Child",
    category: "Daily Wear",
    sizes: ["11C", "12C", "13C"],
    colors: ["Beige", "Brown"],
    isNew: true,
  },
  {
    id: 8,
    name: "Kibria Tiny Sprint",
    description: "Comfort-first child sneaker with anti-slip sole.",
    price: 2199,
    sku: "KIB-CHD-002",
    stock: 5,
    image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=900&auto=format&fit=crop",
    audience: "Child",
    category: "Play",
    sizes: ["11C", "12C", "13C"],
    colors: ["Blue", "White"],
  },
];

const REVIEWS = [
  {
    id: 1,
    name: "Ava Rahman",
    text: "I ordered two pairs and both were premium. Clean design, perfect fit, and quick delivery.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=300&auto=format&fit=crop",
    rating: 5,
  },
  {
    id: 2,
    name: "Otis Khan",
    text: "Excellent support and very easy checkout. The admin order status updates were instant.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop",
    rating: 4,
  },
];

const formatPrice = (amount: number): string => `₹ ${amount.toFixed(2)}`;

const readLocalStorage = <T,>(key: string, fallback: T): T => {
  const raw = localStorage.getItem(key);
  if (!raw) {
    return fallback;
  }
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
};

const customerRouteClass = "hover:text-black text-gray-500 transition";


function SiteNavbar({ cartCount, isAdminAuthenticated }: { cartCount: number; isAdminAuthenticated: boolean }) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  // Animation logic
  const [drawerVisible, setDrawerVisible] = useState(false);
  useEffect(() => {
    let timeout: NodeJS.Timeout;
    if (mobileNavOpen) {
      setDrawerVisible(true);
    } else {
      timeout = setTimeout(() => setDrawerVisible(false), 200);
    }
    return () => timeout && clearTimeout(timeout);
  }, [mobileNavOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/95 backdrop-blur">
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-6 py-5 lg:px-12">
        <Link to="/" className="text-2xl font-extrabold tracking-tight sm:text-3xl">
          Kibria Shoes
        </Link>
        {/* Desktop Navbar */}
        <nav className="hidden items-center gap-9 text-sm font-medium md:flex">
          <Link to="/" className="text-black">
            Home
          </Link>
          <Link to="/shop" className={customerRouteClass}>
            Shop
          </Link>
          <Link to="/collection" className={customerRouteClass}>
            Collection
          </Link>
          <Link to="/customize" className={customerRouteClass}>
            Customize
          </Link>
        </nav>
        <div className="flex items-center gap-5">
          <Link to="/shop" className="text-gray-700 transition hover:text-black" aria-label="Search products">
            <Search className="h-5 w-5" />
          </Link>
          <Link to="/cart" className="relative text-gray-700 transition hover:text-black" aria-label="Shopping cart">
            <ShoppingCart className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 rounded-full bg-[#ff8a8a] px-1.5 text-[10px] font-bold text-black">
                {cartCount}
              </span>
            )}
          </Link>
          <Link
            to={isAdminAuthenticated ? "/admin" : "/admin/login"}
            className="text-gray-700 transition hover:text-black"
            aria-label="Admin"
          >
            <ShieldCheck className="h-5 w-5" />
          </Link>
          {/* Mobile menu hamburger */}
          <button
            className="md:hidden"
            aria-label="Open mobile menu"
            onClick={() => setMobileNavOpen(true)}
            type="button"
          >
            <Menu className="h-5 w-5 text-gray-700" />
          </button>
        </div>
      </div>
      {/* Mobile Nav Drawer with animation */}
      {drawerVisible && (
        <div
          className={`fixed inset-0 z-[60] h-screen w-screen flex md:hidden`}
          style={{ minHeight: '100vh' }}
        >
          {/* Overlay */}
          <button
            className={`fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-200 ${mobileNavOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
            style={{ zIndex: 60 }}
            aria-label="Close mobile menu"
            onClick={() => setMobileNavOpen(false)}
            type="button"
            tabIndex={-1}
          />
          {/* Side Drawer */}
          <div
            className={`
              fixed left-0 top-0 h-full w-4/5 max-w-xs bg-white shadow-2xl z-[61] flex flex-col
              transition-transform duration-200
              ${mobileNavOpen ? 'translate-x-0' : '-translate-x-full'}
            `}
            style={{ minWidth: 250, height: '100vh' }}
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-black/10 bg-white">
              <Link
                to="/"
                className="text-xl font-extrabold tracking-tight"
                onClick={() => setMobileNavOpen(false)}
              >
                Kibria Shoes
              </Link>
              <button
                className="p-1 rounded hover:bg-black/5 transition"
                aria-label="Close mobile menu"
                onClick={() => setMobileNavOpen(false)}
                type="button"
              >
                <svg height={22} width={22} stroke="currentColor" fill="none" viewBox="0 0 22 22">
                  <line x1="6" y1="6" x2="16" y2="16" strokeWidth="2" strokeLinecap="round" />
                  <line x1="16" y1="6" x2="6" y2="16" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
            </div>
            <nav className="flex flex-col text-base font-semibold pt-3 pb-5 bg-white h-full">
              <Link
                to="/"
                className="px-6 py-3 border-b border-black/10 hover:bg-black/5 transition"
                onClick={() => setMobileNavOpen(false)}
              >
                Home
              </Link>
              <Link
                to="/shop"
                className="px-6 py-3 border-b border-black/10 hover:bg-black/5 transition"
                onClick={() => setMobileNavOpen(false)}
              >
                Shop
              </Link>
              <Link
                to="/collection"
                className="px-6 py-3 border-b border-black/10 hover:bg-black/5 transition"
                onClick={() => setMobileNavOpen(false)}
              >
                Collection
              </Link>
              <Link
                to="/customize"
                className="px-6 py-3 border-b border-black/10 hover:bg-black/5 transition"
                onClick={() => setMobileNavOpen(false)}
              >
                Customize
              </Link>
              <Link
                to="/cart"
                className="px-6 py-3 border-b border-black/10 hover:bg-black/5 flex items-center transition"
                onClick={() => setMobileNavOpen(false)}
              >
                <ShoppingCart className="mr-2 h-5 w-5 text-gray-700" /> Cart
                {cartCount > 0 && (
                  <span className="ml-2 rounded-full bg-[#ff8a8a] px-1.5 text-xs font-bold text-black">
                    {cartCount}
                  </span>
                )}
              </Link>
              <Link
                to={isAdminAuthenticated ? "/admin" : "/admin/login"}
                className="px-6 py-3 border-b border-black/10 hover:bg-black/5 flex items-center transition"
                onClick={() => setMobileNavOpen(false)}
              >
                <ShieldCheck className="mr-2 h-5 w-5 text-gray-700" /> Admin
              </Link>
              {/* Optionally space-filler for full-height */}
              <div className="flex-1" />
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="mt-20 bg-black px-6 pb-10 pt-16 text-white lg:px-16">
      <div className="mx-auto grid max-w-[1440px] gap-10 md:grid-cols-3">
        <div>
          <h2 className="text-3xl font-black tracking-tight">Kibria Shoes</h2>
          <p className="mt-4 max-w-sm text-sm text-gray-400">
            Premium footwear for every day. Built around comfort, style, and confidence.
          </p>
          <div className="mt-6 flex gap-3">
            <a href="#" className="rounded-full bg-white p-2 text-black">
              <Facebook className="h-4 w-4" />
            </a>
            <a href="#" className="rounded-full bg-white p-2 text-black">
              <Instagram className="h-4 w-4" />
            </a>
          </div>
        </div>
        <div>
          <h3 className="text-lg font-semibold">Subscribe for updates</h3>
          <div className="mt-4 flex overflow-hidden rounded bg-white p-1">
            <input
              type="email"
              placeholder="Enter Email"
              className="w-full px-3 py-2 text-sm text-black outline-none"
            />
            <button className="bg-black px-4 text-xs font-semibold text-white">SUBSCRIBE</button>
          </div>
        </div>
        <div className="text-sm text-gray-300">
          <h3 className="text-lg font-semibold text-white">Quick Links</h3>
          <div className="mt-4 flex flex-col gap-2">
            <Link to="/" className="hover:text-white">
              Home
            </Link>
            <Link to="/shop" className="hover:text-white">
              Shop
            </Link>
            <Link to="/cart" className="hover:text-white">
              Cart
            </Link>
            <Link to="/admin/login" className="hover:text-white">
              Admin
            </Link>
          </div>
        </div>
      </div>
      <p className="mx-auto mt-12 max-w-[1440px] border-t border-white/10 pt-6 text-center text-xs text-gray-500">
        www.kibriashoes.com | All rights reserved
      </p>
    </footer>
  );
}

function HeroSection() {
  return (
    <section className="relative mx-auto flex min-h-[75vh] w-full max-w-[1440px] flex-col justify-between overflow-hidden px-6 py-14 md:flex-row lg:px-16 lg:py-16">
      <div className="z-10 flex max-w-xl flex-col justify-center pt-4">
        <h1 className="text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
          Find Your
          <br />
          Sole Mate
          <br />
          With Us
        </h1>
        <p className="mt-6 max-w-md text-lg text-gray-600">
          Modern silhouettes, trusted quality, and premium comfort built into every step.
        </p>
        <Link to="/shop" className="mt-8 inline-flex w-fit bg-black px-10 py-4 text-sm font-bold text-white shadow-lg transition hover:bg-gray-800">
          Shop Now
        </Link>
      </div>
      <div className="relative mt-10 flex w-full items-center justify-center md:mt-0 md:w-1/2">
        <span className="absolute left-0 top-1/2 -translate-y-1/2 -rotate-90 text-[90px] font-black tracking-tight text-black/10 lg:text-[150px]">
          ULTIMATE
        </span>
        <img
          src="https://images.unsplash.com/photo-1595341888016-a392ef81b7de?q=80&w=1200&auto=format&fit=crop"
          alt="Featured Kibria shoe"
          className="w-full max-w-2xl object-contain drop-shadow-[0_22px_24px_rgba(0,0,0,0.25)]"
        />
        <div className="absolute bottom-6 right-2 bg-white/95 px-6 py-3 text-right">
          <p className="text-3xl font-bold">Kibria Trend Pro</p>
          <p className="text-xl text-gray-500">{formatPrice(3999)}</p>
        </div>
      </div>
    </section>
  );
}

function BrandTicker() {
  return (
    <section className="overflow-hidden bg-black py-6 text-white">
      <div className="animate-marquee flex w-max items-center gap-16 pr-16 text-3xl font-semibold">
        {Array.from({ length: 10 }).map((_, index) => (
          <div key={`brand-${index}`} className="flex items-center gap-16">
            <span>ebay</span>
            <span>amazon.com</span>
            <span>AJIO</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function ProductPreviewCard({
  product,
  onQuickAdd,
}: {
  product: Product;
  onQuickAdd: (product: Product) => void;
}) {
  return (
    <div className="border border-gray-200 p-4 transition hover:shadow-lg">
      <Link to={`/product/${product.id}`}>
        <img src={product.image} alt={product.name} className="h-52 w-full object-cover" />
      </Link>
      <h3 className="mt-4 text-lg font-semibold">{product.name}</h3>
      <div className="mt-2 flex items-center gap-3">
        <span className="font-bold">{formatPrice(product.salePrice ?? product.price)}</span>
        {product.salePrice && <span className="text-sm text-gray-400 line-through">{formatPrice(product.price)}</span>}
      </div>
      <div className="mt-4 flex items-center justify-between">
        <Link to={`/product/${product.id}`} className="text-sm font-semibold text-gray-700 hover:text-black">
          View Details
        </Link>
        <button onClick={() => onQuickAdd(product)} className="rounded-full bg-black p-2 text-white">
          <ArrowUpRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

function HomePage({ products, onQuickAdd }: { products: Product[]; onQuickAdd: (product: Product) => void }) {
  const [popularIndex, setPopularIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<Audience>("Man");
  const popularProducts = products.slice(0, 4);
  const bestSelling = products.filter((product) => product.audience === activeTab);

  return (
    <>
      <HeroSection />
      <BrandTicker />

      <section className="mx-auto grid w-full max-w-[1440px] gap-8 px-6 py-20 lg:grid-cols-[280px_1fr] lg:px-16">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-gray-600">Our Trending Shoe</p>
          <h2 className="mt-3 text-4xl font-bold leading-tight">Most Popular Products</h2>
          <Link to="/shop" className="mt-6 inline-block bg-black px-7 py-3 text-sm font-bold text-white">
            Explore
          </Link>
        </div>
        <div>
          <div className="mb-4 flex justify-end gap-2">
            <button
              onClick={() => setPopularIndex((prev) => (prev === 0 ? popularProducts.length - 1 : prev - 1))}
              className="rounded-full border border-black/20 p-2 hover:bg-black hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => setPopularIndex((prev) => (prev + 1) % popularProducts.length)}
              className="rounded-full border border-black/20 p-2 hover:bg-black hover:text-white"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {Array.from({ length: 3 }).map((_, idx) => {
              const product = popularProducts[(popularIndex + idx) % popularProducts.length];
              return <ProductPreviewCard key={`${product.id}-${idx}`} product={product} onQuickAdd={onQuickAdd} />;
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1440px] px-6 lg:px-16">
        <div className="relative overflow-hidden bg-[#ff8a8a] px-8 py-10 text-white lg:px-12 lg:py-14">
          <div className="grid items-center gap-8 md:grid-cols-2">
            <img
              src="https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=1000&auto=format&fit=crop"
              alt="Promotional pair"
              className="h-80 w-full object-cover"
            />
            <div>
              <h2 className="text-5xl font-bold leading-tight">Are you ready to lead the way</h2>
              <p className="mt-4 max-w-md text-lg">New drop is live. Explore the latest collection from Kibria Shoes.</p>
              <Link to="/collection" className="mt-6 inline-block bg-white px-8 py-3 font-bold text-[#ff8a8a]">
                Explore
              </Link>
            </div>
          </div>
          <span className="pointer-events-none absolute -bottom-10 left-4 text-[140px] font-black uppercase text-white/20">Kibria</span>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1440px] px-6 py-20 lg:px-16">
        <h2 className="text-center text-4xl font-bold">Best Selling</h2>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          {(["Man", "Woman", "Boy", "Child"] as Audience[]).map((audience) => (
            <button
              key={audience}
              onClick={() => setActiveTab(audience)}
              className={`border px-7 py-2 text-sm font-semibold ${
                activeTab === audience ? "bg-black text-white" : "border-black text-black"
              }`}
            >
              {audience}
            </button>
          ))}
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {bestSelling.map((product) => (
            <div key={product.id} className="border border-gray-200 p-4">
              <div className="mb-3 flex items-center justify-between">
                {product.isNew ? <span className="bg-black px-2 py-1 text-xs text-white">New</span> : <span />}
                <Heart className="h-4 w-4 text-gray-400" />
              </div>
              <Link to={`/product/${product.id}`}>
                <img src={product.image} alt={product.name} className="h-56 w-full object-cover" />
              </Link>
              <p className="mt-4 text-lg font-semibold">{product.name}</p>
              <div className="mt-2 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-bold">{formatPrice(product.salePrice ?? product.price)}</span>
                  {product.salePrice && (
                    <span className="text-sm text-gray-400 line-through">{formatPrice(product.price)}</span>
                  )}
                </div>
                <button onClick={() => onQuickAdd(product)} className="rounded-full bg-black p-2 text-white">
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1440px] px-6 pb-10 lg:px-16">
        <h2 className="text-center text-4xl font-bold">Customer Review</h2>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {REVIEWS.map((review) => (
            <div key={review.id} className="border border-gray-200 bg-gray-50 p-6">
              <div className="flex gap-4">
                <img src={review.image} alt={review.name} className="h-20 w-20 object-cover" />
                <div>
                  <p className="text-xl font-semibold">{review.name}</p>
                  <div className="mt-1 flex gap-1 text-yellow-500">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star key={`rating-${review.id}-${idx}`} className={`h-4 w-4 ${idx < review.rating ? "fill-current" : ""}`} />
                    ))}
                  </div>
                  <p className="mt-2 text-sm text-gray-600">{review.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function ShopPage({ products, onQuickAdd }: { products: Product[]; onQuickAdd: (product: Product) => void }) {
  const [query, setQuery] = useState("");
  const [audience, setAudience] = useState<Audience | "All">("All");
  const [sort, setSort] = useState("featured");

  const filtered = useMemo(() => {
    const byAudience = audience === "All" ? products : products.filter((product) => product.audience === audience);
    const byQuery = byAudience.filter((product) =>
      `${product.name} ${product.category}`.toLowerCase().includes(query.toLowerCase().trim()),
    );
    if (sort === "price-low") {
      return [...byQuery].sort((a, b) => (a.salePrice ?? a.price) - (b.salePrice ?? b.price));
    }
    if (sort === "price-high") {
      return [...byQuery].sort((a, b) => (b.salePrice ?? b.price) - (a.salePrice ?? a.price));
    }
    if (sort === "new") {
      return [...byQuery].sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)));
    }
    return byQuery;
  }, [products, query, audience, sort]);

  return (
    <main className="mx-auto w-full max-w-[1440px] px-6 py-12 lg:px-16">
      <h1 className="text-4xl font-bold">Shop</h1>
      <div className="mt-6 grid gap-3 md:grid-cols-4">
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search products"
          className="border border-gray-300 px-3 py-2"
        />
        <select
          value={audience}
          onChange={(event) => setAudience(event.target.value as Audience | "All")}
          className="border border-gray-300 px-3 py-2"
        >
          <option value="All">All</option>
          <option value="Man">Man</option>
          <option value="Woman">Woman</option>
          <option value="Boy">Boy</option>
          <option value="Child">Child</option>
        </select>
        <select value={sort} onChange={(event) => setSort(event.target.value)} className="border border-gray-300 px-3 py-2">
          <option value="featured">Featured</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="new">Newest</option>
        </select>
        <p className="self-center text-right text-sm text-gray-500">{filtered.length} items</p>
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {filtered.map((product) => (
          <ProductPreviewCard key={product.id} product={product} onQuickAdd={onQuickAdd} />
        ))}
      </div>
    </main>
  );
}

function ProductDetailsPage({ products, onAddToCart }: { products: Product[]; onAddToCart: (product: Product, size: string, color: string, quantity: number) => void }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const productId = Number(id);
  const product = products.find((candidate) => candidate.id === productId);

  const [size, setSize] = useState("");
  const [color, setColor] = useState("");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      setSize(product.sizes[0]);
      setColor(product.colors[0]);
      setQuantity(1);
    }
  }, [product]);

  if (!product) {
    return (
      <main className="mx-auto w-full max-w-[1440px] px-6 py-12 lg:px-16">
        <p className="text-lg font-semibold">Product not found.</p>
      </main>
    );
  }

  return (
    <main className="mx-auto grid w-full max-w-[1440px] gap-10 px-6 py-12 md:grid-cols-2 lg:px-16">
      <img src={product.image} alt={product.name} className="h-[520px] w-full object-cover" />
      <div>
        <p className="text-sm uppercase text-gray-500">SKU: {product.sku}</p>
        <h1 className="mt-2 text-4xl font-bold">{product.name}</h1>
        <p className="mt-3 text-gray-600">{product.description}</p>
        <div className="mt-4 flex items-center gap-3">
          <span className="text-2xl font-bold">{formatPrice(product.salePrice ?? product.price)}</span>
          {product.salePrice && <span className="text-gray-400 line-through">{formatPrice(product.price)}</span>}
        </div>
        <p className="mt-2 text-sm text-gray-500">Stock: {product.stock}</p>

        <div className="mt-6">
          <p className="font-semibold">Size</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {product.sizes.map((itemSize) => (
              <button
                key={itemSize}
                onClick={() => setSize(itemSize)}
                className={`border px-4 py-2 ${size === itemSize ? "bg-black text-white" : "border-black"}`}
              >
                {itemSize}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6">
          <p className="font-semibold">Color</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {product.colors.map((itemColor) => (
              <button
                key={itemColor}
                onClick={() => setColor(itemColor)}
                className={`border px-4 py-2 ${color === itemColor ? "bg-black text-white" : "border-black"}`}
              >
                {itemColor}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 flex items-center gap-3">
          <button
            onClick={() => setQuantity((prev) => (prev > 1 ? prev - 1 : prev))}
            className="border border-black p-2"
          >
            <Minus className="h-4 w-4" />
          </button>
          <span className="w-10 text-center text-lg font-semibold">{quantity}</span>
          <button
            onClick={() => setQuantity((prev) => (prev < product.stock ? prev + 1 : prev))}
            className="border border-black p-2"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-8 flex gap-3">
          <button
            onClick={() => onAddToCart(product, size, color, quantity)}
            className="bg-black px-8 py-3 text-sm font-bold text-white"
          >
            Add to Cart
          </button>
          <button onClick={() => navigate("/cart")} className="border border-black px-8 py-3 text-sm font-bold">
            Go to Cart
          </button>
        </div>
      </div>
    </main>
  );
}

function CartPage({
  products,
  cart,
  onQuantityChange,
  onRemove,
}: {
  products: Product[];
  cart: CartItem[];
  onQuantityChange: (index: number, quantity: number) => void;
  onRemove: (index: number) => void;
}) {
  const cartDetailed = cart
    .map((item, index) => {
      const product = products.find((candidate) => candidate.id === item.productId);
      if (!product) {
        return null;
      }
      return {
        index,
        item,
        product,
        lineTotal: (product.salePrice ?? product.price) * item.quantity,
      };
    })
    .filter(Boolean) as {
    index: number;
    item: CartItem;
    product: Product;
    lineTotal: number;
  }[];

  const total = cartDetailed.reduce((sum, line) => sum + line.lineTotal, 0);

  return (
    <main className="mx-auto w-full max-w-[1100px] px-6 py-12">
      <h1 className="text-4xl font-bold">Your Cart</h1>
      {cartDetailed.length === 0 ? (
        <div className="mt-10 border border-gray-200 p-10 text-center">
          <p className="text-lg text-gray-700">Your cart is empty.</p>
          <Link to="/shop" className="mt-4 inline-block bg-black px-6 py-2 text-white">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <>
          <div className="mt-8 space-y-4">
            {cartDetailed.map((line) => (
              <div key={`${line.item.productId}-${line.index}`} className="grid items-center gap-4 border border-gray-200 p-4 md:grid-cols-[90px_1fr_auto_auto]">
                <img src={line.product.image} alt={line.product.name} className="h-20 w-20 object-cover" />
                <div>
                  <p className="font-semibold">{line.product.name}</p>
                  <p className="text-sm text-gray-500">
                    Size {line.item.size} | Color {line.item.color}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onQuantityChange(line.index, line.item.quantity - 1)}
                    className="border border-black p-1"
                  >
                    <Minus className="h-3 w-3" />
                  </button>
                  <span className="w-6 text-center">{line.item.quantity}</span>
                  <button
                    onClick={() => onQuantityChange(line.index, line.item.quantity + 1)}
                    className="border border-black p-1"
                  >
                    <Plus className="h-3 w-3" />
                  </button>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-semibold">{formatPrice(line.lineTotal)}</span>
                  <button onClick={() => onRemove(line.index)} className="text-red-600">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-col items-end gap-3 border-t border-gray-200 pt-6">
            <p className="text-2xl font-bold">Total: {formatPrice(total)}</p>
            <Link to="/checkout" className="bg-black px-8 py-3 text-sm font-bold text-white">
              Place Order
            </Link>
          </div>
        </>
      )}
    </main>
  );
}

function CheckoutPage({
  cart,
  products,
  onPlaceOrder,
}: {
  cart: CartItem[];
  products: Product[];
  onPlaceOrder: (shipping: ShippingInfo, paymentMethod: string) => string;
}) {
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState("Stripe (Test)");
  const [shipping, setShipping] = useState<ShippingInfo>({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zip: "",
  });

  const total = cart.reduce((sum, item) => {
    const product = products.find((candidate) => candidate.id === item.productId);
    if (!product) {
      return sum;
    }
    return sum + (product.salePrice ?? product.price) * item.quantity;
  }, 0);

  if (cart.length === 0) {
    return <Navigate to="/cart" replace />;
  }

  const submitOrder = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const orderId = onPlaceOrder(shipping, paymentMethod);
    navigate(`/order-success/${orderId}`);
  };

  return (
    <main className="mx-auto w-full max-w-[1100px] px-6 py-12">
      <h1 className="text-4xl font-bold">Place Order</h1>
      <form onSubmit={submitOrder} className="mt-8 grid gap-8 md:grid-cols-[1fr_320px]">
        <div className="space-y-4">
          <input
            required
            value={shipping.fullName}
            onChange={(event) => setShipping({ ...shipping, fullName: event.target.value })}
            placeholder="Full Name"
            className="w-full border border-gray-300 px-3 py-2"
          />
          <input
            required
            type="email"
            value={shipping.email}
            onChange={(event) => setShipping({ ...shipping, email: event.target.value })}
            placeholder="Email"
            className="w-full border border-gray-300 px-3 py-2"
          />
          <input
            required
            value={shipping.phone}
            onChange={(event) => setShipping({ ...shipping, phone: event.target.value })}
            placeholder="Phone"
            className="w-full border border-gray-300 px-3 py-2"
          />
          <input
            required
            value={shipping.address}
            onChange={(event) => setShipping({ ...shipping, address: event.target.value })}
            placeholder="Address"
            className="w-full border border-gray-300 px-3 py-2"
          />
          <div className="grid gap-4 sm:grid-cols-3">
            <input
              required
              value={shipping.city}
              onChange={(event) => setShipping({ ...shipping, city: event.target.value })}
              placeholder="City"
              className="border border-gray-300 px-3 py-2"
            />
            <input
              required
              value={shipping.state}
              onChange={(event) => setShipping({ ...shipping, state: event.target.value })}
              placeholder="State"
              className="border border-gray-300 px-3 py-2"
            />
            <input
              required
              value={shipping.zip}
              onChange={(event) => setShipping({ ...shipping, zip: event.target.value })}
              placeholder="Zip"
              className="border border-gray-300 px-3 py-2"
            />
          </div>
          <select
            value={paymentMethod}
            onChange={(event) => setPaymentMethod(event.target.value)}
            className="w-full border border-gray-300 px-3 py-2"
          >
            <option>Stripe (Test)</option>
            <option>PayPal (Test)</option>
            <option>Cash On Delivery</option>
          </select>
        </div>
        <div className="border border-gray-200 p-4">
          <h2 className="text-xl font-bold">Order Summary</h2>
          <p className="mt-2 text-sm text-gray-500">Items: {cart.length}</p>
          <p className="mt-4 text-2xl font-bold">{formatPrice(total)}</p>
          <button type="submit" className="mt-6 w-full bg-black px-6 py-3 text-sm font-bold text-white">
            Confirm & Place Order
          </button>
        </div>
      </form>
    </main>
  );
}

function OrderSuccessPage() {
  const { orderId } = useParams();
  return (
    <main className="mx-auto w-full max-w-[900px] px-6 py-20 text-center">
      <h1 className="text-4xl font-bold">Order Placed Successfully</h1>
      <p className="mt-4 text-gray-600">Your order reference is #{orderId}.</p>
      <div className="mt-8 flex justify-center gap-3">
        <Link to="/shop" className="border border-black px-6 py-2 font-semibold">
          Continue Shopping
        </Link>
        <Link to="/" className="bg-black px-6 py-2 font-semibold text-white">
          Back to Home
        </Link>
      </div>
    </main>
  );
}

function SimpleContentPage({ title, description }: { title: string; description: string }) {
  return (
    <main className="mx-auto w-full max-w-[900px] px-6 py-16 text-center">
      <h1 className="text-4xl font-bold">{title}</h1>
      <p className="mx-auto mt-4 max-w-2xl text-gray-600">{description}</p>
      <Link to="/shop" className="mt-8 inline-block bg-black px-6 py-3 text-sm font-bold text-white">
        Explore Shoes
      </Link>
    </main>
  );
}

function AdminLoginPage({
  isAuthenticated,
  onLogin,
}: {
  isAuthenticated: boolean;
  onLogin: (email: string, password: string) => boolean;
}) {
  const navigate = useNavigate();
  const [email, setEmail] = useState("admin@kibria.com");
  const [password, setPassword] = useState("admin123");
  const [error, setError] = useState("");

  if (isAuthenticated) {
    return <Navigate to="/admin" replace />;
  }

  const submitLogin = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (onLogin(email, password)) {
      navigate("/admin");
      return;
    }
    setError("Invalid credentials. Use admin@kibria.com / admin123");
  };

  return (
    <main className="mx-auto flex min-h-[70vh] w-full max-w-[460px] items-center px-6">
      <form onSubmit={submitLogin} className="w-full border border-gray-200 p-6">
        <h1 className="text-3xl font-bold">Admin Login</h1>
        <p className="mt-2 text-sm text-gray-500">Secure access to Kibria Shoes admin panel.</p>
        <input
          className="mt-6 w-full border border-gray-300 px-3 py-2"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          type="email"
          required
        />
        <input
          className="mt-3 w-full border border-gray-300 px-3 py-2"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          type="password"
          required
        />
        {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
        <button type="submit" className="mt-5 w-full bg-black px-4 py-2 text-sm font-bold text-white">
          Sign In
        </button>
      </form>
    </main>
  );
}

function AdminPanelPage({
  products,
  orders,
  onLogout,
  onAddProduct,
  onDeleteProduct,
  onUpdateOrderStatus,
}: {
  products: Product[];
  orders: Order[];
  onLogout: () => void;
  onAddProduct: (product: Omit<Product, "id">) => void;
  onDeleteProduct: (id: number) => void;
  onUpdateOrderStatus: (orderId: string, status: OrderStatus) => void;
}) {
  const [tab, setTab] = useState<"overview" | "products" | "orders" | "users">("overview");
  const [formState, setFormState] = useState({
    name: "",
    description: "",
    price: "",
    salePrice: "",
    sku: "",
    stock: "",
    image: "",
    audience: "Man" as Audience,
    category: "Running",
    sizes: "7,8,9",
    colors: "Black,White",
  });

  const revenue = orders.reduce((sum, order) => (order.status === "Cancelled" ? sum : sum + order.total), 0);
  const lowStock = products.filter((product) => product.stock <= 5);
  const uniqueUsers = Array.from(new Set(orders.map((order) => order.shipping.email)));

  const submitNewProduct = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onAddProduct({
      name: formState.name,
      description: formState.description,
      price: Number(formState.price),
      salePrice: formState.salePrice ? Number(formState.salePrice) : undefined,
      sku: formState.sku,
      stock: Number(formState.stock),
      image: formState.image,
      audience: formState.audience,
      category: formState.category,
      sizes: formState.sizes.split(",").map((token) => token.trim()),
      colors: formState.colors.split(",").map((token) => token.trim()),
      isNew: true,
    });
    setFormState({
      name: "",
      description: "",
      price: "",
      salePrice: "",
      sku: "",
      stock: "",
      image: "",
      audience: "Man",
      category: "Running",
      sizes: "7,8,9",
      colors: "Black,White",
    });
  };

  return (
    <main className="mx-auto w-full max-w-[1400px] px-6 py-10 lg:px-12">
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <h1 className="text-3xl font-bold">Kibria Shoes Admin</h1>
        <button onClick={onLogout} className="flex w-fit items-center gap-2 border border-black px-4 py-2 text-sm font-semibold">
          <LogOut className="h-4 w-4" /> Logout
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        <button onClick={() => setTab("overview")} className={`border px-4 py-2 text-sm ${tab === "overview" ? "bg-black text-white" : ""}`}>
          <LayoutDashboard className="mr-1 inline h-4 w-4" /> Dashboard
        </button>
        <button onClick={() => setTab("products")} className={`border px-4 py-2 text-sm ${tab === "products" ? "bg-black text-white" : ""}`}>
          <Package className="mr-1 inline h-4 w-4" /> Products
        </button>
        <button onClick={() => setTab("orders")} className={`border px-4 py-2 text-sm ${tab === "orders" ? "bg-black text-white" : ""}`}>
          <ClipboardList className="mr-1 inline h-4 w-4" /> Orders
        </button>
        <button onClick={() => setTab("users")} className={`border px-4 py-2 text-sm ${tab === "users" ? "bg-black text-white" : ""}`}>
          <Users className="mr-1 inline h-4 w-4" /> Users
        </button>
      </div>

      {tab === "overview" && (
        <section className="mt-6 grid gap-4 md:grid-cols-4">
          <div className="border p-4">
            <p className="text-sm text-gray-500">Total Revenue</p>
            <p className="text-2xl font-bold">{formatPrice(revenue)}</p>
          </div>
          <div className="border p-4">
            <p className="text-sm text-gray-500">Orders</p>
            <p className="text-2xl font-bold">{orders.length}</p>
          </div>
          <div className="border p-4">
            <p className="text-sm text-gray-500">Users</p>
            <p className="text-2xl font-bold">{uniqueUsers.length}</p>
          </div>
          <div className="border p-4">
            <p className="text-sm text-gray-500">Low Stock</p>
            <p className="text-2xl font-bold">{lowStock.length}</p>
          </div>
          <div className="border p-4 md:col-span-4">
            <p className="font-semibold">Low Stock Alerts</p>
            <ul className="mt-2 space-y-1 text-sm text-gray-700">
              {lowStock.length === 0 && <li>No low stock products.</li>}
              {lowStock.map((product) => (
                <li key={product.id}>
                  {product.name} - {product.stock} left
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {tab === "products" && (
        <section className="mt-6 grid gap-8 lg:grid-cols-[390px_1fr]">
          <form onSubmit={submitNewProduct} className="border p-4">
            <p className="text-lg font-semibold">Add Product</p>
            <div className="mt-3 space-y-2">
              <input required value={formState.name} onChange={(event) => setFormState({ ...formState, name: event.target.value })} placeholder="Name" className="w-full border px-3 py-2" />
              <input required value={formState.description} onChange={(event) => setFormState({ ...formState, description: event.target.value })} placeholder="Description" className="w-full border px-3 py-2" />
              <input required value={formState.price} onChange={(event) => setFormState({ ...formState, price: event.target.value })} placeholder="Price" type="number" className="w-full border px-3 py-2" />
              <input value={formState.salePrice} onChange={(event) => setFormState({ ...formState, salePrice: event.target.value })} placeholder="Sale Price" type="number" className="w-full border px-3 py-2" />
              <input required value={formState.sku} onChange={(event) => setFormState({ ...formState, sku: event.target.value })} placeholder="SKU" className="w-full border px-3 py-2" />
              <input required value={formState.stock} onChange={(event) => setFormState({ ...formState, stock: event.target.value })} placeholder="Stock" type="number" className="w-full border px-3 py-2" />
              <input required value={formState.image} onChange={(event) => setFormState({ ...formState, image: event.target.value })} placeholder="Image URL" className="w-full border px-3 py-2" />
              <select value={formState.audience} onChange={(event) => setFormState({ ...formState, audience: event.target.value as Audience })} className="w-full border px-3 py-2">
                <option>Man</option>
                <option>Woman</option>
                <option>Boy</option>
                <option>Child</option>
              </select>
              <input required value={formState.category} onChange={(event) => setFormState({ ...formState, category: event.target.value })} placeholder="Category" className="w-full border px-3 py-2" />
              <input required value={formState.sizes} onChange={(event) => setFormState({ ...formState, sizes: event.target.value })} placeholder="Sizes comma-separated" className="w-full border px-3 py-2" />
              <input required value={formState.colors} onChange={(event) => setFormState({ ...formState, colors: event.target.value })} placeholder="Colors comma-separated" className="w-full border px-3 py-2" />
            </div>
            <button type="submit" className="mt-4 w-full bg-black py-2 text-sm font-bold text-white">
              Save Product
            </button>
          </form>
          <div className="overflow-x-auto border">
            <table className="min-w-full text-sm">
              <thead className="bg-gray-100 text-left">
                <tr>
                  <th className="px-3 py-2">Name</th>
                  <th className="px-3 py-2">Audience</th>
                  <th className="px-3 py-2">Price</th>
                  <th className="px-3 py-2">Stock</th>
                  <th className="px-3 py-2">Action</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id} className="border-t">
                    <td className="px-3 py-2">{product.name}</td>
                    <td className="px-3 py-2">{product.audience}</td>
                    <td className="px-3 py-2">{formatPrice(product.salePrice ?? product.price)}</td>
                    <td className="px-3 py-2">{product.stock}</td>
                    <td className="px-3 py-2">
                      <button onClick={() => onDeleteProduct(product.id)} className="text-red-600">
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {tab === "orders" && (
        <section className="mt-6 overflow-x-auto border">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-100 text-left">
              <tr>
                <th className="px-3 py-2">Order ID</th>
                <th className="px-3 py-2">Customer</th>
                <th className="px-3 py-2">Total</th>
                <th className="px-3 py-2">Status</th>
                <th className="px-3 py-2">Date</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-t">
                  <td className="px-3 py-2">#{order.id}</td>
                  <td className="px-3 py-2">{order.shipping.fullName}</td>
                  <td className="px-3 py-2">{formatPrice(order.total)}</td>
                  <td className="px-3 py-2">
                    <select
                      value={order.status}
                      onChange={(event) => onUpdateOrderStatus(order.id, event.target.value as OrderStatus)}
                      className="border px-2 py-1"
                    >
                      <option>Pending</option>
                      <option>Paid</option>
                      <option>Shipped</option>
                      <option>Delivered</option>
                      <option>Cancelled</option>
                    </select>
                  </td>
                  <td className="px-3 py-2">{new Date(order.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      {tab === "users" && (
        <section className="mt-6 border p-4">
          <p className="text-lg font-semibold">Customer List</p>
          <ul className="mt-4 space-y-2 text-sm">
            {uniqueUsers.length === 0 && <li>No customer orders yet.</li>}
            {uniqueUsers.map((email) => {
              const userOrders = orders.filter((order) => order.shipping.email === email);
              const latest = userOrders[userOrders.length - 1];
              return (
                <li key={email} className="border p-3">
                  <p className="font-semibold">{latest.shipping.fullName}</p>
                  <p className="text-gray-600">{email}</p>
                  <p className="text-gray-600">Orders: {userOrders.length}</p>
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </main>
  );
}

function CustomerLayout({ cartCount, isAdminAuthenticated }: { cartCount: number; isAdminAuthenticated: boolean }) {
  return (
    <div className="min-h-screen bg-[#f1f1f1] text-gray-900 selection:bg-black selection:text-white">
      <SiteNavbar cartCount={cartCount} isAdminAuthenticated={isAdminAuthenticated} />
      <Outlet />
      <SiteFooter />
    </div>
  );
}

function AppRoutes() {
  const [products, setProducts] = useState<Product[]>(() => readLocalStorage<Product[]>("kibria_products", INITIAL_PRODUCTS));
  const [cart, setCart] = useState<CartItem[]>(() => readLocalStorage<CartItem[]>("kibria_cart", []));
  const [orders, setOrders] = useState<Order[]>(() => readLocalStorage<Order[]>("kibria_orders", []));
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(() => readLocalStorage<boolean>("kibria_admin_auth", false));

  useEffect(() => {
    localStorage.setItem("kibria_products", JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem("kibria_cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("kibria_orders", JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem("kibria_admin_auth", JSON.stringify(isAdminAuthenticated));
  }, [isAdminAuthenticated]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const addToCart = (product: Product, size: string, color: string, quantity: number) => {
    setCart((previous) => {
      const existingIndex = previous.findIndex(
        (item) => item.productId === product.id && item.size === size && item.color === color,
      );
      if (existingIndex >= 0) {
        return previous.map((item, index) =>
          index === existingIndex ? { ...item, quantity: Math.min(item.quantity + quantity, product.stock) } : item,
        );
      }
      return [...previous, { productId: product.id, size, color, quantity: Math.min(quantity, product.stock) }];
    });
  };

  const quickAdd = (product: Product) => {
    addToCart(product, product.sizes[0], product.colors[0], 1);
  };

  const changeCartQuantity = (index: number, quantity: number) => {
    setCart((previous) =>
      previous
        .map((item, itemIndex) => {
          if (itemIndex !== index) {
            return item;
          }
          const product = products.find((candidate) => candidate.id === item.productId);
          if (!product) {
            return item;
          }
          const safeQuantity = Math.max(1, Math.min(quantity, product.stock));
          return { ...item, quantity: safeQuantity };
        })
        .filter((item) => item.quantity > 0),
    );
  };

  const removeCartItem = (index: number) => {
    setCart((previous) => previous.filter((_, itemIndex) => itemIndex !== index));
  };

  const placeOrder = (shipping: ShippingInfo, paymentMethod: string): string => {
    const orderId = `${Date.now()}`;
    const orderTotal = cart.reduce((sum, item) => {
      const product = products.find((candidate) => candidate.id === item.productId);
      if (!product) {
        return sum;
      }
      return sum + (product.salePrice ?? product.price) * item.quantity;
    }, 0);

    const newOrder: Order = {
      id: orderId,
      items: cart,
      total: orderTotal,
      status: "Pending",
      shipping,
      paymentMethod,
      createdAt: new Date().toISOString(),
    };

    setOrders((previous) => [newOrder, ...previous]);
    setProducts((previous) =>
      previous.map((product) => {
        const line = cart.find((item) => item.productId === product.id);
        if (!line) {
          return product;
        }
        return { ...product, stock: Math.max(product.stock - line.quantity, 0) };
      }),
    );
    setCart([]);

    return orderId;
  };

  const loginAdmin = (email: string, password: string): boolean => {
    const valid = email.trim().toLowerCase() === "admin@kibria.com" && password === "admin123";
    setIsAdminAuthenticated(valid);
    return valid;
  };

  const logoutAdmin = () => setIsAdminAuthenticated(false);

  const addProduct = (product: Omit<Product, "id">) => {
    setProducts((previous) => [{ ...product, id: Date.now() }, ...previous]);
  };

  const deleteProduct = (id: number) => {
    setProducts((previous) => previous.filter((product) => product.id !== id));
    setCart((previous) => previous.filter((line) => line.productId !== id));
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((previous) => previous.map((order) => (order.id === orderId ? { ...order, status } : order)));
  };

  return (
    <Routes>
      <Route
        element={<CustomerLayout cartCount={cartCount} isAdminAuthenticated={isAdminAuthenticated} />}
      >
        <Route index element={<HomePage products={products} onQuickAdd={quickAdd} />} />
        <Route path="shop" element={<ShopPage products={products} onQuickAdd={quickAdd} />} />
        <Route
          path="collection"
          element={<SimpleContentPage title="Collection" description="Curated footwear collections grouped by style, comfort, and daily performance." />}
        />
        <Route
          path="customize"
          element={<SimpleContentPage title="Customize" description="Architecture is ready for future customization flows by color, material, and sole type." />}
        />
        <Route path="product/:id" element={<ProductDetailsPage products={products} onAddToCart={addToCart} />} />
        <Route
          path="cart"
          element={<CartPage products={products} cart={cart} onQuantityChange={changeCartQuantity} onRemove={removeCartItem} />}
        />
        <Route path="checkout" element={<CheckoutPage cart={cart} products={products} onPlaceOrder={placeOrder} />} />
        <Route path="order-success/:orderId" element={<OrderSuccessPage />} />
      </Route>

      <Route
        path="/admin/login"
        element={<AdminLoginPage isAuthenticated={isAdminAuthenticated} onLogin={loginAdmin} />}
      />
      <Route
        path="/admin"
        element={
          isAdminAuthenticated ? (
            <AdminPanelPage
              products={products}
              orders={orders}
              onLogout={logoutAdmin}
              onAddProduct={addProduct}
              onDeleteProduct={deleteProduct}
              onUpdateOrderStatus={updateOrderStatus}
            />
          ) : (
            <Navigate to="/admin/login" replace />
          )
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
