import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Newsletter, ProductCard, SiteFooter, SiteHeader } from "@/components/storefront";
import { imagery, products } from "@/lib/catalog";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Kira — Indian Heirlooms, Reimagined" },
    { name: "description", content: "Discover Kira's considered Indian occasion wear, shaped by silk, handwork, and enduring craft." },
    { property: "og:title", content: "Kira — Indian Heirlooms, Reimagined" },
    { property: "og:description", content: "A quiet-luxury wardrobe of silk, handwork, and enduring Indian craft." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ]}),
  component: HomePage,
});

function HomePage() {
  return <main>
    <SiteHeader overlay />
    <section className="relative min-h-[92svh] overflow-hidden text-ivory">
      <img src={imagery.hero} alt="Kira's Zarina silk anarkali in a heritage atelier" width={1200} height={1600} className="absolute inset-0 h-full w-full object-cover object-[56%_24%]" />
      <div className="absolute inset-0 bg-primary/45" />
      <div className="relative mx-auto flex min-h-[92svh] max-w-7xl items-end px-6 pb-24 pt-36 md:items-center md:px-12 md:pb-0">
        <div className="max-w-2xl"><p className="eyebrow text-gold">The festive edition · 2026</p><h1 className="mt-5 font-display text-5xl leading-[.94] md:text-7xl lg:text-8xl">Heirlooms,<br/>Reimagined.</h1><p className="mt-6 max-w-md text-base leading-7 text-ivory/80">Clothing that carries the memory of the hand—composed in silk, zari, and time.</p><div className="mt-9 flex flex-wrap gap-3"><Button asChild className="h-12 bg-gold px-7 uppercase tracking-[0.12em] text-charcoal hover:bg-gold/90"><Link to="/collections/women">Explore the collection</Link></Button><Button asChild variant="outline" className="h-12 border-ivory/60 bg-transparent px-7 uppercase tracking-[0.12em] text-ivory hover:bg-ivory/10"><a href="#story">Our story</a></Button></div></div>
      </div><ArrowDown className="absolute bottom-8 left-1/2 size-5 -translate-x-1/2 animate-bounce text-gold"/>
    </section>

    <section id="story" className="px-6 py-24 md:px-10 md:py-36"><div className="mx-auto max-w-7xl"><div className="max-w-2xl"><p className="eyebrow text-gold">The Kira language</p><h2 className="mt-4 font-display text-4xl leading-tight md:text-6xl">Made for lives told through cloth.</h2></div><div className="mt-16 grid gap-x-8 gap-y-16 md:grid-cols-3">{[
      [imagery.emerald,"01","The architecture of occasion","Sculpted silhouettes, held softly in silk."],
      [imagery.ivory,"02","A hand in every detail","Print, weave, and stitch preserve the maker's mark."],
      [imagery.plum,"03","Memory, made wearable","Future heirlooms with an unmistakably modern ease."],
    ].map(([image,num,title,copy], index) => <article key={title} className={index === 1 ? "md:mt-24" : ""}><div className="overflow-hidden"><img src={image} alt={title} width={1024} height={1408} loading="lazy" className="aspect-[3/4] w-full object-cover transition duration-700 hover:scale-[1.04]"/></div><p className="eyebrow mt-6 text-gold">{num}</p><h3 className="mt-3 font-display text-3xl">{title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{copy}</p></article>)}</div></div></section>

    <section className="border-y border-border px-6 py-24 md:px-10 md:py-32"><div className="mx-auto max-w-7xl"><div className="flex items-end justify-between gap-6"><div><p className="eyebrow text-gold">The edit</p><h2 className="mt-4 font-display text-4xl md:text-6xl">House Favourites</h2></div><Link to="/collections/women" className="hidden items-center gap-2 text-xs uppercase tracking-[0.12em] sm:flex">View all <ArrowRight className="size-4"/></Link></div><div className="mt-12 flex snap-x gap-5 overflow-x-auto pb-6 md:grid md:grid-cols-4 md:overflow-visible">{products.slice(0,4).map((product) => <div key={product.id} className="w-[75vw] shrink-0 snap-start sm:w-[42vw] md:w-auto"><ProductCard product={product}/></div>)}</div></div></section>

    <section className="relative min-h-[70vh] overflow-hidden text-ivory"><img src={imagery.plum} alt="Kira temple silk and heritage jewellery" width={1024} height={1408} loading="lazy" className="absolute inset-0 h-full w-full object-cover object-center"/><div className="absolute inset-0 bg-charcoal/45"/><div className="absolute inset-5 border border-gold/65 md:inset-10"/><div className="relative mx-auto grid min-h-[70vh] max-w-4xl place-items-center px-10 text-center"><div><p className="eyebrow text-gold">From the house of Kira</p><blockquote className="mt-5 font-display text-4xl leading-tight md:text-6xl">“Not simply worn for a moment, but remembered long after.”</blockquote></div></div></section>
    <Newsletter/><SiteFooter/>
  </main>;
}