import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowUpRight,
  ArrowRight,
  ArrowDown,
  X,
  Mail,
  MapPin,
  CheckCircle2,
  Layers,
  Compass,
  Eye,
  HardHat,
  Award,
  Youtube,
  Play,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  UserCheck,
  Maximize2,
  Search,
  Calculator,
  Globe,
  LayoutGrid,
  List,
  Menu,
  Building2,
  MoveHorizontal,
  MessageCircle,
  Share2,
  Check
} from 'lucide-react';

// ============================================================================
// MOTOR DE ANIMACIÓN ARQUITECTÓNICA (COMBINACIÓN ELASTIC + BACK + EXPO)
// ============================================================================
const ELASTIC_CSS_STYLES = `
  /* 1. ELASTIC: Resorte amortiguado para Ventanas Modales, Lightbox y Acciones Clave */
  @keyframes verticalElasticModalIn {
    0% {
      opacity: 0;
      transform: translateY(28px) scale(0.92);
    }
    52% {
      opacity: 1;
      transform: translateY(-5px) scale(1.016);
    }
    76% {
      transform: translateY(2px) scale(0.994);
    }
    100% {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }

  @keyframes verticalElasticLightboxIn {
    0% {
      opacity: 0;
      transform: scale(0.88);
    }
    55% {
      opacity: 1;
      transform: scale(1.02);
    }
    78% {
      transform: scale(0.993);
    }
    100% {
      opacity: 1;
      transform: scale(1);
    }
  }

  /* 2. BACK: Impulso con ligero overshoot y asentamiento firme para Tarjetas y Proyectos */
  @keyframes verticalBackCardIn {
    0% {
      opacity: 0;
      transform: translateY(34px) scale(0.95);
    }
    65% {
      opacity: 1;
      transform: translateY(-5px) scale(1.01);
    }
    100% {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }

  /* 3. EXPO: Desaceleración cinematográfica de precisión para Títulos y Textos */
  @keyframes verticalExpoTextIn {
    0% {
      opacity: 0;
      transform: translateY(24px);
    }
    100% {
      opacity: 1;
      transform: translateY(0);
    }
  }

  /* 4. TRANSICIONES DE VENTANA ARQUITECTÓNICA (CLIP-PATH WIPE + DESPLAZAMIENTO) */
  @keyframes verticalWindowFromLeft {
    0% {
      opacity: 0.25;
      clip-path: inset(0 100% 0 0);
      transform: translateX(-36px) scale(1.03);
    }
    100% {
      opacity: 1;
      clip-path: inset(0 0% 0 0);
      transform: translateX(0) scale(1);
    }
  }

  @keyframes verticalWindowFromRight {
    0% {
      opacity: 0.25;
      clip-path: inset(0 0 0 100%);
      transform: translateX(36px) scale(1.03);
    }
    100% {
      opacity: 1;
      clip-path: inset(0 0 0 0%);
      transform: translateX(0) scale(1);
    }
  }

  @keyframes verticalWindowFromBottom {
    0% {
      opacity: 0;
      clip-path: inset(100% 0 0 0);
      transform: translateY(34px);
    }
    100% {
      opacity: 1;
      clip-path: inset(0% 0 0 0);
      transform: translateY(0);
    }
  }

  .animate-elastic-modal {
    animation: verticalElasticModalIn 0.72s cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  .animate-elastic-lightbox {
    animation: verticalElasticLightboxIn 0.65s cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  /* Hover combinado: elevación Back + respuesta táctil Elastic al presionar */
  .elastic-spring-hover {
    transition:
      transform 0.52s cubic-bezier(0.34, 1.56, 0.64, 1),
      box-shadow 0.45s cubic-bezier(0.16, 1, 0.3, 1),
      border-color 0.3s ease;
  }

  .elastic-spring-hover:hover {
    transform: translateY(-8px) scale(1.012);
  }

  .elastic-spring-hover:active {
    transform: translateY(-2px) scale(0.985);
    transition-duration: 0.2s;
  }

  .elastic-btn-spring {
    transition:
      transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1),
      background-color 0.28s ease,
      color 0.28s ease,
      box-shadow 0.35s ease;
  }

  .elastic-btn-spring:hover {
    transform: translateY(-2px) scale(1.025);
  }

  .elastic-btn-spring:active {
    transform: translateY(0) scale(0.97);
  }
`;

function ElasticReveal({
  children,
  delay = 0,
  variant = 'block',
  className = ''
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const isText = variant === 'text';

  let animationRule = `verticalBackCardIn 0.72s cubic-bezier(0.34, 1.45, 0.64, 1) ${delay}ms both`;
  let initialStyle = { opacity: 0, transform: 'translateY(34px) scale(0.95)' };

  if (isText) {
    animationRule = `verticalExpoTextIn 0.85s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms both`;
    initialStyle = { opacity: 0, transform: 'translateY(24px)' };
  } else if (variant === 'window-left') {
    animationRule = `verticalWindowFromLeft 1.05s cubic-bezier(0.19, 1, 0.22, 1) ${delay}ms both`;
    initialStyle = {
      opacity: 0,
      clipPath: 'inset(0 100% 0 0)',
      transform: 'translateX(-36px) scale(1.03)'
    };
  } else if (variant === 'window-right') {
    animationRule = `verticalWindowFromRight 1.05s cubic-bezier(0.19, 1, 0.22, 1) ${delay}ms both`;
    initialStyle = {
      opacity: 0,
      clipPath: 'inset(0 0 0 100%)',
      transform: 'translateX(36px) scale(1.03)'
    };
  } else if (variant === 'window-bottom') {
    animationRule = `verticalWindowFromBottom 0.88s cubic-bezier(0.19, 1, 0.22, 1) ${delay}ms both`;
    initialStyle = {
      opacity: 0,
      clipPath: 'inset(100% 0 0 0)',
      transform: 'translateY(34px)'
    };
  }

  return (
    <div
      ref={ref}
      className={className}
      style={visible ? { animation: animationRule } : initialStyle}
    >
      {children}
    </div>
  );
}

// ============================================================================
// LOGOS VECTORIALES DE MARCA Y CLIENTES CORPORATIVOS
// ============================================================================
function VerticalBrandMark({ className = 'w-10 h-10', usePngFirst = true }) {
  const [pngFailed, setPngFailed] = useState(false);

  if (usePngFirst && !pngFailed) {
    return (
      <img
        src="/logo-vertical-estudio.png"
        alt="Vertical Estudio — Architects | Engineers"
        onError={() => setPngFailed(true)}
        className={`${className} object-contain select-none`}
      />
    );
  }

  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Logo Oficial Vertical Estudio"
    >
      <defs>
        <clipPath id="verticalRoundedBox">
          <rect x="8" y="8" width="184" height="184" rx="42" />
        </clipPath>
      </defs>
      <g clipPath="url(#verticalRoundedBox)">
        <rect x="8" y="8" width="184" height="184" fill="#004B9B" />
        <polygon points="8,8 68,8 26,192 8,192" fill="#FFB000" />
        <polygon points="64,8 82,8 40,192 22,192" fill="#FFFFFF" />
        <polygon points="131,55 113,130 156,130" fill="#FFB000" />
        <path
          d="M114 42C94 42 84 56 79 78L68 128C66 138 72 145 82 145H157C167 145 173 138 170 128L154 78C147 56 135 42 114 42ZM113 58C124 58 131 66 135 80L151 129H116L131 64L117 61L101 129H84L95 79C98 65 103 58 113 58Z"
          fill="#FFFFFF"
        />
      </g>
    </svg>
  );
}

function ArchitecturalPreloader({ onComplete }) {
  const [logoVisible, setLogoVisible] = useState(true);
  const [isSplitting, setIsSplitting] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    const fadeLogoTimer = setTimeout(() => {
      setLogoVisible(false);
    }, 650);

    const splitTimer = setTimeout(() => {
      setIsSplitting(true);
    }, 800);

    const finishTimer = setTimeout(() => {
      setIsDone(true);
      onCompleteRef.current?.();
    }, 1550);

    return () => {
      clearTimeout(fadeLogoTimer);
      clearTimeout(splitTimer);
      clearTimeout(finishTimer);
    };
  }, []);

  if (isDone) return null;

  return (
    <div
      className="fixed inset-0 z-[70] pointer-events-none select-none overflow-hidden"
      aria-hidden="true"
    >
      <div
        className={`absolute inset-y-0 left-0 w-1/2 bg-white transition-transform duration-700 ease-[cubic-bezier(0.77,0,0.175,1)] ${
          isSplitting ? '-translate-x-full' : 'translate-x-0'
        }`}
      />

      <div
        className={`absolute inset-y-0 right-0 w-1/2 bg-white transition-transform duration-700 ease-[cubic-bezier(0.77,0,0.175,1)] ${
          isSplitting ? 'translate-x-full' : 'translate-x-0'
        }`}
      />

      <div
        className={`relative z-10 w-full h-full flex flex-col items-center justify-center p-6 transition-all duration-200 ${
          logoVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
        }`}
      >
        <VerticalBrandMark className="w-20 h-20 sm:w-28 sm:h-28 mb-4 sm:mb-5" />
        <p
          className="text-sm sm:text-lg uppercase tracking-[0.24em] text-[#090A0D] font-bold text-center"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          <span className="text-[#004B9B]">VER</span>TICAL{' '}
          <span className="font-light text-zinc-700">ESTUDIO</span>
        </p>
        <span className="text-[9px] sm:text-[9.5px] uppercase tracking-[0.22em] text-zinc-500 mt-1.5 text-center">
          Architects | Engineers · PE · BR · ES · MX
        </span>
      </div>
    </div>
  );
}

const BELLAVISTA_FRAME_COUNT = 300;

function getBellavistaFrameUrl(index) {
  const padded = String(index + 1).padStart(3, '0');
  return `/secuencia-bellavista/${padded}.jpg`;
}

function BellavistaScrollytellingHero({
  lang = 'es',
  onExploreProjects,
  onOpenBellavistaProject
}) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const imagesRef = useRef([]);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [fallbackActive, setFallbackActive] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const loadedImages = new Array(BELLAVISTA_FRAME_COUNT);
    const loadingSet = new Set();
    imagesRef.current = loadedImages;

    const drawFrame = (frameIndex) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      let img = imagesRef.current[frameIndex];
      if (!img || !img.complete || img.naturalWidth === 0) {
        for (let offset = 1; offset < 12; offset++) {
          const prev = imagesRef.current[frameIndex - offset];
          if (prev && prev.complete && prev.naturalWidth > 0) {
            img = prev;
            break;
          }
        }
      }
      if (!img || !img.complete || img.naturalWidth === 0) return;

      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      if (
        canvas.width !== Math.round(rect.width * dpr) ||
        canvas.height !== Math.round(rect.height * dpr)
      ) {
        canvas.width = Math.round(rect.width * dpr);
        canvas.height = Math.round(rect.height * dpr);
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, rect.width, rect.height);

      const isMobileViewport = rect.width < 640;
      const scale = isMobileViewport
        ? Math.max(rect.width / img.naturalWidth, (rect.height * 0.72) / img.naturalHeight)
        : Math.max(rect.width / img.naturalWidth, rect.height / img.naturalHeight);
      const drawW = img.naturalWidth * scale;
      const drawH = img.naturalHeight * scale;
      const offsetX = (rect.width - drawW) / 2;
      const offsetY = isMobileViewport
        ? Math.max(68, (rect.height - drawH) * 0.34)
        : (rect.height - drawH) / 2;

      ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
      ctx.restore();
    };

    const loadFrame = (idx, onReady) => {
      if (idx < 0 || idx >= BELLAVISTA_FRAME_COUNT) return;
      if (loadedImages[idx]) {
        onReady?.();
        return;
      }
      if (loadingSet.has(idx)) return;
      loadingSet.add(idx);

      const img = new Image();
      img.decoding = 'async';
      img.src = getBellavistaFrameUrl(idx);
      img.onload = () => {
        loadingSet.delete(idx);
        if (!isMounted) return;
        loadedImages[idx] = img;
        onReady?.();
      };
      img.onerror = () => {
        loadingSet.delete(idx);
        if (idx === 0 && isMounted) {
          setFallbackActive(true);
        }
      };
    };

    loadFrame(0, () => drawFrame(0));
    for (let i = 5; i < BELLAVISTA_FRAME_COUNT; i += 5) {
      loadFrame(i);
    }

    const handleScrollAndResize = () => {
      const container = containerRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const scrollableDistance = rect.height - window.innerHeight;
      if (scrollableDistance <= 0) return;

      const scrolledInHero = Math.min(Math.max(-rect.top, 0), scrollableDistance);
      const progress = scrolledInHero / scrollableDistance;
      setScrollProgress(progress);

      const frameIndex = Math.min(
        BELLAVISTA_FRAME_COUNT - 1,
        Math.max(0, Math.round(progress * (BELLAVISTA_FRAME_COUNT - 1)))
      );

      for (let delta = -6; delta <= 8; delta++) {
        loadFrame(frameIndex + delta, () => {
          if (frameIndex + delta === frameIndex) drawFrame(frameIndex);
        });
      }

      drawFrame(frameIndex);
    };

    window.addEventListener('scroll', handleScrollAndResize, { passive: true });
    window.addEventListener('resize', handleScrollAndResize);
    handleScrollAndResize();

    return () => {
      isMounted = false;
      window.removeEventListener('scroll', handleScrollAndResize);
      window.removeEventListener('resize', handleScrollAndResize);
    };
  }, []);

  const getStageCaption = () => {
    if (lang === 'en') {
      if (scrollProgress < 0.28) {
        return {
          step: '01 · REINFORCED CONCRETE SHELL',
          title: 'Structural Frame · 4 Stories + Rooftop',
          subtitle: 'Direct on-site execution · Litoral III Condominium, Tacna'
        };
      }
      if (scrollProgress < 0.56) {
        return {
          step: '02 · ENVELOPE, CLADDING & PERGOLA',
          title: 'Exterior Finishes & Tempered Glass Glazing',
          subtitle: 'Crisp white volumes, charcoal bands & frameless glass balustrades'
        };
      }
      if (scrollProgress < 0.78) {
        return {
          step: '03 · ARCHITECTURAL LIGHTING & URBAN FRONT',
          title: 'Bellavista Multifamily · Litoral Ave.',
          subtitle: '2 corner retail units, double parking & 6 contemporary apartments'
        };
      }
      return {
        step: '04 · ROOFTOP SOCIAL DECK & BIM DETAIL',
        title: 'Project 1044 · Bella Vista Real Estate',
        subtitle: 'Panoramic lounge terrace with steel & natural timber pergola'
      };
    }

    if (scrollProgress < 0.28) {
      return {
        step: '01 · CASCO ESTRUCTURAL & OBRA GRIS',
        title: 'Pórticos y Losas de Concreto Armado · 4 Pisos + Azotea',
        subtitle: 'Ejecución directa en obra · Condominio Litoral III, Tacna'
      };
    }
    if (scrollProgress < 0.56) {
      return {
        step: '02 · ENVOLVENTE, REVESTIMIENTOS & PÉRGOLA',
        title: 'Acabados Exteriores & Carpintería de Vidrio Templado',
        subtitle: 'Volúmenes blancos, franjas grafito y barandas en vidrio templado'
      };
    }
    if (scrollProgress < 0.78) {
      return {
        step: '03 · ILUMINACIÓN ARQUITECTÓNICA & FRENTE URBANO',
        title: 'Multifamiliar Bellavista · Av. Litoral',
        subtitle: '2 locales comerciales en esquina, estacionamiento doble y 6 departamentos'
      };
    }
    return {
      step: '04 · AZOTEA SOCIAL & DETALLE BIM',
      title: 'Proyecto 1044 · Bella Vista Inmobiliaria',
      subtitle: 'Terraza lounge panorámica con pérgola de acero y madera natural'
    };
  };

  const stageCaption = getStageCaption();
  const showStageCaption = scrollProgress < 0.85;
  const revealFinalOverlay = scrollProgress >= 0.86;
  const overlayOpacity = revealFinalOverlay
    ? Math.min(1, (scrollProgress - 0.86) / 0.1)
    : 0;

  const currentFrameNumber = Math.min(
    BELLAVISTA_FRAME_COUNT,
    Math.max(1, Math.round(scrollProgress * (BELLAVISTA_FRAME_COUNT - 1)) + 1)
  );

  return (
    <section
      id="inicio"
      ref={containerRef}
      className="relative h-[520vh] sm:h-[720vh] w-full bg-white"
    >
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden bg-white">
        {fallbackActive ? (
          <img
            src="/renders/proyecto-1044/1.jpg"
            alt="Multifamiliar Bellavista 1044 — Condominio Litoral III, Tacna"
            onError={(e) => {
              if (
                e.currentTarget.src !==
                'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=85'
              ) {
                e.currentTarget.src =
                  'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=85';
              }
            }}
            className="w-full h-full object-cover"
          />
        ) : (
          <canvas ref={canvasRef} className="block w-full h-full bg-white" />
        )}

        <div
          className="pointer-events-none absolute top-[88px] sm:top-24 right-4 sm:right-12 z-20 flex items-center gap-2.5 bg-white/92 backdrop-blur-md border border-zinc-200 px-3 py-1.5 sm:px-3.5 sm:py-2 shadow-sm transition-opacity duration-300"
          style={{ opacity: showStageCaption ? 1 : 0 }}
        >
          <span className="text-[9px] sm:text-[9.5px] font-mono uppercase tracking-[0.18em] sm:tracking-[0.22em] text-zinc-800 font-bold">
            {String(currentFrameNumber).padStart(3, '0')}/{BELLAVISTA_FRAME_COUNT}
          </span>
          <div className="w-12 sm:w-16 h-1 bg-zinc-200 overflow-hidden">
            <div
              className="h-full bg-[#004B9B] transition-all duration-75"
              style={{ width: `${Math.max(4, scrollProgress * 100)}%` }}
            />
          </div>
        </div>

        <div
          className="pointer-events-none absolute bottom-16 sm:bottom-10 left-4 right-4 sm:right-auto sm:left-12 z-20 sm:max-w-md transition-opacity duration-300"
          style={{ opacity: showStageCaption ? 1 : 0 }}
        >
          <div className="bg-[#090A0D]/90 backdrop-blur-md border-l-2 border-[#D4A359] px-3.5 py-2.5 sm:px-5 sm:py-3.5 shadow-2xl">
            <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.2em] sm:tracking-[0.26em] text-[#D4A359] font-bold block">
              {stageCaption.step}
            </span>
            <p
              className="text-sm sm:text-lg font-semibold uppercase tracking-tight text-white mt-0.5 leading-snug"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              {stageCaption.title}
            </p>
            <p className="text-[11px] sm:text-xs text-zinc-200 font-light mt-0.5 leading-snug">
              {stageCaption.subtitle}
            </p>
          </div>
        </div>

        <div
          className="absolute inset-0 bg-gradient-to-t from-[#090A0D]/95 via-[#090A0D]/55 to-transparent flex flex-col justify-end p-4 pb-20 sm:p-12 lg:p-16 transition-opacity duration-300"
          style={{
            opacity: overlayOpacity,
            pointerEvents: revealFinalOverlay ? 'auto' : 'none'
          }}
        >
          <div className="max-w-[1440px] mx-auto w-full flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-8">
            <div className="space-y-2 sm:space-y-3 max-w-3xl bg-[#090A0D]/90 backdrop-blur-md border-l-2 border-[#D4A359] p-4 sm:p-7 shadow-2xl">
              <span className="text-[9.5px] sm:text-[11px] uppercase tracking-[0.22em] sm:tracking-[0.28em] text-[#D4A359] font-bold block">
                {lang === 'en'
                  ? 'VERTICAL ESTUDIO · PROJECT 1044 · BELLA VISTA REAL ESTATE'
                  : 'VERTICAL ESTUDIO · PROYECTO 1044 · BELLA VISTA INMOBILIARIA'}
              </span>
              <h1
                className="text-2xl sm:text-5xl lg:text-[3.35rem] font-light uppercase tracking-[-0.02em] text-white leading-[1.08] drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {lang === 'en' ? (
                  <>
                    FROM STRUCTURAL SHELL{' '}
                    <span className="font-bold text-[#D4A359]">TO FINISHED ARCHITECTURE.</span>
                  </>
                ) : (
                  <>
                    DEL CASCO ESTRUCTURAL{' '}
                    <span className="font-bold text-[#D4A359]">A LA ARQUITECTURA TERMINADA.</span>
                  </>
                )}
              </h1>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 shrink-0">
              <button
                type="button"
                onClick={onOpenBellavistaProject}
                className="inline-flex items-center justify-center gap-2.5 bg-[#00479B] hover:bg-[#D4A359] text-white hover:text-[#090A0D] text-[11px] sm:text-xs uppercase tracking-[0.18em] sm:tracking-[0.2em] font-bold px-5 py-3.5 sm:px-6 sm:py-4 shadow-xl transition-colors cursor-pointer"
              >
                <span>{lang === 'en' ? 'View Bellavista 1044 Sheet' : 'Ver Ficha Bellavista 1044'}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </button>

              <button
                type="button"
                onClick={onExploreProjects}
                className="inline-flex items-center justify-center gap-2.5 bg-[#090A0D]/95 hover:bg-white/10 text-white border border-white/25 text-[11px] sm:text-xs uppercase tracking-[0.18em] sm:tracking-[0.2em] font-bold px-5 py-3.5 sm:px-6 sm:py-4 shadow-xl transition-colors cursor-pointer"
              >
                <span>{lang === 'en' ? 'More Projects' : 'Más Proyectos'}</span>
                <ArrowDown className="w-4 h-4 text-[#D4A359] shrink-0" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function BellaVistaLogo({ className = 'w-14 h-14' }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Logo Bella Vista Inmobiliaria"
    >
      <path d="M40 24L56 14V66H40V24Z" fill="#0B5FA5" stroke="#E2E8F0" strokeWidth="1.5" />
      <path d="M56 14L65 20V66H56V14Z" fill="#38BDF8" stroke="#E2E8F0" strokeWidth="1.2" />
      <path d="M67 22L78 16V68H67V22Z" fill="#0284C7" stroke="#E2E8F0" strokeWidth="1.5" />
      <path d="M80 28L89 24V70H80V28Z" fill="#0369A1" stroke="#E2E8F0" strokeWidth="1.2" />
      <path d="M24 66L43 52L62 66H24Z" fill="#0284C7" stroke="#FFFFFF" strokeWidth="1.5" />
      <rect x="28" y="66" width="30" height="16" fill="#E2E8F0" />
      <path d="M58 66L77 52L96 66H58Z" fill="#0284C7" stroke="#FFFFFF" strokeWidth="1.5" />
      <rect x="62" y="66" width="30" height="16" fill="#E2E8F0" />
      <path d="M38 78L60 63L82 78H38Z" fill="#0EA5E9" stroke="#FFFFFF" strokeWidth="1.5" />
      <rect x="44" y="78" width="32" height="12" fill="#F8FAFC" />
      <path
        d="M28 42C10 66 18 98 54 102C82 105 104 86 112 56C98 82 76 94 50 91C26 88 18 68 28 42Z"
        fill="#0284C7"
      />
      <path
        d="M44 107C76 110 102 92 112 66C98 88 76 101 44 107Z"
        fill="#CBD5E1"
      />
    </svg>
  );
}

