import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowUpRight,
  ArrowRight,
  ArrowDown,
  X,
  Phone,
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
        for (let offset = 1; offset < 25; offset++) {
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
    for (let i = 15; i < BELLAVISTA_FRAME_COUNT; i += 15) {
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

      for (let delta = -4; delta <= 6; delta++) {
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
          step: '01 · STRUCTURAL SHELL & RAW CONCRETE',
          title: 'Reinforced Concrete Structure · 4 Floors + Rooftop',
          subtitle: 'Direct on-site execution · Litoral III Condominium, Tacna'
        };
      }
      if (scrollProgress < 0.56) {
        return {
          step: '02 · ENVELOPE, FINISHES & PERGOLA',
          title: 'Exterior Cladding & Tempered Glass Glazing',
          subtitle: 'Crisp white volumes, charcoal bands & frameless glass balustrades'
        };
      }
      if (scrollProgress < 0.78) {
        return {
          step: '03 · ARCHITECTURAL LIGHTING & URBAN CONTEXT',
          title: 'Bellavista Multifamily · Litoral Ave.',
          subtitle: '2 corner retail spaces, double garage & 6 contemporary apartments'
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
        title: 'Estructura en Concreto Armado · 4 Pisos + Azotea',
        subtitle: 'Ejecución directa en campo · Condominio Litoral III, Tacna'
      };
    }
    if (scrollProgress < 0.56) {
      return {
        step: '02 · ENVOLVENTE, PINTURA & PÉRGOLA',
        title: 'Acabados Exteriores & Carpintería de Vidrio',
        subtitle: 'Volúmenes blancos, franjas grafito y barandas en vidrio templado'
      };
    }
    if (scrollProgress < 0.78) {
      return {
        step: '03 · ILUMINACIÓN ARQUITECTÓNICA & ENTORNO',
        title: 'Multifamiliar Bellavista · Av. Litoral',
        subtitle: '2 locales comerciales en esquina, estacionamiento doble y 6 departamentos'
      };
    }
    return {
      step: '04 · DETALLE DE AZOTEA SOCIAL & BIM',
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
      className="relative h-[300vh] sm:h-[360vh] w-full bg-white"
    >
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden bg-white">
        {fallbackActive ? (
          <img
            src="/renders/proyecto-1044/1.jpg"
            alt="Multifamiliar Bellavista 1044 — Condominio Litoral III, Tacna"
            onError={(e) => {
              if (e.currentTarget.src !== '/renders/proyecto-1044/2.jpg') {
                e.currentTarget.src = '/renders/proyecto-1044/2.jpg';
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
    bio: 'Arquitecto colegiado con trayectoria internacional en Brasil, EE.UU., España y México, y sólida experiencia en el desarrollo de proyectos arquitectónicos, coordinación BIM de alta complejidad, reforzamiento estructural y ejecución directa en obra en Tacna, sur del Perú y Lima. Combina la sensibilidad espacial del diseño contemporáneo con la rigurosidad técnica de la ingeniería, visualización en tiempo real y constructibilidad real.',
    highlights: [
      'Colegiatura Oficial CAP N° 25735 — Colegio de Arquitectos del Perú',
      'Coordinador BIM & Modelador BIM Certificado por Autodesk (Revit & Archicad)',
      'Experiencia Internacional en Arquitectura e Ingeniería (PE · BR · ES · MX · EE.UU.)',
      'Fundador de Vertical Estudio (Arquitectura & BIM) y Vertical Concretos (Obras & Seguridad Estructural)'
    ]
  },
  contact: {
    address: 'Calle Elías Bodero 012 (GAL-Tacna), Tacna, Perú',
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
    area: 'Predio 140 m² · Lote Entre Medianeras (2 Personas)',
    system: 'Luxury Home · Tendencia Japonesa (Japandi) · Concreto, Madera & Luz Zen',
    isPendingDesign: true,
    pendingMessage: 'EN PROCESO DE DISEÑO · PRÓXIMAMENTE',
    pendingSubtitle: 'CASA MOR · LUXURY HOME · CONDOMINIO MARÍA LUISA MORRIS',
    image: '',
    fallbackImage: '',
    gallery: [
      {
        isPendingDesign: true,
        caption: 'CASA MOR (Proyecto 1045) — En proceso de diseño arquitectónico y modelado BIM'
      }
    ],
    summary:
      'Residencia tipo Luxury Home actualmente en proceso de diseño en el Condominio María Luisa Morris (Tacna, Perú), implantada en un predio de 140 m² entre medianeras y concebida especialmente para 2 personas. Desarrollada bajo una estética contemporánea de tendencia japonesa (Japandi), prioriza el silencio visual, jardines interiores zen, carpintería cálida en madera natural, planos puros y una atmósfera íntima de alta sofisticación.',
    specs: [
      'Tipología Luxury Home de autor diseñada a medida para 2 personas en predio de 140 m² entre medianeras',
      'Ubicación exclusiva: Condominio María Luisa Morris, Tacna, Perú',
      'Lenguaje arquitectónico de tendencia japonesa: patios interiores zen, fluidez espacial, madera natural y control de luz',
      'Actualmente en etapa de desarrollo arquitectónico, coordinación BIM y visualización 3D en Vertical Estudio'
    ],
    tags: ['#casamor', '#proyecto1045', '#luxuryhome', '#tendenciajaponesa', '#marialuisamorris', '#tacna'],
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
      'Edificio multifamiliar y comercial de 4 pisos más azotea social actualmente en ejecución en Condominio Litoral III (Av. Litoral, Tacna), desarrollado para Bella Vista Inmobiliaria. El primer nivel (NPT +0.15) integra 2 locales comerciales independientes en esquina y estacionamiento cubierto; los niveles 2, 3 y 4 albergan 6 departamentos resueltos en dos tipologías funcionales de 2 dormitorios con balcones; y la azotea (NPT +12.35) remata con terraza lounge, fogatero, parrilla, depósitos y lavanderías.',
    specs: [
      '1er Piso (NPT +0.15): 2 Locales Comerciales (28.13 m² y 28.04 m²), hall de ingreso y estacionamiento doble (50.41 m²)',
      'Pisos 2, 3 y 4 (NPT +3.95 / +6.75 / +9.55): 2 departamentos por piso (6 unidades en total) en Tipologías I y II de 2 dormitorios + balcones',
      'Azotea Social (NPT +12.35): Terraza estar con pérgola de madera y acero, fogatero, parrilla, lavanderías y depósitos',
      'Expediente técnico integral, coordinación BIM y ejecución directa en campo por Vertical Estudio en Tacna'
    ],
    tags: ['#multifamiliarbellavista', '#proyecto1044', '#enejecucion', '#litoral3', '#bellavistainmobiliaria', '#tacna'],
    software: ['Archicad 29', 'BIMcloud', '3ds Max', 'Corona Renderer', 'IA Render'],
    externalLink: 'https://www.facebook.com/verticalconstrucciones',
    externalLabel: 'Ver Avance de Obra en Redes'
  },
  {
    id: 'proyecto-casa-libano',
    code: '1043B · EN EJECUCIÓN',
    title: 'CASA LÍBANO',
    category: 'Residencial',
    status: 'En Ejecución',
    client: 'Proyecto Residencial Privado',
    location: 'Tacna, Perú',
    year: '2026',
    area: '3 Niveles + Azotea Terraza · Lote Entre Medianeras',
    system: 'Concreto Armado · Tabiquería de Ladrillo · Doble Altura & Terraza Social',
    image: '/renders/casa-libano/1.jpg',
    fallbackImage:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85',
    gallery: [
      {
        src: '/renders/casa-libano/1.jpg',
        fallback:
          'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85',
        caption: 'Perspectiva Exterior Frontal — Volúmenes blancos, detalles en azul pizarra, doble portón y balcón en vidrio'
      },
      {
        src: '/renders/casa-libano/2.jpg',
        fallback:
          'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=85',
        caption: 'Elevación Frontal — Composición asimétrica en 3 niveles + azotea con pérgola y cerramiento en vidrio templado'
      },
      {
        src: '/renders/casa-libano/3.jpg',
        fallback:
          'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85',
        caption: 'Vista Interior desde Mezanine — Doble altura con vacíos circulares, escalera de concreto y luz natural'
      },
      {
        src: '/renders/casa-libano/4.jpg',
        fallback:
          'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85',
        caption: 'Área Social Integrada — Sala, comedor, escalera central escultórica e integración visual hacia cocina'
      },
      {
        src: '/renders/casa-libano/5.jpg',
        fallback:
          'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85',
        caption: 'Sala Principal a Doble Altura — Ingreso con mampara, jardineras interiores y plafones suspendidos con luz cálida'
      }
    ],
    summary:
      'Vivienda unifamiliar contemporánea de 3 niveles más azotea actualmente en ejecución en Tacna. Su fachada entre medianeras equilibra planos blancos puros, acentos en azul pizarra, doble acceso vehicular y balcones en vidrio templado. En el interior destaca una sala principal a doble altura con jardineras integradas, plafones suspendidos con iluminación lineal cálida, escalera central y puente en segundo nivel con perforaciones circulares.',
    specs: [
      'Fachada contemporánea de 3 pisos + azotea con balcones en vidrio templado y doble portón de acceso',
      'Sala principal a doble altura con plafones suspendidos retroiluminados LED y jardineras interiores',
      'Puente y mezanine superior con vacíos circulares que articulan iluminación natural entre niveles',
      'Coordinación BIM y ejecución directa en campo por Vertical Estudio en Tacna'
    ],
    tags: ['#casalibano', '#enejecucion', '#residencial', '#doblealtura', '#arquitectura', '#tacna'],
    software: ['Archicad 29', 'BIMcloud', '3ds Max', 'Corona Renderer'],
    externalLink: 'https://www.facebook.com/verticalconstrucciones',
    externalLabel: 'Ver Avance de Obra en Facebook'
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
    image:
