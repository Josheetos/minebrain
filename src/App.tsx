import { useState, useEffect, useRef } from 'react';
import {
  MessageCircle,
  Instagram,
  MapPin,
  Truck,
  CreditCard,
  Menu,
  X,
  ChevronRight,
  Package,
  ShoppingBag,
  Phone,
  Star,
} from 'lucide-react';
import { motion, AnimatePresence, useInView } from 'motion/react';

// ─── Config ──────────────────────────────────────────────────────────────────
const WA_NUMBER = '5551999999999'; // ← Trocar pelo número real
const WA_DEFAULT_MSG = 'Olá! Vim pelo site e gostaria de conhecer os produtos da Le Charm! ✨';
const wa = (msg = WA_DEFAULT_MSG) =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;

// ─── SVG Logo ─────────────────────────────────────────────────────────────────
function LeCharmLogo({ size = 56 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-label="Le Charm Logo">
      <circle cx="40" cy="40" r="37" stroke="#c9a84c" strokeWidth="1.2" />
      <circle cx="40" cy="40" r="29" stroke="#c9a84c" strokeWidth="0.5" strokeDasharray="2 3" />
      <text
        x="40" y="33"
        textAnchor="middle"
        fill="#c9a84c"
        fontSize="8"
        fontFamily="Cormorant Garamond, Georgia, serif"
        letterSpacing="5"
        fontWeight="400"
      >LE</text>
      <text
        x="40" y="51"
        textAnchor="middle"
        fill="#c9a84c"
        fontSize="16"
        fontFamily="Cormorant Garamond, Georgia, serif"
        fontStyle="italic"
        letterSpacing="0.5"
        fontWeight="300"
      >Charm</text>
    </svg>
  );
}

function BrandName({ small = false }: { small?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <LeCharmLogo size={small ? 40 : 52} />
      <div>
        <div
          style={{
            fontFamily: 'Cormorant Garamond, Georgia, serif',
            color: '#c9a84c',
            fontSize: small ? '15px' : '20px',
            letterSpacing: '5px',
            fontWeight: 400,
            lineHeight: 1,
          }}
        >
          LE CHARM
        </div>
        <div style={{ color: '#666', fontSize: '9px', letterSpacing: '3.5px', marginTop: '3px' }}>
          MODA & ESTILO
        </div>
      </div>
    </div>
  );
}

