import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Search,
  Heart,
  ShoppingBag,
  Sun,
  Droplets,
  Sparkles,
  Utensils,
  Cake,
  Headphones,
  Layout,
  Menu,
  ArrowUpRight,
  SlidersHorizontal,
} from 'lucide-react';

export function PlantWorldMockup({ compact = false }) {
  const [selectedSize, setSelectedSize] = useState('M');
  const [saved, setSaved] = useState(true);
  const [activeCat, setActiveCat] = useState('Indoor');

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-sage/35 p-4 md:p-6">
      {/* Subtle architectural background grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(53,42,40,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(53,42,40,0.06) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      <div className={`relative z-10 flex items-center justify-center ${compact ? 'gap-3' : 'gap-4 md:gap-6'}`}>
        {/* Phone 1 — Plant Discovery */}
        <div
          className={`${
            compact ? 'w-[148px] sm:w-[164px]' : 'w-[165px] sm:w-[196px]'
          } rounded-[26px] border border-chocolate/20 bg-cream p-2.5 shadow-lg`}
        >
          <div className="mx-auto mb-2 h-1.5 w-10 rounded-full bg-chocolate/15" />
          <div className="flex items-center justify-between px-1 pb-2">
            <div>
              <p className="font-mono text-[8px] uppercase tracking-wider text-chocolate-muted">
                Plant World
              </p>
              <p className="font-serif text-sm font-semibold leading-tight text-chocolate">
                Discover Flora
              </p>
            </div>
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-sage/50">
              <Search className="h-3 w-3 text-chocolate" />
            </span>
          </div>

          {/* Category pills */}
          <div className="mb-2.5 flex gap-1 overflow-hidden">
            {['Indoor', 'Low Light', 'Pots'].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveCat(cat);
                }}
                className={`rounded-full px-2 py-0.5 font-sans text-[8px] font-medium transition-colors ${
                  activeCat === cat
                    ? 'bg-chocolate text-cream'
                    : 'bg-chocolate/5 text-chocolate-soft hover:bg-chocolate/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Plant cards */}
          <div className="grid grid-cols-2 gap-1.5">
            {[
              { name: 'Monstera', tag: 'Indirect sun', bg: 'bg-sage/40' },
              { name: 'Calathea', tag: 'Mist weekly', bg: 'bg-butter/50' },
            ].map((plant) => (
              <div
                key={plant.name}
                className="rounded-xl border border-chocolate/10 bg-cream-dark/50 p-1.5"
              >
                <div className={`mb-1.5 flex h-14 items-center justify-center rounded-lg ${plant.bg}`}>
                  <svg viewBox="0 0 48 48" className="h-10 w-10 text-chocolate">
                    <path
                      d="M24 38V20M24 26C17 26 14 21 15 15C20 15 24 19 24 26ZM24 22C31 22 34 17 33 11C28 11 24 15 24 22Z"
                      fill="currentColor"
                      fillOpacity="0.18"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M17 38H31L29.5 44H18.5L17 38Z"
                      fill="currentColor"
                      fillOpacity="0.12"
                      stroke="currentColor"
                      strokeWidth="1.4"
                    />
                  </svg>
                </div>
                <p className="truncate font-sans text-[9px] font-semibold text-chocolate">
                  {plant.name}
                </p>
                <p className="truncate font-mono text-[7px] text-chocolate-muted">{plant.tag}</p>
              </div>
            ))}
          </div>

          {/* Bottom Nav */}
          <div className="mt-2.5 flex items-center justify-around rounded-xl border border-chocolate/10 bg-cream py-1.5">
            <span className="h-1.5 w-4 rounded-full bg-chocolate" />
            <span className="h-1.5 w-1.5 rounded-full bg-chocolate/25" />
            <span className="h-1.5 w-1.5 rounded-full bg-chocolate/25" />
            <ShoppingBag className="h-2.5 w-2.5 text-chocolate/60" />
          </div>
        </div>

        {/* Phone 2 — Product Detail */}
        <div
          className={`${
            compact ? 'hidden sm:block sm:w-[158px]' : 'w-[160px] sm:w-[192px]'
          } translate-y-3 rounded-[26px] border border-chocolate/20 bg-cream p-2.5 shadow-xl`}
        >
          <div className="flex items-center justify-between pb-1.5">
            <span className="font-mono text-[8px] uppercase text-chocolate-muted">Detail</span>
            <button
              type="button"
              aria-label="Toggle saved plant"
              onClick={(e) => {
                e.stopPropagation();
                setSaved((s) => !s);
              }}
              className="flex h-5 w-5 items-center justify-center rounded-full bg-blush/50"
            >
              <Heart
                className={`h-2.5 w-2.5 transition-colors ${
                  saved ? 'fill-chocolate text-chocolate' : 'text-chocolate'
                }`}
              />
            </button>
          </div>

          <div className="mb-2 flex h-20 items-center justify-center rounded-xl bg-sage/35">
            <svg viewBox="0 0 64 64" className="h-14 w-14 text-chocolate">
              <path
                d="M32 46V20M32 32C22 32 18 24 20 16C27 16 32 22 32 32ZM32 26C42 26 46 18 44 10C37 10 32 16 32 26Z"
                fill="currentColor"
                fillOpacity="0.16"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M23 46H41L39 55H25L23 46Z"
                fill="#EBD8D5"
                stroke="currentColor"
                strokeWidth="1.6"
              />
            </svg>
          </div>

          <p className="font-serif text-sm font-semibold text-chocolate">Fiddle Leaf Fig</p>
          <div className="my-1.5 flex items-center gap-2 text-[8px] text-chocolate-soft">
            <span className="inline-flex items-center gap-0.5 rounded bg-butter/60 px-1.5 py-0.5">
              <Sun className="h-2.5 w-2.5" /> Bright
            </span>
            <span className="inline-flex items-center gap-0.5 rounded bg-sage/50 px-1.5 py-0.5">
              <Droplets className="h-2.5 w-2.5" /> Weekly
            </span>
          </div>

          <div className="my-2 flex items-center gap-1">
            {['S', 'M', 'L'].map((sz) => (
              <button
                key={sz}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedSize(sz);
                }}
                className={`flex-1 rounded-md border py-0.5 font-mono text-[8px] transition-colors ${
                  selectedSize === sz
                    ? 'border-chocolate bg-chocolate text-cream'
                    : 'border-chocolate/15 text-chocolate-soft'
                }`}
              >
                {sz}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between rounded-lg bg-chocolate px-2.5 py-1.5 text-cream">
            <span className="font-sans text-[8px] font-medium">Add to Bag</span>
            <ArrowUpRight className="h-2.5 w-2.5" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function BayGrillMockup({ compact = false }) {
  const [cuisine, setCuisine] = useState('Indian');

  const menuSamples = {
    Indian: ['Smoked Tandoor Platter', 'Charcoal Butter Masala'],
    Chinese: ['Wok-Tossed Schezwan', 'Crispy Ginger Glaze'],
    Arabic: ['Herb-Grilled Shawarma', 'Charred Mezze Selection'],
  };

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-butter/40 p-4 md:p-6">
      <div className="relative z-10 flex w-full max-w-[440px] items-end justify-center">
        {/* Desktop Browser Frame */}
        <div className="w-full rounded-xl border border-chocolate/20 bg-cream shadow-lg overflow-hidden">
          <div className="flex items-center justify-between border-b border-chocolate/10 bg-cream-dark/60 px-3 py-2">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-chocolate/25" />
              <span className="h-2 w-2 rounded-full bg-chocolate/25" />
              <span className="h-2 w-2 rounded-full bg-chocolate/25" />
            </div>
            <span className="font-mono text-[8px] tracking-wider text-chocolate-muted">
              baygrillhouse-website.vercel.app
            </span>
            <Menu className="h-3 w-3 text-chocolate/60" />
          </div>

          <div className="p-3.5 md:p-4">
            <div className="mb-3 flex items-center justify-between rounded-lg bg-chocolate p-3 text-cream">
              <div>
                <p className="font-mono text-[8px] uppercase tracking-widest text-butter">
                  Three Culinary Traditions
                </p>
                <p className="font-serif text-lg italic leading-tight">Bay Grill House</p>
              </div>
              <Utensils className="h-5 w-5 text-butter/90" />
            </div>

            {/* Interactive Cuisine Tabs */}
            <div className="mb-2.5 flex gap-1.5">
              {Object.keys(menuSamples).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setCuisine(tab);
                  }}
                  className={`rounded-md border px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider transition-colors ${
                    cuisine === tab
                      ? 'border-chocolate bg-butter text-chocolate font-medium'
                      : 'border-chocolate/15 bg-cream text-chocolate-soft hover:bg-butter/40'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-2">
              {menuSamples[cuisine].map((dish) => (
                <div
                  key={dish}
                  className="rounded-lg border border-chocolate/10 bg-cream-dark/45 p-2"
                >
                  <p className="font-mono text-[7px] uppercase text-chocolate-muted">{cuisine}</p>
                  <p className="mt-0.5 font-sans text-[10px] font-semibold leading-snug text-chocolate">
                    {dish}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Overlapping Mobile Preview */}
        {!compact && (
          <div className="-ml-10 hidden w-[112px] shrink-0 translate-y-2 rounded-2xl border border-chocolate/25 bg-cream p-2 shadow-xl sm:block">
            <div className="mx-auto mb-1.5 h-1 w-6 rounded-full bg-chocolate/20" />
            <div className="rounded-lg bg-chocolate p-2 text-cream">
              <p className="font-serif text-[11px] italic leading-tight">Bay Grill</p>
              <p className="mt-0.5 font-mono text-[7px] text-butter">{cuisine} Menu</p>
            </div>
            <div className="mt-1.5 space-y-1">
              {menuSamples[cuisine].map((dish) => (
                <div key={dish} className="rounded bg-butter/35 px-1.5 py-1">
                  <p className="truncate font-sans text-[7px] font-medium text-chocolate">{dish}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function MaisonCrumbsMockup({ compact = false }) {
  const [focus, setFocus] = useState('Pastries');

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-blush/45 p-4 md:p-6">
      <div className="relative z-10 w-full max-w-[420px] rounded-xl border border-chocolate/20 bg-cream shadow-lg overflow-hidden">
        <div className="flex items-center justify-between border-b border-chocolate/10 px-3.5 py-2">
          <span className="font-serif text-sm italic font-semibold text-chocolate">
            Maison Crumbs
          </span>
          <div className="flex gap-2 font-mono text-[8px] uppercase text-chocolate-muted">
            {['Pastries', 'Promos', 'Custom Cakes'].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setFocus(tab);
                }}
                className={`transition-colors ${
                  focus === tab ? 'text-chocolate underline underline-offset-4' : ''
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="p-3.5 md:p-4">
          <div className="grid grid-cols-12 gap-3 items-center">
            <div className="col-span-7">
              <span className="inline-block rounded-full bg-blush px-2 py-0.5 font-mono text-[8px] uppercase tracking-wider text-chocolate">
                {focus === 'Custom Cakes' ? 'Bespoke Celebrations' : 'Artisanal Bakery'}
              </span>
              <h4 className="mt-1.5 font-serif text-lg leading-tight text-chocolate">
                {focus === 'Promos'
                  ? 'Seasonal Weekend Box Highlights'
                  : focus === 'Custom Cakes'
                  ? 'Handcrafted Custom Cake Studio'
                  : 'Warm Morning Bakes & Layered Classics'}
              </h4>
              <div className="mt-2.5 inline-flex items-center gap-1 rounded-full bg-chocolate px-2.5 py-1 text-[8px] font-medium text-cream">
                Explore {focus} <ArrowUpRight className="h-2.5 w-2.5" />
              </div>
            </div>
            <div className="col-span-5 flex flex-col gap-1.5">
              <div className="flex h-20 items-center justify-center rounded-lg bg-blush/50 border border-chocolate/10">
                <Cake className="h-7 w-7 text-chocolate/80" />
              </div>
              {!compact && (
                <div className="rounded-md bg-butter/45 px-2 py-1 text-center font-mono text-[7px] uppercase tracking-wider text-chocolate">
                  Responsive Showcase
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function HeadsetsMockup() {
  const finishes = [
    { name: 'Muted Lavender', hex: '#DCD6EB', cup: '#B8ADD6', band: '#352A28' },
    { name: 'Warm Cream', hex: '#F8F5EF', cup: '#E8DFCF', band: '#5E4E4A' },
    { name: 'Butter Gold', hex: '#F3E8B5', cup: '#E5D38A', band: '#352A28' },
    { name: 'Sage Mist', hex: '#C8D4C1', cup: '#A8B99E', band: '#352A28' },
  ];

  const [selected, setSelected] = useState(0);
  const current = finishes[selected];

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-lavender/45 p-4 md:p-6">
      <div className="relative z-10 grid w-full max-w-[430px] grid-cols-12 overflow-hidden rounded-xl border border-chocolate/20 bg-cream shadow-lg">
        {/* Left Visual Stage */}
        <div
          className="col-span-6 flex flex-col items-center justify-center p-4 transition-colors duration-300"
          style={{ backgroundColor: `${current.hex}88` }}
        >
          <motion.svg
            key={current.name}
            initial={{ scale: 0.94, opacity: 0.7 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
            viewBox="0 0 120 120"
            className="h-28 w-28"
          >
            {/* Headband */}
            <path
              d="M26 64C26 37 41 20 60 20C79 20 94 37 94 64"
              fill="none"
              stroke={current.band}
              strokeWidth="7"
              strokeLinecap="round"
            />
            <path
              d="M32 58C32 36 44 24 60 24C76 24 88 36 88 58"
              fill="none"
              stroke={current.cup}
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            {/* Left Earcup */}
            <rect
              x="16"
              y="56"
              width="18"
              height="34"
              rx="9"
              fill={current.cup}
              stroke="#352A28"
              strokeWidth="2"
            />
            {/* Right Earcup */}
            <rect
              x="86"
              y="56"
              width="18"
              height="34"
              rx="9"
              fill={current.cup}
              stroke="#352A28"
              strokeWidth="2"
            />
          </motion.svg>
          <span className="mt-1 font-mono text-[8px] uppercase tracking-widest text-chocolate-soft">
            {current.name}
          </span>
        </div>

        {/* Right Product Detail Panel */}
        <div className="col-span-6 flex flex-col justify-between p-3.5">
          <div>
            <p className="font-mono text-[8px] uppercase tracking-widest text-chocolate-muted">
              Studio Series
            </p>
            <h4 className="mt-0.5 font-serif text-base font-semibold leading-tight text-chocolate">
              Acoustic Over-Ear
            </h4>
            <p className="mt-1 font-sans text-[9px] leading-relaxed text-chocolate-soft">
              Balanced comfort, tactile controls, and interactive finish preview.
            </p>
          </div>

          <div className="my-2.5">
            <p className="mb-1.5 font-mono text-[8px] uppercase text-chocolate-muted">
              Color Option
            </p>
            <div className="flex items-center gap-2">
              {finishes.map((f, idx) => (
                <button
                  key={f.name}
                  type="button"
                  aria-label={`Select ${f.name} finish`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelected(idx);
                  }}
                  className={`h-4 w-4 rounded-full border transition-transform ${
                    selected === idx
                      ? 'scale-110 border-chocolate ring-2 ring-chocolate/25'
                      : 'border-chocolate/30 hover:scale-105'
                  }`}
                  style={{ backgroundColor: f.hex }}
                />
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between rounded-lg bg-chocolate px-2.5 py-1.5 text-cream">
            <span className="font-sans text-[8px] font-medium">Explore Specs</span>
            <Headphones className="h-3 w-3 text-butter" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function PortfolioMockup() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-blush/35 p-4 md:p-6">
      <div className="relative z-10 w-full max-w-[420px] rounded-xl border border-chocolate/20 bg-cream p-3.5 shadow-lg">
        <div className="mb-2.5 flex items-center justify-between border-b border-chocolate/10 pb-2">
          <div className="flex items-center gap-2">
            <span className="font-serif text-sm italic font-semibold text-chocolate">AJ</span>
            <span className="font-mono text-[8px] uppercase tracking-widest text-chocolate-muted">
              Personal Brand System
            </span>
          </div>
          <Layout className="h-3.5 w-3.5 text-chocolate/70" />
        </div>

        <div className="grid grid-cols-12 gap-2.5">
          <div className="col-span-8 rounded-lg border border-chocolate/10 bg-cream-dark/50 p-2.5">
            <p className="font-mono text-[7px] uppercase tracking-widest text-chocolate-muted">
              Navigation &amp; Hierarchy
            </p>
            <p className="mt-1 font-serif text-base leading-tight text-chocolate">
              Consistent Layout &amp; Project Presentation
            </p>
            <div className="mt-2 flex gap-1.5">
              <span className="rounded bg-butter px-1.5 py-0.5 font-mono text-[7px]">About</span>
              <span className="rounded bg-blush px-1.5 py-0.5 font-mono text-[7px]">Skills</span>
              <span className="rounded bg-sage px-1.5 py-0.5 font-mono text-[7px]">Projects</span>
            </div>
          </div>
          <div className="col-span-4 flex flex-col justify-between rounded-lg bg-chocolate p-2.5 text-cream">
            <Sparkles className="h-3.5 w-3.5 text-butter" />
            <div>
              <p className="font-mono text-[7px] uppercase text-cream/70">Grid</p>
              <p className="font-sans text-[10px] font-medium">Responsive</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectMockupRenderer({ type, compact = false }) {
  switch (type) {
    case 'plant-world':
      return <PlantWorldMockup compact={compact} />;
    case 'bay-grill-house':
      return <BayGrillMockup compact={compact} />;
    case 'maison-crumbs':
      return <MaisonCrumbsMockup compact={compact} />;
    case 'headsets':
      return <HeadsetsMockup />;
    case 'portfolio-concept':
    default:
      return <PortfolioMockup />;
  }
}

export function WireframeCard({ screen, focus, index }) {
  return (
    <div className="flex flex-col justify-between rounded-xl border border-dashed border-chocolate/30 bg-cream-dark/40 p-4">
      <div>
        <div className="mb-3 flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-widest text-chocolate-muted">
            WF — 0{index + 1}
          </span>
          <SlidersHorizontal className="h-3.5 w-3.5 text-chocolate/50" />
        </div>
        {/* Low-fidelity architectural wireframe diagram */}
        <div className="mb-4 space-y-2 rounded-lg border border-chocolate/15 bg-cream p-3">
          <div className="flex items-center justify-between">
            <div className="h-2 w-12 rounded-sm bg-chocolate/20" />
            <div className="flex gap-1">
              <div className="h-2 w-4 rounded-sm bg-chocolate/15" />
              <div className="h-2 w-4 rounded-sm bg-chocolate/15" />
            </div>
          </div>
          <div className="h-12 w-full rounded border border-dashed border-chocolate/20 bg-chocolate/[0.03]" />
          <div className="grid grid-cols-3 gap-1.5">
            <div className="h-6 rounded-sm bg-chocolate/10" />
            <div className="h-6 rounded-sm bg-chocolate/10" />
            <div className="h-6 rounded-sm bg-chocolate/10" />
          </div>
        </div>
      </div>
      <div>
        <h4 className="font-serif text-lg font-medium text-chocolate">{screen}</h4>
        <p className="mt-1 text-xs leading-relaxed text-chocolate-soft">{focus}</p>
      </div>
    </div>
  );
}
