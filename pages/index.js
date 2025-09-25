
import React, { useEffect, useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ShoppingCart, Youtube, ExternalLink, Search, Filter, Loader2 } from "lucide-react";
import { motion } from "framer-motion";

const AFFILIATE_TAG = process.env.NEXT_PUBLIC_AFFILIATE_TAG || "TU-TAG-21";
const YOUTUBE_VIDEO_ID = "dQw4w9WgXcQ";
const YOUTUBE_CHANNEL_URL = "https://www.youtube.com/@SABIDURIAANIMAL86";

const BRAND = { name: "Sabiduría Animal Store", color: "from-yellow-300 via-orange-600 to-red-700", watermark: "ANIMALES GENIOS" };
const HOOK = "¡Historias épicas, peluches irresistibles y accesorios para tus animales favoritos!";

const CATALOG = [
  { id:'plush-donkey', title:'Peluche Burro Sabio (tamaño grande)', price:27.99, rating:4.8, category:'Peluches', tags:['burro','protagonista','peluche'], image:'https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=1200&auto=format&fit=crop', urlAmazon:'https://www.amazon.com/dp/B0DONKEY01', note:'El burro protagonista de Sabiduría Animal en versión abrazable.' },
  { id:'plush-fox', title:'Peluche Zorro Astuto (suave premium)', price:24.50, rating:4.7, category:'Peluches', tags:['zorro','bosque','peluche'], image:'https://images.unsplash.com/photo-1535242208474-9a2793260ca4?q=80&w=1200&auto=format&fit=crop', urlAmazon:'https://www.amazon.com/dp/B0FOXTOY02', note:'Para fans del zorro astuto del reino.' },
  { id:'plush-lion', title:'Peluche León Rey (edición corona)', price:26.90, rating:4.6, category:'Peluches', tags:['león','rey','peluche'], image:'https://images.unsplash.com/photo-1603349206295-c8c6d3c2d96b?q=80&w=1200&auto=format&fit=crop', urlAmazon:'https://www.amazon.com/dp/B0LIONPL03', note:'El rey del bosque, suave y valiente.' }
];

function withAffiliate(url, source='app', pid='') {
  try { const u = new URL(url); if (AFFILIATE_TAG) u.searchParams.set('tag', AFFILIATE_TAG);
        if (source) u.searchParams.set('ascsubtag', `${source}${pid ? `_${pid}`:''}`); return u.toString(); } catch { return url; } }

function Stars({ value }) {
  const full = Math.floor(value); const half = value - full >= 0.5;
  return (<div className="flex items-center gap-0.5 text-yellow-500">
            {Array.from({ length: full }).map((_, i) => <span key={i}>★</span>)}
            {half && <span>☆</span>}<span className="ml-2 text-xs text-black/70">{value.toFixed(1)}</span></div>);
}

