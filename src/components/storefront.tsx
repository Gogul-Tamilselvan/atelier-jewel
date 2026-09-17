import { Link } from "@tanstack/react-router";
import { Heart, Menu, Minus, Plus, Search, ShoppingBag, X, Instagram, Facebook } from "lucide-react";
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { formatPrice, products, type Product } from "@/lib/catalog";

type CartLine = { product: Product; quantity: number };
type StoreContextValue = {
  cart: CartLine[];
  addToCart: (product: Product, quantity?: number) => void;
  updateQuantity: (id: string, change: number) => void;
  openCart: () => void;
};

const StoreContext = createContext<StoreContextValue | null>(null);

export function useStore() {
  const value = useContext(StoreContext);
  if (!value) throw new Error("useStore must be used inside StorefrontProvider");
  return value;
}

export function StorefrontProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const addToCart = (product: Product, quantity = 1) => {
    setCart((current) => {
      const found = current.find((line) => line.product.id === product.id);
      return found
        ? current.map((line) => line.product.id === product.id ? { ...line, quantity: line.quantity + quantity } : line)
        : [...current, { product, quantity }];
    });
    setCartOpen(true);
  };
  const updateQuantity = (id: string, change: number) => setCart((current) =>
    current.map((line) => line.product.id === id ? { ...line, quantity: Math.max(0, line.quantity + change) } : line).filter((line) => line.quantity > 0),
  );
  return (
    <StoreContext.Provider value={{ cart, addToCart, updateQuantity, openCart: () => setCartOpen(true) }}>
      {children}
      <CartPanel open={cartOpen} onClose={() => setCartOpen(false)} cart={cart} updateQuantity={updateQuantity} />
    </StoreContext.Provider>
  );
}

function Monogram({ light = false }: { light?: boolean }) {
  return <span className={`monogram ${light ? "text-ivory" : "text-primary"}`} aria-hidden="true">K</span>;
}

