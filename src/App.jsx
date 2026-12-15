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
  Users,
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
        {/* Fondo azul institucional */}
        <rect x="8" y="8" width="184" height="184" fill="#004B9B" />
        {/* Franja izquierda amarillo dorado */}
        <polygon points="8,8 68,8 26,192 8,192" fill="#FFB000" />
        {/* Corte diagonal blanco */}
        <polygon points="64,8 82,8 40,192 22,192" fill="#FFFFFF" />
        {/* Triángulo interior amarillo dorado dentro del arco */}
        <polygon points="131,55 113,130 156,130" fill="#FFB000" />
        {/* Arco / A geométrica en blanco */}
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
      {/* Mitad izquierda del telón blanco puro */}
      <div
        className={`absolute inset-y-0 left-0 w-1/2 bg-white transition-transform duration-700 ease-[cubic-bezier(0.77,0,0.175,1)] ${
          isSplitting ? '-translate-x-full' : 'translate-x-0'
        }`}
      />

      {/* Mitad derecha del telón blanco puro */}
      <div
        className={`absolute inset-y-0 right-0 w-1/2 bg-white transition-transform duration-700 ease-[cubic-bezier(0.77,0,0.175,1)] ${
          isSplitting ? 'translate-x-full' : 'translate-x-0'
        }`}
      />

      {/* Logo centrado sobre fondo blanco puro antes de abrirse a los lados */}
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
    imagesRef.current = loadedImages;

    const drawFrame = (frameIndex) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      let img = imagesRef.current[frameIndex];
      if (!img || !img.complete || img.naturalWidth === 0) {
        for (let offset = 1; offset < 15; offset++) {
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

    const loadFrame = (idx) => {
      if (idx < 0 || idx >= BELLAVISTA_FRAME_COUNT || loadedImages[idx]) return;
      const img = new Image();
      img.src = getBellavistaFrameUrl(idx);
      img.onload = () => {
        if (!isMounted) return;
        loadedImages[idx] = img;
        if (idx === 0) drawFrame(0);
      };
      if (idx === 0) {
        img.onerror = () => {
          if (!isMounted) return;
          setFallbackActive(true);
        };
      }
    };

    // Cargar primero el fotograma 0 y keyframes cada 5 frames para respuesta inmediata
    loadFrame(0);
    for (let i = 1; i < BELLAVISTA_FRAME_COUNT; i += 4) {
      loadFrame(i);
    }
    // Completar los frames intermedios justo después sin bloquear el hilo principal
    const fillTimer = setTimeout(() => {
      if (!isMounted) return;
      for (let i = 1; i < BELLAVISTA_FRAME_COUNT; i++) {
        loadFrame(i);
      }
    }, 350);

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
      drawFrame(frameIndex);
    };

    window.addEventListener('scroll', handleScrollAndResize, { passive: true });
    window.addEventListener('resize', handleScrollAndResize);
    handleScrollAndResize();

    return () => {
      isMounted = false;
      clearTimeout(fillTimer);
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
          <canvas
            ref={canvasRef}
            className="block w-full h-full bg-white"
          />
        )}

        {/* Indicador superior discreto de progreso de secuencia (adaptado a móvil y escritorio) */}
        <div
          className="pointer-events-none absolute top-[88px] sm:top-24 right-4 sm:right-12 z-20 flex items-center gap-2.5 bg-white/92 backdrop-blur-md border border-zinc-200 px-3 py-1.5 sm:px-3.5 sm:py-2 shadow-sm transition-opacity duration-300"
          style={{ opacity: showStageCaption ? 1 : 0 }}
        >
          <span className="text-[9px] sm:text-[9.5px] font-mono uppercase tracking-[0.18em] sm:tracking-[0.22em] text-zinc-800 font-bold">
            {String(Math.min(BELLAVISTA_FRAME_COUNT, Math.max(1, Math.round(scrollProgress * (BELLAVISTA_FRAME_COUNT - 1)) + 1))).padStart(3, '0')}/{BELLAVISTA_FRAME_COUNT}
          </span>
          <div className="w-12 sm:w-16 h-1 bg-zinc-200 overflow-hidden">
            <div
              className="h-full bg-[#004B9B] transition-all duration-75"
              style={{ width: `${Math.max(4, scrollProgress * 100)}%` }}
            />
          </div>
        </div>

        {/* Etiqueta minimalista sincronizada con cada escena (0% -> 85%) optimizada para pantallas móviles */}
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

        {/* Cierre cinematográfico al llegar al remate final (86% -> 100%) */}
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
  heroMedia: {
    initialPoster: '/hero/portada-vertical-02.jpg',
    poolVideoSrc: '/hero/viviendas-lujo-junin.mp4',
    poolPoster: '/hero/portada-vertical-02.jpg',
    poolFallback: '/renders/proyecto-1042/fachada-dia.jpg',
    cabinsVideoSrc: '/hero/portada.mp4',
    cabinsSecondarySrc: '/hero/cabanas-junin.mp4',
    cabinsPoster: '/hero/portada-vertical-02.jpg',
    cabinsFallback: '/renders/proyecto-1017/A0.jpg',
    youtubeEmbedId: ''
  },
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
      'Vivienda unifamiliar entre medianeras en Tacna para la Familia Ventura, ejecutada con sistema constructivo prefabricado de paneles estructurales aislantes SIP (SIPLAVAROCK) y estructura metálica. Maximiza el confort térmico y acústico con velocidad de montaje, fachada minimalista, pérgola de policarbonato en azotea e interiores cálidos de madera natural.',
    specs: [
      'Sistema constructivo prefabricado SIP (SIPLAVAROCK) de alta eficiencia termoacústica',
      'Estructura metálica aporticada y escalera interior con peldaños de madera natural',
      'Azotea social con cobertura ligera en estructura metálica y policarbonato',
      'Ejecución directa en campo con control técnico de Vertical Estudio en Tacna'
    ],
    tags: ['#viviendanueva', '#siplavarock', '#sip', '#prefabricados', '#arquitectura'],
    software: ['Archicad 29', 'Enscape 3D', 'BIMcloud', 'Sistema SIP'],
    externalLink: 'https://www.facebook.com/verticalconstrucciones',
    externalLabel: 'Ver Avance de Obra en Facebook'
  },
  {
    id: 'proyecto-1039-villa-monterrey',
    code: '1039 · LUJO & CONJUNTO',
    title: 'VILLA MONTERREY · CASAS CON PISCINA',
    category: 'Residencial',
    secondaryCategory: 'Multifamiliar',
    status: 'Diseño Ejecutivo & Visualización 3D',
    location: 'Villa Monterrey · Tacna, Perú',
    year: '2026',
    area: 'Conjunto Residencial · Viviendas de 2 Niveles con Piscina',
    system: 'Concreto Armado · Piedra Natural & Madera · Doble Altura con Piscina Privada',
    image: '/renders/proyecto-1039/EXT-01.jpg',
    fallbackImage:
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1400&q=85',
    gallery: [
      {
        src: '/renders/proyecto-1039/EXT-01.jpg',
        fallback:
          'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1400&q=85',
        caption: 'Perspectiva Exterior Esquinera — Volúmenes blancos, basamento de piedra natural y portones en madera'
      },
      {
        src: '/renders/proyecto-1039/EXT-02.jpg',
        fallback:
          'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1400&q=85',
        caption: 'Elevación Frontal del Conjunto — Ritmo de fachadas contemporáneas, balcones en vidrio templado y cocheras dobles'
      },
      {
        src: '/renders/proyecto-1039/EXT-03.jpg',
        fallback:
          'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1400&q=85',
        caption: 'Perspectiva Urbana — Integración arquitectónica, celosías metálicas oscuras y jardines frontales'
      },
      {
        src: '/renders/proyecto-1039/INT-01.jpg',
        fallback:
          'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85',
        caption: 'Sala Principal a Doble Altura — Puerta pivotante de madera, luminaria escultórica suspendida y vista a piscina'
      },
      {
        src: '/renders/proyecto-1039/INT-02.jpg',
        fallback:
          'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85',
        caption: 'Área Social Integrada & Piscina — Carpintería corrediza de piso a techo con caída de agua laminar'
      },
      {
        src: '/renders/proyecto-1039/INT-03.jpg',
        fallback:
          'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85',
        caption: 'Comedor y Escalera Escultórica — Peldaños flotantes revestidos en madera natural y muro de piedra'
      },
      {
        src: '/renders/proyecto-1039/INT-04.jpg',
        fallback:
          'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85',
        caption: 'Cocina Gourmet con Isla — Encimeras en mármol claro, mobiliario minimalista e iluminación indirecta LED'
      },
      {
        src: '/renders/proyecto-1039/INT-05.jpg',
        fallback:
          'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85',
        caption: 'Cocina & Barra Desayunador — Vista panorámica hacia sala principal de doble altura y jardín exterior'
      }
    ],
    summary:
      'Conjunto residencial de viviendas exclusivas de dos niveles con piscina privada en Villa Monterrey (Tacna). Su arquitectura combina volúmenes puros en blanco con planos revestidos en piedra natural, portones en madera cálida y balcones en vidrio templado. En el interior, la sala a doble altura con puerta pivotante y luminaria escultórica se integra directamente con el comedor, la cocina gourmet con isla de mármol y el patio posterior con piscina y cascada laminar.',
    specs: [
      'Conjunto residencial de casas unifamiliares de 2 niveles con acceso vehicular doble y fachada contemporánea',
      'Sala principal a doble altura con puerta pivotante de gran formato, muro de piedra y escalera flotante en madera',
      'Integración total interior-exterior mediante mamparas de piso a techo hacia terraza y piscina con cascada laminar',
      'Cocina gourmet de diseño minimalista con isla central en mármol claro, barra desayunador e iluminación LED'
    ],
    tags: ['#villamonterrey', '#proyecto1039', '#casasconpiscina', '#doblealtura', '#arquitecturadelujo', '#tacna'],
    software: ['Archicad 29', 'BIMcloud', '3ds Max', 'Corona Renderer'],
    externalLink: 'https://www.instagram.com/vertical_estudio_pe',
    externalLabel: 'Ver Proyecto 1039 en Instagram'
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
    system: 'Concreto Caravista · Torre de Piedra Natural · Jardín Interior Escalonado',
    image: '/renders/proyecto-1029/A5.jpg',
    fallbackImage:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85',
    gallery: [
      {
        src: '/renders/proyecto-1029/A5.jpg',
        fallback:
          'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85',
        caption: 'Elevación Frontal — Basamento en concreto caravista, volumen blanco y torre vertical en piedra rústica'
      },
      {
        src: '/renders/proyecto-1029/B3.jpg',
        fallback:
          'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85',
        caption: 'Perspectiva Exterior Lateral — Adaptación a la pendiente de Calle Intiorko y celosías en azotea'
      },
      {
        src: '/renders/proyecto-1029/C3.jpg',
        fallback:
          'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85',
        caption: 'Perspectiva Peatonal — Ingreso vehicular y peatonal integrado con señalética Casa Roca 60'
      },
      {
        src: '/renders/proyecto-1029/INT 01.jpg',
        fallback:
          'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85',
        caption: 'Cocina y Comedor Integrado — Estética minimalista cálida con vista directa al patio ajardinado'
      },
      {
        src: '/renders/proyecto-1029/INT 02.jpg',
        fallback:
          'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85',
        caption: 'Axonometría Seccionada BIM — Jardín interior escalonado en doble nivel, hall arbolado y terraza superior'
      }
    ],
    summary:
      'Vivienda unifamiliar ejecutada y entregada en Calle Intiorko (Tacna), implantada sobre un lote angosto entre medianeras (3.94 m de frente) y topografía en pendiente. Combina un basamento sólido de concreto expuesto caravista con estacionamiento, un volumen superior blanco puro atravesado por una torre monolítica de piedra natural y un corazón bioclimático interior escalonado con vegetación natural.',
    specs: [
      '1er Piso (NPT +0.10): Estacionamiento (22.98 m²), comedor-cocina lineal integrada (26.02 m²) y patio jardín escalonado en pendiente',
      '2do Piso (NPT +3.10): Hall central iluminado con árbol interior, sala social (15.43 m²) y 3 dormitorios con 2 baños completos',
      'Azotea (NPT +5.85): Terraza social al aire libre (15.80 m²), estudio independiente, baño y lavandería',
      'Obra ejecutada y entregada llave en mano con control técnico de Vertical Estudio en Tacna'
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
        src: '/renders/proyecto-1025/FFINAL.jpg',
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
      'Vivienda unifamiliar de diseño contemporáneo implantada en un lote urbano compacto de 4×10 metros (40 m²) en Tacna. Resuelta mediante estructura de concreto armado expuesto caravista, albañilería confinada y una fachada escultórica curva con celosías verticales de madera. En su interior, un esquema espacial en medios niveles (split-level) multiplica la amplitud visual con losas de concreto visto, carpintería cálida en madera, barandas de vidrio templado e iluminación cenital.',
    specs: [
      'Optimización arquitectónica integral sobre terreno compacto de 4.00 × 10.00 m (40 m² de planta)',
      'Sistema constructivo de concreto expuesto caravista y albañilería con acabados de alto contraste',
      'Espacialidad interior en medios niveles (split-level) que integra sala, comedor, cocina y estar',
      'Fachada con volúmenes curvos y lamas verticales de madera para control solar y privacidad'
    ],
    tags: ['#casa410', '#lotepequeño', '#concretovisto', '#arquitecturacontemporanea', '#tacna'],
    software: ['Archicad 29', 'BIMcloud', '3ds Max', 'Corona Renderer'],
    externalLink: 'https://www.instagram.com/vertical_estudio_pe',
    externalLabel: 'Ver Proyecto 957 en Instagram'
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
    image: '/renders/proyecto-1017/A0.jpg',
    fallbackImage:
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1400&q=85',
    gallery: [
      {
        src: '/renders/proyecto-1017/A0.jpg',
        fallback:
          'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1400&q=85',
        caption: 'Perspectiva Nocturna — Volumetría angular, pérgola con cascada y piscina'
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
        caption: 'Acceso Vehicular & Fachada Lateral — Revestimiento marmoleado e iluminación'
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
      'Residencia contemporánea de alta gama desarrollada en volumetría angular que abraza un patio central con piscina orgánica y caída de agua laminar integrada a la pérgola. Destaca por sus voladizos con iluminación lineal empotrada, revestimientos de mármol oscuro, sala a doble altura con escalera escultórica curva en acabado cobrizo y cocina gourmet con isla central.',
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
      '1er Piso (NPT +0.15): Hall de ingreso, sala a doble altura (26.74 m²), cocina con isla (16.43 m²), patio-comedor con vacío vertical (12.24 m²) y 2 dormitorios',
      '2do Piso (NPT +3.20): Dormitorio principal (14.94 m²) con walk-in closet y baño, dormitorio 4 (17.64 m²), estudio (13.37 m²), hall puente y balcones 01 y 02',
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
        caption: 'Perspectiva Exterior Derecha — Amplio patio de estacionamiento para 4 vehículos y cerramiento en ladrillo caravista'
      }
    ],
    summary:
      'Vivienda unifamiliar contemporánea desarrollada en Asoc. Viv. Sol Naciente (Viñani, Tacna) para Javier Ccallohuanca y Lidia. Su arquitectura contrasta volúmenes monolíticos revestidos en microcemento color ladrillo terracota con losas y pantallas de concreto expuesto y balcones en vidrio templado laminado. Cuenta con un amplio retiro frontal con acceso peatonal ajardinado y estacionamiento para 4 vehículos (61.46 m²), sala en doble altura, cocina-comedor integrada hacia patio posterior, 3 dormitorios y azotea social con terraza.',
    specs: [
      '1er Piso (NPT +0.15): Acceso peatonal (19.38 m²), estacionamiento para 4 vehículos (61.46 m²), sala en doble altura (17.62 m²), comedor (13.18 m²), cocina (10.82 m²), dormitorio 1 con baño y patio posterior (14.64 m²)',
      '2do Piso (NPT +3.15): Dormitorio principal P.3 (16.75 m²) con balcón 03, dormitorio 2 (11.73 m²) con baño y balcón 02, estar TV (6.44 m²), baño 4 y vacío sobre sala',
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

// ============================================================================
// DATOS PARA EXPLORADOR INTERACTIVO DE NIVELES Y PLANTAS BIM (ESTILO DUBAI)
// ============================================================================
const INTERACTIVE_EXPLORER_PROJECTS = [
  {
    id: 'bellavista-1044',
    projectId: 'proyecto-1044-bellavista',
    code: '1044 · MULTIFAMILIAR & COMERCIO',
    title: 'MULTIFAMILIAR BELLAVISTA',
    subtitle: 'Condominio Litoral III · Av. Litoral, Tacna',
    renderImage: '/renders/proyecto-1044/2.jpg',
    fallbackImage: '/renders/proyecto-1044/1.jpg',
    levels: [
      {
        code: 'LEVEL 05',
        label: 'Azotea Social & Lounge',
        elevation: 'NPT +12.35 m',
        area: '142.00 m²',
        bannerTop: '11%',
        bannerHeight: '14%',
        summary:
          'Terraza social panorámica con pérgola de acero y madera natural, fogatero central, zona de parrilla BBQ, lavanderías y depósitos independientes.',
        zones: [
          {
            id: 'z-bbq',
            name: 'Terraza Lounge & Fogatero',
            area: '78.50 m²',
            color: '#D4A359',
            x: '18%',
            y: '12%',
            w: '36%',
            h: '12%'
          },
          {
            id: 'z-serv',
            name: 'Lavanderías & Depósitos',
            area: '63.50 m²',
            color: '#4F9CF9',
            x: '56%',
            y: '12%',
            w: '26%',
            h: '12%'
          }
        ]
      },
      {
        code: 'LEVEL 02–04',
        label: 'Pisos Tipo · 6 Departamentos',
        elevation: 'NPT +3.95 / +6.75 / +9.55 m',
        area: '168.50 m² / piso',
        bannerTop: '26%',
        bannerHeight: '36%',
        summary:
          'Tres niveles residenciales con 2 departamentos por piso (6 unidades en total) resueltos en Tipologías I y II de 2 dormitorios, sala-comedor iluminada y balcones en vidrio templado.',
        zones: [
          {
            id: 'z-tipo1',
            name: 'Departamento Tipología I (2 Dorm + Balcón)',
            area: '84.20 m²',
            color: '#4F9CF9',
            x: '16%',
            y: '27%',
            w: '32%',
            h: '34%'
          },
          {
            id: 'z-tipo2',
            name: 'Departamento Tipología II (2 Dorm + Balcón)',
            area: '84.30 m²',
            color: '#34D399',
            x: '52%',
            y: '27%',
            w: '32%',
            h: '34%'
          }
        ]
      },
      {
        code: 'LEVEL 01',
        label: 'Basamento Comercial & Estacionamiento',
        elevation: 'NPT +0.15 m',
        area: '175.00 m²',
        bannerTop: '63%',
        bannerHeight: '22%',
        summary:
          'Primer nivel articulado en esquina con 2 locales comerciales independientes de alta exposición hacia Av. Litoral, hall de ingreso residencial y estacionamiento doble cubierto.',
        zones: [
          {
            id: 'z-loc1',
            name: 'Locales Comerciales 01 & 02',
            area: '56.17 m²',
            color: '#D4A359',
            x: '16%',
            y: '64%',
            w: '35%',
            h: '20%'
          },
          {
            id: 'z-park',
            name: 'Estacionamiento Doble & Hall',
            area: '68.40 m²',
            color: '#4F9CF9',
            x: '53%',
            y: '64%',
            w: '31%',
            h: '20%'
          }
        ]
      }
    ]
  },
  {
    id: 'castillo-1016',
    projectId: 'proyecto-1016-casa-castillo',
    code: '1016 · RESIDENCIAL DE AUTOR',
    title: 'CASA CASTILLO',
    subtitle: 'Vivienda Unifamiliar 2 Niveles + Doble Altura · Tacna',
    renderImage: '/renders/proyecto-1016/B1.jpg',
    fallbackImage: '/renders/proyecto-1016/B2.jpg',
    levels: [
      {
        code: 'LEVEL 02',
        label: 'Segundo Nivel · Zona Íntima & Balcones',
        elevation: 'NPT +3.20 m',
        area: '142.00 m²',
        bannerTop: '34%',
        bannerHeight: '22%',
        summary:
          'Dormitorio principal con walk-in closet y baño privado, dormitorio secundario de gran formato, estudio independiente, hall puente sobre doble altura y balcones con baranda de vidrio templado.',
        zones: [
          {
            id: 'c-master',
            name: 'Suite Principal + Walk-in Closet + Balcón 01',
            area: '44.50 m²',
            color: '#D4A359',
            x: '22%',
            y: '35%',
            w: '28%',
            h: '20%'
          },
          {
            id: 'c-hab',
            name: 'Dormitorio 04 + Estudio + Hall Puente',
            area: '52.80 m²',
            color: '#4F9CF9',
            x: '52%',
            y: '35%',
            w: '34%',
            h: '20%'
          }
        ]
      },
      {
        code: 'LEVEL 01',
        label: 'Primer Nivel · Doble Altura & Patio Comedor',
        elevation: 'NPT +0.15 m',
        area: '168.00 m²',
        bannerTop: '57%',
        bannerHeight: '21%',
        summary:
          'Basamento en acabado verde mate con columna de concreto caravista en el ingreso, sala en doble altura con cobertura translúcida, cocina con isla, patio-comedor interior y 2 dormitorios en planta baja.',
        zones: [
          {
            id: 'c-social',
            name: 'Sala Doble Altura + Cocina Isla + Patio Comedor',
            area: '65.40 m²',
            color: '#34D399',
            x: '22%',
            y: '58%',
            w: '34%',
            h: '19%'
          },
          {
            id: 'c-priv1',
            name: '2 Dormitorios Primer Piso + Estacionamiento',
            area: '58.20 m²',
            color: '#D4A359',
            x: '58%',
            y: '58%',
            w: '28%',
            h: '19%'
          }
        ]
      }
    ]
  },
  {
    id: 'jlhouse-1005',
    projectId: 'proyecto-1005-jl-house',
    code: '1005 · RESIDENCIAL CONTEMPORÁNEA',
    title: 'JL HOUSE',
    subtitle: 'Asoc. Viv. Sol Naciente · Viñani, Tacna',
    renderImage: '/renders/proyecto-1005/A1.jpg',
    fallbackImage: '/renders/proyecto-1005/A2.jpg',
    levels: [
      {
        code: 'LEVEL 03',
        label: 'Azotea · Terraza Social & Servicios',
        elevation: 'NPT +6.05 m',
        area: '52.02 m²',
        bannerTop: '22%',
        bannerHeight: '11%',
        summary:
          'Terraza social abierta de 27.40 m² con parapetos minimalistas, área de tendal ventilado y lavandería techada.',
        zones: [
          {
            id: 'jl-ter',
            name: 'Terraza Social Abierta',
            area: '27.40 m²',
            color: '#D4A359',
            x: '22%',
            y: '23%',
            w: '34%',
            h: '9%'
          },
          {
            id: 'jl-lav',
            name: 'Tendal & Lavandería Techada',
            area: '24.62 m²',
            color: '#4F9CF9',
            x: '58%',
            y: '23%',
            w: '26%',
            h: '9%'
          }
        ]
      },
      {
        code: 'LEVEL 02',
        label: 'Segundo Nivel · Dormitorios & Estar TV',
        elevation: 'NPT +3.15 m',
        area: '98.50 m²',
        bannerTop: '34%',
        bannerHeight: '18%',
        summary:
          'Volumen en microcemento terracota y concreto expuesto con dormitorio principal P.3 + balcón 03, dormitorio 2 + balcón 02, estar TV y vacío sobre sala de doble altura.',
        zones: [
          {
            id: 'jl-d3',
            name: 'Dormitorio Principal P.3 + Balcón 03',
            area: '24.80 m²',
            color: '#D4A359',
            x: '44%',
            y: '35%',
            w: '38%',
            h: '16%'
          },
          {
            id: 'jl-d2',
            name: 'Dormitorio 02 + Estar TV + Vacío Sala',
            area: '36.40 m²',
            color: '#4F9CF9',
            x: '18%',
            y: '35%',
            w: '24%',
            h: '16%'
          }
        ]
      },
      {
        code: 'LEVEL 01',
        label: 'Primer Nivel · Doble Altura & 4 Cocheras',
        elevation: 'NPT +0.15 m',
        area: '148.00 m²',
        bannerTop: '53%',
        bannerHeight: '20%',
        summary:
          'Sala en doble altura, comedor-cocina integrada hacia patio posterior ajardinado, dormitorio en primer nivel y amplio estacionamiento frontal para 4 vehículos (61.46 m²).',
        zones: [
          {
            id: 'jl-sala',
            name: 'Sala Doble Altura + Comedor + Cocina + Patio',
            area: '68.90 m²',
            color: '#34D399',
            x: '48%',
            y: '54%',
            w: '36%',
            h: '18%'
          },
          {
            id: 'jl-park',
            name: 'Acceso Peatonal + Estacionamiento (4 Autos)',
            area: '80.84 m²',
            color: '#D4A359',
            x: '16%',
            y: '54%',
            w: '30%',
            h: '18%'
          }
        ]
      }
    ]
  }
];

// ============================================================================
// DATOS DEL COMPARADOR INTERACTIVO ANTES / DESPUÉS (ESTILO VIGA)
// ============================================================================
const BEFORE_AFTER_COMPARISONS = [
  {
    id: 'casa-roca-bim-obra',
    code: 'CASO 01 · MODELO ESTRUCTURAL & BIM vs. OBRA TERMINADA',
    title: 'CASA ROCA 60 · Arquitectura & Estructura',
    subtitle: 'De la sección estructural y jardín escalonado BIM a la fachada entregada en Calle Intiorko',
    beforeImage: '/renders/proyecto-1029/INT 02.jpg',
    beforeFallback: '/renders/proyecto-1029/A5.jpg',
    beforeTag: 'ANTES · SECCIÓN ESTRUCTURAL & BIM',
    afterImage: '/renders/proyecto-1029/A5.jpg',
    afterFallback: '/renders/proyecto-1029/INT 02.jpg',
    afterTag: 'DESPUÉS · OBRA ENTREGADA'
  },
  {
    id: 'casa-410-concreto',
    code: 'CASO 02 · CONCRETO EXPUESTO & MEDIOS NIVELES',
    title: 'CASA 410 · Interior Estructural vs. Fachada Curva',
    subtitle: 'Losas de concreto armado visto en medios niveles y envolvente arquitectónica en madera',
    beforeImage: '/renders/proyecto-957/IN 10.jpg',
    beforeFallback: '/renders/proyecto-957/03.jpg_2K_20260917125138.jpeg',
    beforeTag: 'ESTRUCTURA · LOSAS DE CONCRETO VISTO',
    afterImage: '/renders/proyecto-957/03.jpg_2K_20260917125138.jpeg',
    afterFallback: '/renders/proyecto-957/IN 10.jpg',
    afterTag: 'ACABADO · FACHADA ESCULTÓRICA'
  },
  {
    id: 'nave-moon-light-comp',
    code: 'CASO 03 · NAVE INDUSTRIAL DE LUZ LIBRE (15×45M)',
    title: 'MOON LIGHT · Estructura Metálica Interior vs. Exterior',
    subtitle: 'Cobertura parabólica de luz libre, losa industrial y cerramiento térmico Termomuro 50 mm',
    beforeImage: '/renders/proyecto-1043/interior-mezzanine.jpg',
    beforeFallback: '/renders/proyecto-1043/fachada-perspectiva.jpg',
    beforeTag: 'INTERIOR · COBERTURA & LOSA INDUSTRIAL',
    afterImage: '/renders/proyecto-1043/fachada-perspectiva.jpg',
    afterFallback: '/renders/proyecto-1043/interior-mezzanine.jpg',
    afterTag: 'EXTERIOR · NAVE EN EJECUCIÓN'
  }
];

const YOUTUBE_SHOWCASE = [
  {
    id: 'recorrido-3d',
    tag: 'VISUALIZACIÓN & OMNI FLOW',
    duration: '4K · RECORRIDO VIRTUAL',
    title: 'Recorrido Arquitectónico 3D — Residencial',
    description:
      'Exploración espacial fotorrealista desarrollada con 3ds Max, Corona Renderer y animaciones cinematográficas Omni Flow para validar iluminación, materiales y proporciones antes de construir.',
    thumbnail: '/youtube/recorrido-3d.jpg',
    fallbackThumbnail: '/renders/proyecto-1017/A0.jpg',
    highlights: ['Iluminación Física Corona', 'Recorrido Fluido Omni Flow', 'Materialidad Real'],
    youtubeUrl: 'https://www.youtube.com/@verticalestudio'
  },
  {
    id: 'supervision-obra',
    tag: 'INGENIERÍA & CAMPO',
    duration: 'TACNA · SUPERVISIÓN TÉCNICA',
    title: 'Supervisión y Criterio Estructural en Obra — Tacna',
    description:
      'Control directo en campo: verificación de acero de refuerzo, estribado sismorresistente, recubrimientos normativos y calidad de vaciado de concreto junto a Vertical Concretos.',
    thumbnail: '/youtube/supervision-obra.jpg',
    fallbackThumbnail:
      'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1400&q=85',
    highlights: ['Seguridad Sismorresistente', 'Protección del Acero', 'Ejecución Directa'],
    youtubeUrl: 'https://www.youtube.com/@verticalestudio'
  },
  {
    id: 'flujo-bim',
    tag: 'METODOLOGÍA AUTODESK & GRAPHISOFT',
    duration: 'BIMCLOUD · ARCHICAD 29',
    title: 'Flujo BIM Archicad + Visualización Fotorrealista',
    description:
      'Cómo conectamos el modelo paramétrico en Archicad 29 con la extracción automática de metrados, planos ejecutivos y renders de presentación sin duplicar trabajo.',
    thumbnail: '/youtube/flujo-bim.jpg',
    fallbackThumbnail: '/renders/proyecto-1043/fachada-perspectiva.jpg',
    highlights: ['Modelo Único Coordinado', 'Cero Interferencias en Obra', 'BIMx Interactivo'],
    youtubeUrl: 'https://www.youtube.com/@verticalestudio'
  }
];

const METHODOLOGY_PILLARS = [
  {
    number: '01',
    icon: Compass,
    title: 'Diseño Arquitectónico Integral',
    subtitle: 'Anteproyecto · Expediente Técnico · Licencias',
    description:
      'Desarrollamos arquitectura contemporánea funcional, bioclimática y rentable. Abarcamos desde la cabida arquitectónica y el anteproyecto hasta el expediente técnico completo, trámites de licencia y compatibilización.'
  },
  {
    number: '02',
    icon: Layers,
    title: 'Gestión y Modelado BIM',
    subtitle: 'Autodesk Revit · Archicad · BIMcloud · Auditoría',
    description:
      'Construimos digitalmente el proyecto antes de iniciar obra con Autodesk Revit y Archicad. Coordinamos arquitectura, estructuras e instalaciones en entornos colaborativos para detectar interferencias y optimizar presupuestos.'
  },
  {
    number: '03',
    icon: Eye,
    title: 'Visualización 3D, UE & IA',
    subtitle: '3ds Max · Corona Renderer · Unreal Engine · IA (Anthropic & Google)',
    description:
      'Creamos imágenes fotorrealistas con 3ds Max y Corona Renderer, experiencias interactivas en tiempo real con Unreal Engine (UE) y flujos avanzados de Inteligencia Artificial integrada mediante Anthropic y Google.'
  },
  {
    number: '04',
    icon: HardHat,
    title: 'Construcción y Reforzamiento',
    subtitle: 'Vertical Estudio · Vertical Concretos · Seguridad Estructural',
    description:
      'Ejecutamos obras nuevas y reforzamiento estructural con supervisión técnica permanente en concreto armado, protección del acero, instalaciones y acabados de alta durabilidad.'
  }
];

const VERTICAL_CONCRETOS_LINES = [
  {
    code: 'VC-01 · OBRA CIVIL',
    title: 'Construcción y Casco Estructural',
    subtitle: 'Cimentaciones · Columnas · Vigas · Losas de Concreto Armado',
    description:
      'Ejecución directa de cimentaciones, zapatas, placas, columnas, vigas y losas aligeradas o macizas para viviendas, edificios multifamiliares y naves industriales con control de dosificación, vibrado y curado.',
    benefits: [
      'Control de resistencia y calidad del concreto certificado en obra',
      'Supervisión técnica permanente en campo (Tacna, Lima y sur del Perú)',
      'Acabados arquitectónicos en concreto caravista y losas industriales'
    ],
    whatsappTopic: 'Construcción y Casco Estructural (Vertical Concretos)'
  },
  {
    code: 'VC-02 · SEGURIDAD SÍSMICA',
    title: 'Reforzamiento Estructural y Ampliaciones',
    subtitle: 'Evaluación Sísmica · Encamisado · Nuevos Pisos',
    description:
      'Diagnóstico técnico y reforzamiento sismorresistente para rescatar obras mal ejecutadas, ampliar niveles con total seguridad, realizar anclajes estructurales o rehabilitar elementos afectados.',
    benefits: [
      'Evaluación estructural en campo para ampliaciones y edificios existentes',
      'Encamisado de columnas robustas, vigas y refuerzo de cimentaciones',
      'Seguridad sísmica garantizada frente a nuevas cargas'
    ],
    whatsappTopic: 'Reforzamiento Estructural / Ampliación (Vertical Concretos)'
  },
  {
    code: 'VC-03 · INSUMOS & CALIDAD',
    title: 'Separadores de Concreto y Control en Obra',
    subtitle: 'Recubrimientos Normativos · Protección del Acero',
    description:
      'Fabricación y suministro de dados separadores de concreto de alta resistencia (2.0, 2.5, 4.0, 5.0 y 7.5 cm) que aseguran el recubrimiento exacto del acero en zapatas, columnas, vigas y losas.',
    benefits: [
      'Resistencia equivalente al concreto estructural y máxima adherencia',
      'Medidas exactas para cada elemento: 2.0, 2.5, 4.0, 5.0 y 7.5 cm',
      'Abastecimiento directo para obras privadas y contratistas'
    ],
    whatsappTopic: 'Cotización de Dados Separadores de Concreto (Vertical Concretos)'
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
    projectRef: 'Coordinación Revit / Archicad · Unreal Engine · IA',
    location: 'PE · BR · ES · MX · EE.UU.',
    monogram: 'BIM',
    accent: '#7AA2F7',
    summary:
      'Soporte internacional en modelado BIM de alta complejidad, auditoría de interferencias y visualización fotorrealista.'
  }
];

const RESIDENTIAL_FAMILIES = [
  {
    family: 'Familia Ventura',
    project: 'Proyecto 1042 — Casa con Sistema SIP (3 Niveles + Azotea)',
    city: 'Tacna',
    country: 'Perú'
  },
  {
    family: 'Familia Castillo',
    project: 'Proyecto 1016 — Casa Castillo (2 Niveles + Doble Altura & Patio Comedor)',
    city: 'Tacna',
    country: 'Perú'
  },
  {
    family: 'Residencia Privada 1029',
    project: 'Casa Roca 60 — Vivienda Unifamiliar Ejecutada (Calle Intiorko)',
    city: 'Tacna',
    country: 'Perú'
  },
  {
    family: 'Familia CHL',
    project: 'Proyecto 1025 — Quinta Multifamiliar (Lote 10×25m)',
    city: 'Tacna',
    country: 'Perú'
  },
  {
    family: 'Residencia Privada 0957',
    project: 'Casa 410 — Vivienda Contemporánea en Lote Compacto 4×10m',
    city: 'Tacna',
    country: 'Perú'
  },
  {
    family: 'Residencia Privada 1015',
    project: 'Casa Line — Vivienda Unifamiliar Contemporánea',
    city: 'Tacna',
    country: 'Perú'
  },
  {
    family: 'Familia Ccallohuanca',
    project: 'Proyecto 1005 — JL House (2 Niveles + Azotea Terraza, Viñani)',
    city: 'Tacna',
    country: 'Perú'
  },
  {
    family: 'Residencia Privada de Autor 1017',
    project: 'Casa de Lujo Angular con Piscina y Doble Altura',
    city: 'Tacna / Internacional',
    country: 'Perú · EE.UU.'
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
  const [lang, setLang] = useState('es'); // 'es' | 'en'
  const [themeMode, setThemeMode] = useState('light'); // 'light' (blanco puro + sombras) | 'dark'
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');

  const isLight = themeMode === 'light';
  const isEn = lang === 'en';
  const [viewMode, setViewMode] = useState('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCorporateClientIndex, setActiveCorporateClientIndex] = useState(0);
  const [missingClientLogos, setMissingClientLogos] = useState({});

  // Estados del Explorador Interactivo de Niveles y Plantas BIM
  const [explorerProjIdx, setExplorerProjIdx] = useState(0);
  const [explorerLevelIdx, setExplorerLevelIdx] = useState(0);
  const [hoveredZoneId, setHoveredZoneId] = useState(null);

  // Estados del Comparador Interactivo Antes / Después (Estilo VIGA)
  const [activeComparisonIdx, setActiveComparisonIdx] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isSlidingBeforeAfter, setIsSlidingBeforeAfter] = useState(false);
  const comparisonBoxRef = useRef(null);

  // Refs y estados para Paneo Horizontal Interactivo
  const horizontalTrackRef = useRef(null);
  const orbitAccumRef = useRef(0);
  const [isDraggingPan, setIsDraggingPan] = useState(false);
  const [isHoveringPan, setIsHoveringPan] = useState(false);
  const [dragMoved, setDragMoved] = useState(false);
  const [panStartX, setPanStartX] = useState(0);
  const [panScrollLeft, setPanScrollLeft] = useState(0);
  const [panProgress, setPanProgress] = useState(0);

  // Ref y estado para animación de conteo de proyectos
  const metricsRef = useRef(null);
  const [metricsVisible, setMetricsVisible] = useState(false);

  // Estados de Modal de Proyecto y Lightbox
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [lightboxImage, setLightboxImage] = useState(null);
  const [copiedProjectLink, setCopiedProjectLink] = useState(false);
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const [missingImages, setMissingImages] = useState({});

  // Estado del formulario de cotización interactivo
  const [formData, setFormData] = useState({
    name: '',
    projectType: 'Obra Nueva / Vivienda Unifamiliar',
    scope: 'Diseño + BIM + Construcción',
    areaM2: 180,
    location: '',
    message: ''
  });
  const [formSent, setFormSent] = useState(false);

  // Cargar tipografía geométrica vanguardista estilo ZHA
  useEffect(() => {
    const link = document.createElement('link');
    link.href =
      'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);

    const params = new URLSearchParams(window.location.search);
    const sharedProjectId = params.get('proyecto');
    if (sharedProjectId) {
      const found = PROJECTS_DATA.find((p) => p.id === sharedProjectId);
      if (found) {
        setSelectedProject(found);
        setActiveSlideIndex(0);
        setShowPreloader(false);
      }
    }
  }, []);

  // Detectar scroll para barra minimalista transparente -> sólida
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sectionIds = [
        'inicio',
        'proyectos',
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

  // Observer para activar el conteo animado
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

  // Manejadores para Comparador Interactivo Antes / Después
  const updateComparisonSliderFromClientX = (clientX) => {
    const box = comparisonBoxRef.current;
    if (!box) return;
    const rect = box.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const pct = Math.round((x / rect.width) * 1000) / 10;
    setSliderPosition(pct);
  };

  useEffect(() => {
    if (!isSlidingBeforeAfter) return;
    const onMove = (e) => {
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      updateComparisonSliderFromClientX(clientX);
    };
    const onUp = () => setIsSlidingBeforeAfter(false);

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    window.addEventListener('touchmove', onMove, { passive: true });
    window.addEventListener('touchend', onUp);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
      window.removeEventListener('touchmove', onMove);
      window.removeEventListener('touchend', onUp);
    };
  }, [isSlidingBeforeAfter]);

  const updatePanProgress = () => {
    const el = horizontalTrackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) {
      setPanProgress(0);
      return;
    }
    setPanProgress(Math.min(100, Math.max(0, (el.scrollLeft / maxScroll) * 100)));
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
    el.scrollLeft = panScrollLeft - walk;
    orbitAccumRef.current = el.scrollLeft;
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
    el.scrollTo({ left: nextScroll, behavior: 'smooth' });
    orbitAccumRef.current = nextScroll;
  };

  const [activeFilter, setActiveFilter] = useState('Todos');
  const [hoveredProjectIndex, setHoveredProjectIndex] = useState(0);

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

  // Órbita continua automática hacia la derecha (con acumulador sub-píxel fiable)
  useEffect(() => {
    if (viewMode !== 'grid' || selectedProject || lightboxImage) return;
    let rafId;
    let lastTime = performance.now();

    const orbitStep = (now) => {
      const dt = Math.min(now - lastTime, 60);
      lastTime = now;

      const el = horizontalTrackRef.current;
      if (el && !isDraggingPan && !isHoveringPan) {
        const halfScroll = el.scrollWidth / 2;
        if (halfScroll > 50) {
          if (Math.abs(el.scrollLeft - orbitAccumRef.current) > 4) {
            orbitAccumRef.current = el.scrollLeft;
          }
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
  }, [viewMode, isDraggingPan, isHoveringPan, selectedProject, lightboxImage, filteredProjects.length]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (lightboxImage) {
          setLightboxImage(null);
          return;
        }
        if (selectedProject) {
          closeProjectModal();
          return;
        }
      }
      if (!selectedProject?.gallery?.length || lightboxImage) return;
      if (e.key === 'ArrowRight') {
        setActiveSlideIndex((prev) =>
          prev === selectedProject.gallery.length - 1 ? 0 : prev + 1
        );
      } else if (e.key === 'ArrowLeft') {
        setActiveSlideIndex((prev) =>
          prev === 0 ? selectedProject.gallery.length - 1 : prev - 1
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject, lightboxImage]);

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const currentVideo = YOUTUBE_SHOWCASE[activeVideoIndex];
  const previewProject = filteredProjects[hoveredProjectIndex] || filteredProjects[0];

  const currentExplorerProj =
    INTERACTIVE_EXPLORER_PROJECTS[explorerProjIdx] || INTERACTIVE_EXPLORER_PROJECTS[0];
  const currentExplorerLevel =
    currentExplorerProj.levels[explorerLevelIdx] || currentExplorerProj.levels[0];

  const currentComparison =
    BEFORE_AFTER_COMPARISONS[activeComparisonIdx] || BEFORE_AFTER_COMPARISONS[0];

  const openProjectModal = (project) => {
    setSelectedProject(project);
    setActiveSlideIndex(0);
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
    setCopiedProjectLink(false);
    try {
      const url = new URL(window.location.href);
      url.searchParams.delete('proyecto');
      window.history.replaceState({}, '', url.toString());
    } catch {
      // Ignorar en entornos embebidos
    }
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

  return (
    <div
      className={`min-h-screen transition-colors duration-300 selection:bg-[#D4A359] selection:text-[#090A0D] ${
        isLight ? 'bg-white text-[#090A0D]' : 'bg-[#090A0D] text-white'
      }`}
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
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
              { id: 'clientes-metricas', label: isEn ? 'Clients' : 'Clientes' },
              { id: 'metodologia', label: isEn ? 'Methodology' : 'Metodología' },
              { id: 'quienes-somos', label: isEn ? 'Studio' : 'Estudio' }
            ].map((item) => (
              <button
                key={item.id}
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

            {/* Selector Bilingüe ES | EN */}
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
              onClick={() => scrollToSection('contacto')}
              className="bg-[#00479B] hover:bg-[#D4A359] text-white hover:text-[#090A0D] font-bold px-5 py-2.5 shadow-sm transition-colors cursor-pointer"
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
                id: 'clientes-metricas',
                label: isEn ? '02 · Clients & Track Record' : '02 · Clientes & Trayectoria'
              },
              {
                id: 'metodologia',
                label: isEn ? '03 · Disciplines & Methodology' : '03 · Disciplinas & Metodología'
              },
              { id: 'quienes-somos', label: isEn ? '04 · About the Studio' : '04 · Quiénes Somos' },
              { id: 'contacto', label: isEn ? '05 · Direct Contact' : '05 · Contacto Directo' }
            ].map((item) => (
              <button
                key={item.id}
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
            <div>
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
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="relative">
                <Search className="w-4 h-4 text-[#D4A359] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={isEn ? 'Search code, SIP, luxury...' : 'Buscar código, SIP, lujo...'}
                  className={`w-full sm:w-56 border pl-10 pr-8 py-2.5 text-xs outline-none transition-colors ${
                    isLight
                      ? 'bg-white border-zinc-300 focus:border-[#004B9B] text-[#090A0D] placeholder:text-zinc-400 shadow-sm'
                      : 'bg-[#111318] border-white/15 focus:border-[#7AA2F7] text-white placeholder:text-zinc-500'
                  }`}
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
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
                  onClick={() => setViewMode('index')}
                  title={isEn ? 'ZHA Archive Index View' : 'Vista Índice Archivo ZHA'}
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
            </div>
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
                return (
                  <article
                    key={`${project.id}-${loopIdx}`}
                    onClick={() => {
                      if (!dragMoved) openProjectModal(project);
                    }}
                    className={`group shrink-0 w-[84vw] sm:w-[400px] lg:w-[430px] flex flex-col justify-between transition-all duration-500 hover:-translate-y-2 ${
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
                              Luxury Home · Tendencia Japonesa · 140 m²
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
                            className={`absolute top-0 right-0 px-3 py-2 text-[10px] uppercase tracking-[0.2em] font-bold ${
                              isLight
                                ? 'bg-[#004B9B] text-white'
                                : 'bg-[#090A0D]/80 backdrop-blur-md border-l border-b border-white/15 text-[#7AA2F7]'
                            }`}
                          >
                            {project.gallery.length} {isEn ? 'VIEWS' : 'VISTAS'}
                          </div>
                        )}

                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent p-5 flex items-end justify-between">
                          <div>
                            <span className="text-[10px] font-mono text-[#D4A359] block mb-0.5">
                              0{index + 1} / 0{filteredProjects.length}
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
          4. CLIENTES, RESPALDO & CONTEO ANIMADO DE PROYECTOS
         ===================================================================== */}
      <section
        id="clientes-metricas"
        ref={metricsRef}
        className={`py-24 sm:py-32 px-6 sm:px-12 border-b ${
          isLight ? 'bg-white border-zinc-200/80' : 'bg-[#0C0E12] border-white/[0.08]'
        }`}
      >
        <div className="max-w-[1440px] mx-auto">
          <div
            className={`flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 mb-14 border-b ${
              isLight ? 'border-zinc-200' : 'border-white/[0.08]'
            }`}
          >
            <div>
              <span className="text-[11px] uppercase tracking-[0.28em] text-[#D4A359] font-bold block mb-3">
                {isEn ? '02 · Track Record & Credentials' : '02 · Trayectoria & Respaldo'}
              </span>
              <h2
                className={`text-4xl sm:text-6xl font-light uppercase tracking-[-0.02em] ${
                  isLight ? 'text-[#090A0D]' : 'text-white'
                }`}
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {isEn ? (
                  <>
                    Clients & <span className="font-bold text-[#004B9B]">Track Record</span>
                  </>
                ) : (
                  <>
                    Clientes & <span className="font-bold text-[#004B9B]">Trayectoria</span>
                  </>
                )}
              </h2>
            </div>

            <p
              className={`text-sm font-light max-w-md leading-relaxed ${
                isLight ? 'text-zinc-600' : 'text-zinc-400'
              }`}
            >
              {isEn
                ? 'Over a thousand projects delivered spanning architectural design, precision BIM modeling, bespoke luxury residences, and on-site structural engineering.'
                : 'Más de mil proyectos desarrollados entre diseño arquitectónico, modelado BIM de precisión, viviendas únicas de lujo y reforzamiento estructural en campo.'}
            </p>
          </div>

          <div
            className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16 ${
              isLight ? '' : 'border-t border-l border-white/10 gap-0'
            }`}
          >
            {STUDIO_METRICS.map((metric, idx) => (
              <div
                key={idx}
                className={`p-8 sm:p-10 flex flex-col justify-between group transition-all ${
                  isLight
                    ? 'bg-white border border-zinc-200/80 shadow-[0_18px_45px_rgba(15,23,42,0.06)] hover:shadow-[0_24px_55px_rgba(0,75,155,0.12)] hover:-translate-y-1'
                    : 'border-r border-b border-white/10 bg-[#111318] hover:bg-[#161922]'
                }`}
              >
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#004B9B] font-bold">
                  0{idx + 1} · {isEn ? 'Metric' : 'Indicador'}
                </span>
                <div
                  className={`text-4xl sm:text-5xl lg:text-[3.4rem] font-bold my-4 tracking-tight transition-colors ${
                    isLight
                      ? 'text-[#090A0D] group-hover:text-[#004B9B]'
                      : 'text-white group-hover:text-[#D4A359]'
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
                <h3
                  className={`text-base sm:text-lg font-semibold uppercase tracking-wide ${
                    isLight ? 'text-[#090A0D]' : 'text-white'
                  }`}
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {isEn ? metric.labelEn : metric.label}
                </h3>
                <p
                  className={`text-xs font-light mt-1.5 leading-relaxed ${
                    isLight ? 'text-zinc-500' : 'text-zinc-400'
                  }`}
                >
                  {isEn ? metric.detailEn : metric.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="space-y-12">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span
                  className={`text-[11px] uppercase tracking-[0.26em] font-bold flex items-center gap-2 ${
                    isLight ? 'text-zinc-800' : 'text-zinc-300'
                  }`}
                >
                  <Building2 className="w-4 h-4 text-[#D4A359]" />
                  {isEn
                    ? 'Corporate Clients & Real Estate Developers (Select a logo to inspect scope)'
                    : 'Clientes Corporativos & Inmobiliarias (Seleccione un logo para ver alcance)'}
                </span>
                <span className="hidden sm:inline text-[10px] uppercase tracking-[0.22em] text-zinc-500">
                  PE · BR · ES · MX · EE.UU.
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                {CORPORATE_CLIENTS.map((corp, idx) => {
                  const isSelected = activeCorporateClientIndex === idx;
                  return (
                    <button
                      key={corp.id}
                      type="button"
                      onClick={() => setActiveCorporateClientIndex(idx)}
                      onMouseEnter={() => setActiveCorporateClientIndex(idx)}
                      className={`p-5 border text-left flex flex-col items-center justify-center gap-3 transition-all cursor-pointer ${
                        isSelected
                          ? isLight
                            ? 'bg-white border-[#004B9B] shadow-[0_18px_40px_rgba(0,75,155,0.14)] -translate-y-0.5'
                            : 'bg-[#161B26] border-[#D4A359] shadow-lg'
                          : isLight
                          ? 'bg-white border-zinc-200 hover:border-zinc-400 shadow-[0_8px_24px_rgba(0,0,0,0.04)] opacity-85 hover:opacity-100'
                          : 'bg-[#111318] border-white/10 hover:border-white/30 opacity-80 hover:opacity-100'
                      }`}
                    >
                      <div className="h-16 flex items-center justify-center">
                        {corp.logoImage && !missingClientLogos[corp.id] ? (
                          <img
                            src={corp.logoImage}
                            alt={`Logo ${corp.name}`}
                            onError={() =>
                              setMissingClientLogos((prev) => ({ ...prev, [corp.id]: true }))
                            }
                            className="max-h-14 w-auto object-contain"
                          />
                        ) : corp.customVectorLogo ? (
                          <BellaVistaLogo className="w-14 h-14" />
                        ) : (
                          <div
                            className={`w-14 h-14 border flex items-center justify-center font-bold text-lg tracking-wider ${
                              isLight
                                ? 'border-zinc-200 bg-zinc-50'
                                : 'border-white/15 bg-[#090A0D]'
                            }`}
                            style={{
                              fontFamily: "'Space Grotesk', sans-serif",
                              color: corp.accent
                            }}
                          >
                            {corp.monogram}
                          </div>
                        )}
                      </div>

                      <div className="text-center">
                        <p
                          className={`text-xs sm:text-sm font-bold uppercase tracking-wide ${
                            isLight ? 'text-[#090A0D]' : 'text-white'
                          }`}
                          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                        >
                          {corp.name}
                        </p>
                        <p className="text-[10px] text-zinc-500 mt-0.5">{corp.location}</p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {CORPORATE_CLIENTS[activeCorporateClientIndex] && (
                <div
                  className={`mt-5 border p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 ${
                    isLight
                      ? 'bg-white border-zinc-200 shadow-[0_20px_50px_rgba(15,23,42,0.07)]'
                      : 'bg-[#111318] border-white/15'
                  }`}
                >
                  <div className="space-y-2 max-w-3xl">
                    <div className="flex flex-wrap items-center gap-3 text-[10px] uppercase tracking-[0.22em]">
                      <span className="text-[#D4A359] font-mono font-bold">
                        {CORPORATE_CLIENTS[activeCorporateClientIndex].code}
                      </span>
                      <span className="text-zinc-400">·</span>
                      <span className="text-[#004B9B] font-bold">
                        {CORPORATE_CLIENTS[activeCorporateClientIndex].sector}
                      </span>
                      <span className="text-zinc-400">·</span>
                      <span className="text-zinc-500">
                        {CORPORATE_CLIENTS[activeCorporateClientIndex].location}
                      </span>
                    </div>

                    <h4
                      className={`text-2xl sm:text-3xl font-semibold uppercase ${
                        isLight ? 'text-[#090A0D]' : 'text-white'
                      }`}
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      {CORPORATE_CLIENTS[activeCorporateClientIndex].name}
                    </h4>

                    <p
                      className={`text-xs sm:text-sm font-light leading-relaxed ${
                        isLight ? 'text-zinc-600' : 'text-zinc-300'
                      }`}
                    >
                      {CORPORATE_CLIENTS[activeCorporateClientIndex].summary}
                    </p>
                  </div>

                  <div
                    className={`shrink-0 border p-4 lg:max-w-xs ${
                      isLight ? 'bg-zinc-50 border-zinc-200' : 'bg-[#090A0D] border-white/10'
                    }`}
                  >
                    <span className="text-[9.5px] uppercase tracking-[0.22em] text-[#D4A359] font-bold block">
                      {isEn ? 'Reference Project' : 'Proyecto de Referencia'}
                    </span>
                    <p
                      className={`text-xs font-medium mt-1 ${
                        isLight ? 'text-[#090A0D]' : 'text-white'
                      }`}
                    >
                      {CORPORATE_CLIENTS[activeCorporateClientIndex].projectRef}
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div>
              <div className="flex items-center justify-between mb-5">
                <span
                  className={`text-[11px] uppercase tracking-[0.26em] font-bold flex items-center gap-2 ${
                    isLight ? 'text-zinc-800' : 'text-zinc-300'
                  }`}
                >
                  <Users className="w-4 h-4 text-[#004B9B]" />
                  {isEn
                    ? 'Private Clients & Bespoke Residential Families'
                    : 'Clientes Particulares & Familias en Viviendas'}
                </span>
                <span className="text-[10px] uppercase tracking-[0.22em] text-zinc-500">
                  {isEn ? 'Residential Registry' : 'Registro Residencial'}
                </span>
              </div>

              <div
                className={`border divide-y ${
                  isLight
                    ? 'border-zinc-200 divide-zinc-200 bg-white shadow-[0_16px_45px_rgba(15,23,42,0.05)]'
                    : 'border-white/10 divide-white/10 bg-[#111318]'
                }`}
              >
                {RESIDENTIAL_FAMILIES.map((item, idx) => (
                  <div
                    key={idx}
                    className={`px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 transition-colors ${
                      isLight ? 'hover:bg-zinc-50' : 'hover:bg-[#161922]'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-5">
                      <span
                        className={`text-sm sm:text-base font-semibold uppercase min-w-[210px] ${
                          isLight ? 'text-[#090A0D]' : 'text-white'
                        }`}
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        {item.family}
                      </span>
                      <span
                        className={`text-xs sm:text-sm font-light ${
                          isLight ? 'text-zinc-600' : 'text-zinc-400'
                        }`}
                      >
                        {item.project}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] shrink-0">
                      <span className="text-zinc-500">{item.city}</span>
                      <span className="text-zinc-400">·</span>
                      <span className="text-[#D4A359] font-bold">{item.country}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. DISCIPLINAS & METODOLOGÍA (4 PILARES)
         ===================================================================== */}
      <section
        id="metodologia"
        className={`py-24 sm:py-32 px-6 sm:px-12 border-b ${
          isLight ? 'bg-white border-zinc-200/80' : 'border-white/[0.08]'
        }`}
      >
        <div className="max-w-[1440px] mx-auto">
          <div className="mb-16">
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#004B9B] font-bold block mb-3">
              {isEn ? '03 · Disciplines & Methodology' : '03 · Disciplinas & Metodología'}
            </span>
            <h2
              className={`text-4xl sm:text-6xl font-light uppercase tracking-[-0.02em] max-w-4xl ${
                isLight ? 'text-[#090A0D]' : 'text-white'
              }`}
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              {isEn ? (
                <>
                  Four pillars connecting{' '}
                  <span className="font-bold text-[#D4A359]">avant-garde design</span> with real
                  construction.
                </>
              ) : (
                <>
                  Cuatro pilares que conectan el{' '}
                  <span className="font-bold text-[#D4A359]">diseño de vanguardia</span> con la obra
                  real.
                </>
              )}
            </h2>
          </div>

          <div
            className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 ${
              isLight ? 'gap-6' : 'border-t border-l border-white/10'
            }`}
          >
            {(isEn ? METHODOLOGY_PILLARS_EN : METHODOLOGY_PILLARS).map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.number}
                  className={`p-8 flex flex-col justify-between transition-all group ${
                    isLight
                      ? 'bg-white border border-zinc-200/80 shadow-[0_20px_50px_rgba(15,23,42,0.06)] hover:shadow-[0_28px_60px_rgba(0,75,155,0.12)] hover:-translate-y-1'
                      : 'border-r border-b border-white/10 bg-[#080A0F] hover:bg-[#0D1119]'
                  }`}
                >
                  <div>
                    <div
                      className={`flex items-center justify-between pb-6 mb-6 border-b ${
                        isLight ? 'border-zinc-200' : 'border-white/10'
                      }`}
                    >
                      <span
                        className="text-3xl font-bold text-[#004B9B]"
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        {pillar.number}
                      </span>
                      <div
                        className={`p-2.5 border transition-colors ${
                          isLight
                            ? 'border-zinc-200 bg-zinc-50 group-hover:bg-[#004B9B] group-hover:border-[#004B9B]'
                            : 'border-white/10 group-hover:bg-[#E5A93C] group-hover:border-[#E5A93C]'
                        }`}
                      >
                        <Icon
                          className={`w-5 h-5 ${
                            isLight
                              ? 'text-[#004B9B] group-hover:text-white'
                              : 'text-[#E5A93C] group-hover:text-[#050608]'
                          }`}
                        />
                      </div>
                    </div>

                    <h3
                      className={`text-xl sm:text-2xl font-semibold uppercase tracking-tight mb-2.5 leading-snug ${
                        isLight ? 'text-[#090A0D]' : 'text-white'
                      }`}
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      {pillar.title}
                    </h3>

                    <p className="text-[10px] uppercase tracking-[0.18em] text-[#D4A359] font-bold mb-4">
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
                    className={`pt-8 mt-8 border-t ${
                      isLight ? 'border-zinc-200' : 'border-white/10'
                    }`}
                  >
                    <button
                      onClick={() => scrollToSection('contacto')}
                      className={`inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] font-bold transition-colors cursor-pointer ${
                        isLight
                          ? 'text-zinc-700 group-hover:text-[#004B9B]'
                          : 'text-slate-300 group-hover:text-[#E5A93C]'
                      }`}
                    >
                      {isEn ? 'Request Scope' : 'Solicitar Alcance'}{' '}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. QUIÉNES SOMOS & DIRECCIÓN TÉCNICA
         ===================================================================== */}
      <section
        id="quienes-somos"
        className={`py-24 sm:py-32 px-6 sm:px-12 border-b ${
          isLight ? 'bg-white border-zinc-200/80' : 'bg-[#080A0F] border-white/[0.08]'
        }`}
      >
        <div className="max-w-[1440px] mx-auto space-y-16">
          <div
            className={`grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b items-end ${
              isLight ? 'border-zinc-200' : 'border-white/[0.08]'
            }`}
          >
            <div className="lg:col-span-7 space-y-4">
              <span className="text-[11px] uppercase tracking-[0.28em] text-[#004B9B] font-bold block">
                {isEn
                  ? '04 · About Us · Multidisciplinary Boutique Practice'
                  : '04 · Quiénes Somos · Firma Boutique Multidisciplinaria'}
              </span>
              <h2
                className={`text-4xl sm:text-6xl font-light uppercase tracking-[-0.02em] leading-[1.05] ${
                  isLight ? 'text-[#090A0D]' : 'text-white'
                }`}
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {isEn ? (
                  <>
                    Architecture, <span className="font-bold text-[#D4A359]">BIM Engineering</span> &
                    Retrofitting under one standard.
                  </>
                ) : (
                  <>
                    Arquitectura, <span className="font-bold text-[#D4A359]">Ingeniería BIM</span> y
                    Reforzamiento bajo un mismo estándar.
                  </>
                )}
              </h2>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <p
                className={`text-sm sm:text-base font-light leading-relaxed ${
                  isLight ? 'text-zinc-600' : 'text-slate-300'
                }`}
              >
                {isEn ? (
                  <>
                    <strong
                      className={isLight ? 'text-[#090A0D] font-semibold' : 'text-white font-semibold'}
                    >
                      VERTICAL ESTUDIO
                    </strong>{' '}
                    alongside{' '}
                    <span className="text-[#D4A359] font-semibold">VERTICAL CONCRETOS</span> operates
                    under an exclusive boutique model—taking on a maximum of{' '}
                    <strong
                      className={isLight ? 'text-[#090A0D] font-semibold' : 'text-white font-semibold'}
                    >
                      2 comprehensive commissions simultaneously
                    </strong>
                    —to ensure direct principal oversight on bespoke luxury residences and
                    structural retrofitting.
                  </>
                ) : (
                  <>
                    <strong
                      className={isLight ? 'text-[#090A0D] font-semibold' : 'text-white font-semibold'}
                    >
                      VERTICAL ESTUDIO
                    </strong>{' '}
                    junto a{' '}
                    <span className="text-[#D4A359] font-semibold">VERTICAL CONCRETOS</span> operan
                    bajo un modelo boutique exclusivo —atendiendo un máximo de{' '}
                    <strong
                      className={isLight ? 'text-[#090A0D] font-semibold' : 'text-white font-semibold'}
                    >
                      2 encargos integrales en simultáneo
                    </strong>
                    — para garantizar dirección técnica directa en viviendas únicas de lujo y
                    reforzamiento estructural.
                  </>
                )}
              </p>
              <div className="grid grid-cols-3 gap-3 pt-2">
                <div
                  className={`border p-3.5 ${
                    isLight
                      ? 'bg-white border-zinc-200 shadow-[0_10px_25px_rgba(0,0,0,0.05)]'
                      : 'bg-[#0B0E14] border-white/10'
                  }`}
                >
                  <Building2 className="w-4 h-4 text-[#D4A359] mb-1.5" />
                  <p
                    className={`text-[10px] uppercase tracking-wider font-bold ${
                      isLight ? 'text-[#090A0D]' : 'text-white'
                    }`}
                  >
                    Vertical Estudio
                  </p>
                  <p className="text-[10px] text-zinc-500 mt-0.5">Arquitectura & BIM</p>
                </div>
                <div
                  className={`border p-3.5 ${
                    isLight
                      ? 'bg-white border-zinc-200 shadow-[0_10px_25px_rgba(0,0,0,0.05)]'
                      : 'bg-[#0B0E14] border-white/10'
                  }`}
                >
                  <HardHat className="w-4 h-4 text-[#004B9B] mb-1.5" />
                  <p
                    className={`text-[10px] uppercase tracking-wider font-bold ${
                      isLight ? 'text-[#090A0D]' : 'text-white'
                    }`}
                  >
                    Vertical Concretos
                  </p>
                  <p className="text-[10px] text-zinc-500 mt-0.5">Obras & Reforzamiento</p>
                </div>
                <div
                  className={`border p-3.5 ${
                    isLight
                      ? 'bg-white border-zinc-200 shadow-[0_10px_25px_rgba(0,0,0,0.05)]'
                      : 'bg-[#0B0E14] border-white/10'
                  }`}
                >
                  <Layers className="w-4 h-4 text-[#D4A359] mb-1.5" />
                  <p
                    className={`text-[10px] uppercase tracking-wider font-bold ${
                      isLight ? 'text-[#090A0D]' : 'text-white'
                    }`}
                  >
                    3D · UE · IA
                  </p>
                  <p className="text-[10px] text-zinc-500 mt-0.5">Anthropic & Google</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-3">
              <div
                className={`border p-3 ${
                  isLight
                    ? 'bg-white border-zinc-200 shadow-[0_24px_60px_rgba(15,23,42,0.1)]'
                    : 'bg-[#0B0E14] border-white/15'
                }`}
              >
                <div className="aspect-[4/5] overflow-hidden bg-zinc-100">
                  <img
                    src={STUDIO_CONFIG.director.photo}
                    onError={(e) => {
                      if (e.currentTarget.src !== STUDIO_CONFIG.director.fallbackPhoto) {
                        e.currentTarget.src = STUDIO_CONFIG.director.fallbackPhoto;
                      }
                    }}
                    alt="Arq. Alberto Aguilar Chanini - Fundador y Director Técnico"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="bg-[#00479B] text-white p-3.5 flex items-center justify-between mt-3">
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.24em] text-[#D4A359] font-bold">
                      Dirección Técnica
                    </p>
                    <p className="text-xs font-bold mt-0.5">{STUDIO_CONFIG.director.cap}</p>
                  </div>
                  <Award className="w-5 h-5 text-[#D4A359]" />
                </div>
              </div>
            </div>

            <div className="lg:col-span-9 space-y-5">
              <div>
                <span className="text-[10px] uppercase tracking-[0.26em] text-[#D4A359] font-bold">
                  {isEn
                    ? 'Founder & Autodesk Certified BIM Coordinator'
                    : 'Fundador & Coordinador BIM Certificado Autodesk'}
                </span>
                <h3
                  className={`text-3xl sm:text-4xl font-semibold uppercase tracking-tight mt-1 ${
                    isLight ? 'text-[#090A0D]' : 'text-white'
                  }`}
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {STUDIO_CONFIG.director.name}
                </h3>
              </div>

              <blockquote
                className={`text-lg sm:text-xl font-light border-l-2 border-[#D4A359] pl-5 py-1 leading-relaxed ${
                  isLight ? 'text-zinc-800' : 'text-slate-200'
                }`}
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {isEn
                  ? '“Great architecture unites spatial beauty with real constructability on site: every line in the BIM model must answer how it will be built in the field.”'
                  : '“Un buen proyecto arquitectónico une la belleza espacial con la constructibilidad real en obra: cada línea en el modelo BIM debe responder a cómo se va a ejecutar en campo.”'}
              </blockquote>

              <p
                className={`text-sm font-light leading-relaxed ${
                  isLight ? 'text-zinc-600' : 'text-slate-400'
                }`}
              >
                {isEn
                  ? 'Licensed architect with international experience across Brazil, the USA, Spain, and Mexico, and extensive leadership in architectural design, high-complexity BIM coordination, structural strengthening, and direct construction execution in Tacna, Southern Peru, and Lima.'
                  : STUDIO_CONFIG.director.bio}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {STUDIO_CONFIG.director.highlights.map((item, idx) => (
                  <div
                    key={idx}
                    className={`flex items-start gap-3 p-3.5 border ${
                      isLight
                        ? 'bg-white border-zinc-200 shadow-[0_8px_24px_rgba(0,0,0,0.04)]'
                        : 'bg-[#0B0E14] border-white/10'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#004B9B] shrink-0 mt-0.5" />
                    <span
                      className={`text-xs font-medium leading-snug ${
                        isLight ? 'text-zinc-800' : 'text-slate-200'
                      }`}
                    >
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          7. COTIZADOR INTERACTIVO, REDES OFICIALES & FOOTER
         ===================================================================== */}
      <footer
        id="contacto"
        className={`py-24 sm:py-32 px-6 sm:px-12 ${isLight ? 'bg-white' : 'bg-[#050608]'}`}
      >
        <div className="max-w-[1440px] mx-auto">
          <div
            className={`grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pb-20 border-b ${
              isLight ? 'border-zinc-200' : 'border-white/[0.08]'
            }`}
          >
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="text-[11px] uppercase tracking-[0.28em] text-[#004B9B] font-bold block mb-3">
                  {isEn ? '05 · Direct Contact' : '05 · Contacto Directo'}
                </span>
                <h2
                  className={`text-4xl sm:text-6xl font-light uppercase tracking-[-0.02em] ${
                    isLight ? 'text-[#090A0D]' : 'text-white'
                  }`}
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {isEn ? (
                    <>
                      Start Your <span className="font-bold text-[#D4A359]">Project</span>
                    </>
                  ) : (
                    <>
                      Iniciemos su <span className="font-bold text-[#D4A359]">Proyecto</span>
                    </>
                  )}
                </h2>
                <p
                  className={`text-sm font-light mt-4 leading-relaxed ${
                    isLight ? 'text-zinc-600' : 'text-slate-400'
                  }`}
                >
                  {isEn
                    ? 'We execute construction and structural retrofitting across Tacna, Lima, and Southern Peru, and provide international BIM coordination & luxury architectural design worldwide.'
                    : 'Atendemos ejecución de obras y reforzamiento estructural en Tacna, Lima y el sur del Perú, y diseño BIM / arquitectura de lujo a nivel internacional.'}
                </p>
              </div>

              <div
                className={`space-y-5 pt-6 border-t ${
                  isLight ? 'border-zinc-200' : 'border-white/[0.08]'
                }`}
              >
                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-[#D4A359] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.22em] text-zinc-500">
                      Estudio Principal
                    </p>
                    <p
                      className={`text-sm font-medium mt-0.5 ${
                        isLight ? 'text-[#090A0D]' : 'text-white'
                      }`}
                    >
                      {STUDIO_CONFIG.contact.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="w-5 h-5 text-[#004B9B] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.22em] text-zinc-500">
                      WhatsApp Directo
                    </p>
                    <a
                      href={`${STUDIO_CONFIG.contact.whatsappBase}?text=Hola%20Vertical%20Estudio,%20quisiera%20conversar%20sobre%20un%20proyecto.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-bold text-[#D4A359] hover:underline mt-0.5 block"
                    >
                      {STUDIO_CONFIG.contact.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail className="w-5 h-5 text-[#004B9B] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.22em] text-zinc-500">
                      Correo Electrónico
                    </p>
                    <a
                      href={`mailto:${STUDIO_CONFIG.contact.email}`}
                      className={`text-sm font-medium hover:text-[#004B9B] mt-0.5 block ${
                        isLight ? 'text-[#090A0D]' : 'text-white'
                      }`}
                    >
                      {STUDIO_CONFIG.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Globe className="w-5 h-5 text-[#D4A359] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.22em] text-zinc-500">
                      Cobertura Regional e Internacional
                    </p>
                    <p
                      className={`text-xs font-semibold mt-0.5 ${
                        isLight ? 'text-zinc-700' : 'text-slate-300'
                      }`}
                    >
                      Tacna · Moquegua · Ilo · Arequipa · Lima · PE · BR · ES · MX · EE.UU.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div
              className={`lg:col-span-7 border p-8 sm:p-10 ${
                isLight
                  ? 'bg-white border-zinc-200 shadow-[0_24px_65px_rgba(15,23,42,0.08)]'
                  : 'bg-[#0B0E14] border-white/15'
              }`}
            >
              <div
                className={`mb-6 pb-4 border-b flex items-center justify-between gap-4 ${
                  isLight ? 'border-zinc-200' : 'border-white/10'
                }`}
              >
                <div>
                  <h3
                    className={`text-2xl sm:text-3xl font-semibold uppercase tracking-tight ${
                      isLight ? 'text-[#090A0D]' : 'text-white'
                    }`}
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {isEn
                      ? 'Technical Fee & Scope Configurator'
                      : 'Configurador Técnico de Cotización'}
                  </h3>
                  <p className="text-xs text-zinc-500 mt-1">
                    {isEn
                      ? 'Select discipline, delivery mode, and surface area to send your brief directly via WhatsApp.'
                      : 'Seleccione especialidad, modalidad y área para enviar su ficha directa a WhatsApp.'}
                  </p>
                </div>
                <Calculator className="w-6 h-6 text-[#D4A359] shrink-0 hidden sm:block" />
              </div>

              <form onSubmit={handleWhatsAppSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-semibold mb-2">
                      {isEn ? 'Full Name or Company *' : 'Nombre o Empresa *'}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={isEn ? 'e.g. Mr. Carlos Mendoza' : 'Ej. Sr. Carlos Mendoza'}
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className={`w-full border px-4 py-3 text-sm outline-none ${
                        isLight
                          ? 'bg-zinc-50/70 border-zinc-300 focus:border-[#004B9B] text-[#090A0D]'
                          : 'bg-[#050608] border-white/15 focus:border-[#4F9CF9] text-white'
                      }`}
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-semibold mb-2">
                      {isEn ? 'Specialty / Project Type *' : 'Especialidad / Obra *'}
                    </label>
                    <select
                      value={formData.projectType}
                      onChange={(e) =>
                        setFormData({ ...formData, projectType: e.target.value })
                      }
                      className={`w-full border px-4 py-3 text-sm outline-none ${
                        isLight
                          ? 'bg-zinc-50/70 border-zinc-300 focus:border-[#004B9B] text-[#090A0D]'
                          : 'bg-[#050608] border-white/15 focus:border-[#4F9CF9] text-white'
                      }`}
                    >
                      <option value="Obra Nueva / Vivienda Unifamiliar">
                        {isEn
                          ? 'New Build / Single-Family Residence'
                          : 'Obra Nueva / Vivienda Unifamiliar'}
                      </option>
                      <option value="Reforzamiento Estructural / Ampliación">
                        {isEn
                          ? 'Structural Retrofitting / Expansion'
                          : 'Reforzamiento Estructural / Ampliación'}
                      </option>
                      <option value="Vivienda de Lujo (Nacional / Extranjero)">
                        {isEn
                          ? 'Bespoke Luxury Home (Peru / International)'
                          : 'Vivienda de Lujo (Nacional / Extranjero)'}
                      </option>
                      <option value="Nave Industrial / Almacén">
                        {isEn ? 'Industrial Warehouse / Logistics' : 'Nave Industrial / Almacén'}
                      </option>
                      <option value="Edificio Multifamiliar">
                        {isEn ? 'Multifamily Residential Building' : 'Edificio Multifamiliar'}
                      </option>
                      <option value="Consultoría BIM / Modelado Archicad">
                        {isEn
                          ? 'BIM Consulting / Revit & Archicad Modeling'
                          : 'Consultoría BIM / Modelado Archicad'}
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-semibold mb-2">
                    {isEn ? 'Service Delivery Mode' : 'Modalidad de Servicio'}
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {[
                      {
                        val: 'Diseño + BIM + Render',
                        label: isEn ? 'Design + BIM + 3D Render' : 'Diseño + BIM + Render'
                      },
                      {
                        val: 'Ejecución de Obra / Reforzamiento',
                        label: isEn
                          ? 'Construction / Retrofitting'
                          : 'Ejecución de Obra / Reforzamiento'
                      },
                      {
                        val: 'Diseño + BIM + Construcción',
                        label: isEn
                          ? 'Design + BIM + Turnkey Build'
                          : 'Diseño + BIM + Construcción'
                      }
                    ].map((scopeOption) => (
                      <button
                        type="button"
                        key={scopeOption.val}
                        onClick={() => setFormData({ ...formData, scope: scopeOption.val })}
                        className={`px-3 py-3 text-xs font-semibold border text-center transition-all cursor-pointer ${
                          formData.scope === scopeOption.val
                            ? 'bg-[#00479B] text-white border-[#00479B] shadow-sm'
                            : isLight
                            ? 'bg-white text-zinc-600 border-zinc-300 hover:border-zinc-500 hover:text-[#090A0D]'
                            : 'bg-[#050608] text-slate-400 border-white/10 hover:border-white/30 hover:text-white'
                        }`}
                      >
                        {scopeOption.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div
                  className={`border p-4 ${
                    isLight ? 'bg-zinc-50/70 border-zinc-200' : 'bg-[#050608] border-white/10'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="uppercase tracking-[0.18em] font-semibold text-zinc-500">
                      {isEn ? 'Estimated Floor Area' : 'Superficie Estimada'}
                    </span>
                    <span className="font-mono font-bold text-sm text-[#D4A359]">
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
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-semibold mb-2">
                      {isEn ? 'Project Location *' : 'Ubicación del Proyecto *'}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={
                        isEn
                          ? 'Tacna / Lima / USA / International'
                          : 'Tacna / Lima / Moquegua / Extranjero'
                      }
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className={`w-full border px-4 py-3 text-sm outline-none ${
                        isLight
                          ? 'bg-zinc-50/70 border-zinc-300 focus:border-[#004B9B] text-[#090A0D]'
                          : 'bg-[#050608] border-white/15 focus:border-[#4F9CF9] text-white'
                      }`}
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-semibold mb-2">
                      {isEn ? 'Technical Notes' : 'Detalle Técnico'}
                    </label>
                    <input
                      type="text"
                      placeholder={
                        isEn
                          ? 'Floors, structural audit, permits or BIM...'
                          : 'Niveles, reforzamiento, licencia o BIM...'
                      }
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className={`w-full border px-4 py-3 text-sm outline-none ${
                        isLight
                          ? 'bg-zinc-50/70 border-zinc-300 focus:border-[#004B9B] text-[#090A0D]'
                          : 'bg-[#050608] border-white/15 focus:border-[#4F9CF9] text-white'
                      }`}
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-3 bg-[#00479B] hover:bg-[#D4A359] text-white hover:text-[#050608] text-xs uppercase tracking-[0.22em] font-bold px-8 py-4 shadow-md transition-all cursor-pointer"
                  >
                    <span>
                      {isEn
                        ? 'Send Brief via WhatsApp (+51 937 388 308)'
                        : 'Enviar Ficha a WhatsApp (+51 937 388 308)'}
                    </span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>

                  {formSent && (
                    <span className="text-xs text-[#D4A359] flex items-center gap-1.5 font-semibold">
                      <CheckCircle2 className="w-4 h-4" />
                      {isEn ? 'Opening WhatsApp...' : 'Abriendo WhatsApp...'}
                    </span>
                  )}
                </div>
              </form>
            </div>
          </div>

          <div className="pt-14 pb-12">
            <span className="text-[10px] uppercase tracking-[0.28em] text-[#D4A359] font-bold">
              Ecosistema Digital Oficial
            </span>
            <div
              className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 mt-5 ${
                isLight ? 'gap-4' : 'border-t border-l border-white/10'
              }`}
            >
              {STUDIO_CONFIG.socials.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group p-5 flex flex-col justify-between transition-all ${
                    isLight
                      ? 'bg-white border border-zinc-200 hover:bg-[#00479B] shadow-[0_12px_30px_rgba(15,23,42,0.05)] hover:-translate-y-0.5'
                      : 'border-r border-b border-white/10 bg-[#080A0F] hover:bg-[#00479B]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span
                        className={`text-[10px] uppercase tracking-[0.2em] font-bold ${
                          isLight
                            ? 'text-[#004B9B] group-hover:text-[#D4A359]'
                            : 'text-[#4F9CF9] group-hover:text-[#E5A93C]'
                        }`}
                      >
                        {social.tag}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-[#D4A359]" />
                    </div>
                    <h4
                      className={`text-xl font-semibold uppercase ${
                        isLight
                          ? 'text-[#090A0D] group-hover:text-white'
                          : 'text-white'
                      }`}
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      {social.name}
                    </h4>
                    <p className="text-xs text-[#D4A359] font-mono mt-0.5">{social.handle}</p>
                    <p
                      className={`text-xs mt-2.5 font-light leading-relaxed ${
                        isLight
                          ? 'text-zinc-600 group-hover:text-white/90'
                          : 'text-slate-400 group-hover:text-white/90'
                      }`}
                    >
                      {social.description}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div
            className={`pt-8 border-t flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] uppercase tracking-[0.22em] ${
              isLight ? 'border-zinc-200 text-zinc-500' : 'border-white/10 text-slate-500'
            }`}
          >
            <div className="flex items-center gap-3.5">
              <VerticalBrandMark className="w-10 h-10 shrink-0" />
              <span>
                © {new Date().getFullYear()} VERTICAL ESTUDIO · VERTICAL CONCRETOS
              </span>
            </div>
            <p>Arq. Alberto Aguilar Chanini · CAP N° 25735 · PE · BR · ES · MX</p>
          </div>
        </div>
      </footer>

      {/* =====================================================================
          8. MODAL DE FICHA TÉCNICA DE PROYECTO (ESTILO ZHA DARK)
         ===================================================================== */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-black/94 backdrop-blur-md flex items-center justify-center p-2 sm:p-5"
          onClick={closeProjectModal}
        >
          <div
            className="bg-[#090C12] text-white max-w-6xl w-full max-h-[94vh] overflow-y-auto lg:overflow-hidden border border-white/20 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 lg:h-[90vh]">
              <div className="lg:col-span-7 bg-[#040507] text-white flex flex-col justify-between lg:h-full overflow-hidden">
                {(() => {
                  const slides =
                    selectedProject.gallery && selectedProject.gallery.length > 0
                      ? selectedProject.gallery
                      : [{ src: selectedProject.image, caption: selectedProject.title }];
                  const currentSlide = slides[activeSlideIndex] || slides[0];

                  return (
                    <>
                      <div className="relative flex-1 min-h-[54vh] lg:min-h-0 w-full overflow-hidden flex items-center justify-center bg-[#040507]">
                        {selectedProject.isPendingDesign || currentSlide.isPendingDesign ? (
                          <div className="w-full h-full bg-[#040507] flex flex-col items-center justify-center p-10 text-center select-none relative">
                            <div className="absolute inset-8 border border-white/[0.08] pointer-events-none" />
                            <div className="w-16 h-[1px] bg-[#D4A359] mb-6" />
                            <span className="text-xs uppercase tracking-[0.36em] text-[#D4A359] font-bold mb-3">
                              EN PROCESO DE DISEÑO
                            </span>
                            <h4
                              className="text-3xl sm:text-5xl font-light uppercase tracking-[0.24em] text-white"
                              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                            >
                              {selectedProject.title}
                            </h4>
                            <p className="text-xs uppercase tracking-[0.24em] text-zinc-400 mt-4 max-w-md leading-relaxed">
                              Luxury Home · Tendencia Japonesa · Predio 140 m² (2 Personas)
                            </p>
                            <p className="text-[11px] uppercase tracking-[0.2em] text-zinc-500 mt-1.5">
                              Condominio María Luisa Morris · Tacna, Perú
                            </p>
                            <div className="mt-8 inline-flex items-center gap-2.5 px-4 py-2 border border-white/15 bg-white/[0.02] text-[10px] uppercase tracking-[0.28em] text-zinc-300">
                              <span className="w-2 h-2 rounded-full bg-[#D4A359] animate-pulse" />
                              <span>Visualización Arquitectónica Próximamente</span>
                            </div>
                          </div>
                        ) : (
                          <>
                            <img
                              src={currentSlide.src}
                              alt=""
                              aria-hidden="true"
                              className="absolute inset-0 w-full h-full object-cover blur-2xl scale-110 opacity-30 pointer-events-none"
                            />

                            <img
                              src={currentSlide.src}
                              alt={currentSlide.caption || selectedProject.title}
                              onClick={() => setLightboxImage(currentSlide)}
                              onError={(e) => {
                                if (
                                  currentSlide.fallback &&
                                  e.currentTarget.src !== currentSlide.fallback
                                ) {
                                  e.currentTarget.src = currentSlide.fallback;
                                }
                              }}
                              className="relative z-10 w-full h-full object-contain cursor-zoom-in transition-transform duration-500"
                            />
                          </>
                        )}

                        <div className="absolute z-20 top-0 left-0 bg-[#00479B] px-4 py-2 text-[10px] uppercase tracking-[0.24em] font-bold text-white">
                          {selectedProject.code}
                        </div>

                        {!selectedProject.isPendingDesign && !currentSlide.isPendingDesign && (
                          <button
                            onClick={() => setLightboxImage(currentSlide)}
                            title="Ver render en pantalla completa"
                            className="absolute z-20 top-0 right-0 bg-[#050608]/90 hover:bg-[#E5A93C] text-white hover:text-[#050608] px-4 py-2 text-[10px] uppercase tracking-[0.2em] font-bold border-l border-b border-white/15 flex items-center gap-1.5 transition-colors cursor-pointer"
                          >
                            <Maximize2 className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline">Ampliar</span>
                          </button>
                        )}

                        {slides.length > 1 && !selectedProject.isPendingDesign && (
                          <>
                            <button
                              type="button"
                              onClick={handlePrevSlide}
                              aria-label="Vista anterior"
                              className="absolute z-20 left-3 top-1/2 -translate-y-1/2 bg-[#050608]/85 hover:bg-[#D4A359] text-white hover:text-[#050608] p-2.5 border border-white/20 transition-colors cursor-pointer"
                            >
                              <ChevronLeft className="w-5 h-5" />
                            </button>
                            <button
                              type="button"
                              onClick={handleNextSlide}
                              aria-label="Vista siguiente"
                              className="absolute z-20 right-3 top-1/2 -translate-y-1/2 bg-[#050608]/85 hover:bg-[#D4A359] text-white hover:text-[#050608] p-2.5 border border-white/20 transition-colors cursor-pointer"
                            >
                              <ChevronRight className="w-5 h-5" />
                            </button>
                          </>
                        )}

                        <div className="absolute z-20 bottom-0 inset-x-0 bg-gradient-to-t from-black/95 via-black/75 to-transparent px-5 py-3.5 flex items-center justify-between gap-3 text-xs">
                          <span className="text-slate-100 truncate">{currentSlide.caption}</span>
                          <span className="shrink-0 text-[#E5A93C] font-mono text-xs font-bold">
                            {activeSlideIndex + 1} / {slides.length}
                          </span>
                        </div>
                      </div>

                      {slides.length > 1 && (
                        <div className="p-2.5 bg-[#050608] border-t border-white/10 flex items-center gap-2 overflow-x-auto shrink-0">
                          {slides.map((slide, idx) => (
                            <button
                              key={idx}
                              onClick={() => setActiveSlideIndex(idx)}
                              className={`relative w-14 h-16 sm:w-16 sm:h-20 shrink-0 overflow-hidden border transition-all cursor-pointer ${
                                activeSlideIndex === idx
                                  ? 'border-[#E5A93C] opacity-100'
                                  : 'border-transparent opacity-45 hover:opacity-90'
                              }`}
                            >
                              <img
                                src={slide.src}
                                alt={slide.caption}
                                onError={(e) => {
                                  if (slide.fallback && e.currentTarget.src !== slide.fallback) {
                                    e.currentTarget.src = slide.fallback;
                                  }
                                }}
                                className="w-full h-full object-cover"
                              />
                            </button>
                          ))}
                        </div>
                      )}
                    </>
                  );
                })()}
              </div>

              <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-6 lg:h-full lg:overflow-y-auto">
                <div className="space-y-6">
                  <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.26em] text-[#4F9CF9] font-bold">
                        {selectedProject.category} · {selectedProject.status}
                      </span>
                      <h3
                        className="text-2xl sm:text-3xl font-semibold uppercase tracking-tight text-white mt-1.5"
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        {selectedProject.title}
                      </h3>
                      <p className="text-xs text-slate-400 mt-1">
                        {selectedProject.location} · {selectedProject.year}
                      </p>
                      {selectedProject.client && (
                        <p className="text-xs text-[#E5A93C] font-semibold mt-1.5">
                          Cliente: {selectedProject.client}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={handleCopyProjectLink}
                        title="Copiar enlace directo a este proyecto"
                        className="bg-[#0E131D] hover:bg-[#162C4E] text-slate-200 hover:text-white px-3 py-2.5 border border-white/15 text-[10px] uppercase tracking-[0.18em] font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        {copiedProjectLink ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span className="text-emerald-400">Copiado</span>
                          </>
                        ) : (
                          <>
                            <Share2 className="w-3.5 h-3.5 text-[#D4A359]" />
                            <span className="hidden sm:inline">Enlace</span>
                          </>
                        )}
                      </button>

                      <button
                        onClick={closeProjectModal}
                        className="bg-[#00479B] hover:bg-[#E5A93C] text-white hover:text-[#050608] p-2.5 transition-colors cursor-pointer"
                        aria-label="Cerrar ficha técnica"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs bg-[#0E131D] p-4 border border-white/10">
                    <div>
                      <span className="uppercase tracking-[0.16em] text-slate-400 block text-[10px]">
                        Superficie / Alcance
                      </span>
                      <span className="font-semibold text-white mt-0.5 block">
                        {selectedProject.area}
                      </span>
                    </div>
                    <div>
                      <span className="uppercase tracking-[0.16em] text-slate-400 block text-[10px]">
                        Sistema Constructivo
                      </span>
                      <span className="font-semibold text-white mt-0.5 block">
                        {selectedProject.system || 'Concreto Armado & BIM'}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-slate-300 font-light leading-relaxed">
                    {selectedProject.summary}
                  </p>

                  <div className="bg-[#0E131D] border border-white/10 p-5 space-y-2.5">
                    <p className="text-[10px] uppercase tracking-[0.24em] text-[#E5A93C] font-bold">
                      Especificaciones & Criterios Técnicos
                    </p>
                    <ul className="space-y-2">
                      {selectedProject.specs.map((spec, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200 font-light"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#4F9CF9] shrink-0 mt-0.5" />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="text-[10px] uppercase tracking-[0.22em] text-slate-400 mb-2">
                      Tecnología & Sistema Aplicado
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.software.map((tool) => (
                        <span
                          key={tool}
                          className="text-xs bg-[#050608] border border-[#4F9CF9]/30 px-3 py-1 font-medium text-slate-200"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  {selectedProject.tags && (
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] font-mono text-[#4F9CF9] font-semibold"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                  <a
                    href={selectedProject.externalLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#00479B] hover:bg-[#0058C2] text-white text-xs uppercase tracking-[0.18em] font-bold px-5 py-3 transition-colors"
                  >
                    <span>{selectedProject.externalLabel}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#E5A93C]" />
                  </a>

                  <a
                    href={`${STUDIO_CONFIG.contact.whatsappBase}?text=Hola%20Vertical%20Estudio,%20quisiera%20solicitar%20información%20sobre%20un%20proyecto%20similar%20a%20${encodeURIComponent(
                      selectedProject.title
                    )}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs uppercase tracking-[0.18em] font-bold text-[#E5A93C] hover:underline"
                  >
                    Cotizar proyecto similar →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          9. VISOR DE PANTALLA COMPLETA (LIGHTBOX 100%)
         ===================================================================== */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
        >
          <button
            onClick={() => setLightboxImage(null)}
            className="absolute top-5 right-5 bg-[#00479B] hover:bg-[#E5A93C] text-white hover:text-[#050608] p-3 border border-white/20 transition-colors cursor-pointer z-10"
            aria-label="Cerrar pantalla completa"
          >
            <X className="w-6 h-6" />
          </button>

          <div
            className="max-w-6xl max-h-[92vh] flex flex-col items-center justify-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={lightboxImage.src}
              alt={lightboxImage.caption}
              className="max-h-[84vh] max-w-full object-contain shadow-2xl"
            />
            {lightboxImage.caption && (
              <p className="text-xs sm:text-sm text-white/95 text-center bg-[#0B0E14]/95 px-4 py-2 border border-[#E5A93C]/40">
                {lightboxImage.caption}
              </p>
            )}
          </div>
        </div>
      )}

      {/* =====================================================================
          10. BOTÓN FLOTANTE DE WHATSAPP PERSISTENTE (CONVERSIÓN INMEDIATA)
         ===================================================================== */}
      <a
        href={`${STUDIO_CONFIG.contact.whatsappBase}?text=Hola%20VERTICAL%20ESTUDIO,%20visité%20su%20portafolio%20web%20y%20me%20gustaría%20consultar%20por%20un%20proyecto.`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={isEn ? 'Contact Vertical Estudio on WhatsApp' : 'Contactar por WhatsApp a Vertical Estudio'}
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
