import { Link, createFileRoute } from "@tanstack/react-router";
import { Heart, Minus, Plus, ZoomIn } from "lucide-react";
import { useState } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Newsletter, ProductCard, SiteFooter, SiteHeader, useStore } from "@/components/storefront";
import { formatPrice, imagery, products } from "@/lib/catalog";

export const Route = createFileRoute("/products/zarina-silk-anarkali")({
  head: () => ({ meta: [
    { title: "Zarina Silk Anarkali — Kira" },
    { name: "description", content: "The Zarina Anarkali in oxblood silk, hand-finished with antique gold zari embroidery." },
    { property: "og:title", content: "Zarina Silk Anarkali — Kira" },
    { property: "og:description", content: "Oxblood silk and antique gold zari, composed as a future heirloom." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ]}), component: ProductPage,
});

function ProductPage() {
  const product=products[0]; const gallery=[imagery.hero, imagery.plum, imagery.emerald];
  if (!product) return null;
  const [active,setActive]=useState(0); const [size,setSize]=useState("M"); const [qty,setQty]=useState(1); const [zoom,setZoom]=useState(false); const {addToCart}=useStore();
  return <main className="pb-20 pt-20 md:pb-0 md:pt-24"><SiteHeader/>
    <div className="mx-auto max-w-7xl px-5 py-5 md:px-10 md:py-10"><p className="text-[11px] uppercase tracking-[0.12em] text-muted-foreground"><Link to="/">Home</Link> / <Link to="/collections/women">Women</Link> / Zarina</p></div>
    <section className="mx-auto grid max-w-7xl gap-10 px-5 pb-20 md:grid-cols-[1.15fr_.85fr] md:px-10">
      <div className="grid gap-3 md:grid-cols-[82px_1fr]"><div className="order-2 flex gap-3 md:order-1 md:flex-col">{gallery.map((image,i)=><button key={image} onClick={()=>setActive(i)} className={`overflow-hidden border ${active===i?"border-gold":"border-transparent"}`} aria-label={`View product image ${i+1}`}><img src={image} alt="" className="aspect-[3/4] w-16 object-cover md:w-20"/></button>)}</div><button onClick={()=>setZoom(true)} className="group relative order-1 overflow-hidden bg-muted md:order-2"><img src={gallery[active] ?? imagery.hero} alt={`${product.name}, view ${active+1}`} width={1200} height={1600} className="aspect-[3/4] w-full object-cover"/><span className="absolute bottom-4 right-4 grid size-10 place-items-center bg-background/90"><ZoomIn className="size-4"/></span></button></div>
      <div className="md:sticky md:top-32 md:self-start"><p className="eyebrow text-gold">Anarkali · The festive edition</p><h1 className="mt-4 font-display text-5xl leading-none md:text-6xl">Zarina Silk Anarkali</h1><p className="mt-5 text-lg">{formatPrice(product.price)}</p><p className="mt-6 max-w-md text-sm leading-7 text-muted-foreground">An expanse of oxblood silk, hand-finished with antique zari florals and a sweeping, ceremonial fall.</p>
        <div className="mt-8"><div className="flex justify-between text-xs uppercase tracking-[0.12em]"><span>Colour · Oxblood</span></div><div className="mt-4 flex gap-4"><button aria-label="Oxblood" className="swatch swatch-wine h-5 w-5"/><button aria-label="Emerald" className="swatch swatch-emerald h-5 w-5"/></div></div>
        <div className="mt-8"><div className="flex items-center justify-between text-xs uppercase tracking-[0.12em]"><span>Select size</span><SizeGuide/></div><div className="mt-4 flex flex-wrap gap-2">{product.sizes.map((s)=><Button key={s} variant="outline" onClick={()=>setSize(s)} className={`h-11 min-w-12 ${size===s?"border-gold bg-accent":""}`}>{s}</Button>)}</div></div>
        <div className="mt-8 flex gap-3"><div className="inline-flex h-12 items-center border border-border"><Button variant="ghost" size="icon" onClick={()=>setQty(Math.max(1,qty-1))}><Minus/></Button><span className="w-9 text-center text-sm">{qty}</span><Button variant="ghost" size="icon" onClick={()=>setQty(qty+1)}><Plus/></Button></div><Button className="h-12 flex-1 uppercase tracking-[0.12em]" onClick={()=>addToCart(product,qty)}>Add to bag</Button><Button variant="outline" size="icon" className="h-12 w-12" aria-label="Add to wishlist"><Heart/></Button></div><Button variant="outline" className="mt-3 h-12 w-full uppercase tracking-[0.12em]">Buy now</Button>
        <Accordion type="single" collapsible className="mt-10 border-t border-border"><AccordionItem value="details"><AccordionTrigger>Details & Fabric</AccordionTrigger><AccordionContent className="leading-6 text-muted-foreground">Pure silk shell with hand-applied antique zari. Fully lined in soft cotton-silk. Each piece is finished by hand in our atelier.</AccordionContent></AccordionItem><AccordionItem value="care"><AccordionTrigger>Care Instructions</AccordionTrigger><AccordionContent className="leading-6 text-muted-foreground">Dry clean only. Store flat in muslin, away from direct light and moisture.</AccordionContent></AccordionItem><AccordionItem value="shipping"><AccordionTrigger>Shipping & Returns</AccordionTrigger><AccordionContent className="leading-6 text-muted-foreground">Made to order in 3–4 weeks. Complimentary domestic shipping. Returns accepted within 7 days.</AccordionContent></AccordionItem></Accordion>
      </div>
    </section>
    <section className="border-t border-border px-5 py-20 md:px-10 md:py-28"><div className="mx-auto max-w-7xl"><p className="eyebrow text-gold">Continue the story</p><h2 className="mt-4 font-display text-4xl md:text-5xl">You May Also Like</h2><div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">{products.slice(1,5).map((p)=><ProductCard key={p.id} product={p}/>)}</div></div></section><Newsletter/><SiteFooter/>
    <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-[1fr_auto] items-center gap-3 border-t border-border bg-background p-3 md:hidden"><div><p className="font-display text-lg">Zarina Anarkali</p><p className="text-xs">{formatPrice(product.price)}</p></div><Button onClick={()=>addToCart(product,qty)} className="h-12 uppercase tracking-[0.1em]">Add to Bag</Button></div>
    {zoom&&<div className="fixed inset-0 z-50 grid place-items-center bg-charcoal/90 p-6" onClick={()=>setZoom(false)} role="dialog" aria-modal="true" aria-label="Enlarged product image"><img src={gallery[active] ?? imagery.hero} alt={`Enlarged ${product.name}`} className="max-h-[90vh] max-w-full object-contain"/></div>}
  </main>;
}

function SizeGuide(){return <Dialog><DialogTrigger asChild><button className="underline underline-offset-4">Size guide</button></DialogTrigger><DialogContent className="rounded-sm border-gold bg-background"><DialogHeader><DialogTitle className="font-display text-3xl">Kira Size Guide</DialogTitle><DialogDescription>Body measurements in inches. Choose the closest fit.</DialogDescription></DialogHeader><div className="mt-4 grid grid-cols-4 text-center text-sm"><b className="p-3">Size</b><b className="p-3">Bust</b><b className="p-3">Waist</b><b className="p-3">Hip</b>{[["XS","32","26","35"],["S","34","28","37"],["M","36","30","39"],["L","38","32","41"],["XL","40","34","43"]].flatMap(row=>row.map((v,i)=><span key={`${row[0]}-${i}`} className="border-t border-border p-3">{v}</span>))}</div></DialogContent></Dialog>}