export function SiteHeader({ overlay = false }: { overlay?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { cart, openCart } = useStore();
  const count = cart.reduce((sum, line) => sum + line.quantity, 0);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll(); window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const light = overlay && !scrolled;
  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-40 border-b transition-all duration-500 ${light ? "border-transparent bg-transparent text-ivory" : "border-border bg-background/95 text-foreground shadow-sm backdrop-blur"}`}>
        <div className="mx-auto grid h-20 max-w-[1360px] grid-cols-[1fr_auto_1fr] items-center px-5 md:h-24 md:px-10">
          <nav className="hidden items-center gap-8 text-xs uppercase tracking-[0.15em] md:flex" aria-label="Main navigation">
            <Link to="/" className="transition-opacity hover:opacity-60">Home</Link>
            <Link to="/collections/women" className="transition-opacity hover:opacity-60">Women</Link>
            <Link to="/collections/women" className="transition-opacity hover:opacity-60">Collections</Link>
          </nav>
          <Button variant="ghost" size="icon" className="justify-self-start md:hidden" onClick={() => setMenuOpen(true)} aria-label="Open menu"><Menu /></Button>
          <Link to="/" aria-label="Kira home" className="flex flex-col items-center"><Monogram light={light} /><span className="mt-1 text-[10px] uppercase tracking-[0.32em]">Kira</span></Link>
          <div className="flex items-center justify-end gap-1">
            <Button variant="ghost" size="icon" onClick={() => setSearchOpen(true)} aria-label="Search"><Search /></Button>
            <Button variant="ghost" size="icon" className="hidden sm:inline-flex" aria-label="Wishlist"><Heart /></Button>
            <Button variant="ghost" size="icon" onClick={openCart} className="relative" aria-label={`Cart with ${count} items`}><ShoppingBag />{count > 0 && <span className="absolute right-0 top-0 grid h-4 min-w-4 place-items-center rounded-full bg-gold px-1 text-[9px] text-charcoal">{count}</span>}</Button>
          </div>
        </div>
      </header>
      <Overlay open={menuOpen} onClose={() => setMenuOpen(false)} label="Menu">
        <nav className="flex flex-col items-center gap-5 font-display text-5xl" aria-label="Mobile navigation">
          <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link><Link to="/collections/women" onClick={() => setMenuOpen(false)}>Women</Link><Link to="/collections/women" onClick={() => setMenuOpen(false)}>Collections</Link>
        </nav>
      </Overlay>
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}

function Overlay({ open, onClose, label, children }: { open: boolean; onClose: () => void; label: string; children: ReactNode }) {
  if (!open) return null;
  return <div className="fixed inset-0 z-50 grid place-items-center bg-primary text-primary-foreground" role="dialog" aria-modal="true" aria-label={label}><Button variant="ghost" size="icon" className="absolute right-6 top-6" onClick={onClose} aria-label={`Close ${label}`}><X /></Button>{children}</div>;
}

function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const results = products.filter((p) => p.name.toLowerCase().includes(query.toLowerCase())).slice(0, 4);
  if (!open) return null;
  return <div className="fixed inset-0 z-50 overflow-y-auto bg-background p-6 md:p-12" role="dialog" aria-modal="true" aria-label="Search products">
    <Button variant="ghost" size="icon" className="absolute right-6 top-6" onClick={onClose} aria-label="Close search"><X /></Button>
    <div className="mx-auto max-w-4xl pt-24"><p className="eyebrow">Search the atelier</p><div className="mt-6 flex border-b border-gold"><Search className="mt-4 size-6 text-gold"/><input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder="What are you looking for?" className="w-full bg-transparent px-5 py-3 font-display text-3xl outline-none md:text-5xl" /></div>
      <div className="mt-12 grid grid-cols-2 gap-5 md:grid-cols-4">{results.map((product) => <ProductCard key={product.id} product={product} compact onNavigate={onClose} />)}</div>
    </div>
  </div>;
}

function CartPanel({ open, onClose, cart, updateQuantity }: { open: boolean; onClose: () => void; cart: CartLine[]; updateQuantity: (id: string, change: number) => void }) {
  const subtotal = cart.reduce((sum, line) => sum + line.product.price * line.quantity, 0);
  return <div className={`fixed inset-0 z-50 transition ${open ? "pointer-events-auto" : "pointer-events-none"}`} aria-hidden={!open}>
    <div onClick={onClose} className={`absolute inset-0 bg-charcoal/55 transition-opacity ${open ? "opacity-100" : "opacity-0"}`} />
    <aside className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-background shadow-2xl transition-transform duration-500 ${open ? "translate-x-0" : "translate-x-full"}`} aria-label="Shopping bag">
      <div className="flex items-center justify-between border-b border-border p-6"><h2 className="font-display text-3xl">Your Bag</h2><Button variant="ghost" size="icon" onClick={onClose} aria-label="Close cart"><X /></Button></div>
      <div className="flex-1 overflow-y-auto p-6">{cart.length === 0 ? <div className="grid h-full place-items-center text-center"><div><ShoppingBag className="mx-auto mb-4 size-8 text-gold"/><p className="font-display text-2xl">Your bag awaits</p><p className="mt-2 text-sm text-muted-foreground">Add an heirloom piece from the collection.</p></div></div> : cart.map(({ product, quantity }) => <div key={product.id} className="grid grid-cols-[80px_1fr] gap-4 border-b border-border py-5"><img src={product.image} alt="" className="aspect-[3/4] h-24 w-20 object-cover"/><div><p className="font-display text-lg">{product.name}</p><p className="mt-1 text-xs uppercase tracking-[0.12em] text-muted-foreground">{formatPrice(product.price)}</p><div className="mt-3 inline-flex items-center border border-border"><Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => updateQuantity(product.id, -1)}><Minus /></Button><span className="w-8 text-center text-xs">{quantity}</span><Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => updateQuantity(product.id, 1)}><Plus /></Button></div></div></div>)}</div>
      <div className="border-t border-border p-6"><div className="mb-5 flex justify-between"><span className="text-xs uppercase tracking-[0.15em]">Subtotal</span><strong>{formatPrice(subtotal)}</strong></div><Button className="h-12 w-full uppercase tracking-[0.12em]">Proceed to checkout</Button><p className="mt-3 text-center text-xs text-muted-foreground">Taxes and shipping calculated at checkout</p></div>
    </aside>
  </div>;
}