// ============================================================================
// CONFIGURACIÓN Y DATOS DEL ESTUDIO (VERTICAL ESTUDIO - TACNA / PERÚ)
// ============================================================================
const STUDIO_CONFIG = {
  name: 'VERTICAL ESTUDIO',
  subName: 'ARCHITECTS · ENGINEERS · BIM',
  logoPng: '/logo-vertical-estudio.png',
  countries: ['PE', 'BR', 'ES', 'MX'],
  director: {
    name: 'Arq. Alberto Aguilar Chanini',
    cap: 'CAP N° 25735',
    role: 'Fundador & Coordinador BIM Certificado Autodesk',
    companies: 'Vertical Estudio · Vertical Concretos',
    photo: '/director/alberto-aguilar.jpg',
    fallbackPhoto:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=85',
    bio: 'Arquitecto colegiado con trayectoria internacional en Brasil, EE.UU., España y México, y sólida experiencia en el desarrollo de expedientes técnicos de arquitectura, coordinación BIM de alta complejidad, reforzamiento estructural y ejecución directa en obra en Tacna, sur del Perú y Lima. Integra la sensibilidad espacial del diseño contemporáneo con la rigurosidad normativa de la ingeniería, visualización en tiempo real y constructibilidad.',
    highlights: [
      'Colegiatura Oficial CAP N° 25735 — Colegio de Arquitectos del Perú',
      'Coordinador BIM & Modelador BIM Certificado por Autodesk (Revit & Archicad)',
      'Experiencia Internacional en Arquitectura e Ingeniería (PE · BR · ES · MX · EE.UU.)',
      'Fundador de Vertical Estudio (Arquitectura & BIM) y Vertical Concretos (Ejecución de Obra & Seguridad Estructural)'
    ]
  },
  contact: {
    address: 'Calle Elías Bodero 012 (GAL-Tacna), Tacna, Perú',
    mapsUrl: 'https://maps.app.goo.gl/wncWNLQa2QjuCk5v9',
    phoneDisplay: '+51 937 388 308',
    phoneRaw: '51937388308',
    email: 'agarchviz@gmail.com',
    whatsappBase: 'https://wa.me/51937388308'
  },
  socials: [
    {
      name: 'YouTube',
      handle: '@verticalestudio',
      tag: 'Cine & Recorridos BIM',
      description: 'Recorridos arquitectónicos 3D, animaciones con Omni Flow y criterios de obra en campo.',
      url: 'https://www.youtube.com/@verticalestudio'
    },
    {
      name: 'Facebook',
      handle: '/verticalconstrucciones',
      tag: 'Avances de Obra',
      description: 'Seguimiento real de construcciones, entregas en casco gris y acabados en Tacna.',
      url: 'https://www.facebook.com/verticalconstrucciones'
    },
    {
      name: 'Instagram',
      handle: '@vertical_estudio_pe',
      tag: 'Curaduría Visual',
      description: 'Renders fotorrealistas, arquitectura contemporánea y detalles constructivos.',
      url: 'https://www.instagram.com/vertical_estudio_pe'
    },
    {
      name: 'TikTok',
      handle: '@verticalestudio',
      tag: 'Cápsulas Técnicas',
      description: 'Supervisión estructural, procesos BIM en Archicad y arquitectura explicada.',
      url: 'https://www.tiktok.com/@verticalestudio'
    },
    {
      name: 'Behance',
      handle: 'Portafolio Técnico',
      tag: 'Láminas & Planimetría',
      description: 'Presentaciones ejecutivas, plantas arquitectónicas y memoria visual de proyectos.',
      url: 'https://www.behance.net/gallery/255434855/Diseno-Residencial-CASA-CHL-(10x25m)'
    }
  ]
};