// ─── Navbar ───────────────────────────────────────────────────────────────────
const NAV_LINKS = [
  { label: 'Início', id: 'inicio' },
  { label: 'Produtos', id: 'produtos' },
  { label: 'Categorias', id: 'categorias' },
  { label: 'Sobre', id: 'sobre' },
  { label: 'Contato', id: 'contato' },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setOpen(false);
  };

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled ? 'rgba(13,13,13,0.97)' : 'transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          borderBottom: scrolled ? '1px solid #1e1e1e' : '1px solid transparent',
        }}
      >
        <div className="max-w-6xl mx-auto px-4 h-[68px] flex items-center justify-between">
          <BrandName small />

          <div className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map(({ label, id }) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                className="transition-colors duration-200 hover:text-[#c9a84c]"
                style={{ color: '#777', fontSize: '10px', letterSpacing: '2.5px', fontWeight: 500 }}
              >
                {label.toUpperCase()}
              </button>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <a
              href={wa()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-full text-white text-sm font-medium transition-all hover:scale-105"
              style={{ background: '#25D366', fontSize: '13px' }}
            >
              <MessageCircle size={15} />
              WhatsApp
            </a>
          </div>

          <button
            className="md:hidden p-1"
            style={{ color: '#c9a84c' }}
            onClick={() => setOpen(v => !v)}
            aria-label="Menu"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed top-[68px] left-0 right-0 z-40 border-b border-[#1e1e1e]"
            style={{ background: '#0d0d0d' }}
          >
            <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col gap-1">
              {NAV_LINKS.map(({ label, id }) => (
                <button
                  key={id}
                  onClick={() => scrollTo(id)}
                  className="text-left py-3.5 border-b border-[#1a1a1a] last:border-0 transition-colors hover:text-[#c9a84c]"
                  style={{ color: '#777', fontSize: '11px', letterSpacing: '2.5px' }}
                >
                  {label.toUpperCase()}
                </button>
              ))}
              <a
                href={wa()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 mt-3 py-4 rounded-xl text-white font-medium"
                style={{ background: '#25D366' }}
              >
                <MessageCircle size={18} />
                Comprar pelo WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0" style={{ background: '#0d0d0d' }} />
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 20% 50%, #2a1518 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 80% 40%, #12121e 0%, transparent 60%)',
        }}
      />
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[700px] h-[700px] rounded-full border border-[#c9a84c]/5" />
        <div className="absolute w-[500px] h-[500px] rounded-full border border-[#c9a84c]/8" />
        <div className="absolute w-[300px] h-[300px] rounded-full border border-[#c9a84c]/10" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center pt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        >
          <div className="flex justify-center mb-8">
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, ease: 'easeOut' }}
            >
              <LeCharmLogo size={130} />
            </motion.div>
          </div>

          <p className="text-[#c9a84c] mb-5" style={{ fontSize: '11px', letterSpacing: '7px' }}>
            MODA & ESTILO — SAPUCAIA DO SUL
          </p>

          <h1
            className="text-white mb-6"
            style={{
              fontFamily: 'Cormorant Garamond, Georgia, serif',
              fontSize: 'clamp(44px, 9vw, 90px)',
              fontWeight: 300,
              lineHeight: 1.05,
            }}
          >
            Vista-se com<br />
            <span style={{ color: '#c9a84c', fontStyle: 'italic' }}>elegância</span>
          </h1>

          <p className="mx-auto mb-10" style={{ color: '#666', fontSize: '16px', maxWidth: '460px', lineHeight: 1.75 }}>
            Do bebê ao plus size — moda feminina, masculina e infantil.
            Parcela em 10x e envia para todo o Brasil.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={wa()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-8 py-4 rounded-full text-white font-medium transition-all hover:scale-105 shadow-xl"
              style={{ background: '#25D366', fontSize: '15px', boxShadow: '0 8px 30px rgba(37,211,102,0.25)' }}
            >
              <MessageCircle size={20} />
              Comprar pelo WhatsApp
            </a>
            <button
              onClick={() => document.getElementById('produtos')?.scrollIntoView({ behavior: 'smooth' })}
              className="flex items-center gap-2 px-8 py-4 rounded-full transition-all hover:bg-[#c9a84c]/10"
              style={{
                color: '#c9a84c',
                fontSize: '14px',
                border: '1px solid rgba(201,168,76,0.35)',
              }}
            >
              Ver coleção
              <ChevronRight size={17} />
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 mt-14 opacity-60">
            {['Parcela 10x', 'Todo o Brasil', 'P ao Plus Size', 'Desde 2014'].map(b => (
              <div key={b} className="flex items-center gap-1.5" style={{ color: '#777', fontSize: '11px', letterSpacing: '1px' }}>
                <Star size={10} fill="#c9a84c" color="#c9a84c" />
                {b}
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="mt-16 flex justify-center"
          animate={{ opacity: [0.3, 0.8, 0.3] }}
          transition={{ duration: 2.5, repeat: Infinity }}
        >
          <div className="w-px h-14" style={{ background: 'linear-gradient(to bottom, #c9a84c, transparent)' }} />
        </motion.div>
      </div>
    </section>
  );
}

// ─── Benefits Bar ─────────────────────────────────────────────────────────────
function Benefits() {
  const items = [
    { Icon: CreditCard, title: 'Parcela em 10x', sub: 'Sem juros no cartão' },
    { Icon: Truck, title: 'Entrega Brasil', sub: 'Para qualquer estado' },
    { Icon: Package, title: 'P ao Plus Size', sub: 'Do bebê ao plus' },
    { Icon: MessageCircle, title: 'Compra pelo WhatsApp', sub: 'Atendimento rápido' },
  ];

  return (
    <section style={{ background: '#111', borderTop: '1px solid #1e1e1e', borderBottom: '1px solid #1e1e1e' }}>
      <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-2 md:grid-cols-4 gap-6">
        {items.map(({ Icon, title, sub }) => (
          <div key={title} className="flex items-center gap-3">
            <div
              className="shrink-0 w-10 h-10 rounded-full flex items-center justify-center"
              style={{ border: '1px solid rgba(201,168,76,0.35)' }}
            >
              <Icon size={18} color="#c9a84c" />
            </div>
            <div>
              <div className="text-white font-medium" style={{ fontSize: '12px' }}>{title}</div>
              <div style={{ color: '#555', fontSize: '11px', marginTop: '1px' }}>{sub}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── Categories ───────────────────────────────────────────────────────────────
function FeminineSvg() {
  return (
    <svg width="80" height="80" viewBox="0 0 80 80" fill="none" opacity="0.15">
      <ellipse cx="40" cy="22" rx="12" ry="12" stroke="#c9a84c" strokeWidth="1.5" />
      <path d="M28 38 Q22 58 17 74 L63 74 Q58 58 52 38 Z" stroke="#c9a84c" strokeWidth="1.5" fill="none" />
      <path d="M28 38 Q34 48 40 48 Q46 48 52 38" stroke="#c9a84c" strokeWidth="1.5" fill="none" />
    </svg>
  );
}

function MasculineSvg() {
  return (
    <svg width="80" height="80" viewBox="0 0 80 80" fill="none" opacity="0.15">
      <rect x="20" y="10" width="40" height="28" rx="3" stroke="#c9a84c" strokeWidth="1.5" fill="none" />
      <path d="M20 38 L15 74 L65 74 L60 38" stroke="#c9a84c" strokeWidth="1.5" fill="none" />
      <line x1="20" y1="10" x2="30" y2="28" stroke="#c9a84c" strokeWidth="1.5" />
      <line x1="60" y1="10" x2="50" y2="28" stroke="#c9a84c" strokeWidth="1.5" />
      <path d="M30 28 Q40 38 50 28" stroke="#c9a84c" strokeWidth="1.5" fill="none" />
    </svg>
  );
}

function FamilySvg() {
  return (
    <svg width="80" height="80" viewBox="0 0 80 80" fill="none" opacity="0.15">
      <circle cx="28" cy="20" r="9" stroke="#c9a84c" strokeWidth="1.5" />
      <circle cx="52" cy="20" r="9" stroke="#c9a84c" strokeWidth="1.5" />
      <circle cx="40" cy="57" r="7" stroke="#c9a84c" strokeWidth="1.5" />
      <path d="M19 38 Q18 52 25 60" stroke="#c9a84c" strokeWidth="1.5" fill="none" />
      <path d="M37 38 Q35 48 36 51" stroke="#c9a84c" strokeWidth="1.5" fill="none" />
      <path d="M43 38 Q45 48 44 51" stroke="#c9a84c" strokeWidth="1.5" fill="none" />
      <path d="M61 38 Q62 52 55 60" stroke="#c9a84c" strokeWidth="1.5" fill="none" />
    </svg>
  );
}

const CATEGORIES = [
  {
    name: 'Feminino',
    desc: 'Looks para o dia a dia, festas e ocasiões especiais. Tendências da estação para você.',
    bg: 'linear-gradient(135deg, #1a0a14 0%, #0d0d0d 100%)',
    Svg: FeminineSvg,
    msg: 'Olá! Gostaria de ver a coleção feminina da Le Charm!',
  },
  {
    name: 'Masculino',
    desc: 'Estilo e conforto para o homem moderno. Básicos e peças diferenciadas.',
    bg: 'linear-gradient(135deg, #0a0f1a 0%, #0d0d0d 100%)',
    Svg: MasculineSvg,
    msg: 'Olá! Gostaria de ver a coleção masculina da Le Charm!',
  },
  {
    name: 'Família & Plus',
    desc: 'Do bebê ao plus size — coleção infantil e tamanhos especiais para toda a família.',
    bg: 'linear-gradient(135deg, #0f1a0a 0%, #0d0d0d 100%)',
    Svg: FamilySvg,
    msg: 'Olá! Gostaria de ver a coleção infantil e plus size da Le Charm!',
  },
];

function Categories() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="categorias" className="py-24" style={{ background: '#0d0d0d' }}>
      <div className="max-w-6xl mx-auto px-4" ref={ref}>
        <div className="text-center mb-16">
          <p className="text-[#c9a84c] mb-3" style={{ fontSize: '10px', letterSpacing: '6px' }}>NOSSAS COLEÇÕES</p>
          <h2
            className="text-white"
            style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: 'clamp(30px, 5vw, 50px)', fontWeight: 300 }}
          >
            Para toda a família
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {CATEGORIES.map(({ name, desc, bg, Svg, msg }, i) => (
            <motion.a
              key={name}
              href={wa(msg)}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.12, duration: 0.6 }}
              whileHover={{ scale: 1.025, transition: { duration: 0.2 } }}
              className="group relative rounded-2xl overflow-hidden flex flex-col min-h-[280px] cursor-pointer"
              style={{ background: bg, border: '1px solid rgba(201,168,76,0.1)' }}
            >
              <div className="absolute top-6 right-6 group-hover:scale-110 transition-transform duration-300">
                <Svg />
              </div>

              <div className="flex flex-col justify-end p-8 flex-1 relative z-10">
                <div className="w-8 mb-5" style={{ height: '1px', background: 'rgba(201,168,76,0.5)' }} />
                <h3
                  className="text-white mb-2"
                  style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: '26px', fontWeight: 400 }}
                >
                  {name}
                </h3>
                <p style={{ color: '#666', fontSize: '13px', lineHeight: 1.6, marginBottom: '20px' }}>{desc}</p>
                <div
                  className="flex items-center gap-2 group-hover:gap-3 transition-all"
                  style={{ color: '#c9a84c', fontSize: '12px', letterSpacing: '1px' }}
                >
                  Ver coleção <ChevronRight size={14} />
                </div>
              </div>

              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: 'rgba(201,168,76,0.04)' }}
              />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Products ─────────────────────────────────────────────────────────────────
interface Product {
  id: number;
  name: string;
  cat: string;
  price: string;
  inst: string;
  badge: string | null;
  bg: string;
  icon: string;
}

const PRODUCTS: Product[] = [
  { id: 1, name: 'Conjunto Veludo Feminino', cat: 'Feminino', price: 'R$ 219,90', inst: '10x R$ 21,99', badge: 'NOVO', bg: 'linear-gradient(145deg, #2a0a1e 0%, #1a0814 100%)', icon: '✦' },
  { id: 2, name: 'Calça Wide Leg', cat: 'Feminino', price: 'R$ 159,90', inst: '10x R$ 15,99', badge: null, bg: 'linear-gradient(145deg, #0d1a10 0%, #0a1208 100%)', icon: '◈' },
  { id: 3, name: 'Jaqueta Masculina Premium', cat: 'Masculino', price: 'R$ 249,90', inst: '10x R$ 24,99', badge: 'DESTAQUE', bg: 'linear-gradient(145deg, #0a0f20 0%, #08101a 100%)', icon: '◆' },
  { id: 4, name: 'Conjunto Plus Size Ribana', cat: 'Plus Size', price: 'R$ 189,90', inst: '10x R$ 18,99', badge: 'PLUS', bg: 'linear-gradient(145deg, #1e0e08 0%, #150a06 100%)', icon: '❋' },
  { id: 5, name: 'Conjunto Infantil Estampado', cat: 'Infantil', price: 'R$ 89,90', inst: '10x R$ 8,99', badge: null, bg: 'linear-gradient(145deg, #08181a 0%, #061214 100%)', icon: '✿' },
  { id: 6, name: 'Vestido Festa Especial', cat: 'Feminino', price: 'R$ 299,90', inst: '10x R$ 29,99', badge: 'ESPECIAL', bg: 'linear-gradient(145deg, #1e1808 0%, #161006 100%)', icon: '♛' },
];

function ProductCard({ p, index }: { p: Product; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 25 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.07, duration: 0.5 }}
      className="group rounded-2xl overflow-hidden"
      style={{ border: '1px solid #1e1e1e' }}
    >
      <div className="relative h-52 flex items-center justify-center overflow-hidden" style={{ background: p.bg }}>
        <div
          className="absolute bottom-4 left-4"
          style={{
            fontFamily: 'Cormorant Garamond, Georgia, serif',
            color: 'rgba(201,168,76,0.1)',
            fontSize: '42px',
            fontWeight: 300,
            fontStyle: 'italic',
            userSelect: 'none',
          }}
        >
          {p.cat}
        </div>

        <span
          className="relative z-10 transition-transform duration-500 group-hover:scale-110"
          style={{ color: 'rgba(201,168,76,0.28)', fontSize: '52px', lineHeight: 1 }}
        >
          {p.icon}
        </span>

        {p.badge && (
          <div
            className="absolute top-3 left-3 text-black font-medium"
            style={{ background: '#c9a84c', fontSize: '9px', letterSpacing: '2px', padding: '3px 8px', borderRadius: '3px' }}
          >
            {p.badge}
          </div>
        )}

        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 50%)' }} />
      </div>

      <div className="p-4" style={{ background: '#141414' }}>
        <p style={{ color: '#555', fontSize: '9px', letterSpacing: '2.5px', marginBottom: '5px' }}>
          {p.cat.toUpperCase()}
        </p>
        <h3 className="text-white font-medium mb-3" style={{ fontSize: '13px', lineHeight: 1.3 }}>{p.name}</h3>
        <div className="flex items-baseline gap-2 mb-4">
          <span
            style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', color: '#c9a84c', fontSize: '20px', fontWeight: 500 }}
          >
            {p.price}
          </span>
          <span style={{ color: '#444', fontSize: '11px' }}>ou {p.inst}</span>
        </div>
        <a
          href={wa(`Olá! Tenho interesse no produto "${p.name}" (${p.price}). Poderia me dar mais informações? 😊`)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-white transition-all hover:brightness-110 active:scale-95"
          style={{ background: '#25D366', fontSize: '12px', fontWeight: 500 }}
        >
          <MessageCircle size={13} />
          Comprar via WhatsApp
        </a>
      </div>
    </motion.div>
  );
}

function Products() {
  return (
    <section id="produtos" className="py-24" style={{ background: '#0d0d0d' }}>
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-[#c9a84c] mb-3" style={{ fontSize: '10px', letterSpacing: '6px' }}>EM DESTAQUE</p>
          <h2
            className="text-white"
            style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: 'clamp(30px, 5vw, 50px)', fontWeight: 300 }}
          >
            Produtos em destaque
          </h2>
          <p className="mt-3" style={{ color: '#555', fontSize: '13px' }}>
            Clique em qualquer produto para comprar diretamente pelo WhatsApp
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {PRODUCTS.map((p, i) => <ProductCard key={p.id} p={p} index={i} />)}
        </div>
      </div>
    </section>
  );
}