export function ProductCard({ product, compact = false, onNavigate }: { product: Product; compact?: boolean; onNavigate?: () => void }) {
  return <article className="group min-w-0"><Link to="/products/zarina-silk-anarkali" onClick={onNavigate} className="block overflow-hidden bg-muted"><div className="relative aspect-[3/4]"><img src={product.image} alt={product.name} width={1024} height={1408} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.035] group-hover:opacity-0"/><img src={product.alternate} alt={`${product.name} alternate view`} width={1024} height={1408} loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-0 transition duration-700 group-hover:scale-[1.035] group-hover:opacity-100"/></div></Link><div className={compact ? "pt-3" : "pt-5"}><Link to="/products/zarina-silk-anarkali" onClick={onNavigate} className="font-display text-lg leading-tight md:text-xl">{product.name}</Link><p className="mt-1 text-xs uppercase tracking-[0.12em] text-muted-foreground">{formatPrice(product.price)}</p>{!compact && <div className="mt-3 flex gap-2"><span className={`swatch swatch-${product.color}`} /><span className="swatch swatch-gold" /></div>}</div></article>;
}

export function Newsletter() {
  const [sent, setSent] = useState(false);
  return <section className="bg-secondary px-6 py-20 text-secondary-foreground md:py-28"><div className="mx-auto max-w-2xl text-center"><p className="eyebrow text-gold">Private correspondence</p><h2 className="mt-4 font-display text-4xl md:text-6xl">Join the Atelier</h2><p className="mx-auto mt-4 max-w-md text-sm opacity-75">Stories of craft, first access to new collections, and notes from our studio.</p>{sent ? <p className="mt-8 font-display text-2xl text-gold">Welcome to Kira.</p> : <form className="mx-auto mt-8 flex max-w-lg border-b border-gold" onSubmit={(e) => { e.preventDefault(); setSent(true); }}><input type="email" required placeholder="Your email address" className="min-w-0 flex-1 bg-transparent px-2 py-4 text-sm outline-none placeholder:text-secondary-foreground/60"/><Button type="submit" variant="ghost" className="uppercase tracking-[0.12em] text-gold">Subscribe</Button></form>}</div></section>;
}

export function SiteFooter() {
  return <footer className="bg-charcoal px-6 py-16 text-ivory"><div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1.5fr_1fr_1fr_1fr]"><div><Monogram light/><p className="mt-5 max-w-xs font-display text-2xl">Clothing composed with patience, memory, and hand.</p></div><FooterList title="Shop" items={["New Arrivals", "Saris", "Lehengas", "Kurtas"]}/><FooterList title="Information" items={["Shipping", "Returns", "Contact", "Our Story"]}/><div><p className="eyebrow text-gold">Follow</p><div className="mt-5 flex gap-3"><Button variant="ghost" size="icon" aria-label="Instagram"><Instagram/></Button><Button variant="ghost" size="icon" aria-label="Facebook"><Facebook/></Button></div></div></div><div className="mx-auto mt-14 flex max-w-7xl flex-col justify-between gap-3 border-t border-ivory/15 pt-6 text-[11px] uppercase tracking-[0.12em] text-ivory/55 sm:flex-row"><span>© 2026 Kira Atelier</span><span>Privacy · Terms</span></div></footer>;
}

function FooterList({ title, items }: { title: string; items: string[] }) { return <div><p className="eyebrow text-gold">{title}</p><ul className="mt-5 space-y-3 text-sm text-ivory/70">{items.map((item) => <li key={item}><a href="#" className="hover:text-gold">{item}</a></li>)}</ul></div>; }