const PROJECTS_DATA = [
  {
    id: 'proyecto-1045-casa-mor',
    code: '1045 · EN PROCESO DE DISEÑO',
    title: 'CASA MOR',
    category: 'Residencial',
    status: 'En Proceso de Diseño',
    location: 'Condominio María Luisa Morris · Tacna, Perú',
    mapUrl: 'https://www.google.com/maps/place/Condominio+Mar%C3%ADa+Luisa+Morris/@-18.0301953,-70.2604244,17z',
    year: '2026',
    area: 'Predio 140 m² · Lote Entre Medianeras (2 Usuarios)',
    system: 'Luxury Home · Estética Japandi · Concreto Arquitectónico, Madera & Luz Zen',
    isPendingDesign: true,
    pendingMessage: 'EN PROCESO DE DISEÑO · PRÓXIMAMENTE',
    pendingSubtitle: 'CASA MOR · LUXURY HOME · CONDOMINIO MARÍA LUISA MORRIS',
    image: '',
    fallbackImage: '',
    gallery: [
      {
        isPendingDesign: true,
        caption: 'CASA MOR (Proyecto 1045) — En proceso de anteproyecto arquitectónico y modelado BIM'
      }
    ],
    summary:
      'Residencia tipo Luxury Home actualmente en etapa de anteproyecto en el Condominio María Luisa Morris (Tacna, Perú), implantada sobre un predio de 140 m² entre medianeras y concebida a medida para 2 usuarios. Desarrollada bajo una estética contemporánea de inspiración japonesa (Japandi), prioriza el silencio visual, patios interiores zen, carpintería cálida en madera natural, planos puros y control bioclimático de la luz.',
    specs: [
      'Tipología Luxury Home de autor diseñada a medida para 2 usuarios en predio de 140 m² entre medianeras',
      'Ubicación exclusiva: Condominio María Luisa Morris, Tacna, Perú',
      'Lenguaje arquitectónico de inspiración japonesa (Japandi): patios interiores zen, fluidez espacial, madera natural y tamizado de luz',
      'Actualmente en fase de desarrollo arquitectónico, coordinación BIM y visualización 3D en Vertical Estudio'
    ],
    tags: ['#casamor', '#proyecto1045', '#luxuryhome', '#japandi', '#marialuisamorris', '#tacna'],
    software: ['Archicad 29', 'BIMcloud', '3ds Max', 'Corona Renderer'],
    externalLink:
      'https://www.google.com/maps/place/Condominio+Mar%C3%ADa+Luisa+Morris/@-18.0301953,-70.2604244,17z',
    externalLabel: 'Ver Ubicación en Google Maps'
  },
  {
    id: 'proyecto-1044-bellavista',
    code: '1044 · EN EJECUCIÓN',
    title: 'MULTIFAMILIAR BELLAVISTA · LITORAL III',
    category: 'Multifamiliar',
    secondaryCategory: 'Comercial & Industrial',
    status: 'En Ejecución',
    client: 'Bella Vista Inmobiliaria',
    location: 'Condominio Litoral III · Av. Litoral, Tacna, Perú',
    year: '2026',
    area: '4 Pisos + Azotea Social · 2 Locales + 6 Dptos',
    system: 'Concreto Armado · 2 Locales Comerciales + Estacionamiento · 6 Dptos (2 Tipologías)',
    image: '/renders/proyecto-1044/1.jpg',
    fallbackImage:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=85',
    gallery: [
      {
        src: '/renders/proyecto-1044/1.jpg',
        fallback:
          'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=85',
        caption: 'Perspectiva Exterior Esquinera — Basamento comercial, balcones en vidrio y volúmenes contemporáneos'
      },
      {
        src: '/renders/proyecto-1044/2.jpg',
        fallback:
          'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=85',
        caption: 'Elevación Frontal — 4 niveles + azotea, ingreso vehicular doble y fachada articulada'
      },
      {
        src: '/renders/proyecto-1044/3.jpg',
        fallback:
          'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=85',
        caption: 'Perspectiva Peatonal — Relación con calle, carpintería metálica oscura e iluminación cálida'
      },
      {
        src: '/renders/proyecto-1044/image.png_db0d8c03_2K.jpg',
        fallback:
          'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85',
        caption: 'Azotea Social (NPT +12.35) — Pérgola metálica con listones de madera, fogatero central y zona de parrilla'
      },
      {
        src: '/renders/proyecto-1044/image.png_6da9adfc_2K.jpg',
        fallback:
          'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85',
        caption: 'Terraza Lounge & BBQ en Azotea — Iluminación perimetral LED, jardineras y área social común'
      },
      {
        src: '/renders/proyecto-1044/image.png_ed46b9bc_2K.jpg',
        fallback:
          'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85',
        caption: 'Depto. Tipología I · Sala, Comedor & Cocina Integrada — Carpintería azul pizarra, cubierta en mármol y luminaria lineal'
      },
      {
        src: '/renders/proyecto-1044/image.png_6dbc5391_2K.jpg',
        fallback:
          'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1400&q=85',
        caption: 'Depto. Tipología I · Dormitorio Principal — Clóset en L con iluminación cálida LED, centro de entretenimiento y cabecera tapizada'
      },
      {
        src: '/renders/proyecto-1044/image.png_bc3a3172_2K.jpg',
        fallback:
          'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1400&q=85',
        caption: 'Depto. Tipología I · Dormitorio Secundario con Balcón — Carpintería bicolor madera-azul y salida directa a terraza'
      },
      {
        src: '/renders/proyecto-1044/image.png_14209553_2K.jpg',
        fallback:
          'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85',
        caption: 'Depto. Tipología I · Baño Completo — Porcelanato gris, tablero en granito negro, grifería negra mate y nicho iluminado'
      },
      {
        src: '/renders/proyecto-1044/image.png_49e49fa1_2K.jpg',
        fallback:
          'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85',
        caption: 'Depto. Tipología II · Área Social & Barra en Mármol — Sala-comedor con doble frente de ventanas hacia el litoral'
      },
      {
        src: '/renders/proyecto-1044/image.png_bd82dc03_2K.jpg',
        fallback:
          'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1400&q=85',
        caption: 'Depto. Tipología II · Dormitorio Principal con Balcón — Mampara corrediza de piso a techo, luminaria orgánica y clóset iluminado'
      },
      {
        src: '/renders/proyecto-1044/image.png_ba52ecc6_2K.jpg',
        fallback:
          'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1400&q=85',
        caption: 'Depto. Tipología II · Dormitorio Juvenil — Clóset corredizo azul pizarra con tirador en madera y luz indirecta'
      },
      {
        src: '/renders/proyecto-1044/image.png_dac35aef_2K.jpg',
        fallback:
          'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85',
        caption: 'Depto. Tipología II · Baño & Ducha Templada — Espejo retroiluminado LED, tablero en granito oscuro y nicho cálido'
      }
    ],
    summary:
      'Edificio multifamiliar y comercial de 4 niveles más azotea social actualmente en ejecución en Condominio Litoral III (Av. Litoral, Tacna), desarrollado para Bella Vista Inmobiliaria. El primer nivel (NPT +0.15) integra 2 locales comerciales independientes en esquina y estacionamiento cubierto; los niveles 2, 3 y 4 albergan 6 departamentos resueltos en dos tipologías funcionales de 2 dormitorios con balcones; y la azotea (NPT +12.35) remata con terraza lounge, fogatero, zona de parrilla, depósitos y tendales/lavanderías.',
    specs: [
      '1er Nivel (NPT +0.15): 2 Locales Comerciales (28.13 m² y 28.04 m²), hall de ingreso y estacionamiento doble (50.41 m²)',
      'Niveles 2, 3 y 4 (NPT +3.95 / +6.75 / +9.55): 2 departamentos por piso (6 unidades en total) en Tipologías I y II de 2 dormitorios + balcones',
      'Azotea Social (NPT +12.35): Terraza estar con pérgola de acero y madera, fogatero, parrilla, lavanderías y depósitos',
      'Expediente técnico integral, coordinación BIM y ejecución directa en obra por Vertical Estudio en Tacna'
    ],
    tags: ['#multifamiliarbellavista', '#proyecto1044', '#enejecucion', '#litoral3', '#bellavistainmobiliaria', '#tacna'],
    software: ['Archicad 29', 'BIMcloud', '3ds Max', 'Corona Renderer', 'IA Render'],
    externalLink: 'https://www.facebook.com/verticalconstrucciones',
    externalLabel: 'Ver Avance de Obra en Redes'
  },
  {
    id: 'proyecto-1042-sip',
    code: '1042 · EN EJECUCIÓN',
    title: 'CASA CON SISTEMA SIP',
    category: 'Residencial',
    status: 'En Ejecución',
    client: 'Familia Ventura',
    location: 'Tacna, Perú',
    year: '2026',
    area: '210 m² · 3 Niveles + Azotea',
    system: 'Paneles Estructurales SIP (SIPLAVAROCK) + Estructura Metálica',
    image: '/renders/proyecto-1042/fachada-dia.jpg',
    fallbackImage:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85',
    gallery: [
      {
        src: '/renders/proyecto-1042/fachada-dia.jpg',
        fallback:
          'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85',
        caption: 'Fachada Principal Diurna — Entre medianeras con pérgola metálica y policarbonato'
      },
      {
        src: '/renders/proyecto-1042/fachada-noche.jpg',
        fallback:
          'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=85',
        caption: 'Fachada Principal Nocturna — Iluminación arquitectónica cálida integrada'
      },
      {
        src: '/renders/proyecto-1042/sala-escalera.jpg',
        fallback:
          'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85',
        caption: 'Sala Principal — Escalera metálica ligera con peldaños de madera natural'
      },
      {
        src: '/renders/proyecto-1042/dormitorio-balcon.jpg',
        fallback:
          'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1400&q=85',
        caption: 'Dormitorio Principal — Integración hacia balcón privado y acabados cálidos'
      }
    ],
    summary:
      'Vivienda unifamiliar entre medianeras en Tacna para la Familia Ventura, ejecutada con sistema constructivo no convencional de paneles estructurales aislantes SIP (SIPLAVAROCK) y pórticos de acero estructural. Maximiza el aislamiento térmico y acústico con montaje en seco de alta velocidad, fachada minimalista, pérgola de policarbonato en azotea e interiores cálidos en madera natural.',
    specs: [
      'Sistema constructivo de paneles estructurales aislantes SIP (SIPLAVAROCK) de alta eficiencia termoacústica',
      'Estructura metálica aporticada y escalera interior autoportante con peldaños de madera natural',
      'Azotea social con cobertura ligera en estructura metálica y policarbonato alveolar/compacto',
      'Ejecución directa en obra con supervisión técnica de Vertical Estudio en Tacna'
    ],
    tags: ['#viviendanueva', '#siplavarock', '#sip', '#prefabricados', '#arquitectura'],
    software: ['Archicad 29', 'Enscape 3D', 'BIMcloud', 'Sistema SIP'],
    externalLink: 'https://www.facebook.com/verticalconstrucciones',
    externalLabel: 'Ver Avance de Obra en Facebook'
  },
  {
    id: 'proyecto-989-casa-lejarra',
    code: '989 · EJECUTADO · ESPAÑA',
    title: 'CASA LEJARRA',
    category: 'Residencial',
    status: 'Proyecto Ejecutado',
    location: 'Sevilla · España',
    year: '2025',
    area: 'Vivienda Unifamiliar · 2 Niveles, Pérgola & Piscina',
    system: 'Arquitectura Contemporánea Mediterránea · Concreto Blanco, Madera & Piscina',
    coverVideo: '/renders/proyecto-989/VIDEO989.mp4',
    image: '/renders/proyecto-989/01.jpg',
    fallbackImage:
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1400&q=85',
    gallery: [
      {
        type: 'video',
        src: '/renders/proyecto-989/VIDEO989.mp4',
        poster: '/renders/proyecto-989/01.jpg',
        fallback:
          'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1400&q=85',
        caption: 'Recorrido Audiovisual de Portada — Casa Lejarra (Sevilla, España · Obra Ejecutada)'
      },
      {
        src: '/renders/proyecto-989/01.jpg',
        fallback:
          'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1400&q=85',
        caption: 'Patio Interior & Piscina (Vista Diurna) — Pérgola estructural blanca, celosía vertical de madera y pavimento pétreo'
      },
      {
        src: '/renders/proyecto-989/02.jpg',
        fallback:
          'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1400&q=85',
        caption: 'Perspectiva General del Jardín — Integración interior-exterior mediante carpintería de madera y terrazas en vidrio'
      },
      {
        src: '/renders/proyecto-989/03.jpg',
        fallback:
          'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=85',
        caption: 'Patio & Piscina al Atardecer — Iluminación arquitectónica cálida empotrada bajo pérgola y piscina iluminada'
      },
      {
        src: '/renders/proyecto-989/04.jpg',
        fallback:
          'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85',
        caption: 'Fachada Principal al Atardecer — Volumetría blanca pura, portón de madera horizontal y terrazas superiores'
      }
    ],
    summary:
      'Vivienda unifamiliar contemporánea ya ejecutada en Sevilla (España), en la cual Vertical Estudio colaboró en el desarrollo del diseño arquitectónico. Resuelta mediante volúmenes puros en blanco mediterráneo con carpintería de madera cálida, terrazas con barandas de vidrio templado y un patio privado articulado alrededor de una pérgola estructural de concreto y piscina.',
    specs: [
      'Proyecto residencial ejecutado en Sevilla, España — Colaboración internacional en diseño arquitectónico',
      'Volumetría minimalista blanca de 2 niveles con portón vehicular revestido en listones de madera cálida',
      'Patio interior privado con pérgola estructural reticulada de concreto, terraza superior en vidrio y piscina',
      'Iluminación arquitectónica cálida integrada que realza la pureza geométrica al atardecer'
    ],
    tags: ['#casalejarra', '#proyecto989', '#sevilla', '#españa', '#proyectoejecutado', '#arquitecturacontemporanea'],
    software: ['Archicad 29', 'BIM Colaborativo', '3ds Max', 'Corona Renderer', 'Omni Flow'],
    externalLink: 'https://www.instagram.com/vertical_estudio_pe',
    externalLabel: 'Ver Proyecto 989 en Instagram'
  },
  {
    id: 'proyecto-1029-casaroca60',
    code: '1029 · ENTREGADO',
    title: 'CASA ROCA 60',
    category: 'Residencial',
    status: 'Ejecutado y Entregado',
    location: 'Calle Intiorko · Tacna, Perú',
    year: '2026',
    area: '185 m² · Lote Entre Medianeras en Pendiente (2 Niveles + Azotea)',
    system: 'Concreto Caravista · Muro Portante de Piedra Natural · Patio Interior Escalonado',
    image: '/renders/proyecto-1029/A5.jpg',
    fallbackImage:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85',
    gallery: [
      {
        src: '/renders/proyecto-1029/A5.jpg',
        fallback:
          'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85',
        caption: 'Elevación Frontal — Basamento en concreto caravista, volumen blanco y torre vertical en piedra natural'
      },
      {
        src: '/renders/proyecto-1029/B3.jpg',
        fallback:
          'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85',
        caption: 'Perspectiva Exterior Lateral — Escalonamiento topográfico en Calle Intiorko y celosías en azotea'
      },
      {
        src: '/renders/proyecto-1029/C3.jpg',
        fallback:
          'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85',
        caption: 'Perspectiva Peatonal — Acceso vehicular y peatonal integrado con señalética Casa Roca 60'
      },
      {
        src: '/renders/proyecto-1029/INT 01.jpg',
        fallback:
          'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85',
        caption: 'Cocina y Comedor Integrado — Estética minimalista cálida con visual directa al patio ajardinado'
      },
      {
        src: '/renders/proyecto-1029/INT 02.jpg',
        fallback:
          'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85',
        caption: 'Axonometría Seccionada BIM — Patio interior escalonado en doble nivel, hall iluminado y terraza superior'
      }
    ],
    summary:
      'Vivienda unifamiliar ejecutada y entregada en Calle Intiorko (Tacna), implantada sobre un lote angosto entre medianeras (3.94 m de frente) y topografía en pendiente. Articula un basamento sólido de concreto expuesto caravista con cochera, un volumen superior blanco puro atravesado por una torre monolítica de piedra natural y un corazón bioclimático interior escalonado con vegetación nativa.',
    specs: [
      '1er Nivel (NPT +0.10): Estacionamiento (22.98 m²), comedor-cocina lineal integrada (26.02 m²) y patio jardín escalonado en pendiente',
      '2do Nivel (NPT +3.10): Hall central con iluminación cenital, sala social (15.43 m²) y 3 dormitorios con 2 baños completos',
      'Azotea (NPT +5.85): Terraza social al aire libre (15.80 m²), estudio independiente, baño y lavandería',
      'Obra ejecutada y entregada llave en mano con dirección técnica de Vertical Estudio en Tacna'
    ],
    tags: ['#casaroca60', '#proyecto1029', '#entregado', '#concretovisto', '#piedranatural', '#tacna'],
    software: ['Archicad 29', 'BIMcloud', '3ds Max', 'Corona Renderer', 'IA Render'],
    externalLink: 'https://www.instagram.com/vertical_estudio_pe',
    externalLabel: 'Ver Proyecto en Instagram'
  },
  {
    id: 'proyecto-1025-chl',
    code: '1025 · BIM & ARQ',
    title: 'QUINTA MULTIFAMILIAR CHL',
    category: 'Multifamiliar',
    status: 'Diseño Arquitectónico & BIM',
    location: 'Tacna, Perú',
    year: '2025',
    area: '420 m² · Lote 10x25m (3 Unidades)',
    system: 'Concreto Visto Caravista · Volúmenes Blancos · Celosía Metálica',
    image: '/renders/proyecto-1025/EFINAL.jpg',
    fallbackImage:
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=85',
    gallery: [
      {
        src: '/renders/proyecto-1025/EFINAL.jpg',
        fallback:
          'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=85',
        caption: 'Perspectiva Exterior — Basamento en concreto expuesto, ingreso vehicular y celosía LED'
      },
      {
        src: '/renders/proyecto-1025/CFINAL.jpg',
        fallback:
          'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=85',
        caption: 'Elevación Frontal Principal — Composición volumétrica, plano en madera y pérgolas'
      },
      {
        src: '/renders/proyecto-1025/DFINAL.jpg',
        fallback:
          'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=85',
        caption: 'Perspectiva Lateral Derecha — Muro pantalla en concreto visto e ingreso D-04'
      },
      {
        src: '/renders/proyecto-1044/image.png_db0d8c03_2K.jpg',
        fallback:
          'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85',
        caption: 'Detalle de Terraza y Pérgola — Baranda de vidrio templado, celosía y tabique de madera'
      },
      {
        src: '/renders/proyecto-1025/BFINAL.jpg',
        fallback:
          'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=85',
        caption: 'Vista General de Calle — Proporción urbana entre medianeras (Lote 10x25m)'
      },
      {
        src: '/renders/proyecto-1025/HFINAL.jpg',
        fallback:
          'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85',
        caption: 'Detalle Constructivo — Textura de concreto caravista, señalética D-04 y voladizo'
      }
    ],
    summary:
      'Conjunto residencial tipo quinta en lote urbano de 10x25 metros en Tacna, estructurado en 3 módulos de vivienda independientes articulados desde un acceso común. Destaca por su basamento en concreto expuesto caravista con estacionamiento integrado, volumen superior blanco con celosías verticales retroiluminadas, plano divisor de madera y terrazas con pérgolas.',
    specs: [
      'Distribución eficiente de 3 módulos de vivienda independientes en lote urbano de 250 m²',
      'Basamento en concreto expuesto caravista con ingreso vehicular y pasaje peatonal común',
      'Segundo nivel con celosía metálica oscura retroiluminada y plano vertical en madera',
      'Azoteas con pérgolas metálicas y de concreto con barandas de vidrio templado'
    ],
    tags: ['#quintamultifamiliar', '#proyecto1025', '#concretovisto', '#bim', '#tacna'],
    software: ['Archicad 29', 'BIMcloud', '3ds Max', 'Corona Renderer'],
    externalLink: 'https://www.behance.net/gallery/255434855/Diseno-Residencial-CASA-CHL-(10x25m)',
    externalLabel: 'Ver Proyecto 1025 en Behance'
  },
  {
    id: 'building-bga-980',
    code: '0980 · USO MIXTO',
    title: 'BUILDING BGA | 980',
    category: 'Multifamiliar',
    secondaryCategory: 'Comercial & Industrial',
    status: 'Diseño Ejecutivo & BIM',
    location: 'Tacna, Perú',
    year: '2025',
    area: '1,850 m² · Loft, Flat & Dúplex',
    system: 'Concreto Visto · Carpintería en Madera · Volúmenes Blancos',
    image: '/renders/building-bga/fachada.jpg',
    fallbackImage:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=85',
    gallery: [
      {
        src: '/renders/building-bga/fachada.jpg',
        fallback:
          'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=85',
        caption: 'Fachada Principal Esquinera — Basamento comercial en concreto visto, madera y volúmenes blancos'
      },
      {
        src: '/renders/building-bga/detalle.jpg',
        fallback:
          'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=85',
        caption: 'Azotea Social & Áreas Comunes — Piscina, deck cálido, barra de mármol y pérgola'
      },
      {
        src: '/renders/building-bga/04ARQ.jpg',
        fallback:
          'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=85',
        caption: 'Escalera Escultórica Dúplex / Loft — Peldaños en madera, vidrio templado y wall-panel'
      },
      {
        src: '/renders/building-bga/05ARQ.jpg',
        fallback:
          'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=85',
        caption: 'Interior Dúplex a Doble Altura — Iluminación lineal LED y revestimiento acanalado'
      }
    ],
    summary:
      'Edificio multifamiliar y comercial de uso mixto en Tacna. Primer nivel destinado a locales comerciales sobre basamento de concreto expuesto caravista y portones en madera natural; niveles superiores resueltos con tipologías de departamentos Loft, Flat y Dúplex de doble altura, coronados por una azotea social con piscina, deck y zona lounge.',
    specs: [
      'Primer nivel comercial con basamento en concreto visto caravista y carpintería en madera',
      'Niveles residenciales con tipologías mixtas: departamentos Loft, Flat y Dúplex',
      'Azotea social común equipada con piscina, deck amaderado, barra de mármol y pérgola',
      'Compatibilización integral de arquitectura, estructuras e instalaciones en entorno BIM'
    ],
    tags: ['#multifamiliar', '#loftflatduplex', '#buildingbga', '#bim', '#tacna'],
    software: ['Archicad 29', 'BIMx', '3ds Max', 'Corona Renderer'],
    externalLink: 'https://www.youtube.com/@verticalestudio',
    externalLabel: 'Ver Visualización en YouTube'
  },
  {
    id: 'proyecto-957-casa410',
    code: '0957 · LOTE 4x10M',
    title: 'CASA 410',
    category: 'Residencial',
    status: 'Diseño Arquitectónico & BIM',
    location: 'Tacna, Perú',
    year: '2026',
    area: '135 m² · Terreno Compacto 4x10m',
    system: 'Concreto Expuesto Caravista · Albañilería · Celosías Curvas en Madera',
    image: '/renders/proyecto-957/03.jpg_2K_20260917125138.jpeg',
    fallbackImage:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85',
    gallery: [
      {
        src: '/renders/proyecto-957/03.jpg_2K_20260917125138.jpeg',
        fallback:
          'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85',
        caption: 'Perspectiva Exterior — Volumetría curva con lamas verticales de madera en lote 4x10m'
      },
      {
        src: '/renders/proyecto-957/01.jpg_2K_20260917115723.jpeg',
        fallback:
          'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85',
        caption: 'Elevación Frontal — Portón en listones de madera y niveles curvos escalonados'
      },
      {
        src: '/renders/proyecto-957/IN 13.jpg',
        fallback:
          'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85',
        caption: 'Comedor y Cocina Integrada — Cielo raso de concreto visto y mobiliario en madera cálida'
      },
      {
        src: '/renders/proyecto-957/IN 16.jpg',
        fallback:
          'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85',
        caption: 'Sala y Doble Altura — Fluidez espacial en medios niveles e iluminación cenital'
      },
      {
        src: '/renders/proyecto-957/IN 12.jpg',
        fallback:
          'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85',
        caption: 'Volumen Suspendido de Concreto — Núcleo de circulación en madera y vidrio templado'
      },
      {
        src: '/renders/proyecto-957/IN 10.jpg',
        fallback:
          'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85',
        caption: 'Circulación Vertical en Medios Niveles — Escaleras en madera y losas de concreto expuesto'
      },
      {
        src: '/renders/proyecto-957/IN 09.jpg',
        fallback:
          'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85',
        caption: 'Conexión Espacial y Patio Posterior — Ventilación cruzada e iluminación natural'
      },
      {
        src: '/renders/proyecto-957/IN 14.jpg',
        fallback:
          'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85',
        caption: 'Hall Superior & Iluminación Lineal LED — Textura de encofrado en losa de concreto'
      },
      {
        src: '/renders/proyecto-957/IN 11.jpg',
        fallback:
          'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85',
        caption: 'Estar Íntimo en Mezanine — Barandas de vidrio templado con pasamanos de madera'
      },
      {
        src: '/renders/proyecto-957/IN 15.jpg',
        fallback:
          'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85',
        caption: 'Detalle de Mezanine — Contraste material entre concreto bruto, madera natural y blanco puro'
      }
    ],
    summary:
      'Vivienda unifamiliar de diseño contemporáneo implantada en un lote urbano compacto de 4×10 metros (40 m² de terreno) en Tacna. Resuelta mediante estructura de concreto armado expuesto caravista, albañilería confinada y una fachada escultórica curva con lamas verticales de madera. En su interior, un esquema espacial en medios niveles (split-level) multiplica la amplitud visual con losas de concreto visto, carpintería cálida en madera, barandas de vidrio templado e iluminación cenital.',
    specs: [
      'Optimización espacial integral sobre lote urbano compacto de 4.00 × 10.00 m (40 m² de área de terreno)',
      'Sistema estructural de concreto expuesto caravista y albañilería confinada con acabados de alto contraste',
      'Espacialidad interior en medios niveles (split-level) que articula sala, comedor, cocina y estar íntimo',
      'Fachada con volúmenes curvos y lamas verticales de madera para control solar y privacidad'
    ],
    tags: ['#casa410', '#lotepequeño', '#concretovisto', '#arquitecturacontemporanea', '#tacna'],
    software: ['Archicad 29', 'BIMcloud', '3ds Max', 'Corona Renderer'],
    externalLink: 'https://www.instagram.com/vertical_estudio_pe',
    externalLabel: 'Ver Proyecto 957 en Instagram'
  },
  {
    id: 'proyecto-924-mt3-house',
    code: '0924 · EJECUTADO · BRASIL',
    title: 'MT3 HOUSE',
    category: 'Residencial',
    status: 'Obra Ejecutada',
    location: 'Brasil',
    year: '2024',
    area: 'Vivienda Unifamiliar · Doble Altura & Garaje Cubierto',
    system: 'Concreto Armado · Pórtico Gris Grafito · Revestimiento Amaderado & Doble Altura',
    image: '/renders/proyecto-924/924 G.jpg',
    fallbackImage:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85',
    gallery: [
      {
        src: '/renders/proyecto-924/924 G.jpg',
        fallback:
          'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85',
        caption: 'Elevación Frontal — Pórtico volumétrico a doble altura, revestimiento amaderado y cochera doble cubierta'
      },
      {
        src: '/renders/proyecto-924/r4.jpeg',
        fallback:
          'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85',
        caption: 'Obra Terminada (Vista Exterior) — Fidelidad constructiva en voladizo de garaje, revestimiento cerámico tipo madera y acceso peatonal'
      },
      {
        src: '/renders/proyecto-924/r2.jpeg',
        fallback:
          'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85',
        caption: 'Obra Terminada (Ventanal Doble Altura) — Carpintería negra de piso a techo, acabado texturizado cementicio e iluminación natural'
      },
      {
        src: '/renders/proyecto-924/r3.jpeg',
        fallback:
          'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85',
        caption: 'Obra Terminada (Interior Sala-Comedor) — Espacio social a doble altura con cielo raso suspendido, luz indirecta LED y salida al patio'
      },
      {
        src: '/renders/proyecto-924/924 E.jpg',
        fallback:
          'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85',
        caption: 'Perspectiva Exterior Izquierda — Escalinata flotante ajardinada, marco perimetral iluminado y volumen de madera'
      },
      {
        src: '/renders/proyecto-924/924 F.jpg',
        fallback:
          'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85',
        caption: 'Perspectiva Exterior Derecha — Integración de rampa vehicular con huellas de concreto y césped'
      },
      {
        src: '/renders/proyecto-924/924 D.jpg',
        fallback:
          'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85',
        caption: 'Detalle de Ingreso & Garaje Cubierto — Cielo raso con luminarias lineales empotradas y acceso principal en madera'
      },
      {
        src: '/renders/proyecto-924/924 A (2).jpg',
        fallback:
          'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85',
        caption: 'Planta Arquitectónica (Esc. 1/75) — Zonificación funcional: cochera doble, área social integrada, 2 dormitorios, lavandería y patio posterior'
      },
      {
        src: '/renders/proyecto-924/924 B (2).jpg',
        fallback:
          'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85',
        caption: 'Elevación Frontal Técnica (Esc. 1/50) — Proporción geométrica de pórticos, altura jerárquica y plano de celosía'
      }
    ],
    summary:
      'Vivienda unifamiliar contemporánea diseñada y ejecutada en Brasil (MT3 House). Su composición volumétrica articula un pórtico vertical de doble altura en tono gris grafito con acabado texturizado cementicio y paños cálidos tipo madera, intersectado por la losa horizontal en voladizo de la cochera doble. En el interior, el área social de sala, comedor y cocina con isla disfruta de gran amplitud espacial e iluminación cenital con salida directa al patio posterior, complementada por dos dormitorios privados y circulación lateral.',
    specs: [
      'Proyecto residencial ejecutado en Brasil — Fidelidad integral entre visualización arquitectónica 3D y obra terminada',
      'Volumetría contemporánea en dos alturas: pórtico principal con ventanal vertical de piso a techo y losa volada para 2 vehículos',
      'Programa arquitectónico en un nivel: cochera doble, sala-comedor-cocina integrada a doble altura, 2 dormitorios, 2 baños, lavandería y patio posterior',
      'Acabados exteriores en revestimiento texturizado cementicio, paños cerámicos amaderados e iluminación lineal LED integrada'
    ],
    tags: ['#mt3house', '#proyecto924', '#brasil', '#obraejecutada', '#doblealtura', '#arquitecturacontemporanea'],
    software: ['Archicad', '3ds Max', 'Corona Renderer', 'Ejecución de Obra'],
    externalLink: 'https://www.instagram.com/vertical_estudio_pe',
    externalLabel: 'Ver Proyecto 924 en Instagram'
  },
  {
    id: 'proyecto-1015-casaline',
    code: '1015 · RESIDENCIAL',
    title: 'CASA LINE',
    category: 'Residencial',
    status: 'Diseño Ejecutivo & BIM',
    location: 'Tacna, Perú',
    year: '2025 — 2026',
    area: '260 m² · 2 Niveles + Azotea',
    system: 'Concreto Armado · Albañilería · Paneles Arquitectónicos & Celosía',
    image: '/renders/proyecto-1015/fachada_2.jpg',
    fallbackImage:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85',
    gallery: [
      {
        src: '/renders/proyecto-1015/fachada_2.jpg',
        fallback:
          'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85',
        caption: 'Perspectiva Principal — Planos verticales modulados, pórtico terracota y celosía blanca'
      },
      {
        src: '/renders/proyecto-1015/interior.jpg',
        fallback:
          'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85',
        caption: 'Perspectiva Lateral — Acceso vehicular, puerta peatonal integrada y terraza con baranda de vidrio'
      }
    ],
    summary:
      'Vivienda unifamiliar contemporánea en Tacna estructurada mediante sistema tradicional de concreto armado y albañilería confinada. Su fachada juega con planos verticales modulados en gris neutro, un marco arquitectónico en tono terracota con celosía calada blanca que resguarda la terraza ajardinada del segundo nivel, y accesos vehicular y peatonal integrados en primer piso.',
    specs: [
      'Sistema constructivo tradicional de concreto armado y albañilería confinada',
      'Composición de fachada con planos verticales modulados y marco arquitectónico terracota',
      'Terraza en segundo nivel con celosía calada blanca, jardinería y barandas de vidrio templado',
      'Primer nivel con portón vehicular seccional y puerta peatonal de diseño lineal integrado'
    ],
    tags: ['#casaline', '#proyecto1015', '#residencial', '#arquitectura', '#tacna'],
    software: ['Archicad 29', '3ds Max', 'Corona Renderer', 'BIMcloud'],
    externalLink: 'https://www.instagram.com/vertical_estudio_pe',
    externalLabel: 'Ver Proyecto 1015 en Instagram'
  },
  {
    id: 'nave-moon-light',
    code: '1043 · EN EJECUCIÓN',
    title: 'NAVE INDUSTRIAL MOON LIGHT',
    category: 'Comercial & Industrial',
    status: 'En Ejecución',
    client: 'Moon Light Industrias',
    location: 'Tacna, Perú',
    year: '2026',
    area: '675 m² · Luz Libre 15x45m',
    system: 'Cobertura Parabólica Metálica + Cerramiento Termomuro 50 mm',
    image: '/renders/proyecto-1043/fachada-perspectiva.jpg',
    fallbackImage:
      'https://images.unsplash.com/photo-1565610222536-ef125c59da2e?auto=format&fit=crop&w=1400&q=85',
    gallery: [
      {
        src: '/renders/proyecto-1043/fachada-perspectiva.jpg',
        fallback:
          'https://images.unsplash.com/photo-1565610222536-ef125c59da2e?auto=format&fit=crop&w=1400&q=85',
        caption: 'Perspectiva Exterior — Moon Light Industrias (15x45 m) con patio de maniobras'
      },
      {
        src: '/renders/proyecto-1043/fachada-frontal.jpg',
        fallback:
          'https://images.unsplash.com/photo-1565610222536-ef125c59da2e?auto=format&fit=crop&w=1400&q=85',
        caption: 'Fachada Frontal — Portón de gran altura, zócalo de concreto y ladrillo caravista'
      },
      {
        src: '/renders/proyecto-1043/interior-mezzanine.jpg',
        fallback:
          'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1400&q=85',
        caption: 'Vista Interior 01 — Cobertura parabólica con lucernarios, racks y oficinas en 2 niveles'
      },
      {
        src: '/renders/proyecto-1043/interior-logistica.jpg',
        fallback:
          'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1400&q=85',
        caption: 'Vista Interior 02 — Losa industrial pulida señalizada y flujo operativo para montacargas'
      }
    ],
    summary:
      'Almacén industrial Moon Light Industrias de 15x45 metros (675 m²) actualmente en ejecución en Tacna. Diseñado y construido bajo criterios de máxima eficiencia logística con cobertura parabólica metálica de luz libre, franjas de iluminación cenital natural, cerramiento térmico Termomuro de 50 mm, bloque administrativo en dos niveles y losa industrial de alta resistencia señalizada.',
    specs: [
      'Cobertura parabólica metálica de luz libre (15 m) con lucernarios translúcidos integrados',
      'Cerramiento superior con paneles aislantes Termomuro de 50 mm y zócalo de concreto/ladrillo',
      'Losa industrial de concreto armado de alta capacidad portante con señalización operativa',
      'Bloque interno de oficinas administrativas en dos niveles y ejecución integral en obra en Tacna'
    ],
    tags: ['#naveindustrial', '#arquitecturaindustrial', '#enejecucion', '#estructurasmetalicas', '#tacna'],
    software: ['Archicad 29', 'Estructuras Metálicas', '3ds Max', 'Corona Renderer'],
    externalLink: 'https://www.facebook.com/verticalconstrucciones',
    externalLabel: 'Ver Avance de Obra en Facebook'
  },
  {
    id: 'proyecto-1017-angular',
    code: '1017 · LUJO & VANGUARDIA',
    title: 'CASA DE LUJO ANGULAR',
    category: 'Residencial',
    status: 'Diseño Ejecutivo & Visualización',
    location: 'Tacna, Perú',
    year: '2025 — 2026',
    area: '640 m² · Residencia de Autor',
    system: 'Concreto Armado · Voladizos Angulares · Acabados de Lujo',
    coverVideo: '/renders/proyecto-1017/1017_portada.mp4',
    image: '/renders/proyecto-1017/A0.jpg',
    fallbackImage:
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1400&q=85',
    gallery: [
      {
        type: 'video',
        src: '/renders/proyecto-1017/1017_portada.mp4',
        poster: '/renders/proyecto-1017/A0.jpg',
        fallback:
          'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1400&q=85',
        caption: 'Video de Portada — Proyecto 1017 · Casa Angular (Piscina, cascada y acceso iluminado)'
      },
      {
        src: '/renders/proyecto-1017/A0.jpg',
        fallback:
          'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1400&q=85',
        caption: 'Perspectiva Nocturna — Volumetría angular, pérgola con cascada laminar y piscina'
      },
      {
        src: '/renders/proyecto-1017/B0.jpg',
        fallback:
          'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1400&q=85',
        caption: 'Frente Social hacia Piscina — Iluminación perimetral LED y terraza cubierta'
      },
      {
        src: '/renders/proyecto-1017/C0.jpg',
        fallback:
          'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1400&q=85',
        caption: 'Patio Central e Ingreso Principal — Integración paisajística y senderos'
      },
      {
        src: '/renders/proyecto-1017/D0.jpg',
        fallback:
          'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1400&q=85',
        caption: 'Acceso Vehicular & Fachada Lateral — Revestimiento tipo mármol e iluminación'
      },
      {
        src: '/renders/proyecto-1017/03.jpg',
        fallback:
          'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1400&q=85',
        caption: 'Sala en Doble Altura — Escalera escultórica curva con acabado metálico cobrizo'
      },
      {
        src: '/renders/proyecto-1017/COCINA FINAL 1.jpg',
        fallback:
          'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1400&q=85',
        caption: 'Cocina Gourmet & Comedor — Isla en piedra oscura, vitrinas LED y luminarias'
      }
    ],
    summary:
      'Residencia contemporánea de alta gama desarrollada en volumetría angular que abraza un patio central con piscina orgánica y caída de agua laminar integrada a la pérgola. Destaca por sus voladizos con iluminación lineal empotrada, revestimientos tipo mármol oscuro, sala a doble altura con escalera escultórica curva en acabado cobrizo y cocina gourmet con isla central.',
    specs: [
      'Volumetría arquitectónica en escuadra con voladizos e iluminación lineal empotrada',
      'Piscina orgánica con cascada laminar integrada en pérgola y terraza social exterior',
      'Sala principal a doble altura con escalera escultórica curva en acabado metálico cobrizo',
      'Cocina de autor con isla central, vitrinas retroiluminadas LED y comedor en mármol'
    ],
    tags: ['#casadelujo', '#arquitecturacontemporanea', '#bim', '#diseñointerior', '#tacna'],
    software: ['Archicad 29', '3ds Max', 'Corona Renderer', 'Omni Flow'],
    externalLink: 'https://www.instagram.com/vertical_estudio_pe',
    externalLabel: 'Ver Proyecto en Instagram'
  },
  {
    id: 'proyecto-1016-casa-castillo',
    code: '1016 · RESIDENCIAL',
    title: 'CASA CASTILLO',
    category: 'Residencial',
    status: 'Expediente Técnico & BIM',
    client: 'Familia Castillo',
    location: 'Tacna, Perú',
    year: '2025',
    area: '310 m² · 2 Niveles + Doble Altura & Patio Interior',
    system: 'Concreto Armado · Basamento Verde Mate · Voladizo Negro & Blanco Puro',
    image: '/renders/proyecto-1016/B1.jpg',
    fallbackImage:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85',
    gallery: [
      {
        src: '/renders/proyecto-1016/B1.jpg',
        fallback:
          'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85',
        caption: 'Elevación Frontal — Basamento verde oscuro, voladizos negros y sendero peatonal con estacionamiento doble'
      },
      {
        src: '/renders/proyecto-1016/B2.jpg',
        fallback:
          'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85',
        caption: 'Perspectiva Esquinera — Terraza en segundo nivel con baranda de vidrio templado y columna de concreto visto'
      },
      {
        src: '/renders/proyecto-1016/B3_2.jpg',
        fallback:
          'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85',
        caption: 'Detalle de Acceso Principal — Puerta pivotante en madera cálida, muro pantalla de concreto caravista e iluminación'
      }
    ],
    summary:
      'Vivienda unifamiliar contemporánea desarrollada a nivel de expediente técnico y modelado BIM en Tacna para la Familia Castillo. Se articula mediante un basamento sólido en acabado verde bosque mate con columna de concreto caravista en el ingreso, coronado por volúmenes puros en blanco y voladizos negros con balcones en vidrio templado. Su programa integra sala a doble altura con cobertura translúcida, comedor-patio interior con vacío vertical, cocina con isla y 4 dormitorios más estudio.',
    specs: [
      '1er Nivel (NPT +0.15): Hall de ingreso, sala a doble altura (26.74 m²), cocina con isla (16.43 m²), patio-comedor con vacío vertical (12.24 m²) y 2 dormitorios',
      '2do Nivel (NPT +3.20): Dormitorio principal (14.94 m²) con walk-in closet y baño, dormitorio 4 (17.64 m²), estudio (13.37 m²), hall puente y balcones 01 y 02',
      'Exterior: Sendero peatonal de concreto arquitectónico, jardines perimetrales y estacionamiento amplio para 2 vehículos',
      'Expediente técnico completo (láminas A-01 a A-07) y coordinación BIM desarrollada por Vertical Estudio'
    ],
    tags: ['#casacastillo', '#proyecto1016', '#expedientetecnico', '#bim', '#arquitectura', '#tacna'],
    software: ['Archicad 29', 'BIMcloud', '3ds Max', 'Corona Renderer'],
    externalLink: 'https://www.instagram.com/vertical_estudio_pe',
    externalLabel: 'Ver Proyecto 1016 en Instagram'
  },
  {
    id: 'proyecto-1005-jl-house',
    code: '1005 · RESIDENCIAL',
    title: 'JL HOUSE',
    category: 'Residencial',
    status: 'Expediente Técnico & BIM',
    client: 'Familia Ccallohuanca (Javier Ccallohuanca & Lidia)',
    location: 'Asoc. Viv. Sol Naciente Mz A Lt 11 · Viñani, Tacna',
    year: '2025',
    area: '275 m² · 2 Niveles + Azotea Terraza & Estacionamiento (4 Vehículos)',
    system: 'Concreto Armado · Microcemento Terracota & Concreto Expuesto · Vidrio Templado',
    image: '/renders/proyecto-1005/A1.jpg',
    fallbackImage:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85',
    gallery: [
      {
        src: '/renders/proyecto-1005/A1.jpg',
        fallback:
          'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85',
        caption: 'Elevación Frontal — Volúmenes en microcemento color ladrillo terracota, losa de concreto expuesto y patio delantero'
      },
      {
        src: '/renders/proyecto-1005/A2.jpg',
        fallback:
          'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85',
        caption: 'Perspectiva Exterior Izquierda — Sendero peatonal con pasos de concreto, jardineras y balcón en vidrio templado'
      },
      {
        src: '/renders/proyecto-1005/A3.jpg',
        fallback:
          'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85',
        caption: 'Perspectiva Exterior Derecha — Amplio patio de maniobras y estacionamiento para 4 vehículos con cerramiento en ladrillo caravista'
      }
    ],
    summary:
      'Vivienda unifamiliar contemporánea desarrollada en Asoc. Viv. Sol Naciente (Viñani, Tacna) para Javier Ccallohuanca y Lidia. Su arquitectura contrasta volúmenes monolíticos revestidos en microcemento color ladrillo terracota con losas y muros pantalla de concreto expuesto y balcones en vidrio templado laminado. Cuenta con un amplio retiro frontal con acceso peatonal ajardinado y estacionamiento para 4 vehículos (61.46 m²), sala en doble altura, cocina-comedor integrada hacia patio posterior, 3 dormitorios y azotea social con terraza.',
    specs: [
      '1er Nivel (NPT +0.15): Acceso peatonal (19.38 m²), estacionamiento para 4 vehículos (61.46 m²), sala en doble altura (17.62 m²), comedor (13.18 m²), cocina (10.82 m²), dormitorio 1 con baño y patio posterior (14.64 m²)',
      '2do Nivel (NPT +3.15): Dormitorio principal P.3 (16.75 m²) con balcón 03, dormitorio 2 (11.73 m²) con baño y balcón 02, estar TV (6.44 m²), baño 4 y vacío sobre sala',
      'Azotea (NPT +6.05): Terraza social abierta (27.40 m²), tendal (16.18 m²) y lavandería techada (8.44 m²)',
      'Expediente técnico completo (láminas A-04 y A-05) con acabados en microcemento terracota y concreto expuesto por Vertical Estudio'
    ],
    tags: ['#jlhouse', '#proyecto1005', '#microcemento', '#concretovisto', '#viñani', '#tacna'],
    software: ['Archicad 29', 'BIMcloud', '3ds Max', 'Corona Renderer'],
    externalLink: 'https://www.instagram.com/vertical_estudio_pe',
    externalLabel: 'Ver Proyecto 1005 en Instagram'
  }
].sort((a, b) => {
  const numA = parseInt((a.code.match(/\d+/) || ['0'])[0], 10);
  const numB = parseInt((b.code.match(/\d+/) || ['0'])[0], 10);
  return numB - numA;
});