// ─── WhatsApp CTA ─────────────────────────────────────────────────────────────
function WACta() {
  return (
    <section
      className="py-24 relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #061209 0%, #0d0d0d 50%, #061209 100%)',
        borderTop: '1px solid rgba(37,211,102,0.1)',
        borderBottom: '1px solid rgba(37,211,102,0.1)',
      }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(37,211,102,0.06) 0%, transparent 70%)' }}
      />

      <div className="max-w-2xl mx-auto px-4 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8"
            style={{ background: 'rgba(37,211,102,0.12)', border: '1px solid rgba(37,211,102,0.2)' }}
          >
            <MessageCircle size={34} color="#25D366" />
          </div>

          <h2
            className="text-white mb-4"
            style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: 'clamp(28px, 5vw, 48px)', fontWeight: 300 }}
          >
            Compre direto pelo
            <br />
            <span style={{ color: '#25D366', fontStyle: 'italic' }}>WhatsApp</span>
          </h2>

          <p className="mb-10" style={{ color: '#666', fontSize: '15px', lineHeight: 1.75 }}>
            Tire dúvidas, escolha o tamanho e finalize sua compra com atendimento
            personalizado e rápido. Aceitamos Pix, cartão e boleto.
          </p>

          <a
            href={wa()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-10 py-5 rounded-full text-white font-medium transition-all hover:scale-105 hover:brightness-110"
            style={{ background: '#25D366', fontSize: '16px', boxShadow: '0 10px 40px rgba(37,211,102,0.25)' }}
          >
            <MessageCircle size={22} />
            Falar com a Le Charm
          </a>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-5" style={{ color: '#444', fontSize: '12px' }}>
            <span>✓ Pix · Cartão · Boleto</span>
            <span>✓ Parcela 10x sem juros</span>
            <span>✓ Entrega para todo o Brasil</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── About ────────────────────────────────────────────────────────────────────
function About() {
  const stats = [
    { val: '2014', label: 'Fundação' },
    { val: '2K+', label: 'Posts' },
    { val: '3K+', label: 'Seguidores' },
    { val: '10x', label: 'Sem juros' },
  ];

  return (
    <section id="sobre" className="py-24" style={{ background: '#0d0d0d' }}>
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-[#c9a84c] mb-4" style={{ fontSize: '10px', letterSpacing: '6px' }}>SOBRE A LOJA</p>
            <h2
              className="text-white mb-6"
              style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 300, lineHeight: 1.2 }}
            >
              Moda para toda
              <br />
              <span style={{ color: '#c9a84c', fontStyle: 'italic' }}>a sua família</span>
            </h2>
            <p style={{ color: '#666', fontSize: '14px', lineHeight: 1.85, marginBottom: '14px' }}>
              A Le Charm nasceu com a missão de vestir você e sua família com estilo,
              qualidade e acessibilidade. Localizada em Sapucaia do Sul, atendemos
              clientes de todo o Brasil com dedicação e carinho.
            </p>
            <p style={{ color: '#666', fontSize: '14px', lineHeight: 1.85, marginBottom: '28px' }}>
              Do bebê ao plus size — acreditamos que moda é para todos, em todos
              os tamanhos e estilos. Venha se apaixonar pela nossa coleção!
            </p>

            <div className="flex flex-col gap-3 mb-8">
              <a
                href="https://instagram.com/loja_lecharm_"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 transition-colors hover:text-white"
                style={{ color: '#555', fontSize: '13px' }}
              >
                <Instagram size={16} />
                @loja_lecharm_
              </a>
              <div className="flex items-center gap-3" style={{ color: '#555', fontSize: '13px' }}>
                <MapPin size={16} />
                Sapucaia do Sul, Rio Grande do Sul
              </div>
              <a
                href={wa()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 transition-colors hover:text-[#25D366]"
                style={{ color: '#555', fontSize: '13px' }}
              >
                <Phone size={16} />
                Fale no WhatsApp
              </a>
            </div>

            <a
              href="https://instagram.com/loja_lecharm_"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full transition-all hover:bg-[#c9a84c]/10"
              style={{ color: '#c9a84c', fontSize: '12px', border: '1px solid rgba(201,168,76,0.3)', letterSpacing: '1px' }}
            >
              <Instagram size={15} />
              SEGUIR NO INSTAGRAM
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="grid grid-cols-2 gap-4"
          >
            {stats.map(({ val, label }) => (
              <div
                key={label}
                className="flex flex-col items-center justify-center text-center py-10 rounded-2xl"
                style={{ background: '#111', border: '1px solid #1e1e1e' }}
              >
                <div
                  style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', color: '#c9a84c', fontSize: '40px', fontWeight: 400 }}
                >
                  {val}
                </div>
                <div style={{ color: '#444', fontSize: '9px', letterSpacing: '3px', marginTop: '6px' }}>
                  {label.toUpperCase()}
                </div>
              </div>
            ))}

            <div
              className="col-span-2 rounded-2xl flex items-center justify-center py-12 relative overflow-hidden"
              style={{ background: 'linear-gradient(135deg, #1a0a10 0%, #0d0d0d 100%)', border: '1px solid rgba(201,168,76,0.15)' }}
            >
              <div className="text-center relative z-10">
                <LeCharmLogo size={70} />
                <p className="mt-4" style={{ color: '#c9a84c', fontSize: '10px', letterSpacing: '4px' }}>
                  LOJA FÍSICA + ONLINE
                </p>
                <p className="mt-1" style={{ color: '#444', fontSize: '11px' }}>Sapucaia do Sul, RS</p>
              </div>
              <div
                className="absolute inset-0"
                style={{ background: 'radial-gradient(ellipse at center, rgba(201,168,76,0.05) 0%, transparent 70%)' }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── Instagram Strip ──────────────────────────────────────────────────────────
function InstagramStrip() {
  return (
    <section style={{ background: '#0a0a0a', borderTop: '1px solid #1a1a1a', borderBottom: '1px solid #1a1a1a' }}>
      <div className="max-w-6xl mx-auto px-4 py-14 text-center">
        <p style={{ color: '#555', fontSize: '10px', letterSpacing: '5px', marginBottom: '10px' }}>SIGA A GENTE</p>
        <h3
          className="text-white mb-2"
          style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: '28px', fontWeight: 300 }}
        >
          @loja_lecharm_
        </h3>
        <p style={{ color: '#555', fontSize: '13px', marginBottom: '20px' }}>
          Novidades, lançamentos e inspirações todos os dias
        </p>
        <a
          href="https://instagram.com/loja_lecharm_"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-7 py-3 rounded-full transition-all hover:scale-105"
          style={{
            background: 'linear-gradient(135deg, #833ab4, #fd1d1d, #fcb045)',
            color: 'white',
            fontSize: '13px',
            fontWeight: 500,
          }}
        >
          <Instagram size={16} />
          Ver no Instagram
        </a>

        <div className="grid grid-cols-4 md:grid-cols-6 gap-2 mt-10">
          {[...Array(6)].map((_, i) => (
            <a
              key={i}
              href="https://instagram.com/loja_lecharm_"
              target="_blank"
              rel="noopener noreferrer"
              className="aspect-square rounded-xl flex items-center justify-center group overflow-hidden relative"
              style={{ background: `hsl(${i * 30 + 300}, 20%, 8%)`, border: '1px solid #1a1a1a' }}
            >
              <ShoppingBag size={22} style={{ color: 'rgba(201,168,76,0.2)' }} />
              <div
                className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ background: 'rgba(201,168,76,0.1)' }}
              >
                <Instagram size={20} color="#c9a84c" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer id="contato" style={{ background: '#080808', borderTop: '1px solid #151515' }}>
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <BrandName />
            <p className="mt-5" style={{ color: '#3a3a3a', fontSize: '13px', lineHeight: 1.8 }}>
              Moda feminina, masculina e infantil para toda a família.
              Do bebê ao plus size, com entrega para todo o Brasil.
            </p>
          </div>

          <div>
            <p style={{ color: '#c9a84c', fontSize: '10px', letterSpacing: '4px', marginBottom: '18px' }}>CONTATO</p>
            <div className="flex flex-col gap-4">
              <a
                href={wa()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 transition-colors hover:text-[#25D366]"
                style={{ color: '#3a3a3a', fontSize: '13px' }}
              >
                <MessageCircle size={15} color="#25D366" />
                Comprar pelo WhatsApp
              </a>
              <a
                href="https://instagram.com/loja_lecharm_"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 transition-colors hover:text-white"
                style={{ color: '#3a3a3a', fontSize: '13px' }}
              >
                <Instagram size={15} />
                @loja_lecharm_
              </a>
              <div className="flex items-center gap-3" style={{ color: '#3a3a3a', fontSize: '13px' }}>
                <MapPin size={15} />
                Sapucaia do Sul, RS
              </div>
            </div>
          </div>

          <div>
            <p style={{ color: '#c9a84c', fontSize: '10px', letterSpacing: '4px', marginBottom: '18px' }}>DIFERENCIAIS</p>
            <div className="flex flex-col gap-2" style={{ color: '#3a3a3a', fontSize: '13px' }}>
              <span>✓ Parcela em até 10x sem juros</span>
              <span>✓ Entrega para todo o Brasil</span>
              <span>✓ P ao Plus Size</span>
              <span>✓ Coleção Infantil</span>
              <span>✓ Feminino & Masculino</span>
              <span>✓ Atendimento pelo WhatsApp</span>
            </div>
          </div>
        </div>

        <div
          className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8"
          style={{ borderTop: '1px solid #141414' }}
        >
          <p style={{ color: '#2a2a2a', fontSize: '12px' }}>© 2024 Le Charm — Todos os direitos reservados</p>
          <p style={{ color: '#2a2a2a', fontSize: '12px' }}>Sapucaia do Sul, Rio Grande do Sul</p>
        </div>
      </div>
    </footer>
  );
}

// ─── Floating WhatsApp ────────────────────────────────────────────────────────
function FloatWA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href={wa()}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          whileHover={{ scale: 1.12 }}
          whileTap={{ scale: 0.95 }}
          className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-2xl"
          style={{ background: '#25D366', boxShadow: '0 8px 32px rgba(37,211,102,0.4)' }}
          aria-label="Falar no WhatsApp"
        >
          <MessageCircle size={28} color="white" fill="white" />
        </motion.a>
      )}
    </AnimatePresence>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <div style={{ background: '#0d0d0d', minHeight: '100vh' }}>
      <Navbar />
      <Hero />
      <Benefits />
      <Categories />
      <Products />
      <WACta />
      <About />
      <InstagramStrip />
      <Footer />
      <FloatWA />
    </div>
  );
}
