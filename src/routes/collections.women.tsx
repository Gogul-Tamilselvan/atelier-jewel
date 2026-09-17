import { Link, createFileRoute } from "@tanstack/react-router";
import { SlidersHorizontal, X } from "lucide-react";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Newsletter, ProductCard, SiteFooter, SiteHeader } from "@/components/storefront";
import { imagery, products } from "@/lib/catalog";

export const Route = createFileRoute("/collections/women")({
  head: () => ({ meta: [
    { title: "Women's Collection — Kira" },
    { name: "description", content: "Explore Kira's women's collection of silk saris, anarkalis, lehengas, and crafted occasion wear." },
    { property: "og:title", content: "Women's Collection — Kira" },
    { property: "og:description", content: "Silk, zari, and handwork composed for the modern Indian wardrobe." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ]}),
  component: CollectionPage,
});

function CollectionPage() {
  const [category, setCategory] = useState("All"); const [sort, setSort] = useState("featured"); const [filtersOpen, setFiltersOpen] = useState(false);
  const visible = useMemo(() => {
    const filtered = category === "All" ? products : products.filter((p) => p.category === category);
    return [...filtered].sort((a,b) => sort === "low" ? a.price-b.price : sort === "high" ? b.price-a.price : 0);
  }, [category, sort]);
  return <main className="pt-20 md:pt-24"><SiteHeader/>
    <section className="relative min-h-[48vh] overflow-hidden text-ivory"><img src={imagery.emerald} alt="The Kira women's festive collection" width={1024} height={1408} className="absolute inset-0 h-full w-full object-cover object-[50%_34%]"/><div className="absolute inset-0 bg-secondary/60"/><div className="relative mx-auto flex min-h-[48vh] max-w-7xl items-end px-6 pb-14 md:px-10"><div><p className="eyebrow text-gold">The festive edit · {products.length} pieces</p><h1 className="mt-3 font-display text-5xl md:text-7xl">The Women's Collection</h1></div></div></section>
    <section className="px-5 py-8 md:px-10 md:py-14"><div className="mx-auto max-w-7xl"><div className="mb-10 flex items-center justify-between border-b border-border pb-5"><p className="text-[11px] uppercase tracking-[0.12em] text-muted-foreground"><Link to="/">Home</Link> / Women</p><div className="flex items-center gap-3"><Button variant="outline" className="md:hidden" onClick={() => setFiltersOpen(true)}><SlidersHorizontal/> Filters</Button><label className="text-[11px] uppercase tracking-[0.12em]">Sort <select value={sort} onChange={(e)=>setSort(e.target.value)} className="ml-2 bg-transparent py-2 outline-none"><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></label></div></div>
      <div className="grid gap-8 md:grid-cols-[210px_1fr]"><FilterPanel category={category} setCategory={setCategory}/><div><p className="mb-6 text-xs text-muted-foreground">Showing {visible.length} considered pieces</p><div className="grid grid-cols-2 gap-x-4 gap-y-12 lg:grid-cols-3 xl:grid-cols-4">{visible.map((product)=><ProductCard key={product.id} product={product}/>)}</div></div></div>
    </div></section>
    {filtersOpen && <div className="fixed inset-0 z-50 bg-charcoal/40 md:hidden"><div className="absolute inset-x-0 bottom-0 max-h-[78vh] overflow-y-auto rounded-t-xl bg-background p-6"><div className="mb-8 flex justify-between"><h2 className="font-display text-3xl">Refine</h2><Button variant="ghost" size="icon" onClick={()=>setFiltersOpen(false)}><X/></Button></div><FilterPanel category={category} setCategory={(value)=>{setCategory(value);setFiltersOpen(false)}} mobile/></div></div>}
    <Newsletter/><SiteFooter/>
  </main>;
}

function FilterPanel({ category, setCategory, mobile=false }: { category:string; setCategory:(v:string)=>void; mobile?:boolean }) {
  return <aside className={mobile ? "block" : "hidden md:block"}><p className="eyebrow text-gold">Refine by</p><div className="mt-7 border-t border-border"><div className="py-6"><h3 className="text-xs uppercase tracking-[0.12em]">Category</h3><div className="mt-4 space-y-3">{["All","Sari","Lehenga","Anarkali","Kurta"].map((item)=><label key={item} className="flex cursor-pointer items-center gap-3 text-sm"><input type="radio" name="category" checked={category===item} onChange={()=>setCategory(item)} className="accent-primary"/>{item}</label>)}</div></div>{["Size","Colour","Price"].map((item)=><div key={item} className="border-t border-border py-5 text-xs uppercase tracking-[0.12em]">{item}<span className="float-right">+</span></div>)}</div></aside>;
}