const METHODOLOGY_PILLARS = [
  {
    number: '01',
    icon: Compass,
    title: 'Diseño Arquitectónico Integral',
    subtitle: 'Cabida · Anteproyecto · Expediente Técnico · Licencias',
    description:
      'Desarrollamos arquitectura contemporánea funcional, bioclimática y rentable. Abarcamos desde el estudio de cabida normativa y el anteproyecto hasta el expediente técnico completo, gestión de licencias de edificación y compatibilización.'
  },
  {
    number: '02',
    icon: Layers,
    title: 'Gestión y Modelado BIM',
    subtitle: 'Autodesk Revit · Archicad · BIMcloud · Detección de Interferencias',
    description:
      'Construimos digitalmente el gemelo BIM del proyecto antes de iniciar obra con Autodesk Revit y Archicad. Coordinamos arquitectura, estructuras e instalaciones (MEP) en entornos colaborativos para eliminar interferencias y optimizar metrados y presupuestos.'
  },
  {
    number: '03',
    icon: Eye,
    title: 'Visualización 3D, UE & IA',
    subtitle: '3ds Max · Corona Renderer · Unreal Engine · IA (Anthropic & Google)',
    description:
      'Producimos visualización arquitectónica fotorrealista con 3ds Max y Corona Renderer, recorridos interactivos en tiempo real con Unreal Engine (UE) y flujos avanzados de Inteligencia Artificial aplicada mediante Anthropic y Google.'
  },
  {
    number: '04',
    icon: HardHat,
    title: 'Construcción y Reforzamiento',
    subtitle: 'Vertical Estudio · Vertical Concretos · Seguridad Sismorresistente',
    description:
      'Ejecutamos obras nuevas y reforzamiento estructural con residencia y supervisión técnica permanente en concreto armado (RNE E.060), recubrimiento normativo del acero, instalaciones y acabados de alta durabilidad.'
  }
];

const METHODOLOGY_PILLARS_EN = [
  {
    number: '01',
    icon: Compass,
    title: 'Comprehensive Architectural Design',
    subtitle: 'Concept · Construction Documents · Permitting',
    description:
      'We design contemporary, bioclimatic, and high-return architecture—covering spatial feasibility, schematic design, full construction documents, municipal permitting, and technical coordination.'
  },
  {
    number: '02',
    icon: Layers,
    title: 'BIM Management & Modeling',
    subtitle: 'Autodesk Revit · Archicad · BIMcloud · Clash Audit',
    description:
      'We build the project digitally prior to construction using Autodesk Revit and Archicad—coordinating architecture, structures, and MEP in cloud environments to eliminate clashes and optimize budgets.'
  },
  {
    number: '03',
    icon: Eye,
    title: '3D Visualization, Unreal Engine & AI',
    subtitle: '3ds Max · Corona Renderer · Unreal Engine · AI (Anthropic & Google)',
    description:
      'We craft photorealistic imagery with 3ds Max and Corona Renderer, real-time interactive walkthroughs in Unreal Engine (UE), and integrated AI workflows powered by Anthropic and Google.'
  },
  {
    number: '04',
    icon: HardHat,
    title: 'Construction & Structural Retrofitting',
    subtitle: 'Vertical Estudio · Vertical Concretos · Seismic Safety',
    description:
      'We execute new builds and structural strengthening under continuous field engineering supervision—reinforced concrete, steel cover protection, MEP systems, and durable finishes.'
  }
];

const VERTICAL_CONCRETOS_LINES = [
  {
    code: 'SRV-01 · ARQUITECTURA & OBRA',
    badge: 'ARQ · BIM · LLAVE EN MANO',
    badgeEn: 'ARCH · BIM · TURNKEY',
    mediaType: 'video',
    videoSrc: '/servicios/viviendas-lujo.mp4',
    posterSrc: '/servicios/viviendas-lujo.jpg',
    fallbackImage: '/servicios/viviendas-lujo.png',
    secondaryFallback: '/renders/proyecto-1017/A0.jpg',
    externalFallback:
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1400&q=85',
    title: 'Diseño y Construcción de Viviendas de Lujo',
    titleEn: 'Luxury Home Design & Turnkey Construction',
    subtitle: 'Arquitectura de Autor · Modelado BIM · Ejecución Llave en Mano',
    subtitleEn: 'Bespoke Architecture · BIM Modeling · Turnkey Execution',
    description:
      'Concebimos y construimos residencias exclusivas a medida con atención boutique personalizada. Integramos diseño contemporáneo, visualización 3D/UE, coordinación BIM sin interferencias y ejecución directa con acabados de alto estándar.',
    descriptionEn:
      'We design and build bespoke luxury residences with personalized boutique oversight—integrating contemporary architecture, 3D/Unreal Engine visualization, clash-free BIM coordination, and high-end turnkey construction.',
    benefits: [
      'Diseño arquitectónico exclusivo y compatibilización BIM previa a obra',
      'Ejecución integral desde cimentación hasta interiores y paisajismo',
      'Atención boutique limitada para garantizar control directo en cada detalle'
    ],
    benefitsEn: [
      'Signature architectural design and full BIM coordination prior to construction',
      'End-to-end execution from foundations through bespoke interiors and landscaping',
      'Limited boutique capacity ensuring direct principal oversight on every detail'
    ],
    whatsappTopic: 'Diseño y Construcción de Vivienda de Lujo (Vertical Estudio)'
  },
  {
    code: 'SRV-02 · SEGURIDAD SÍSMICA',
    badge: 'INGENIERÍA E.030 · E.060',
    badgeEn: 'SEISMIC RNE E.030 · E.060',
    mediaType: 'video',
    videoSrc: '/servicios/reforzamiento-estructural.mp4',
    posterSrc: '/servicios/reforzamiento-estructural.jpg',
    fallbackImage: '/servicios/reforzamiento-estructural.png',
    secondaryFallback: '/renders/proyecto-1044/1.jpg',
    externalFallback:
      'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1400&q=85',
    title: 'Reforzamiento Estructural y Ampliaciones',
    titleEn: 'Structural Retrofitting & Expansions',
    subtitle: 'Evaluación Sísmica · Encamisado · Nuevos Pisos (RNE E.030 / E.060)',
    subtitleEn: 'Seismic Assessment · Column Jacketing · Additional Stories (RNE E.030 / E.060)',
    description:
      'Diagnóstico técnico y reforzamiento sismorresistente para rescatar obras mal ejecutadas, ampliar niveles con total seguridad, realizar anclajes estructurales o rehabilitar elementos afectados en viviendas y edificios.',
    descriptionEn:
      'Technical diagnosis and seismic retrofitting to rescue compromised structures, safely add upper stories, install structural anchors, or rehabilitate damaged concrete elements in homes and buildings.',
    benefits: [
      'Evaluación estructural en campo para ampliaciones y edificios existentes',
      'Encamisado de columnas robustas, vigas y refuerzo de cimentaciones',
      'Seguridad sísmica garantizada bajo normativa peruana RNE E.030 / E.060'
    ],
    benefitsEn: [
      'On-site structural evaluation for vertical expansions and existing buildings',
      'Reinforced concrete column jacketing, beam strengthening, and footing upgrades',
      'Guaranteed seismic performance compliant with RNE E.030 / E.060 codes'
    ],
    whatsappTopic: 'Reforzamiento Estructural / Ampliación (Vertical Concretos)'
  },
  {
    code: 'SRV-03 · CONTROL & AUDITORÍA EN CAMPO',
    badge: 'SUPERVISIÓN VIVIENDA E INDUSTRIA',
    badgeEn: 'RESIDENTIAL & INDUSTRIAL AUDIT',
    mediaType: 'video',
    videoSrc: '/servicios/supervision-obras.mp4',
    posterSrc: '/servicios/supervision-obras.jpg',
    fallbackImage: '/servicios/supervision-obras.png',
    secondaryFallback: '/renders/proyecto-1043/fachada-perspectiva.jpg',
    externalFallback:
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1400&q=85',
    title: 'Supervisión Técnica de Obras (Vivienda e Industria)',
    titleEn: 'Technical Construction Supervision (Residential & Industrial)',
    subtitle: 'Control de Calidad E.060 · Auditoría BIM · Defensa de Inversión',
    subtitleEn: 'E.060 Quality Control · BIM Field Audit · Investment Protection',
    description:
      'Representamos técnicamente al propietario o inversionista durante la ejecución de viviendas, multifamiliares y naves industriales. Fiscalizamos trazos, armado de acero, recubrimientos normativos, dosificación de concreto y avance real.',
    descriptionEn:
      'We act as the owner’s technical representative during residential, multifamily, and industrial warehouse construction—auditing layout, rebar detailing, concrete cover, mix quality, and schedule compliance.',
    benefits: [
      'Fiscalización permanente de estructuras metálicas, concreto armado y recubrimientos',
      'Detección temprana de errores constructivos y control de valorizaciones',
      'Informes técnicos periódicos para propietarios en Perú o en el extranjero'
    ],
    benefitsEn: [
      'Continuous inspection of steel structures, reinforced concrete, and rebar cover',
      'Early detection of construction defects and contractor progress verification',
      'Periodic technical reports for local or overseas property owners'
    ],
    whatsappTopic: 'Supervisión Técnica de Obra en Vivienda o Industria (Vertical Estudio)'
  },
  {
    code: 'SRV-04 · BIM & GEMELOS DIGITALES',
    badge: 'REVIT · ARCHICAD · UNREAL ENGINE',
    badgeEn: 'REVIT · ARCHICAD · UNREAL ENGINE',
    mediaType: 'image',
    videoSrc: '/servicios/coordinacion-bim.mp4',
    posterSrc: '/servicios/coordinacion-bim.jpg',
    fallbackImage: '/servicios/coordinacion-bim.png',
    secondaryFallback: '/renders/building-bga/fachada.jpg',
    externalFallback:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=85',
    title: 'Coordinación BIM, Recorridos UE & Render 3D',
    titleEn: 'BIM Coordination, Unreal Engine & 3D Visualization',
    subtitle: 'Auditoría de Interferencias · Recorridos Interactivos · IA Aplicada',
    subtitleEn: 'Clash Detection · Interactive Walkthroughs · Applied AI',
    description:
      'Modelado BIM de alta precisión y visualización cinematográfica en tiempo real para estudios, inmobiliarias e inversionistas en Perú, Brasil, España, México y EE.UU.',
    descriptionEn:
      'High-precision BIM modeling and real-time cinematic visualization for architecture firms, real estate developers, and investors across Peru, Brazil, Spain, Mexico, and the USA.',
    benefits: [
      'Compatibilización integral de arquitectura, estructuras e instalaciones MEP',
      'Recorridos virtuales interactivos en Unreal Engine y renders fotorrealistas 3ds Max',
      'Flujos acelerados con Inteligencia Artificial (Anthropic & Google) y nube BIMcloud'
    ],
    benefitsEn: [
      'Full discipline coordination across architecture, structure, and MEP systems',
      'Real-time Unreal Engine walkthroughs and photorealistic 3ds Max renders',
      'Accelerated AI workflows (Anthropic & Google) and BIMcloud collaboration'
    ],
    whatsappTopic: 'Consultoría BIM, Modelado 3D o Recorridos Unreal Engine'
  }
];

const BUSINESS_CARD_SERVICES = [
  {
    code: '01',
    title: 'Diseño de Proyectos en General',
    titleEn: 'Comprehensive Architectural & Engineering Design',
    detail: 'Vivienda, Comercio e Industria · Anteproyectos, expedientes técnicos y licencias.',
    detailEn: 'Residential, Commercial & Industrial · Concept design, construction documents & permitting.',
    tag: 'VIVIENDA · COMERCIO · INDUSTRIA'
  },
  {
    code: '02',
    title: 'Modelado y Coordinación BIM',
    titleEn: 'BIM Modeling & Clash-Free Coordination',
    detail: 'Gemelos digitales en Revit y Archicad con auditoría de interferencias y metrados exactos.',
    detailEn: 'Digital twins in Revit & Archicad with clash detection and accurate quantity takeoffs.',
    tag: 'AUTODESK REVIT · ARCHICAD'
  },
  {
    code: '03',
    title: 'Visualización Arquitectónica 3D',
    titleEn: '3D Architectural Visualization & Unreal Engine',
    detail: 'Renders fotorrealistas, recorridos virtuales en tiempo real y presentaciones ejecutivas.',
    detailEn: 'Photorealistic renders, real-time virtual walkthroughs, and executive presentations.',
    tag: '3DS MAX · CORONA · UE'
  },
  {
    code: '04',
    title: 'Supervisión y Ejecución de Obras',
    titleEn: 'Construction Supervision & Turnkey Execution',
    detail: 'Control estructural en campo, reforzamiento sísmico RNE E.030/E.060 y dirección técnica.',
    detailEn: 'On-site structural quality control, seismic retrofitting, and field direction.',
    tag: 'CONTROL EN CAMPO'
  },
  {
    code: '05',
    title: 'Venta de Insumos de Construcción',
    titleEn: 'Construction Materials & Concrete Supplies',
    detail: 'Abastecimiento técnico de concreto, aditivos y materiales certificados para obra a través de Vertical Concretos.',
    detailEn: 'Technical supply of concrete, admixtures, and certified building materials via Vertical Concretos.',
    tag: 'VERTICAL CONCRETOS'
  }
];

const CORPORATE_CLIENTS = [
  {
    id: 'bella-vista',
    code: 'CORP-01',
    name: 'Bella Vista Inmobiliaria',
    sector: 'Desarrollo Inmobiliario & Multifamiliares',
    projectRef: 'Proyecto 1044 — Multifamiliar Bellavista (Condominio Litoral III, 4 Pisos + Azotea)',
    location: 'Tacna, Perú',
    logoImage: '/clientes/bella-vista-inmobiliaria.jpg',
    customVectorLogo: true,
    accent: '#38BDF8',
    summary:
      'Desarrollo arquitectónico integral, expediente técnico y visualización BIM para edificio multifamiliar y comercial de 4 niveles + azotea social en Av. Litoral, Tacna.'
  },
  {
    id: 'moon-light',
    code: 'CORP-02',
    name: 'Moon Light Industrias',
    sector: 'Infraestructura Industrial & Logística',
    projectRef: 'Proyecto 1043 — Nave Industrial 15×45m (675 m² de Luz Libre)',
    location: 'Tacna, Perú',
    monogram: 'ML',
    accent: '#D4A359',
    summary:
      'Diseño ejecutivo BIM, cobertura parabólica metálica de luz libre, cerramiento térmico Termomuro 50 mm y bloque administrativo en 2 niveles.'
  },
  {
    id: 'chl-bga',
    code: 'CORP-03',
    name: 'Inversiones CHL & BGA',
    sector: 'Promoción Residencial & Uso Mixto',
    projectRef: 'Quinta CHL 1025 · Building BGA 980 (Loft, Flat & Dúplex)',
    location: 'Tacna · Sur del Perú',
    monogram: 'BGA',
    accent: '#7AA2F7',
    summary:
      'Proyectos inmobiliarios de alta rentabilidad con tipologías mixtas, basamentos en concreto caravista y azoteas sociales equipadas.'
  },
  {
    id: 'vertical-concretos',
    code: 'CORP-04',
    name: 'Vertical Concretos & Obras',
    sector: 'Ingeniería Estructural & Seguridad Sísmica',
    projectRef: 'Supervisión en Campo, Reforzamiento Estructural y Control de Calidad',
    location: 'Tacna · Lima · Moquegua · Ilo',
    monogram: 'VC',
    accent: '#D4A359',
    summary:
      'División especializada en ejecución de concreto armado, reforzamiento de viviendas y edificios y suministro de insumos que garantizan la durabilidad y seguridad de cada estructura.'
  },
  {
    id: 'global-bim',
    code: 'CORP-05',
    name: 'Estudios & Desarrolladores BIM',
    sector: 'Consultoría BIM, Lujo & Visualización 3D',
    projectRef: 'Casa Lejarra 989 (Sevilla) · MT3 House 924 (Brasil) · Coordinación Revit / Archicad',
    location: 'PE · BR · ES · MX · EE.UU.',
    monogram: 'BIM',
    accent: '#7AA2F7',
    summary:
      'Soporte internacional en diseño arquitectónico, modelado BIM de alta complejidad, auditoría de interferencias y visualización fotorrealista.'
  }
];

const STUDIO_METRICS = [
  {
    target: 1045,
    prefix: '+',
    suffix: '',
    label: 'Proyectos Desarrollados',
    labelEn: 'Completed & Active Projects',
    detail: 'Arquitectura, ingeniería, modelado BIM y obras ejecutadas',
    detailEn: 'Architecture, structural engineering, BIM modeling & built works'
  },
  {
    target: 100,
    prefix: '',
    suffix: '%',
    label: 'Compatibilización BIM',
    labelEn: 'BIM Clash-Free Coordination',
    detail: 'Cero interferencias antes de iniciar obra en campo',
    detailEn: 'Zero discipline clashes before breaking ground on site'
  },
  {
    target: 5,
    prefix: '',
    suffix: ' Países',
    suffixEn: ' Countries',
    label: 'Alcance Internacional',
    labelEn: 'International Reach',
    detail: 'Perú · Brasil · España · México · EE.UU.',
    detailEn: 'Peru · Brazil · Spain · Mexico · USA'
  },
  {
    target: 15,
    prefix: '+',
    suffix: ' Años',
    suffixEn: ' Years',
    label: 'Experiencia Técnica',
    labelEn: 'Technical Experience',
    detail: 'Diseño de autor, seguridad estructural y dirección de obra',
    detailEn: 'Signature architecture, seismic safety & site direction'
  }
];

function AnimatedMetricCounter({ target, prefix = '', suffix = '', start }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    let animationFrameId;
    const duration = 1600;
    const startTime = performance.now();

    const step = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        animationFrameId = requestAnimationFrame(step);
      }
    };

    animationFrameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animationFrameId);
  }, [start, target]);

  return (
    <span>
      {prefix}
      {count.toLocaleString('es-PE')}
      {suffix}
    </span>
  );
}