export default function Home() {
  const [query, setQuery] = useState(''); const [sortBy, setSortBy] = useState('popular');
  const [searchSource, setSearchSource] = useState('local');
  const [amazonItems, setAmazonItems] = useState([]); const [loadingAmazon, setLoadingAmazon] = useState(false);

  const needsAffiliateTag = (AFFILIATE_TAG||'').includes('TU-TAG');
  const [isSetupMode, setIsSetupMode] = useState(false);
  useEffect(() => { if (typeof window!=='undefined'){ const url=new URL(window.location.href); setIsSetupMode(url.searchParams.get('setup')==='1');}}, []);

  const filtered = useMemo(() => {
    let items = CATALOG.filter(i => query.trim()==='' || (i.title + ' ' + i.tags.join(' ')).toLowerCase().includes(query.toLowerCase()));
    if (sortBy === 'priceAsc') items.sort((a,b)=>a.price-b.price);
    if (sortBy === 'priceDesc') items.sort((a,b)=>b.price-a.price);
    if (sortBy === 'rating') items.sort((a,b)=>b.rating-a.rating);
    return items;
  }, [query, sortBy]);

  useEffect(() => {
    async function run() {
      if (searchSource !== 'amazon') return;
      const q = query.trim(); if (q.length < 2) { setAmazonItems([]); return; }
      try {
        setLoadingAmazon(true);
        const res = await fetch(`/api/amazon-search?q=${encodeURIComponent(q)}`);
        const data = await res.json();
        const items = (data?.items || []).map(p => ({ ...p, urlAmazon: withAffiliate(p.url, 'amazon', p.asin) }));
        setAmazonItems(items);
      } catch (e) { console.error(e); setAmazonItems([]); } finally { setLoadingAmazon(false); }
    }
    run();
  }, [searchSource, query]);

  const itemsToRender = searchSource === 'local' ? filtered : amazonItems;

  return (
    <div className={`min-h-screen bg-gradient-to-br from-yellow-300 via-orange-600 to-red-700 p-4 sm:p-8`}>
      <div className="mx-auto max-w-6xl">
        <header className="mb-4 sm:mb-6 flex items-center justify-between">
          <div className="text-white/90 font-bold tracking-wide">Sabiduría Animal</div>
          <div className="flex items-center gap-2">
            <a href={YOUTUBE_CHANNEL_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-2 text-sm font-semibold shadow hover:bg-white/90">Canal</a>
            <Button className="bg-black text-white hover:bg-black/80 rounded-2xl"><span className='mr-2'>🛒</span>Tienda</Button>
          </div>
        </header>

        {isSetupMode && needsAffiliateTag && (
          <div className="mb-4 rounded-xl bg-amber-300/30 text-amber-950 font-medium px-4 py-3 border border-amber-400/40">
            ⚙️ Configura tu <code>NEXT_PUBLIC_AFFILIATE_TAG</code> para activar comisiones. <span className="opacity-70">(solo visible en modo setup: añade <code>?setup=1</code> a la URL)</span>
          </div>
        )}

        <section className="mb-8 sm:mb-10 rounded-3xl bg-black/50 backdrop-blur-md border border-white/10 p-6 sm:p-8 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-3 items-center gap-6">
            <div className="lg:col-span-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight tracking-tight text-white" style={{textShadow:'0 3px 10px rgba(0,0,0,.8), 0 0 2px rgba(0,0,0,.6)'}}>SABIDURÍA ANIMAL STORE</h1>
              <p className="mt-3 text-lg sm:text-xl font-extrabold text-white" style={{textShadow:'0 2px 8px rgba(0,0,0,.75)'}}>¡Historias épicas, peluches irresistibles y accesorios para tus animales favoritos!</p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <a href={YOUTUBE_CHANNEL_URL} target="_blank" rel="noreferrer" className="rounded-2xl bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-bold px-5 py-2 shadow hover:opacity-90">Ver canal</a>
                <a href="#tienda" className="rounded-2xl bg-black/90 text-white font-semibold px-5 py-2 shadow hover:bg-black">Explorar tienda</a>
                <Badge className="rounded-xl bg-red-600 text-white">NUEVO</Badge>
                <Badge className="rounded-xl bg-white/90">#perros #gatos #peluches</Badge>
              </div>
            </div>
            <div className="lg:col-span-1 flex justify-center">
              <img src="https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=80&w=1200&auto=format&fit=crop" alt="Perro amistoso" className="w-56 h-56 sm:w-64 sm:h-64 object-cover rounded-3xl shadow-xl ring-4 ring-white/30" />
            </div>
          </div>
        </section>

        <div className="mb-6 rounded-2xl bg-white/90 p-4 text-sm shadow">Como afiliado de Amazon, gano comisiones por compras que cumplan ciertos requisitos. Los precios y disponibilidad pueden variar.</div>

        <div className="mb-6 grid grid-cols-1 sm:grid-cols-4 gap-3">
          <div className="col-span-2 flex items-center gap-2">
            <span className="text-white/90">🔎</span>
            <Input placeholder="Buscar (ej. peluche burro, collar perro, libro)" className="rounded-2xl bg-white/90" value={query} onChange={e=>setQuery(e.target.value)} />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-white/90">🔃</span>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="rounded-2xl bg-white/90"><SelectValue placeholder="Ordenar" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="popular">Más relevantes</SelectItem>
                <SelectItem value="rating">Mejor calificados</SelectItem>
                <SelectItem value="priceAsc">Precio: menor a mayor</SelectItem>
                <SelectItem value="priceDesc">Precio: mayor a menor</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-2">
            <Select value={searchSource} onValueChange={setSearchSource}>
              <SelectTrigger className="rounded-2xl bg-white/90"><SelectValue placeholder="Fuente" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="local">Catálogo</SelectItem>
                <SelectItem value="amazon">Amazon (en vivo)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div id="tienda">
          {loadingAmazon ? (
            <div className="flex items-center justify-center py-16 text-white/90">Cargando...</div>
          ) : itemsToRender.length === 0 ? (
            <div className="text-center py-16 text-white/90">
              {searchSource === 'amazon' ? (<p className="text-sm">Sin resultados. Prueba otra palabra o verifica tu API.</p>) : (<p className="text-sm">No hay coincidencias en el catálogo local.</p>)}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {itemsToRender.map((p) => (
                <Card key={p.id} className="rounded-2xl overflow-hidden shadow-lg">
                  <CardHeader className="p-0">
                    <div className="relative">
                      <img src={p.image} alt={p.title} className="h-56 w-full object-cover"/>
                      <div className="absolute left-3 top-3 flex gap-2">
                        <Badge className="rounded-xl bg-black/80 text-white">{p.category}</Badge>
                        {(p.tags||[]).slice(0,2).map((t)=> (<Badge key={t} className="rounded-xl bg-white/90">#{t}</Badge>))}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="p-4">
                    <CardTitle className="text-lg">{p.title}</CardTitle>
                    <div className="mt-1"><Stars value={p.rating || 4.5}/></div>
                    <p className="text-sm text-black/60 mt-1">{p.note}</p>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="text-xl font-extrabold">{p.price ? `$${Number(p.price).toFixed(2)}` : '—'}</span>
                      <Button asChild className="rounded-xl">
                        <a href={withAffiliate(p.urlAmazon || p.url, searchSource === 'amazon' ? 'amazon' : 'grid', p.id)} target="_blank" rel="nofollow sponsored noopener noreferrer">
                          Ver en Amazon <span className="ml-1">↗</span>
                        </a>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>

        <section className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          <div className="rounded-2xl bg-white/90 p-4 shadow">
            <h2 className="text-xl font-bold mb-2">Último video del canal</h2>
            <div className="aspect-video rounded-xl overflow-hidden">
              <iframe className="w-full h-full" src={`https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}`} title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
            </div>
            <p className="text-sm text-black/60 mt-2">Comparte historias y enlaza productos que usas en tus grabaciones.</p>
          </div>
        </section>

        <footer className="mt-12 text-center text-white/90">
          <p className="text-xs">© {new Date().getFullYear()} Sabiduría Animal Store. ANIMALES GENIOS.</p>
        </footer>
      </div>
    </div>
  );
}