export default function App() {
  const [showPreloader, setShowPreloader] = useState(true);
  const [lang, setLang] = useState('es');
  const [themeMode, setThemeMode] = useState('light');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');

  const isLight = themeMode === 'light';
  const isEn = lang === 'en';
  const [viewMode, setViewMode] = useState('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCorporateClientIndex, setActiveCorporateClientIndex] = useState(0);
  const [missingClientLogos, setMissingClientLogos] = useState({});

  const horizontalTrackRef = useRef(null);
  const orbitAccumRef = useRef(0);
  const [isDraggingPan, setIsDraggingPan] = useState(false);
  const [isHoveringPan, setIsHoveringPan] = useState(false);
  const [dragMoved, setDragMoved] = useState(false);
  const [panStartX, setPanStartX] = useState(0);
  const [panScrollLeft, setPanScrollLeft] = useState(0);
  const [panProgress, setPanProgress] = useState(0);

  const [failedServiceVideos, setFailedServiceVideos] = useState({});
  const [selectedServicePreview, setSelectedServicePreview] = useState(null);

  const metricsRef = useRef(null);
  const [metricsVisible, setMetricsVisible] = useState(false);

  const [selectedProject, setSelectedProject] = useState(null);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [lightboxSlideIndex, setLightboxSlideIndex] = useState(null);
  const [copiedProjectLink, setCopiedProjectLink] = useState(false);
  const [missingImages, setMissingImages] = useState({});
  const [failedCoverVideos, setFailedCoverVideos] = useState({});

  const [formData, setFormData] = useState({
    name: '',
    projectType: 'Obra Nueva / Vivienda Unifamiliar',
    scope: 'Diseño + BIM + Construcción Llave en Mano',
    areaM2: 180,
    location: '',
    message: ''
  });
  const [formSent, setFormSent] = useState(false);

  useEffect(() => {
    const hasModalOpen = Boolean(
      selectedProject || lightboxSlideIndex !== null || selectedServicePreview
    );
    document.body.style.overflow = hasModalOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProject, lightboxSlideIndex, selectedServicePreview]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sectionIds = [
        'inicio',
        'proyectos',
        'vertical-concretos',
        'clientes-metricas',
        'metodologia',
        'quienes-somos',
        'contacto'
      ];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 240 && rect.bottom >= 240) {
            setActiveSection(id);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setMetricsVisible(true);
        }
      },
      { threshold: 0.25 }
    );
    if (metricsRef.current) {
      observer.observe(metricsRef.current);
    }
    return () => observer.disconnect();
  }, []);

  const updatePanProgress = () => {
    const el = horizontalTrackRef.current;
    if (!el) return;
    const halfScroll = el.scrollWidth / 2;
    if (halfScroll <= 0) {
      setPanProgress(0);
      return;
    }
    const normalized = el.scrollLeft % halfScroll;
    setPanProgress(Math.min(100, Math.max(0, (normalized / halfScroll) * 100)));
  };

  const handlePanMouseDown = (e) => {
    const el = horizontalTrackRef.current;
    if (!el) return;
    setIsDraggingPan(true);
    setDragMoved(false);
    setPanStartX(e.pageX - el.offsetLeft);
    setPanScrollLeft(el.scrollLeft);
    orbitAccumRef.current = el.scrollLeft;
  };

  const handlePanMouseMove = (e) => {
    if (!isDraggingPan) return;
    const el = horizontalTrackRef.current;
    if (!el) return;
    e.preventDefault();
    const x = e.pageX - el.offsetLeft;
    const walk = (x - panStartX) * 1.35;
    if (Math.abs(walk) > 6) setDragMoved(true);
    const next = panScrollLeft - walk;
    el.scrollLeft = next;
    orbitAccumRef.current = next;
    updatePanProgress();
  };

  const handlePanMouseUpOrLeave = () => {
    setIsDraggingPan(false);
    setTimeout(() => setDragMoved(false), 60);
  };

  const panByOffset = (offset) => {
    const el = horizontalTrackRef.current;
    if (!el) return;
    const nextScroll = el.scrollLeft + offset;
    orbitAccumRef.current = nextScroll;
    el.scrollTo({ left: nextScroll, behavior: 'smooth' });
  };

  const [activeFilter, setActiveFilter] = useState('Todos');
  const [hoveredProjectIndex, setHoveredProjectIndex] = useState(0);

  useEffect(() => {
    setHoveredProjectIndex(0);
  }, [activeFilter, searchQuery]);

  const filterCategories = [
    { id: 'Todos', label: isEn ? 'All' : 'Todos' },
    { id: 'Residencial', label: isEn ? 'Residential' : 'Residencial' },
    {
      id: 'Comercial & Industrial',
      label: isEn ? 'Commercial & Industrial' : 'Comercial & Industrial'
    },
    { id: 'Multifamiliar', label: isEn ? 'Multifamily' : 'Multifamiliar' }
  ];

  const filteredProjects = PROJECTS_DATA.filter((project) => {
    const matchesCategory =
      activeFilter === 'Todos' ||
      project.category === activeFilter ||
      project.secondaryCategory === activeFilter;

    if (!searchQuery.trim()) return matchesCategory;

    const q = searchQuery.toLowerCase();
    const searchableText = [
      project.code,
      project.title,
      project.category,
      project.location,
      project.system,
      project.summary,
      ...(project.tags || [])
    ]
      .join(' ')
      .toLowerCase();

    return matchesCategory && searchableText.includes(q);
  });

  useEffect(() => {
    if (
      viewMode !== 'grid' ||
      selectedProject ||
      lightboxSlideIndex !== null ||
      selectedServicePreview
    )
      return;
    let rafId;
    let lastTime = performance.now();

    const orbitStep = (now) => {
      const dt = Math.min(now - lastTime, 60);
      lastTime = now;

      const el = horizontalTrackRef.current;
      if (el && !isDraggingPan && !isHoveringPan) {
        const halfScroll = el.scrollWidth / 2;
        if (halfScroll > 50) {
          orbitAccumRef.current += dt * 0.085;
          if (orbitAccumRef.current >= halfScroll) {
            orbitAccumRef.current -= halfScroll;
          }
          el.scrollLeft = orbitAccumRef.current;
          const pct = Math.min(100, Math.max(0, (orbitAccumRef.current / halfScroll) * 100));
          setPanProgress(pct);
        }
      }
      rafId = requestAnimationFrame(orbitStep);
    };

    rafId = requestAnimationFrame(orbitStep);
    return () => cancelAnimationFrame(rafId);
  }, [
    viewMode,
    isDraggingPan,
    isHoveringPan,
    selectedProject,
    lightboxSlideIndex,
    selectedServicePreview,
    filteredProjects.length
  ]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (lightboxSlideIndex !== null) {
          setLightboxSlideIndex(null);
          return;
        }
        if (selectedServicePreview) {
          setSelectedServicePreview(null);
          return;
        }
        if (selectedProject) {
          closeProjectModal();
        }
      }
      if (!selectedProject?.gallery?.length) return;
      if (e.key === 'ArrowRight') {
        if (lightboxSlideIndex !== null) {
          setLightboxSlideIndex((prev) =>
            prev === selectedProject.gallery.length - 1 ? 0 : prev + 1
          );
        } else {
          setActiveSlideIndex((prev) =>
            prev === selectedProject.gallery.length - 1 ? 0 : prev + 1
          );
        }
      } else if (e.key === 'ArrowLeft') {
        if (lightboxSlideIndex !== null) {
          setLightboxSlideIndex((prev) =>
            prev === 0 ? selectedProject.gallery.length - 1 : prev - 1
          );
        } else {
          setActiveSlideIndex((prev) =>
            prev === 0 ? selectedProject.gallery.length - 1 : prev - 1
          );
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject, lightboxSlideIndex, selectedServicePreview]);

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const previewProject = filteredProjects[hoveredProjectIndex] || filteredProjects[0];

  const openProjectModal = (project) => {
    setSelectedProject(project);
    setActiveSlideIndex(0);
    setLightboxSlideIndex(null);
    setCopiedProjectLink(false);
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('proyecto', project.id);
      window.history.replaceState({}, '', url.toString());
    } catch {
      // Ignorar en entornos embebidos
    }
  };

  const closeProjectModal = () => {
    setSelectedProject(null);
    setLightboxSlideIndex(null);
    setCopiedProjectLink(false);
    try {
      const url = new URL(window.location.href);
      url.searchParams.delete('proyecto');
      window.history.replaceState({}, '', url.toString());
    } catch {
      // Ignorar en entornos embebidos
    }
  };

  const handleSelectServiceForQuote = (service) => {
    const mapServiceToTypology = {
      'SRV-01 · ARQUITECTURA & OBRA': isEn
        ? 'Luxury Home / Signature Residence'
        : 'Vivienda de Lujo / Residencia de Autor',
      'SRV-02 · SEGURIDAD SÍSMICA': isEn
        ? 'Structural Retrofitting / Expansion'
        : 'Reforzamiento Estructural / Ampliación',
      'SRV-03 · CONTROL & AUDITORÍA EN CAMPO': isEn
        ? 'Technical Construction Supervision'
        : 'Supervisión Técnica de Obra',
      'SRV-04 · BIM & GEMELOS DIGITALES': isEn
        ? 'BIM Consulting / 3D Render / Unreal Engine'
        : 'Consultoría BIM / Render 3D / Unreal Engine'
    };
    const matchedTypology = mapServiceToTypology[service.code];
    if (matchedTypology) {
      setFormData((prev) => ({
        ...prev,
        projectType: matchedTypology
      }));
    }
    setSelectedServicePreview(null);
    scrollToSection('contacto');
  };

  const handleCopyProjectLink = () => {
    if (!selectedProject) return;
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('proyecto', selectedProject.id);
      navigator.clipboard?.writeText(url.toString());
      setCopiedProjectLink(true);
      setTimeout(() => setCopiedProjectLink(false), 2400);
    } catch {
      setCopiedProjectLink(true);
    }
  };

  const handlePrevSlide = (e) => {
    e.stopPropagation();
    if (!selectedProject?.gallery?.length) return;
    setActiveSlideIndex((prev) =>
      prev === 0 ? selectedProject.gallery.length - 1 : prev - 1
    );
  };

  const handleNextSlide = (e) => {
    e.stopPropagation();
    if (!selectedProject?.gallery?.length) return;
    setActiveSlideIndex((prev) =>
      prev === selectedProject.gallery.length - 1 ? 0 : prev + 1
    );
  };

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    const formattedMsg = isEn
      ? `Hello *VERTICAL ESTUDIO*, I would like to request a technical quote:%0A%0A• *Name / Company:* ${encodeURIComponent(
          formData.name
        )}%0A• *Project Type:* ${encodeURIComponent(
          formData.projectType
        )}%0A• *Required Scope:* ${encodeURIComponent(
          formData.scope
        )}%0A• *Estimated Area:* ${encodeURIComponent(
          `${formData.areaM2} m²`
        )}%0A• *Location:* ${encodeURIComponent(
          formData.location || 'Peru / International'
        )}%0A• *Technical Notes:* ${encodeURIComponent(
          formData.message || 'Requesting technical evaluation and fee proposal.'
        )}`
      : `Hola *VERTICAL ESTUDIO*, me gustaría solicitar una cotización:%0A%0A• *Nombre:* ${encodeURIComponent(
          formData.name
        )}%0A• *Tipo de Proyecto:* ${encodeURIComponent(
          formData.projectType
        )}%0A• *Alcance Requerido:* ${encodeURIComponent(
          formData.scope
        )}%0A• *Área Estimada:* ${encodeURIComponent(
          `${formData.areaM2} m²`
        )}%0A• *Ubicación:* ${encodeURIComponent(
          formData.location || 'Tacna / Sur del Perú'
        )}%0A• *Detalle:* ${encodeURIComponent(
          formData.message || 'Solicito evaluación técnica y presupuesto.'
        )}`;

    setFormSent(true);
    window.open(
      `${STUDIO_CONFIG.contact.whatsappBase}?text=${formattedMsg}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const typologyOptions = isEn
    ? [
        'Luxury Home / Signature Residence',
        'New Build / Single-Family Home',
        'Multifamily / Mixed-Use Building',
        'Industrial Warehouse / Steel Structure',
        'Structural Retrofitting / Expansion',
        'Technical Construction Supervision',
        'BIM Consulting / 3D Render / Unreal Engine'
      ]
    : [
        'Vivienda de Lujo / Residencia de Autor',
        'Obra Nueva / Vivienda Unifamiliar',
        'Edificio Multifamiliar / Uso Mixto',
        'Nave Industrial / Almacén Metálico',
        'Reforzamiento Estructural / Ampliación',
        'Supervisión Técnica de Obra',
        'Consultoría BIM / Render 3D / Unreal Engine'
      ];

  const scopeOptions = isEn
    ? [
        'Design + BIM + Turnkey Construction',
        'Concept + Construction Documents + BIM',
        'Structural Assessment & Retrofitting',
        'On-Site Technical Supervision',
        'BIM Modeling / 3D & Unreal Engine Visualization'
      ]
    : [
        'Diseño + BIM + Construcción Llave en Mano',
        'Anteproyecto + Expediente Técnico + BIM',
        'Evaluación y Reforzamiento Estructural',
        'Supervisión Técnica en Campo',
        'Modelado BIM / Visualización 3D & UE'
      ];

  return (
    <div
      className={`min-h-screen transition-colors duration-300 selection:bg-[#D4A359] selection:text-[#090A0D] ${
        isLight ? 'bg-white text-[#090A0D]' : 'bg-[#090A0D] text-white'
      }`}
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      <style>{ELASTIC_CSS_STYLES}</style>

      {showPreloader && (
        <ArchitecturalPreloader onComplete={() => setShowPreloader(false)} />
      )}

      {/* =====================================================================
          1. BARRA DE NAVEGACIÓN MINIMALISTA (BLANCA / OSCURA + SELECTOR ES|EN)
         ===================================================================== */}
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 border-b ${
          isLight
            ? scrolled
              ? 'bg-white/95 backdrop-blur-md border-zinc-200 shadow-sm'
              : 'bg-white/90 backdrop-blur-md border-zinc-200/80'
            : scrolled
            ? 'bg-[#090A0D]/95 backdrop-blur-md border-white/10 shadow-lg'
            : 'bg-[#090A0D]/80 backdrop-blur-md border-white/10'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-12 h-20 flex items-center justify-between gap-2 sm:gap-4">
          <button
            type="button"
            onClick={() => scrollToSection('inicio')}
            className="flex items-center gap-2.5 sm:gap-3.5 text-left group cursor-pointer min-w-0"
          >
            <VerticalBrandMark className="w-9 h-9 sm:w-10 sm:h-10 shrink-0" />
            <div className="min-w-0">
              <span
                className={`text-sm sm:text-lg font-bold tracking-[0.18em] sm:tracking-[0.22em] uppercase block leading-none truncate ${
                  isLight ? 'text-[#090A0D]' : 'text-white'
                }`}
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                <span className="text-[#004B9B]">VER</span>TICAL{' '}
                <span className="font-light">ESTUDIO</span>
              </span>
              <span className="text-[8px] sm:text-[9px] uppercase tracking-[0.18em] sm:tracking-[0.24em] text-zinc-500 mt-1 block truncate">
                Architects | Engineers · PE · BR · ES · MX
              </span>
            </div>
          </button>

          <nav className="hidden lg:flex items-center gap-5 text-[11px] uppercase tracking-[0.2em]">
            {[
              { id: 'proyectos', label: isEn ? 'Projects' : 'Obras' },
              { id: 'vertical-concretos', label: isEn ? 'Services' : 'Servicios' },
              { id: 'clientes-metricas', label: isEn ? 'Clients' : 'Clientes' },
              { id: 'metodologia', label: isEn ? 'Methodology' : 'Metodología' },
              { id: 'quienes-somos', label: isEn ? 'Studio' : 'Estudio' }
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`transition-colors cursor-pointer ${
                  activeSection === item.id
                    ? 'text-[#004B9B] font-bold'
                    : isLight
                    ? 'text-zinc-600 hover:text-[#090A0D]'
                    : 'text-zinc-200 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}

            <div
              className={`flex items-center border text-[10px] font-bold tracking-[0.16em] ${
                isLight ? 'border-zinc-300 bg-zinc-100' : 'border-white/15 bg-white/5'
              }`}
              role="group"
              aria-label="Language selector"
            >
              <button
                type="button"
                onClick={() => setLang('es')}
                className={`px-2.5 py-2 transition-colors cursor-pointer ${
                  lang === 'es'
                    ? 'bg-[#004B9B] text-white'
                    : isLight
                    ? 'text-zinc-600 hover:text-[#090A0D]'
                    : 'text-zinc-300 hover:text-white'
                }`}
              >
                ES
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2.5 py-2 transition-colors cursor-pointer ${
                  lang === 'en'
                    ? 'bg-[#004B9B] text-white'
                    : isLight
                    ? 'text-zinc-600 hover:text-[#090A0D]'
                    : 'text-zinc-300 hover:text-white'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={() => setThemeMode(isLight ? 'dark' : 'light')}
              title={
                isEn
                  ? 'Switch between Pure White and Dark Mode'
                  : 'Cambiar entre Fondo Blanco Puro y Modo Oscuro'
              }
              className={`px-3 py-2 border text-[10px] font-bold tracking-[0.18em] transition-all cursor-pointer ${
                isLight
                  ? 'bg-zinc-100 hover:bg-zinc-200 text-zinc-800 border-zinc-300'
                  : 'bg-white/5 hover:bg-white/15 text-zinc-200 border-white/15'
              }`}
            >
              {isLight ? (isEn ? '◐ DARK' : '◐ OSCURO') : isEn ? '☀ LIGHT' : '☀ BLANCO'}
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('contacto')}
              className="bg-[#00479B] hover:bg-[#D4A359] text-white hover:text-[#090A0D] font-bold px-5 py-2.5 shadow-sm elastic-btn-spring cursor-pointer"
            >
              {isEn ? 'Quote' : 'Cotizar'}
            </button>
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2 lg:hidden shrink-0">
            <button
              type="button"
              onClick={() => setLang(isEn ? 'es' : 'en')}
              className={`px-2.5 py-2 border text-[10px] font-bold uppercase tracking-wider cursor-pointer ${
                isLight
                  ? 'bg-zinc-100 text-[#004B9B] border-zinc-300'
                  : 'bg-black/50 text-[#D4A359] border-white/15'
              }`}
            >
              {isEn ? 'ES' : 'EN'}
            </button>
            <button
              type="button"
              onClick={() => setThemeMode(isLight ? 'dark' : 'light')}
              className={`px-2.5 py-2 border text-[10px] font-bold uppercase tracking-wider cursor-pointer ${
                isLight
                  ? 'bg-zinc-100 text-zinc-800 border-zinc-300'
                  : 'bg-black/50 text-white border-white/15'
              }`}
            >
              {isLight ? (isEn ? 'Dark' : 'Oscuro') : isEn ? 'Light' : 'Blanco'}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={isEn ? 'Open menu' : 'Abrir menú'}
              className={`p-2.5 border cursor-pointer ${
                isLight
                  ? 'bg-white border-zinc-300 text-[#090A0D]'
                  : 'bg-black/50 border-white/15 text-white'
              }`}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div
            className={`lg:hidden border-b px-6 py-6 space-y-4 ${
              isLight
                ? 'bg-white/98 border-zinc-200 text-[#090A0D]'
                : 'bg-[#090A0D]/98 border-white/15 text-zinc-200'
            }`}
          >
            {[
              { id: 'proyectos', label: isEn ? '01 · Selected Works & Projects' : '01 · Obras & Proyectos' },
              {
                id: 'vertical-concretos',
                label: isEn ? '02 · Specialized Services' : '02 · Servicios Especializados'
              },
              {
                id: 'clientes-metricas',
                label: isEn ? '03 · Clients & Track Record' : '03 · Clientes & Trayectoria'
              },
              {
                id: 'metodologia',
                label: isEn ? '04 · Disciplines & Methodology' : '04 · Disciplinas & Metodología'
              },
              { id: 'quienes-somos', label: isEn ? '05 · About the Studio' : '05 · Quiénes Somos' },
              { id: 'contacto', label: isEn ? '06 · Direct Contact' : '06 · Contacto Directo' }
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`block w-full text-left text-xs uppercase tracking-[0.22em] py-2 border-b cursor-pointer ${
                  isLight
                    ? 'text-zinc-700 hover:text-[#004B9B] border-zinc-200'
                    : 'text-zinc-200 hover:text-[#D4A359] border-white/5'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* =====================================================================
          2. HERO SCROLLYTELLING 3D INTERACTIVO (300 FOTOGRAMAS BELLAVISTA 1044)
         ===================================================================== */}
      <BellavistaScrollytellingHero
        lang={lang}
        onExploreProjects={() => scrollToSection('proyectos')}
        onOpenBellavistaProject={() => {
          const bellavista = PROJECTS_DATA.find((p) => p.id === 'proyecto-1044-bellavista');
          if (bellavista) openProjectModal(bellavista);
        }}
      />

      {/* =====================================================================
          3. ARCHIVO DE PROYECTOS CON ÓRBITA CONTINUA + ÍNDICE ZHA
         ===================================================================== */}
      <section
        id="proyectos"
        className={`py-24 sm:py-32 border-b ${
          isLight ? 'bg-white border-zinc-200/80' : 'border-white/[0.08]'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 sm:px-12">
          <div
            className={`flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 mb-10 border-b ${
              isLight ? 'border-zinc-200' : 'border-white/[0.08]'
            }`}
          >
            <ElasticReveal variant="text">
              <span className="text-[11px] uppercase tracking-[0.28em] text-[#004B9B] font-bold block mb-3">
                {isEn ? '01 · Selected Portfolio' : '01 · Portafolio Seleccionado'}
              </span>
              <h2
                className={`text-4xl sm:text-6xl font-light uppercase tracking-[-0.02em] ${
                  isLight ? 'text-[#090A0D]' : 'text-white'
                }`}
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {isEn ? (
                  <>
                    Selected <span className="font-bold text-[#D4A359]">Works</span>
                  </>
                ) : (
                  <>
                    Obras & <span className="font-bold text-[#D4A359]">Proyectos</span>
                  </>
                )}
              </h2>
            </ElasticReveal>

            <ElasticReveal
              variant="block"
              delay={110}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
            >
              <div className="relative">
                <Search className="w-4 h-4 text-[#D4A359] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={isEn ? 'Search code, SIP, Spain...' : 'Buscar código, SIP, Brasil...'}
                  className={`w-full sm:w-56 border pl-10 pr-8 py-2.5 text-xs outline-none transition-colors ${
                    isLight
                      ? 'bg-white border-zinc-300 focus:border-[#004B9B] text-[#090A0D] placeholder:text-zinc-400 shadow-sm'
                      : 'bg-[#111318] border-white/15 focus:border-[#7AA2F7] text-white placeholder:text-zinc-500'
                  }`}
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label={isEn ? 'Clear search' : 'Limpiar búsqueda'}
                    className={`absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer ${
                      isLight ? 'text-zinc-500 hover:text-black' : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {filterCategories.map((category) => (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => setActiveFilter(category.id)}
                    className={`text-[11px] uppercase tracking-[0.18em] px-4 py-2.5 border transition-all cursor-pointer ${
                      activeFilter === category.id
                        ? isLight
                          ? 'bg-[#004B9B] text-white border-[#004B9B] font-bold shadow-sm'
                          : 'bg-[#162C4E] text-white border-[#7AA2F7]/50 font-bold'
                        : isLight
                        ? 'bg-white text-zinc-600 border-zinc-200 hover:border-zinc-400 hover:text-[#090A0D]'
                        : 'bg-transparent text-zinc-400 border-white/10 hover:border-white/30 hover:text-white'
                    }`}
                  >
                    {category.label}
                  </button>
                ))}
              </div>

              <div
                className={`flex items-center border self-start sm:self-auto ${
                  isLight ? 'border-zinc-200 bg-white shadow-sm' : 'border-white/15 bg-[#111318]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  title={isEn ? 'Horizontal Orbit View' : 'Vista Órbita Horizontal'}
                  className={`p-2.5 flex items-center gap-1.5 text-[10px] uppercase tracking-wider cursor-pointer transition-colors ${
                    viewMode === 'grid'
                      ? 'bg-[#D4A359] text-[#090A0D] font-bold'
                      : isLight
                      ? 'text-zinc-500 hover:text-black'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('index')}
                  title={isEn ? 'Archive Index View' : 'Vista Índice de Archivo'}
                  className={`p-2.5 flex items-center gap-1.5 text-[10px] uppercase tracking-wider cursor-pointer transition-colors ${
                    viewMode === 'index'
                      ? 'bg-[#D4A359] text-[#090A0D] font-bold'
                      : isLight
                      ? 'text-zinc-500 hover:text-black'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </ElasticReveal>
          </div>
        </div>

        {filteredProjects.length === 0 ? (
          <div className="max-w-[1440px] mx-auto px-6 sm:px-12">
            <div
              className={`border p-14 text-center space-y-4 ${
                isLight
                  ? 'border-zinc-200 bg-white shadow-[0_20px_50px_rgba(0,0,0,0.06)]'
                  : 'border-white/10 bg-[#111318]'
              }`}
            >
              <p
                className={`text-2xl uppercase tracking-wide ${
                  isLight ? 'text-[#090A0D]' : 'text-white'
                }`}
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {isEn ? `No results for “${searchQuery}”` : `Sin resultados para “${searchQuery}”`}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveFilter('Todos');
                }}
                className="bg-[#004B9B] text-white text-xs uppercase tracking-[0.2em] px-6 py-3 cursor-pointer"
              >
                {isEn ? 'Reset filters' : 'Restablecer filtros'}
              </button>
            </div>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="relative">
            <div className="max-w-[1440px] mx-auto px-6 sm:px-12 mb-6 flex items-center justify-between gap-4">
              <div
                className={`flex items-center gap-2.5 text-[11px] uppercase tracking-[0.22em] ${
                  isLight ? 'text-zinc-500' : 'text-zinc-400'
                }`}
              >
                <MoveHorizontal className="w-4 h-4 text-[#D4A359]" />
                <span>
                  {isEn
                    ? 'Auto-orbit active · Hover to pause or drag horizontally'
                    : 'Órbita automática activa · Pasa el cursor para pausar o arrastra'}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => panByOffset(-460)}
                  aria-label={isEn ? 'Pan projects left' : 'Desplazar proyectos a la izquierda'}
                  className={`p-3 border transition-colors cursor-pointer ${
                    isLight
                      ? 'bg-white hover:bg-[#004B9B] border-zinc-200 text-[#090A0D] hover:text-white shadow-sm'
                      : 'bg-[#111318] hover:bg-[#162C4E] border-white/15 text-white'
                  }`}
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => panByOffset(460)}
                  aria-label={isEn ? 'Pan projects right' : 'Desplazar proyectos a la derecha'}
                  className={`p-3 border transition-colors cursor-pointer ${
                    isLight
                      ? 'bg-white hover:bg-[#004B9B] border-zinc-200 text-[#090A0D] hover:text-white shadow-sm'
                      : 'bg-[#111318] hover:bg-[#162C4E] border-white/15 text-white'
                  }`}
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div
              ref={horizontalTrackRef}
              onMouseEnter={() => setIsHoveringPan(true)}
              onMouseDown={handlePanMouseDown}
              onMouseMove={handlePanMouseMove}
              onMouseUp={handlePanMouseUpOrLeave}
              onMouseLeave={() => {
                setIsHoveringPan(false);
                handlePanMouseUpOrLeave();
              }}
              onTouchStart={() => setIsHoveringPan(true)}
              onTouchEnd={() => setIsHoveringPan(false)}
              onScroll={updatePanProgress}
              className={`flex gap-7 overflow-x-auto px-6 sm:px-12 py-4 select-none ${
                isDraggingPan ? 'cursor-grabbing' : 'cursor-grab'
              }`}
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {[...filteredProjects, ...filteredProjects].map((project, loopIdx) => {
                const index = loopIdx % filteredProjects.length;
                const hasCoverVideo =
                  Boolean(project.coverVideo) && !failedCoverVideos[project.id];

                return (
                  <article
                    key={`${project.id}-${loopIdx}`}
                    onClick={() => {
                      if (!dragMoved) openProjectModal(project);
                    }}
                    className={`group shrink-0 w-[84vw] sm:w-[400px] lg:w-[430px] flex flex-col justify-between elastic-spring-hover ${
                      isLight
                        ? 'bg-white p-4 border border-zinc-200/80 shadow-[0_20px_50px_rgba(15,23,42,0.08)] hover:shadow-[0_28px_60px_rgba(0,75,155,0.16)]'
                        : ''
                    }`}
                  >
                    <div>
                      <div
                        className={`relative aspect-[3/4] overflow-hidden border transition-colors ${
                          isLight
                            ? 'bg-zinc-100 border-zinc-200 group-hover:border-[#004B9B]'
                            : 'bg-[#050608] border-white/10 group-hover:border-[#D4A359]/70'
                        }`}
                      >
                        {project.isPendingDesign ? (
                          <div
                            className={`w-full h-full flex flex-col items-center justify-center p-8 text-center select-none relative overflow-hidden ${
                              isLight ? 'bg-zinc-50' : 'bg-[#050608]'
                            }`}
                          >
                            <div
                              className={`absolute inset-5 border pointer-events-none ${
                                isLight ? 'border-zinc-200' : 'border-white/[0.07]'
                              }`}
                            />
                            <div className="w-12 h-[1px] bg-[#D4A359] mb-5" />
                            <span className="text-[10px] uppercase tracking-[0.34em] text-[#D4A359] font-bold mb-2">
                              EN PROCESO DE DISEÑO
                            </span>
                            <p
                              className={`text-2xl sm:text-3xl font-light uppercase tracking-[0.22em] ${
                                isLight ? 'text-[#090A0D]' : 'text-white'
                              }`}
                              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                            >
                              {project.title}
                            </p>
                            <p className="text-[10px] uppercase tracking-[0.24em] text-zinc-500 mt-3 max-w-[240px] leading-relaxed">
                              Luxury Home · Estética Japandi · 140 m²
                            </p>
                            <div
                              className={`mt-6 inline-flex items-center gap-2 px-3 py-1 border text-[9px] uppercase tracking-[0.26em] ${
                                isLight
                                  ? 'border-zinc-300 bg-white text-zinc-600 shadow-sm'
                                  : 'border-white/10 bg-white/[0.02] text-zinc-400'
                              }`}
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-[#D4A359] animate-pulse" />
                              <span>Próximamente</span>
                            </div>
                          </div>
                        ) : hasCoverVideo ? (
                          <video
                            src={project.coverVideo}
                            poster={project.image}
                            autoPlay
                            loop
                            muted
                            playsInline
                            preload="metadata"
                            onError={() =>
                              setFailedCoverVideos((prev) => ({
                                ...prev,
                                [project.id]: true
                              }))
                            }
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out pointer-events-none"
                          />
                        ) : (
                          <>
                            <img
                              src={project.image}
                              alt={project.title}
                              draggable={false}
                              onError={(e) => {
                                setMissingImages((prev) => ({
                                  ...prev,
                                  [project.id]: project.image
                                }));
                                if (
                                  project.fallbackImage &&
                                  e.currentTarget.src !== project.fallbackImage
                                ) {
                                  e.currentTarget.src = project.fallbackImage;
                                }
                              }}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out pointer-events-none"
                            />
                            {missingImages[project.id] && (
                              <div className="absolute inset-x-3 bottom-12 bg-black/90 border border-[#D4A359] px-2.5 py-1.5 text-[10px] font-mono text-white">
                                Ruta esperada en public: {missingImages[project.id]}
                              </div>
                            )}
                          </>
                        )}

                        <div
                          className={`absolute top-0 left-0 px-3.5 py-2 text-[10px] uppercase tracking-[0.24em] font-bold ${
                            isLight
                              ? 'bg-white/95 text-[#004B9B] border-r border-b border-zinc-200 shadow-sm'
                              : 'bg-[#090A0D]/80 backdrop-blur-md border-r border-b border-white/15 text-[#D4A359]'
                          }`}
                        >
                          {project.code}
                        </div>

                        {!project.isPendingDesign && project.gallery && project.gallery.length > 1 && (
                          <div
                            className={`absolute top-0 right-0 px-3 py-2 text-[10px] uppercase tracking-[0.2em] font-bold flex items-center gap-1.5 ${
                              isLight
                                ? 'bg-[#004B9B] text-white'
                                : 'bg-[#090A0D]/80 backdrop-blur-md border-l border-b border-white/15 text-[#7AA2F7]'
                            }`}
                          >
                            {hasCoverVideo && (
                              <Play className="w-3 h-3 text-[#D4A359] fill-[#D4A359]" />
                            )}
                            <span>
                              {project.gallery.length} {isEn ? 'VIEWS' : 'VISTAS'}
                            </span>
                          </div>
                        )}

                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent p-5 flex items-end justify-between">
                          <div>
                            <span className="text-[10px] font-mono text-[#D4A359] block mb-0.5">
                              {String(index + 1).padStart(2, '0')} / {String(filteredProjects.length).padStart(2, '0')}
                            </span>
                            <span className="text-[11px] uppercase tracking-[0.2em] text-zinc-100 font-medium">
                              {project.area}
                            </span>
                          </div>
                          <span className="bg-white/95 group-hover:bg-[#D4A359] text-[#090A0D] p-2.5 shadow-md transition-all duration-300">
                            <ArrowUpRight className="w-4 h-4" />
                          </span>
                        </div>
                      </div>

                      <div className="pt-5">
                        <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.24em] text-[#004B9B] font-bold mb-1.5">
                          <span>{project.category}</span>
                          <span className="text-zinc-500">{project.location}</span>
                        </div>

                        <h3
                          className={`text-2xl sm:text-[1.65rem] font-semibold uppercase tracking-[-0.01em] transition-colors ${
                            isLight
                              ? 'text-[#090A0D] group-hover:text-[#004B9B]'
                              : 'text-white group-hover:text-[#D4A359]'
                          }`}
                          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                        >
                          {project.title}
                        </h3>

                        {project.client && (
                          <p
                            className={`text-[11px] uppercase tracking-[0.18em] mt-1 flex items-center gap-1.5 ${
                              isLight ? 'text-zinc-600' : 'text-zinc-400'
                            }`}
                          >
                            <UserCheck className="w-3.5 h-3.5 text-[#D4A359]" />
                            {isEn ? 'Client:' : 'Cliente:'} {project.client}
                          </p>
                        )}

                        <p
                          className={`text-xs sm:text-sm font-light mt-2.5 leading-relaxed line-clamp-2 ${
                            isLight ? 'text-zinc-600' : 'text-zinc-400'
                          }`}
                        >
                          {project.summary}
                        </p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="max-w-[1440px] mx-auto px-6 sm:px-12 mt-4">
              <div
                className={`h-[2px] w-full overflow-hidden ${
                  isLight ? 'bg-zinc-200' : 'bg-white/10'
                }`}
              >
                <div
                  className="h-full bg-gradient-to-r from-[#004B9B] via-[#7AA2F7] to-[#D4A359] transition-all duration-150"
                  style={{ width: `${Math.max(18, panProgress)}%` }}
                />
              </div>
            </div>
          </div>
        ) : (
          <div className="max-w-[1440px] mx-auto px-6 sm:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div
                className={`lg:col-span-7 divide-y border-t border-b ${
                  isLight ? 'divide-zinc-200 border-zinc-200' : 'divide-white/10 border-white/10'
                }`}
              >
                {filteredProjects.map((project, idx) => {
                  const isHighlighted = hoveredProjectIndex === idx;
                  return (
                    <div
                      key={project.id}
                      onMouseEnter={() => setHoveredProjectIndex(idx)}
                      onClick={() => openProjectModal(project)}
                      className={`py-5 px-4 flex items-center justify-between gap-4 cursor-pointer transition-all ${
                        isHighlighted
                          ? isLight
                            ? 'bg-zinc-50 pl-6 shadow-sm'
                            : 'bg-[#00479B]/22 pl-6'
                          : isLight
                          ? 'hover:bg-zinc-50/70'
                          : 'hover:bg-white/[0.02]'
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.24em]">
                          <span className="text-[#D4A359] font-bold">{project.code}</span>
                          <span className="text-zinc-400">·</span>
                          <span className="text-[#004B9B] font-semibold">{project.category}</span>
                        </div>
                        <h3
                          className={`text-xl sm:text-3xl uppercase tracking-tight transition-colors ${
                            isHighlighted
                              ? isLight
                                ? 'text-[#090A0D] font-bold'
                                : 'text-white font-bold'
                              : isLight
                              ? 'text-zinc-600 font-light'
                              : 'text-slate-300 font-light'
                          }`}
                          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                        >
                          {project.title}
                        </h3>
                      </div>

                      <div className="flex items-center gap-4 shrink-0">
                        <span className="hidden sm:inline text-xs text-zinc-500 font-mono">
                          {project.year}
                        </span>
                        <ArrowUpRight
                          className={`w-5 h-5 transition-transform ${
                            isHighlighted
                              ? 'text-[#004B9B] translate-x-0.5 -translate-y-0.5'
                              : 'text-zinc-400'
                          }`}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              {previewProject && (
                <div
                  onClick={() => openProjectModal(previewProject)}
                  className={`lg:col-span-5 sticky top-28 border cursor-pointer group overflow-hidden ${
                    isLight
                      ? 'bg-white border-zinc-200 shadow-[0_24px_60px_rgba(0,0,0,0.1)]'
                      : 'bg-[#0B0E14] border-white/15'
                  }`}
                >
                  <div className="relative aspect-[4/5] overflow-hidden bg-zinc-100">
                    {previewProject.isPendingDesign ? (
                      <div
                        className={`w-full h-full flex flex-col items-center justify-center p-8 text-center ${
                          isLight ? 'bg-zinc-50' : 'bg-[#050608]'
                        }`}
                      >
                        <span className="text-[10px] uppercase tracking-[0.32em] text-[#D4A359] font-bold mb-2">
                          EN PROCESO DE DISEÑO
                        </span>
                        <p
                          className={`text-3xl font-light uppercase tracking-[0.2em] ${
                            isLight ? 'text-[#090A0D]' : 'text-white'
                          }`}
                          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                        >
                          {previewProject.title}
                        </p>
                        <p className="text-[10px] uppercase tracking-[0.22em] text-zinc-500 mt-2">
                          Luxury Home · Condominio María Luisa Morris
                        </p>
                      </div>
                    ) : previewProject.coverVideo && !failedCoverVideos[previewProject.id] ? (
                      <video
                        src={previewProject.coverVideo}
                        poster={previewProject.image}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    ) : (
                      <img
                        src={previewProject.image}
                        alt={previewProject.title}
                        onError={(e) => {
                          if (
                            previewProject.fallbackImage &&
                            e.currentTarget.src !== previewProject.fallbackImage
                          ) {
                            e.currentTarget.src = previewProject.fallbackImage;
                          }
                        }}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                      <div>
                        <span className="text-[10px] uppercase tracking-[0.24em] text-[#D4A359] font-bold">
                          {previewProject.area}
                        </span>
                        <p className="text-xs text-zinc-200 mt-1 line-clamp-2">
                          {previewProject.system}
                        </p>
                      </div>
                      <span className="bg-[#00479B] text-white text-[10px] uppercase tracking-[0.2em] font-bold px-3.5 py-2 shrink-0">
                        {isEn ? 'Open Sheet' : 'Abrir Ficha'}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </section>

      {/* =====================================================================
          4. SECCIÓN DE SERVICIOS ESPECIALIZADOS (SHOWCASE EDITORIAL EN ZIG-ZAG)
         ===================================================================== */}
      <section
        id="vertical-concretos"
        className={`py-24 sm:py-32 border-b ${
          isLight ? 'bg-zinc-50/70 border-zinc-200/80' : 'bg-[#07090E] border-white/[0.08]'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 sm:px-12">
          <div
            className={`flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 mb-16 sm:mb-24 border-b ${
              isLight ? 'border-zinc-200' : 'border-white/[0.08]'
            }`}
          >
            <ElasticReveal variant="text" className="space-y-3 max-w-3xl">
              <span
                className={`text-[11px] uppercase tracking-[0.28em] font-bold block ${
                  isLight ? 'text-[#004B9B]' : 'text-[#D4A359]'
                }`}
              >
                {isEn
                  ? '02 · Core Practice Areas · Architecture & Field Engineering'
                  : '02 · Líneas de Atención · Arquitectura & Ingeniería de Campo'}
              </span>
              <h2
                className={`text-4xl sm:text-6xl font-light uppercase tracking-[-0.02em] leading-[1.04] ${
                  isLight ? 'text-[#090A0D]' : 'text-white'
                }`}
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {isEn ? (
                  <>
                    SPECIALIZED{' '}
                    <span className={`font-bold ${isLight ? 'text-[#004B9B]' : 'text-[#7AA2F7]'}`}>
                      SERVICES
                    </span>{' '}
                    <span className="font-bold text-[#D4A359]">& SUPERVISION</span>
                  </>
                ) : (
                  <>
                    NUESTROS{' '}
                    <span className={`font-bold ${isLight ? 'text-[#004B9B]' : 'text-[#7AA2F7]'}`}>
                      SERVICIOS
                    </span>{' '}
                    <span className="font-bold text-[#D4A359]">ESPECIALIZADOS</span>
                  </>
                )}
              </h2>
            </ElasticReveal>

            <ElasticReveal variant="text" delay={120}>
              <p
                className={`text-xs sm:text-sm font-light max-w-md leading-relaxed ${
                  isLight ? 'text-zinc-600' : 'text-slate-400'
                }`}
              >
                {isEn
                  ? 'Comprehensive solutions uniting Vertical Estudio and Vertical Concretos: bespoke luxury homes, seismic structural retrofitting, and technical site supervision for residential and industrial builds.'
                  : 'Soluciones integrales que unen Vertical Estudio y Vertical Concretos: viviendas únicas de lujo, reforzamiento estructural sísmico y supervisión técnica de obras residenciales e industriales.'}
              </p>
            </ElasticReveal>
          </div>

          <div className="space-y-20 sm:space-y-28 lg:space-y-32">
            {VERTICAL_CONCRETOS_LINES.map((line, serviceIdx) => {
              const useVideo = line.mediaType === 'video' && !failedServiceVideos[line.code];
              const isReversed = serviceIdx % 2 === 1;
              const windowMediaVariant = isReversed ? 'window-right' : 'window-left';

              return (
                <article
                  key={line.code}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center"
                >
                  {/* VISOR MULTIMEDIA CON APERTURA DE VENTANA LATERAL (IZQUIERDA / DERECHA) */}
                  <ElasticReveal
                    variant={windowMediaVariant}
                    delay={80}
                    className={`lg:col-span-7 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}
                  >
                    <div
                      onClick={() => setSelectedServicePreview(line)}
                      className={`group relative aspect-[16/9] w-full overflow-hidden border cursor-pointer elastic-spring-hover ${
                        isLight
                          ? 'bg-[#050608] border-zinc-200/90 shadow-[0_24px_65px_rgba(15,23,42,0.12)] hover:shadow-[0_32px_75px_rgba(0,75,155,0.2)] hover:border-[#004B9B]'
                          : 'bg-[#050608] border-white/15 shadow-[0_24px_65px_rgba(0,0,0,0.65)] hover:border-[#D4A359]/80'
                      }`}
                    >
                      {useVideo ? (
                        <video
                          src={line.videoSrc}
                          poster={line.posterSrc}
                          autoPlay
                          loop
                          muted
                          playsInline
                          preload="metadata"
                          onError={() =>
                            setFailedServiceVideos((prev) => ({ ...prev, [line.code]: true }))
                          }
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                        />
                      ) : (
                        <img
                          src={line.posterSrc}
                          alt={isEn ? line.titleEn : line.title}
                          onError={(e) => {
                            const stage = Number(e.currentTarget.dataset.fallbackStage || '0');
                            if (stage === 0 && line.fallbackImage) {
                              e.currentTarget.dataset.fallbackStage = '1';
                              e.currentTarget.src = line.fallbackImage;
                            } else if (stage <= 1 && line.secondaryFallback) {
                              e.currentTarget.dataset.fallbackStage = '2';
                              e.currentTarget.src = line.secondaryFallback;
                            } else if (stage <= 2 && line.externalFallback) {
                              e.currentTarget.dataset.fallbackStage = '3';
                              e.currentTarget.src = line.externalFallback;
                            }
                          }}
                          className="w-full h-full object-cover scale-[1.01] group-hover:scale-105 transition-transform duration-1000 ease-out"
                        />
                      )}

                      <div className="absolute inset-0 bg-gradient-to-t from-[#090A0D]/80 via-transparent to-black/15 pointer-events-none" />

                      <div
                        className={`absolute top-0 left-0 px-4 py-2.5 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.22em] font-bold ${
                          isLight
                            ? 'bg-white/95 text-[#004B9B] border-r border-b border-zinc-200'
                            : 'bg-[#090A0D]/85 backdrop-blur-md text-[#D4A359] border-r border-b border-white/15'
                        }`}
                      >
                        {line.code}
                      </div>

                      <div className="absolute top-3.5 right-3.5 bg-[#090A0D]/85 backdrop-blur-md border border-white/20 px-3 py-1.5 flex items-center gap-1.5 text-[9.5px] uppercase tracking-[0.2em] text-white font-bold">
                        {line.mediaType === 'video' ? (
                          <Play className="w-3 h-3 text-[#D4A359] fill-[#D4A359]" />
                        ) : (
                          <Layers className="w-3 h-3 text-[#D4A359]" />
                        )}
                        <span>{isEn ? line.badgeEn : line.badge}</span>
                      </div>

                      <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between gap-3">
                        <span className="text-[11px] font-mono text-[#D4A359] font-bold tracking-widest">
                          0{serviceIdx + 1} / 0{VERTICAL_CONCRETOS_LINES.length}
                        </span>
                        <span className="inline-flex items-center gap-2 bg-white/95 group-hover:bg-[#D4A359] text-[#090A0D] px-3.5 py-2 text-[10px] uppercase tracking-[0.18em] font-bold shadow-lg transition-colors">
                          <Maximize2 className="w-3.5 h-3.5" />
                          <span>{isEn ? 'Expand' : 'Ampliar'}</span>
                        </span>
                      </div>
                    </div>
                  </ElasticReveal>

                  {/* DESCRIPCIÓN Y ALCANCE TÉCNICO CON APERTURA DE VENTANA DESDE ABAJO */}
                  <div
                    className={`lg:col-span-5 space-y-5 ${
                      isReversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <ElasticReveal variant="window-bottom" delay={180}>
                      <div className="flex items-center gap-3 mb-2">
                        <span
                          className="text-3xl sm:text-4xl font-bold text-[#D4A359] leading-none"
                          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                        >
                          0{serviceIdx + 1}
                        </span>
                        <span className="h-[1px] w-10 bg-[#D4A359]/60" />
                        <span
                          className={`text-[10px] sm:text-[11px] uppercase tracking-[0.22em] font-bold ${
                            isLight ? 'text-[#004B9B]' : 'text-[#7AA2F7]'
                          }`}
                        >
                          {isEn ? line.subtitleEn : line.subtitle}
                        </span>
                      </div>

                      <h3
                        className={`text-2xl sm:text-4xl font-semibold uppercase tracking-tight leading-[1.1] ${
                          isLight ? 'text-[#090A0D]' : 'text-white'
                        }`}
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        {isEn ? line.titleEn : line.title}
                      </h3>
                    </ElasticReveal>

                    <ElasticReveal variant="window-bottom" delay={280}>
                      <p
                        className={`text-sm sm:text-base font-light leading-relaxed ${
                          isLight ? 'text-zinc-600' : 'text-slate-300'
                        }`}
                      >
                        {isEn ? line.descriptionEn : line.description}
                      </p>
                    </ElasticReveal>

                    <ElasticReveal variant="window-bottom" delay={380}>
                      <ul
                        className={`space-y-2.5 pt-2 border-t ${
                          isLight ? 'border-zinc-200/80' : 'border-white/10'
                        }`}
                      >
                        {(isEn ? line.benefitsEn : line.benefits).map((benefit, bIdx) => (
                          <li
                            key={bIdx}
                            className={`flex items-start gap-2.5 text-xs sm:text-sm leading-snug ${
                              isLight ? 'text-zinc-700' : 'text-slate-300'
                            }`}
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#D4A359] shrink-0 mt-0.5" />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </ElasticReveal>

                    <ElasticReveal variant="window-bottom" delay={480} className="pt-2 flex flex-wrap gap-3">
                      <a
                        href={`${STUDIO_CONFIG.contact.whatsappBase}?text=Hola%20VERTICAL%20ESTUDIO,%20solicito%20informaci%C3%B3n%20t%C3%A9cnica%20sobre:%20${encodeURIComponent(
                          line.whatsappTopic
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2.5 bg-[#00479B] hover:bg-[#D4A359] text-white hover:text-[#090A0D] text-[11px] uppercase tracking-[0.2em] font-bold px-6 py-4 shadow-md elastic-btn-spring"
                      >
                        <span>{isEn ? 'Request Technical Quote' : 'Solicitar Servicio'}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>

                      <button
                        type="button"
                        onClick={() => setSelectedServicePreview(line)}
                        className={`inline-flex items-center justify-center gap-2 border text-[11px] uppercase tracking-[0.18em] font-bold px-5 py-4 transition-colors cursor-pointer ${
                          isLight
                            ? 'bg-white hover:bg-zinc-100 border-zinc-300 text-[#090A0D]'
                            : 'bg-white/5 hover:bg-white/10 border-white/15 text-white'
                        }`}
                      >
                        <Maximize2 className="w-3.5 h-3.5 text-[#D4A359]" />
                        <span>{isEn ? 'Fullscreen Viewer' : 'Ver en Pantalla Completa'}</span>
                      </button>
                    </ElasticReveal>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. CLIENTES CORPORATIVOS & MÉTRICAS DE TRAYECTORIA (+1045 PROYECTOS)
         ===================================================================== */}
      <section
        id="clientes-metricas"
        ref={metricsRef}
        className={`py-24 sm:py-32 border-b ${
          isLight ? 'bg-white border-zinc-200/80' : 'bg-[#090A0D] border-white/[0.08]'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 sm:px-12">
          <div
            className={`flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 mb-14 border-b ${
              isLight ? 'border-zinc-200' : 'border-white/[0.08]'
            }`}
          >
            <ElasticReveal variant="text">
              <span className="text-[11px] uppercase tracking-[0.28em] text-[#004B9B] font-bold block mb-3">
                {isEn
                  ? '03 · Corporate Backing & Track Record'
                  : '03 · Respaldo Corporativo & Trayectoria'}
              </span>
              <h2
                className={`text-4xl sm:text-6xl font-light uppercase tracking-[-0.02em] ${
                  isLight ? 'text-[#090A0D]' : 'text-white'
                }`}
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {isEn ? (
                  <>
                    Clients & <span className="font-bold text-[#D4A359]">Metrics</span>
                  </>
                ) : (
                  <>
                    Clientes & <span className="font-bold text-[#D4A359]">Métricas</span>
                  </>
                )}
              </h2>
            </ElasticReveal>
            <ElasticReveal variant="text" delay={120}>
              <p
                className={`text-xs sm:text-sm font-light max-w-md leading-relaxed ${
                  isLight ? 'text-zinc-600' : 'text-slate-400'
                }`}
              >
                {isEn
                  ? 'Proven track record supporting real estate developers, industrial companies, and private families across Tacna, Southern Peru, Lima, and international BIM markets.'
                  : 'Trayectoria comprobada respaldando a inmobiliarias, empresas industriales y familias en Tacna, sur del Perú, Lima y el mercado internacional BIM.'}
              </p>
            </ElasticReveal>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {STUDIO_METRICS.map((metric, idx) => (
              <ElasticReveal
                key={idx}
                delay={idx * 90}
                className={`p-7 border elastic-spring-hover ${
                  isLight
                    ? 'bg-zinc-50/80 border-zinc-200 shadow-[0_12px_35px_rgba(15,23,42,0.05)]'
                    : 'bg-[#0D1017] border-white/10'
                }`}
              >
                <div
                  className={`text-3xl sm:text-5xl font-bold tracking-tight mb-2 ${
                    idx === 0
                      ? 'text-[#004B9B]'
                      : idx === 1
                      ? 'text-[#D4A359]'
                      : isLight
                      ? 'text-[#090A0D]'
                      : 'text-white'
                  }`}
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  <AnimatedMetricCounter
                    target={metric.target}
                    prefix={metric.prefix}
                    suffix={isEn && metric.suffixEn ? metric.suffixEn : metric.suffix}
                    start={metricsVisible}
                  />
                </div>
                <p
                  className={`text-xs uppercase tracking-[0.2em] font-bold mb-1.5 ${
                    isLight ? 'text-[#090A0D]' : 'text-white'
                  }`}
                >
                  {isEn ? metric.labelEn : metric.label}
                </p>
                <p
                  className={`text-xs font-light leading-relaxed ${
                    isLight ? 'text-zinc-600' : 'text-slate-400'
                  }`}
                >
                  {isEn ? metric.detailEn : metric.detail}
                </p>
              </ElasticReveal>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 flex flex-col gap-2.5">
              {CORPORATE_CLIENTS.map((client, idx) => {
                const isSelected = activeCorporateClientIndex === idx;
                return (
                  <button
                    key={client.id}
                    type="button"
                    onClick={() => setActiveCorporateClientIndex(idx)}
                    className={`w-full text-left p-5 border transition-all flex items-center justify-between gap-4 cursor-pointer ${
                      isSelected
                        ? isLight
                          ? 'bg-[#004B9B] text-white border-[#004B9B] shadow-lg'
                          : 'bg-[#162C4E] text-white border-[#7AA2F7]/60'
                        : isLight
                        ? 'bg-white hover:bg-zinc-50 text-[#090A0D] border-zinc-200'
                        : 'bg-[#0D1017] hover:bg-white/[0.03] text-slate-300 border-white/10'
                    }`}
                  >
                    <div>
                      <span
                        className={`text-[10px] font-mono uppercase tracking-[0.24em] block mb-1 ${
                          isSelected ? 'text-[#D4A359] font-bold' : 'text-zinc-500'
                        }`}
                      >
                        {client.code} · {client.location}
                      </span>
                      <span
                        className="text-base sm:text-lg font-semibold uppercase tracking-tight block"
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        {client.name}
                      </span>
                    </div>
                    <ArrowRight
                      className={`w-4 h-4 shrink-0 transition-transform ${
                        isSelected ? 'text-[#D4A359] translate-x-1' : 'text-zinc-400'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {CORPORATE_CLIENTS[activeCorporateClientIndex] && (() => {
              const activeClient = CORPORATE_CLIENTS[activeCorporateClientIndex];
              return (
                <div
                  className={`lg:col-span-7 border p-8 sm:p-10 flex flex-col justify-between ${
                    isLight
                      ? 'bg-white border-zinc-200 shadow-[0_24px_60px_rgba(15,23,42,0.08)]'
                      : 'bg-[#0B0E14] border-white/15'
                  }`}
                >
                  <div className="space-y-6">
                    <div
                      className={`flex flex-wrap items-center justify-between gap-4 pb-6 border-b ${
                        isLight ? 'border-zinc-200/80' : 'border-white/10'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        {activeClient.customVectorLogo && !missingClientLogos[activeClient.id] ? (
                          <div className="w-16 h-16 bg-white border border-zinc-200 p-1.5 flex items-center justify-center shrink-0">
                            {activeClient.logoImage ? (
                              <img
                                src={activeClient.logoImage}
                                alt={activeClient.name}
                                onError={() =>
                                  setMissingClientLogos((prev) => ({
                                    ...prev,
                                    [activeClient.id]: true
                                  }))
                                }
                                className="w-full h-full object-contain"
                              />
                            ) : (
                              <BellaVistaLogo className="w-12 h-12" />
                            )}
                          </div>
                        ) : activeClient.customVectorLogo ? (
                          <div className="w-16 h-16 bg-white border border-zinc-200 p-1.5 flex items-center justify-center shrink-0">
                            <BellaVistaLogo className="w-12 h-12" />
                          </div>
                        ) : (
                          <div
                            className="w-16 h-16 flex items-center justify-center font-bold text-lg tracking-widest border shrink-0"
                            style={{
                              borderColor: activeClient.accent,
                              color: activeClient.accent,
                              fontFamily: "'Space Grotesk', sans-serif"
                            }}
                          >
                            {activeClient.monogram}
                          </div>
                        )}

                        <div>
                          <span className="text-[10px] uppercase tracking-[0.24em] text-[#004B9B] font-bold block">
                            {activeClient.sector}
                          </span>
                          <h3
                            className={`text-2xl sm:text-3xl font-bold uppercase tracking-tight ${
                              isLight ? 'text-[#090A0D]' : 'text-white'
                            }`}
                            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                          >
                            {activeClient.name}
                          </h3>
                        </div>
                      </div>

                      <span className="text-[10px] font-mono uppercase tracking-[0.22em] px-3 py-1.5 border border-[#D4A359]/50 text-[#D4A359] font-bold">
                        {activeClient.code}
                      </span>
                    </div>

                    <div className="space-y-3">
                      <span className="text-[10px] uppercase tracking-[0.22em] text-zinc-500 font-bold block">
                        {isEn ? 'Reference Project / Division' : 'Proyecto / División de Referencia'}
                      </span>
                      <p
                        className={`text-base sm:text-lg font-medium ${
                          isLight ? 'text-[#004B9B]' : 'text-[#7AA2F7]'
                        }`}
                      >
                        {activeClient.projectRef}
                      </p>
                      <p
                        className={`text-sm font-light leading-relaxed ${
                          isLight ? 'text-zinc-600' : 'text-slate-300'
                        }`}
                      >
                        {activeClient.summary}
                      </p>
                    </div>
                  </div>

                  <div
                    className={`pt-8 mt-8 border-t flex flex-wrap items-center justify-between gap-4 ${
                      isLight ? 'border-zinc-200/80' : 'border-white/10'
                    }`}
                  >
                    <span className="text-xs font-mono text-zinc-500 flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-[#D4A359]" />
                      {activeClient.location}
                    </span>

                    <button
                      type="button"
                      onClick={() => scrollToSection('proyectos')}
                      className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-bold text-[#004B9B] hover:text-[#D4A359] transition-colors cursor-pointer"
                    >
                      <span>{isEn ? 'Explore Portfolio Works' : 'Explorar Obras en Portafolio'}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. METODOLOGÍA DE TRABAJO (4 PILARES BIM, UE, IA & CONSTRUCCIÓN)
         ===================================================================== */}
      <section
        id="metodologia"
        className={`py-24 sm:py-32 border-b ${
          isLight ? 'bg-zinc-50/60 border-zinc-200/80' : 'bg-[#07090E] border-white/[0.08]'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 sm:px-12">
          <div
            className={`flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 mb-14 border-b ${
              isLight ? 'border-zinc-200' : 'border-white/[0.08]'
            }`}
          >
            <ElasticReveal variant="text">
              <span className="text-[11px] uppercase tracking-[0.28em] text-[#004B9B] font-bold block mb-3">
                {isEn
                  ? '04 · Integrated Workflow · Design to Site'
                  : '04 · Flujo Integral · Del Diseño a la Obra'}
              </span>
              <h2
                className={`text-4xl sm:text-6xl font-light uppercase tracking-[-0.02em] ${
                  isLight ? 'text-[#090A0D]' : 'text-white'
                }`}
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {isEn ? (
                  <>
                    Disciplines & <span className="font-bold text-[#D4A359]">Methodology</span>
                  </>
                ) : (
                  <>
                    Disciplinas & <span className="font-bold text-[#D4A359]">Metodología</span>
                  </>
                )}
              </h2>
            </ElasticReveal>

            <ElasticReveal variant="text" delay={120}>
              <p
                className={`text-xs sm:text-sm font-light max-w-md leading-relaxed ${
                  isLight ? 'text-zinc-600' : 'text-slate-400'
                }`}
              >
                {isEn
                  ? 'Every project is digitally built and clash-checked in BIM before breaking ground, ensuring budget certainty, structural safety, and visual precision.'
                  : 'Cada proyecto se construye digitalmente y se compatibiliza en BIM antes de iniciar obra, garantizando control presupuestal, seguridad sísmica y precisión visual.'}
              </p>
            </ElasticReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {(isEn ? METHODOLOGY_PILLARS_EN : METHODOLOGY_PILLARS).map((pillar, idx) => {
              const IconComponent = pillar.icon;
              return (
                <ElasticReveal
                  key={pillar.number}
                  delay={idx * 95}
                  className={`p-7 border flex flex-col justify-between elastic-spring-hover ${
                    isLight
                      ? 'bg-white border-zinc-200 shadow-[0_18px_45px_rgba(15,23,42,0.06)] hover:border-[#004B9B]'
                      : 'bg-[#0B0E14] border-white/10 hover:border-[#D4A359]/60'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span
                        className="text-3xl font-bold text-[#D4A359]"
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        {pillar.number}
                      </span>
                      <div
                        className={`p-3 border ${
                          isLight
                            ? 'bg-zinc-50 border-zinc-200 text-[#004B9B]'
                            : 'bg-[#121722] border-white/10 text-[#7AA2F7]'
                        }`}
                      >
                        <IconComponent className="w-5 h-5" />
                      </div>
                    </div>

                    <h3
                      className={`text-xl font-semibold uppercase tracking-tight mb-2 ${
                        isLight ? 'text-[#090A0D]' : 'text-white'
                      }`}
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      {pillar.title}
                    </h3>

                    <p className="text-[10px] uppercase tracking-[0.18em] text-[#004B9B] font-bold mb-4">
                      {pillar.subtitle}
                    </p>

                    <p
                      className={`text-xs sm:text-sm font-light leading-relaxed ${
                        isLight ? 'text-zinc-600' : 'text-slate-400'
                      }`}
                    >
                      {pillar.description}
                    </p>
                  </div>

                  <div
                    className={`pt-6 mt-6 border-t flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-zinc-500 ${
                      isLight ? 'border-zinc-200/70' : 'border-white/10'
                    }`}
                  >
                    <span>VERTICAL BIM</span>
                    <span className="text-[#D4A359]">ISO 19650</span>
                  </div>
                </ElasticReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          7. QUIÉNES SOMOS & DIRECCIÓN TÉCNICA (ARQ. ALBERTO AGUILAR CHANINI)
         ===================================================================== */}
      <section
        id="quienes-somos"
        className={`py-24 sm:py-32 border-b ${
          isLight ? 'bg-white border-zinc-200/80' : 'bg-[#090A0D] border-white/[0.08]'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 sm:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <ElasticReveal
                variant="block"
                className={`relative border overflow-hidden ${
                  isLight
                    ? 'bg-zinc-100 border-zinc-200 shadow-[0_24px_60px_rgba(15,23,42,0.12)]'
                    : 'bg-[#0D1017] border-white/15'
                }`}
              >
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src={STUDIO_CONFIG.director.photo}
                    alt={STUDIO_CONFIG.director.name}
                    onError={(e) => {
                      if (
                        STUDIO_CONFIG.director.fallbackPhoto &&
                        e.currentTarget.src !== STUDIO_CONFIG.director.fallbackPhoto
                      ) {
                        e.currentTarget.src = STUDIO_CONFIG.director.fallbackPhoto;
                      }
                    }}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="bg-[#090A0D] text-white p-6 border-t border-white/15">
                  <span className="text-[10px] uppercase tracking-[0.26em] text-[#D4A359] font-bold block">
                    {STUDIO_CONFIG.director.cap} · AUTODESK BIM CERTIFIED
                  </span>
                  <h3
                    className="text-xl sm:text-2xl font-bold uppercase tracking-tight mt-1"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {STUDIO_CONFIG.director.name}
                  </h3>
                  <p className="text-xs text-zinc-300 mt-1">{STUDIO_CONFIG.director.role}</p>
                </div>
              </ElasticReveal>
            </div>

            <div className="lg:col-span-7 space-y-8">
              <ElasticReveal variant="text">
                <span className="text-[11px] uppercase tracking-[0.28em] text-[#004B9B] font-bold block mb-3">
                  {isEn ? '05 · About the Studio & Leadership' : '05 · Quiénes Somos & Dirección'}
                </span>
                <h2
                  className={`text-4xl sm:text-6xl font-light uppercase tracking-[-0.02em] leading-[1.06] ${
                    isLight ? 'text-[#090A0D]' : 'text-white'
                  }`}
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {isEn ? (
                    <>
                      INTERNATIONAL VISION,{' '}
                      <span className="font-bold text-[#D4A359]">ON-SITE PRECISION.</span>
                    </>
                  ) : (
                    <>
                      VISIÓN INTERNACIONAL,{' '}
                      <span className="font-bold text-[#D4A359]">PRECISIÓN EN OBRA.</span>
                    </>
                  )}
                </h2>
              </ElasticReveal>

              <ElasticReveal variant="text" delay={110}>
                <p
                  className={`text-sm sm:text-base font-light leading-relaxed ${
                    isLight ? 'text-zinc-600' : 'text-slate-300'
                  }`}
                >
                  {STUDIO_CONFIG.director.bio}
                </p>
              </ElasticReveal>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {STUDIO_CONFIG.director.highlights.map((item, idx) => (
                  <div
                    key={idx}
                    className={`p-4 border flex items-start gap-3 ${
                      isLight
                        ? 'bg-zinc-50 border-zinc-200 text-zinc-800'
                        : 'bg-[#0D1017] border-white/10 text-slate-200'
                    }`}
                  >
                    <Award className="w-5 h-5 text-[#D4A359] shrink-0 mt-0.5" />
                    <span className="text-xs leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <span className="text-[10px] uppercase tracking-[0.24em] text-zinc-500 font-bold block mb-3">
                  {isEn ? 'Official Channels & Technical Reels' : 'Canales Oficiales & Cápsulas Técnicas'}
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                  {STUDIO_CONFIG.socials.map((soc) => (
                    <a
                      key={soc.name}
                      href={soc.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`p-3 border transition-all group ${
                        isLight
                          ? 'bg-white hover:bg-[#004B9B] border-zinc-200 text-[#090A0D] hover:text-white shadow-sm'
                          : 'bg-[#0D1017] hover:bg-[#162C4E] border-white/10 text-white'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-bold uppercase tracking-wider">
                          {soc.name}
                        </span>
                        <ExternalLink className="w-3 h-3 text-[#D4A359] group-hover:text-white" />
                      </div>
                      <span className="text-[10px] text-zinc-500 group-hover:text-zinc-200 block truncate">
                        {soc.handle}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          8. CONTACTO DIRECTO & COTIZADOR INTERACTIVO WHATSAPP
         ===================================================================== */}
      <section
        id="contacto"
        className={`py-24 sm:py-32 ${isLight ? 'bg-zinc-50/80' : 'bg-[#06080C]'}`}
      >
        <div className="max-w-[1440px] mx-auto px-6 sm:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 space-y-8">
              <ElasticReveal variant="text">
                <span className="text-[11px] uppercase tracking-[0.28em] text-[#004B9B] font-bold block mb-3">
                  {isEn ? '06 · Direct Contact & Consultation' : '06 · Contacto Directo & Evaluación'}
                </span>
                <h2
                  className={`text-4xl sm:text-5xl font-light uppercase tracking-[-0.02em] leading-[1.08] ${
                    isLight ? 'text-[#090A0D]' : 'text-white'
                  }`}
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {isEn ? (
                    <>
                      START YOUR <span className="font-bold text-[#D4A359]">PROJECT</span>
                    </>
                  ) : (
                    <>
                      INICIA TU <span className="font-bold text-[#D4A359]">PROYECTO</span>
                    </>
                  )}
                </h2>
                <p
                  className={`text-xs sm:text-sm font-light mt-4 leading-relaxed ${
                    isLight ? 'text-zinc-600' : 'text-slate-400'
                  }`}
                >
                  {isEn
                    ? 'Configure your project scope and estimated area to receive a direct technical assessment via WhatsApp from Arq. Alberto Aguilar.'
                    : 'Configura el alcance y metraje estimado de tu proyecto para recibir una evaluación técnica directa por WhatsApp con el Arq. Alberto Aguilar.'}
                </p>
              </ElasticReveal>

              <div className="space-y-4">
                <a
                  href={STUDIO_CONFIG.contact.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={isEn ? 'Open location in Google Maps' : 'Abrir ubicación en Google Maps'}
                  className={`p-5 border flex items-start justify-between gap-4 transition-colors group ${
                    isLight
                      ? 'bg-white hover:border-[#004B9B] border-zinc-200 shadow-sm'
                      : 'bg-[#0B0E14] hover:border-[#D4A359] border-white/10'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <MapPin className="w-5 h-5 text-[#D4A359] shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.22em] text-zinc-500 font-bold block">
                        {isEn ? 'Headquarters Studio' : 'Oficina Principal'}
                      </span>
                      <p
                        className={`text-sm font-medium mt-0.5 group-hover:text-[#004B9B] transition-colors ${
                          isLight ? 'text-[#090A0D]' : 'text-white'
                        }`}
                      >
                        {STUDIO_CONFIG.contact.address}
                      </p>
                      <span className="text-[10px] uppercase tracking-[0.18em] text-[#004B9B] font-bold mt-1.5 inline-flex items-center gap-1">
                        {isEn ? 'Open in Google Maps' : 'Ver ubicación en Google Maps'}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-[#004B9B] shrink-0 mt-0.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <a
                  href={`tel:+${STUDIO_CONFIG.contact.phoneRaw}`}
                  className={`p-5 border flex items-start justify-between gap-4 transition-colors group ${
                    isLight
                      ? 'bg-white hover:border-[#004B9B] border-zinc-200 shadow-sm'
                      : 'bg-[#0B0E14] hover:border-[#D4A359] border-white/10'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <MessageCircle className="w-5 h-5 text-[#D4A359] shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.22em] text-zinc-500 font-bold block">
                        {isEn ? 'Direct Phone & WhatsApp' : 'Teléfono Directo & WhatsApp'}
                      </span>
                      <p
                        className={`text-sm font-bold mt-0.5 group-hover:text-[#004B9B] transition-colors ${
                          isLight ? 'text-[#090A0D]' : 'text-white'
                        }`}
                      >
                        {STUDIO_CONFIG.contact.phoneDisplay}
                      </p>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#D4A359] font-bold">
                    PE · BR · ES · MX
                  </span>
                </a>

                <a
                  href={`mailto:${STUDIO_CONFIG.contact.email}`}
                  className={`p-5 border flex items-start gap-4 transition-colors ${
                    isLight
                      ? 'bg-white hover:border-[#004B9B] border-zinc-200 shadow-sm'
                      : 'bg-[#0B0E14] hover:border-[#D4A359] border-white/10'
                  }`}
                >
                  <Mail className="w-5 h-5 text-[#D4A359] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.22em] text-zinc-500 font-bold block">
                      {isEn ? 'Corporate Email' : 'Correo Corporativo'}
                    </span>
                    <p
                      className={`text-sm font-medium mt-0.5 ${
                        isLight ? 'text-[#090A0D]' : 'text-white'
                      }`}
                    >
                      {STUDIO_CONFIG.contact.email}
                    </p>
                  </div>
                </a>

                {/* TARJETA CORPORATIVA OFICIAL (IDENTIDAD VERTICAL ESTUDIO) */}
                <div
                  className={`p-6 border relative overflow-hidden ${
                    isLight
                      ? 'bg-white border-zinc-200 shadow-[0_18px_45px_rgba(15,23,42,0.07)]'
                      : 'bg-[#0B0E14] border-white/15'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 pb-4 mb-4 border-b border-zinc-200/80 dark:border-white/10">
                    <div className="flex items-center gap-3">
                      <VerticalBrandMark className="w-10 h-10 shrink-0" />
                      <div>
                        <p
                          className={`text-sm font-bold uppercase tracking-[0.18em] ${
                            isLight ? 'text-[#090A0D]' : 'text-white'
                          }`}
                          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                        >
                          <span className="text-[#004B9B]">VER</span>TICAL{' '}
                          <span className="font-light">ESTUDIO</span>
                        </p>
                        <span className="text-[9px] uppercase tracking-[0.2em] text-zinc-500 block">
                          Architects | Engineers · PE · BR · ES · MX
                        </span>
                      </div>
                    </div>
                    <span className="text-[9px] font-mono uppercase tracking-widest px-2.5 py-1 bg-[#FFB000]/15 text-[#004B9B] font-bold">
                      {isEn ? 'OFFICIAL CARD' : 'TARJETA OFICIAL'}
                    </span>
                  </div>

                  <ul className="space-y-2.5">
                    {BUSINESS_CARD_SERVICES.map((srv) => (
                      <li key={srv.code} className="flex items-start gap-2.5 text-xs">
                        <span className="font-mono text-[10px] font-bold text-[#004B9B] mt-0.5">
                          {srv.code}.
                        </span>
                        <div>
                          <span
                            className={`font-semibold block ${
                              isLight ? 'text-[#090A0D]' : 'text-white'
                            }`}
                          >
                            {isEn ? srv.titleEn : srv.title}
                          </span>
                          <span className="text-[11px] text-zinc-500 block leading-snug">
                            {isEn ? srv.detailEn : srv.detail}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ElasticReveal variant="block" delay={100}>
                <form
                  onSubmit={handleWhatsAppSubmit}
                  className={`p-6 sm:p-10 border space-y-6 ${
                    isLight
                      ? 'bg-white border-zinc-200 shadow-[0_24px_60px_rgba(15,23,42,0.08)]'
                      : 'bg-[#0B0E14] border-white/15'
                  }`}
                >
                  <div
                    className={`flex items-center justify-between border-b pb-4 ${
                      isLight ? 'border-zinc-200/80' : 'border-white/10'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <Calculator className="w-4 h-4 text-[#004B9B]" />
                      <span className="text-[11px] uppercase tracking-[0.22em] font-bold">
                        {isEn ? 'Interactive Project Configurator' : 'Cotizador Técnico Interactivo'}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#D4A359] font-bold">
                      PE · BR · ES · MX · USA
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-bold mb-2">
                        {isEn ? 'Full Name / Company *' : 'Nombre Completo / Empresa *'}
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder={
                          isEn ? 'e.g. Bella Vista Real Estate' : 'Ej. Familia Ventura / Inmobiliaria'
                        }
                        className={`w-full border px-4 py-3 text-xs outline-none transition-colors ${
                          isLight
                            ? 'bg-zinc-50 border-zinc-300 focus:border-[#004B9B] text-[#090A0D]'
                            : 'bg-[#11151F] border-white/15 focus:border-[#D4A359] text-white'
                        }`}
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-bold mb-2">
                        {isEn ? 'City / Country' : 'Ciudad / Ubicación del Predio'}
                      </label>
                      <input
                        type="text"
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        placeholder={isEn ? 'Tacna, Lima, Spain, USA...' : 'Tacna, Moquegua, Lima, Brasil...'}
                        className={`w-full border px-4 py-3 text-xs outline-none transition-colors ${
                          isLight
                            ? 'bg-zinc-50 border-zinc-300 focus:border-[#004B9B] text-[#090A0D]'
                            : 'bg-[#11151F] border-white/15 focus:border-[#D4A359] text-white'
                        }`}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-bold mb-2">
                        {isEn ? 'Project Typology' : 'Tipología de Proyecto'}
                      </label>
                      <select
                        value={formData.projectType}
                        onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                        className={`w-full border px-4 py-3 text-xs outline-none transition-colors ${
                          isLight
                            ? 'bg-zinc-50 border-zinc-300 focus:border-[#004B9B] text-[#090A0D]'
                            : 'bg-[#11151F] border-white/15 focus:border-[#D4A359] text-white'
                        }`}
                      >
                        {typologyOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-bold mb-2">
                        {isEn ? 'Required Scope' : 'Alcance Requerido'}
                      </label>
                      <select
                        value={formData.scope}
                        onChange={(e) => setFormData({ ...formData, scope: e.target.value })}
                        className={`w-full border px-4 py-3 text-xs outline-none transition-colors ${
                          isLight
                            ? 'bg-zinc-50 border-zinc-300 focus:border-[#004B9B] text-[#090A0D]'
                            : 'bg-[#11151F] border-white/15 focus:border-[#D4A359] text-white'
                        }`}
                      >
                        {scopeOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-bold">
                        {isEn ? 'Estimated Built Area' : 'Área Estimada a Intervenir'}
                      </label>
                      <span className="text-sm font-mono font-bold text-[#004B9B]">
                        {formData.areaM2} m²
                      </span>
                    </div>
                    <input
                      type="range"
                      min="25"
                      max="2500"
                      step="5"
                      value={formData.areaM2}
                      onChange={(e) =>
                        setFormData({ ...formData, areaM2: Number(e.target.value) })
                      }
                      className="w-full accent-[#004B9B] cursor-pointer"
                    />
                    <div className="flex justify-between text-[10px] font-mono text-zinc-400 mt-1">
                      <span>25 m²</span>
                      <span>500 m²</span>
                      <span>1,500 m²</span>
                      <span>2,500 m²</span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-bold mb-2">
                      {isEn
                        ? 'Project Brief / Technical Requirements'
                        : 'Detalle o Requerimientos del Proyecto'}
                    </label>
                    <textarea
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder={
                        isEn
                          ? 'Tell us about your lot dimensions, number of levels, or structural requirements...'
                          : 'Cuéntanos medidas del terreno, número de pisos o requerimientos estructurales...'
                      }
                      className={`w-full border px-4 py-3 text-xs outline-none transition-colors ${
                        isLight
                          ? 'bg-zinc-50 border-zinc-300 focus:border-[#004B9B] text-[#090A0D]'
                          : 'bg-[#11151F] border-white/15 focus:border-[#D4A359] text-white'
                      }`}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#00479B] hover:bg-[#D4A359] text-white hover:text-[#090A0D] text-xs uppercase tracking-[0.22em] font-bold py-4 px-6 flex items-center justify-center gap-3 shadow-lg elastic-btn-spring cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>
                      {formSent
                        ? isEn
                          ? 'Opening WhatsApp Consultation...'
                          : 'Abriendo Cotización en WhatsApp...'
                        : isEn
                        ? 'Send Quote Request via WhatsApp'
                        : 'Enviar Solicitud de Cotización por WhatsApp'}
                    </span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </form>
              </ElasticReveal>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          9. FOOTER INSTITUCIONAL
         ===================================================================== */}
      <footer className="bg-[#090A0D] text-white border-t border-white/10 py-14">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="flex items-center gap-4">
            <VerticalBrandMark className="w-10 h-10 shrink-0" />
            <div>
              <p
                className="text-base font-bold uppercase tracking-[0.22em]"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                VERTICAL <span className="font-light text-zinc-400">ESTUDIO</span>
              </p>
              <p className="text-[10px] uppercase tracking-[0.22em] text-zinc-400 mt-1">
                Vertical Estudio · Vertical Concretos · CAP N° 25735
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-[11px] uppercase tracking-[0.2em] text-zinc-400">
            <span className="flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-[#D4A359]" />
              PE · BR · ES · MX · USA
            </span>
            <span>© {new Date().getFullYear()} Vertical Estudio</span>
          </div>
        </div>
      </footer>

      {/* =====================================================================
          10. MODAL DE DETALLE DE SERVICIO ESPECIALIZADO
         ===================================================================== */}
      {selectedServicePreview && (
        <div
          className="fixed inset-0 z-50 bg-black/92 backdrop-blur-md flex items-center justify-center p-2 sm:p-6 overflow-y-auto"
          onClick={() => setSelectedServicePreview(null)}
        >
          <div
            className="bg-[#090C12] text-white max-w-4xl w-full border border-white/20 shadow-2xl overflow-hidden my-auto animate-elastic-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] bg-black border-b border-white/10">
              {selectedServicePreview.mediaType === 'video' &&
              !failedServiceVideos[selectedServicePreview.code] ? (
                <video
                  src={selectedServicePreview.videoSrc}
                  poster={selectedServicePreview.posterSrc}
                  controls
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />
              ) : (
                <img
                  src={selectedServicePreview.posterSrc}
                  alt={isEn ? selectedServicePreview.titleEn : selectedServicePreview.title}
                  onError={(e) => {
                    const stage = Number(e.currentTarget.dataset.fallbackStage || '0');
                    if (stage === 0 && selectedServicePreview.fallbackImage) {
                      e.currentTarget.dataset.fallbackStage = '1';
                      e.currentTarget.src = selectedServicePreview.fallbackImage;
                    } else if (stage <= 1 && selectedServicePreview.secondaryFallback) {
                      e.currentTarget.dataset.fallbackStage = '2';
                      e.currentTarget.src = selectedServicePreview.secondaryFallback;
                    } else if (stage <= 2 && selectedServicePreview.externalFallback) {
                      e.currentTarget.dataset.fallbackStage = '3';
                      e.currentTarget.src = selectedServicePreview.externalFallback;
                    }
                  }}
                  className="w-full h-full object-cover"
                />
              )}

              <button
                type="button"
                onClick={() => setSelectedServicePreview(null)}
                aria-label={isEn ? 'Close service modal' : 'Cerrar detalle de servicio'}
                className="absolute top-4 right-4 p-2.5 bg-black/75 hover:bg-[#D4A359] text-white hover:text-[#090A0D] border border-white/15 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-[0.24em] text-[#D4A359] font-bold block">
                  {selectedServicePreview.code} ·{' '}
                  {isEn ? selectedServicePreview.badgeEn : selectedServicePreview.badge}
                </span>
                <h3
                  className="text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white mt-1"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {isEn ? selectedServicePreview.titleEn : selectedServicePreview.title}
                </h3>
                <p className="text-xs uppercase tracking-[0.18em] text-[#7AA2F7] font-semibold mt-1">
                  {isEn ? selectedServicePreview.subtitleEn : selectedServicePreview.subtitle}
                </p>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                {isEn
                  ? selectedServicePreview.descriptionEn
                  : selectedServicePreview.description}
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {(isEn ? selectedServicePreview.benefitsEn : selectedServicePreview.benefits).map(
                  (benefit, idx) => (
                    <li
                      key={idx}
                      className="p-3.5 bg-white/[0.03] border border-white/10 flex items-start gap-2.5 text-xs text-slate-200 leading-snug"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#D4A359] shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </li>
                  )
                )}
              </ul>

              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => handleSelectServiceForQuote(selectedServicePreview)}
                  className="bg-white/10 hover:bg-white/20 text-white text-[11px] uppercase tracking-[0.18em] font-bold px-5 py-3.5 transition-colors cursor-pointer"
                >
                  {isEn ? 'Configure in Quote Form' : 'Configurar en el Cotizador'}
                </button>

                <a
                  href={`${STUDIO_CONFIG.contact.whatsappBase}?text=Hola%20VERTICAL%20ESTUDIO,%20solicito%20informaci%C3%B3n%20t%C3%A9cnica%20sobre:%20${encodeURIComponent(
                    selectedServicePreview.whatsappTopic
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#00479B] hover:bg-[#D4A359] text-white hover:text-[#090A0D] text-[11px] uppercase tracking-[0.2em] font-bold px-6 py-3.5 inline-flex items-center gap-2 transition-colors"
                >
                  <span>{isEn ? 'Quote via WhatsApp' : 'Consultar por WhatsApp'}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          11. MODAL DE FICHA TÉCNICA Y GALERÍA INTERACTIVA DEL PROYECTO
         ===================================================================== */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-black/92 backdrop-blur-md flex items-center justify-center p-2 sm:p-6 overflow-y-auto"
          onClick={closeProjectModal}
        >
          <div
            className="bg-[#090C12] text-white max-w-6xl w-full border border-white/20 shadow-2xl overflow-hidden my-auto animate-elastic-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-7 bg-[#040507] flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/10">
                <div className="relative aspect-[4/3] bg-[#040507] overflow-hidden group">
                  {selectedProject.isPendingDesign ? (
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                      <span className="text-[10px] uppercase tracking-[0.32em] text-[#D4A359] font-bold mb-2">
                        {selectedProject.pendingMessage}
                      </span>
                      <p
                        className="text-3xl font-light uppercase tracking-[0.2em] text-white"
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        {selectedProject.title}
                      </p>
                      <p className="text-xs text-zinc-400 mt-2">
                        {selectedProject.pendingSubtitle}
                      </p>
                    </div>
                  ) : (
                    (() => {
                      const currentSlide =
                        selectedProject.gallery?.[activeSlideIndex] || {
                          src: selectedProject.image,
                          fallback: selectedProject.fallbackImage,
                          caption: selectedProject.title
                        };
                      const isVideoSlide = currentSlide.type === 'video';

                      return (
                        <>
                          {isVideoSlide ? (
                            <video
                              src={currentSlide.src}
                              poster={currentSlide.poster || selectedProject.image}
                              controls
                              autoPlay
                              loop
                              muted
                              playsInline
                              className="w-full h-full object-cover bg-black"
                            />
                          ) : (
                            <img
                              src={currentSlide.src}
                              alt={currentSlide.caption || selectedProject.title}
                              onClick={() => setLightboxSlideIndex(activeSlideIndex)}
                              onError={(e) => {
                                if (
                                  currentSlide.fallback &&
                                  e.currentTarget.src !== currentSlide.fallback
                                ) {
                                  e.currentTarget.src = currentSlide.fallback;
                                }
                              }}
                              className="w-full h-full object-cover cursor-zoom-in"
                            />
                          )}

                          {selectedProject.gallery && selectedProject.gallery.length > 1 && (
                            <>
                              <button
                                type="button"
                                onClick={handlePrevSlide}
                                aria-label={isEn ? 'Previous' : 'Anterior'}
                                className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/75 hover:bg-[#D4A359] text-white hover:text-[#090A0D] p-2.5 border border-white/15 transition-colors cursor-pointer z-10"
                              >
                                <ChevronLeft className="w-5 h-5" />
                              </button>
                              <button
                                type="button"
                                onClick={handleNextSlide}
                                aria-label={isEn ? 'Next' : 'Siguiente'}
                                className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/75 hover:bg-[#D4A359] text-white hover:text-[#090A0D] p-2.5 border border-white/15 transition-colors cursor-pointer z-10"
                              >
                                <ChevronRight className="w-5 h-5" />
                              </button>
                            </>
                          )}

                          {!isVideoSlide && (
                            <button
                              type="button"
                              onClick={() => setLightboxSlideIndex(activeSlideIndex)}
                              className="absolute top-3 right-3 bg-black/75 hover:bg-[#00479B] text-white px-3 py-1.5 border border-white/15 text-[10px] uppercase tracking-widest flex items-center gap-1.5 cursor-pointer"
                            >
                              <Maximize2 className="w-3.5 h-3.5 text-[#D4A359]" />
                              <span>HD</span>
                            </button>
                          )}

                          {!isVideoSlide && (
                            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/60 to-transparent p-4 pointer-events-none">
                              <p className="text-xs text-zinc-200">{currentSlide.caption}</p>
                            </div>
                          )}
                        </>
                      );
                    })()
                  )}
                </div>

                {!selectedProject.isPendingDesign &&
                  selectedProject.gallery &&
                  selectedProject.gallery.length > 1 && (
                    <div className="p-3 bg-[#06080D] flex gap-2 overflow-x-auto border-t border-white/10">
                      {selectedProject.gallery.map((item, idx) => {
                        const thumbSrc =
                          item.type === 'video'
                            ? item.poster || selectedProject.image
                            : item.src;
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setActiveSlideIndex(idx)}
                            className={`relative shrink-0 w-20 h-14 overflow-hidden border-2 transition-all cursor-pointer ${
                              activeSlideIndex === idx
                                ? 'border-[#D4A359] opacity-100'
                                : 'border-transparent opacity-50 hover:opacity-90'
                            }`}
                          >
                            <img
                              src={thumbSrc}
                              alt={item.caption}
                              onError={(e) => {
                                if (item.fallback && e.currentTarget.src !== item.fallback) {
                                  e.currentTarget.src = item.fallback;
                                }
                              }}
                              className="w-full h-full object-cover"
                            />
                            {item.type === 'video' && (
                              <span className="absolute inset-0 bg-black/45 flex items-center justify-center">
                                <Play className="w-4 h-4 text-[#D4A359] fill-[#D4A359]" />
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  )}
              </div>

              <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between max-h-[85vh] overflow-y-auto">
                <div className="space-y-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-[0.24em] text-[#D4A359] font-bold block">
                        {selectedProject.code} · {selectedProject.status}
                      </span>
                      <h3
                        className="text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white mt-1"
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        {selectedProject.title}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={closeProjectModal}
                      aria-label={isEn ? 'Close project sheet' : 'Cerrar ficha'}
                      className="p-2.5 bg-white/5 hover:bg-[#D4A359] text-white hover:text-[#090A0D] border border-white/15 transition-colors cursor-pointer shrink-0"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs border-y border-white/10 py-3.5">
                    <div>
                      <span className="text-[9.5px] uppercase tracking-widest text-zinc-500 block">
                        {isEn ? 'Location' : 'Ubicación'}
                      </span>
                      <span className="text-zinc-200 font-medium">{selectedProject.location}</span>
                    </div>
                    <div>
                      <span className="text-[9.5px] uppercase tracking-widest text-zinc-500 block">
                        {isEn ? 'Scale / Area' : 'Escala / Área'}
                      </span>
                      <span className="text-zinc-200 font-medium">{selectedProject.area}</span>
                    </div>
                    {selectedProject.client && (
                      <div className="col-span-2">
                        <span className="text-[9.5px] uppercase tracking-widest text-zinc-500 block">
                          {isEn ? 'Client' : 'Cliente'}
                        </span>
                        <span className="text-[#D4A359] font-semibold">
                          {selectedProject.client}
                        </span>
                      </div>
                    )}
                  </div>

                  <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                    {selectedProject.summary}
                  </p>

                  <div className="space-y-2">
                    <span className="text-[10px] uppercase tracking-[0.22em] text-[#7AA2F7] font-bold block">
                      {isEn ? 'Technical Specifications' : 'Especificaciones Técnicas'}
                    </span>
                    <ul className="space-y-2">
                      {selectedProject.specs?.map((spec, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-xs text-slate-300 leading-snug"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#D4A359] shrink-0 mt-0.5" />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {selectedProject.software && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {selectedProject.software.map((sw) => (
                        <span
                          key={sw}
                          className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 bg-white/5 border border-white/10 text-zinc-300"
                        >
                          {sw}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="pt-6 mt-6 border-t border-white/10 space-y-2.5">
                  <a
                    href={`${STUDIO_CONFIG.contact.whatsappBase}?text=Hola%20VERTICAL%20ESTUDIO,%20me%20interesa%20cotizar%20un%20proyecto%20similar%20a:%20*${encodeURIComponent(
                      selectedProject.title
                    )}*`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-[#00479B] hover:bg-[#D4A359] text-white hover:text-[#090A0D] text-xs uppercase tracking-[0.2em] font-bold py-3.5 px-5 flex items-center justify-center gap-2 transition-colors"
                  >
                    <span>
                      {isEn ? 'Quote Similar Project' : 'Cotizar Proyecto Similar'}
                    </span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={handleCopyProjectLink}
                      className="border border-white/15 hover:border-[#D4A359] text-zinc-200 text-[10px] uppercase tracking-[0.18em] font-bold py-3 px-3 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      {copiedProjectLink ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span>{isEn ? 'Link Copied' : 'Enlace Copiado'}</span>
                        </>
                      ) : (
                        <>
                          <Share2 className="w-3.5 h-3.5 text-[#D4A359]" />
                          <span>{isEn ? 'Share Sheet' : 'Compartir Ficha'}</span>
                        </>
                      )}
                    </button>

                    {selectedProject.externalLink && (
                      <a
                        href={selectedProject.externalLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="border border-white/15 hover:border-[#7AA2F7] text-zinc-200 text-[10px] uppercase tracking-[0.18em] font-bold py-3 px-3 flex items-center justify-center gap-1.5 transition-colors"
                      >
                        {selectedProject.mapUrl ? (
                          <MapPin className="w-3.5 h-3.5 text-[#7AA2F7] shrink-0" />
                        ) : (
                          <Youtube className="w-3.5 h-3.5 text-[#7AA2F7] shrink-0" />
                        )}
                        <span className="truncate">
                          {selectedProject.mapUrl
                            ? isEn
                              ? 'Google Maps'
                              : 'Ver Ubicación'
                            : isEn
                            ? 'External Link'
                            : 'Ver en Redes'}
                        </span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          12. LIGHTBOX PANTALLA COMPLETA CON NAVEGACIÓN DE LÁMINAS
         ===================================================================== */}
      {lightboxSlideIndex !== null && selectedProject?.gallery?.[lightboxSlideIndex] && (() => {
        const activeLightboxItem = selectedProject.gallery[lightboxSlideIndex];
        const totalSlides = selectedProject.gallery.length;
        return (
          <div
            className="fixed inset-0 z-[60] bg-black/96 flex flex-col items-center justify-center p-4"
            onClick={() => setLightboxSlideIndex(null)}
          >
            <div className="absolute top-5 left-5 bg-black/75 border border-white/15 px-3.5 py-2 text-[10px] font-mono uppercase tracking-[0.22em] text-[#D4A359] font-bold">
              {String(lightboxSlideIndex + 1).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')} · {selectedProject.title}
            </div>

            <button
              type="button"
              onClick={() => setLightboxSlideIndex(null)}
              aria-label={isEn ? 'Close fullscreen view' : 'Cerrar vista ampliada'}
              className="absolute top-5 right-5 bg-white/10 hover:bg-[#D4A359] text-white hover:text-[#090A0D] p-3 border border-white/20 cursor-pointer z-20"
            >
              <X className="w-6 h-6" />
            </button>

            {totalSlides > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxSlideIndex((prev) =>
                      prev === 0 ? totalSlides - 1 : prev - 1
                    );
                  }}
                  aria-label={isEn ? 'Previous slide' : 'Lámina anterior'}
                  className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 bg-black/75 hover:bg-[#D4A359] text-white hover:text-[#090A0D] p-3 border border-white/20 cursor-pointer z-20"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxSlideIndex((prev) =>
                      prev === totalSlides - 1 ? 0 : prev + 1
                    );
                  }}
                  aria-label={isEn ? 'Next slide' : 'Siguiente lámina'}
                  className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 bg-black/75 hover:bg-[#D4A359] text-white hover:text-[#090A0D] p-3 border border-white/20 cursor-pointer z-20"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}

            {activeLightboxItem.type === 'video' ? (
              <video
                src={activeLightboxItem.src}
                poster={activeLightboxItem.poster || selectedProject.image}
                controls
                autoPlay
                loop
                playsInline
                onClick={(e) => e.stopPropagation()}
                className="max-h-[82vh] max-w-[92vw] object-contain border border-white/15 bg-black animate-elastic-lightbox"
              />
            ) : (
              <img
                src={activeLightboxItem.src}
                alt={activeLightboxItem.caption || selectedProject.title}
                onClick={(e) => e.stopPropagation()}
                onError={(e) => {
                  if (
                    activeLightboxItem.fallback &&
                    e.currentTarget.src !== activeLightboxItem.fallback
                  ) {
                    e.currentTarget.src = activeLightboxItem.fallback;
                  }
                }}
                className="max-h-[82vh] max-w-[92vw] object-contain border border-white/15 animate-elastic-lightbox"
              />
            )}

            {activeLightboxItem.caption && (
              <p className="text-xs sm:text-sm text-zinc-300 mt-4 text-center max-w-3xl px-4">
                {activeLightboxItem.caption}
              </p>
            )}
          </div>
        );
      })()}

      {/* =====================================================================
          13. BOTÓN FLOTANTE DE WHATSAPP PERSISTENTE (CONVERSIÓN INMEDIATA)
         ===================================================================== */}
      <a
        href={`${STUDIO_CONFIG.contact.whatsappBase}?text=Hola%20VERTICAL%20ESTUDIO,%20visité%20su%20portafolio%20web%20y%20me%20gustaría%20consultar%20por%20un%20proyecto.`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={
          isEn
            ? 'Contact Vertical Estudio on WhatsApp'
            : 'Contactar por WhatsApp a Vertical Estudio'
        }
        className={`fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 group flex items-center gap-2.5 sm:gap-3 backdrop-blur-md border px-3.5 py-2.5 sm:px-4 sm:py-3 transition-all duration-300 ${
          isLight
            ? 'bg-white/95 hover:bg-[#00479B] border-zinc-300 hover:border-[#00479B] text-[#090A0D] hover:text-white shadow-[0_12px_35px_rgba(15,23,42,0.16)]'
            : 'bg-[#090A0D]/90 hover:bg-[#00479B] border-[#D4A359]/60 hover:border-[#D4A359] text-white shadow-[0_10px_30px_rgba(0,0,0,0.75)]'
        }`}
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
        </span>
        <MessageCircle className="w-4 h-4 text-[#D4A359] group-hover:text-white transition-colors" />
        <span className="text-[9.5px] sm:text-[10px] uppercase tracking-[0.18em] sm:tracking-[0.22em] font-bold">
          {isEn ? 'WhatsApp' : 'WhatsApp Directo'}
        </span>
      </a>
    </div>
  );
}
