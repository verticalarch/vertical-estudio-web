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
// LOGOTIPO OFICIAL DE VERTICAL ESTUDIO (PNG FONDO TRANSPARENTE + RESPALDO SVG)
// ============================================================================
function VerticalBrandMark({ className = 'w-10 h-10' }) {
  const candidateSources = [
    '/logo-vertical-estudio.png',
    '/logo-vertical.png',
    '/logo.png'
  ];
  const [sourceIndex, setSourceIndex] = useState(0);
  const [processedPngSrc, setProcessedPngSrc] = useState(null);
  const [allFailed, setAllFailed] = useState(false);

  const handleImageLoad = (e) => {
    const img = e.currentTarget;
    try {
      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth || 240;
      canvas.height = img.naturalHeight || 240;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0);
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;

      const topLeftIsWhite = data[0] > 235 && data[1] > 235 && data[2] > 235 && data[3] > 235;
      if (topLeftIsWhite) {
        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          if (r > 235 && g > 235 && b > 235) {
            data[i + 3] = 0;
          }
        }
        ctx.putImageData(imageData, 0, 0);
        setProcessedPngSrc(canvas.toDataURL('image/png'));
      } else {
        setProcessedPngSrc(img.src);
      }
    } catch {
      setProcessedPngSrc(img.src);
    }
  };

  const handleImageError = () => {
    if (sourceIndex < candidateSources.length - 1) {
      setSourceIndex((prev) => prev + 1);
      setProcessedPngSrc(null);
    } else {
      setAllFailed(true);
    }
  };

  if (!allFailed) {
    return (
      <img
        src={processedPngSrc || candidateSources[sourceIndex]}
        alt="VERTICAL ESTUDIO — Architects | Engineers"
        onLoad={!processedPngSrc ? handleImageLoad : undefined}
        onError={handleImageError}
        className={`${className} object-contain select-none`}
      />
    );
  }

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Isotipo Vertical Estudio"
    >
      <defs>
        <clipPath id="verticalOuterSquircle">
          <rect x="10" y="10" width="100" height="100" rx="22" />
        </clipPath>

        <mask id="verticalTransparentCuts">
          <rect x="0" y="0" width="120" height="120" fill="white" />
          <path d="M40 4H51L24 116H13L40 4Z" fill="black" />
          <path
            d="M47 73L56 39C58.2 30.8 63.5 26 70.5 26C77.5 26 82.8 30.8 85 39L94 73C95.4 78.2 91.6 83 86.2 83H54.8C49.4 83 45.6 78.2 47 73Z"
            fill="black"
          />
          <path
            d="M59.5 72.5L65.2 46C66.2 41.5 68.5 39 71.2 39C72.6 39 73.8 39.5 74.6 40.5L66.8 72.5H59.5Z"
            fill="white"
          />
          <path
            d="M73.5 72.5L78.4 51.5L83.2 72.5H73.5Z"
            fill="white"
          />
        </mask>
      </defs>

      <g clipPath="url(#verticalOuterSquircle)" mask="url(#verticalTransparentCuts)">
        <path d="M0 0H46L19 120H0V0Z" fill="#FFB400" />
        <path d="M46 0H120V120H19L46 0Z" fill="#00479B" />
        <path d="M56 36H76L68 76H56V36Z" fill="#00479B" />
        <path d="M72 46H87V76H70L72 46Z" fill="#FFB400" />
      </g>
    </svg>
  );
}

// ============================================================================
// PRELOADER CINEMATOGRÁFICO CON ENSAMBLAJE ESTRUCTURAL (0% -> 100%)
// ============================================================================
function ArchitecturalPreloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [logoLanded, setLogoLanded] = useState(false);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    // Inicia el descenso continuo y suave del logotipo en el siguiente frame
    const dropRaf = requestAnimationFrame(() => {
      setLogoLanded(true);
    });

    const start = performance.now();
    // Conteo rápido y dinámico (0% -> 100% en 850ms)
    const countDuration = 850;
    let rafId;

    const tick = (now) => {
      const elapsed = now - start;
      const linear = Math.min(1, elapsed / countDuration);
      // Curva ágil para el porcentaje
      const easedPct = 1 - Math.pow(1 - linear, 1.65);
      const pct = Math.min(100, Math.round(easedPct * 100));
      setProgress(pct);

      if (linear < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        // Espera breve a que el descenso lento del logo termine de asentarse
        setTimeout(() => {
          setClosing(true);
          setTimeout(() => {
            onComplete();
          }, 480);
        }, 420);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(dropRaf);
      cancelAnimationFrame(rafId);
    };
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[100] bg-[#050608] flex flex-col justify-between p-6 sm:p-12 transition-all duration-500 ease-out ${
        closing ? 'opacity-0 pointer-events-none scale-[1.015]' : 'opacity-100'
      }`}
    >
      {/* Cabecera Técnica */}
      <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.28em] text-zinc-500 font-mono">
        <span>VERTICAL ESTUDIO · VERTICAL CONCRETOS</span>
        <span className="text-[#D4A359]">BIM · ARQ · ESTRUCTURAS</span>
      </div>

      {/* Centro: Ensamblaje del Isotipo + Línea de Izaje */}
      <div className="flex flex-col items-center justify-center relative my-auto">
        {/* Cable / Eje vertical superior estilo grúa con contracción continua */}
        <div
          className="w-[1px] bg-gradient-to-b from-transparent via-[#D4A359] to-[#FFB400]"
          style={{
            height: logoLanded ? '22px' : '76px',
            transition: 'height 1250ms cubic-bezier(0.22, 1, 0.36, 1)'
          }}
        />

        {/* Isotipo con caída continua, fluida y pausada (1.25s sin saltos) */}
        <div
          style={{
            transform: logoLanded ? 'translateY(0px)' : 'translateY(-54px)',
            transition: 'transform 1250ms cubic-bezier(0.22, 1, 0.36, 1)'
          }}
        >
          <VerticalBrandMark className="w-24 h-24 sm:w-32 sm:h-32 drop-shadow-[0_0_35px_rgba(0,71,155,0.45)]" />
        </div>

        {/* Base estructural de apoyo */}
        <div className="w-36 sm:w-48 h-[1px] bg-white/15 mt-4 relative overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#00479B] via-[#7AA2F7] to-[#FFB400] transition-all duration-100 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div
          className="mt-5 text-center transition-opacity duration-500"
          style={{ opacity: logoLanded ? 1 : 0.3 }}
        >
          <p
            className="text-lg sm:text-2xl font-bold uppercase tracking-[0.38em] text-white"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            VERTICAL ESTUDIO
          </p>
          <p className="text-[10px] uppercase tracking-[0.28em] text-[#D4A359] mt-1.5">
            {progress < 45
              ? 'Cargando Modelo BIM...'
              : progress < 90
              ? 'Verificando Seguridad Estructural...'
              : 'Portafolio Listo'}
          </p>
        </div>
      </div>

      {/* Pie: Contador Gigante 000 -> 100% */}
      <div className="flex items-end justify-between border-t border-white/10 pt-5">
        <div className="text-[10px] uppercase tracking-[0.24em] text-zinc-400">
          Tacna · Lima · PE · BR · ES · MX · EE.UU.
        </div>
        <div
          className="text-5xl sm:text-7xl font-bold tracking-tighter text-white leading-none font-mono"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          {String(progress).padStart(3, '0')}
          <span className="text-xl sm:text-2xl text-[#FFB400] ml-1">%</span>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// SCROLLYTELLING INTERACTIVO 3D (147 FOTOGRAMAS CONTROLADOS POR SCROLL)
// ============================================================================
const BELLAVISTA_FRAME_COUNT = 147;
const getBellavistaFrameUrl = (index) => {
  const padded = String(Math.max(0, Math.min(BELLAVISTA_FRAME_COUNT - 1, index))).padStart(3, '0');
  return `/secuencia-bellavista/frame_${padded}_delay-0.1s.webp`;
};

function BellavistaScrollytellingHero({
  onExploreProjects,
  onExploreBim,
  onOpenBellavistaProject
}) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const imagesRef = useRef(new Array(BELLAVISTA_FRAME_COUNT));
  const currentFrameRef = useRef(0);
  const targetFrameRef = useRef(0);
  const isAutoPlayingRef = useRef(false);

  const [scrollPct, setScrollPct] = useState(0);
  const [loadedFrames, setLoadedFrames] = useState(0);
  const [firstFrameReady, setFirstFrameReady] = useState(false);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [pureViewMode, setPureViewMode] = useState(false);

  // Dibujar un fotograma ajustado a pantalla completa (object-cover sin recortar edificio)
  const drawFrameToCanvas = (frameIdx) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let img = imagesRef.current[frameIdx];
    // Si el fotograma exacto aún no termina de bajar, buscar el más cercano ya cargado
    if (!img || !img.complete || img.naturalWidth === 0) {
      for (let offset = 1; offset < BELLAVISTA_FRAME_COUNT; offset++) {
        const prev = imagesRef.current[frameIdx - offset];
        if (prev && prev.complete && prev.naturalWidth > 0) {
          img = prev;
          break;
        }
        const next = imagesRef.current[frameIdx + offset];
        if (next && next.complete && next.naturalWidth > 0) {
          img = next;
          break;
        }
      }
    }
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const targetW = Math.round(rect.width * dpr);
    const targetH = Math.round(rect.height * dpr);

    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    const cw = canvas.width;
    const ch = canvas.height;
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;

    const scale = Math.max(cw / iw, ch / ih);
    const drawW = iw * scale;
    const drawH = ih * scale;
    const drawX = (cw - drawW) / 2;
    const drawY = (ch - drawH) / 2;

    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, drawX, drawY, drawW, drawH);
  };

  // Precarga escalonada de los 147 fotogramas .webp
  useEffect(() => {
    let isCancelled = false;
    let loadedCount = 0;

    const loadSingleFrame = (idx) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = getBellavistaFrameUrl(idx);
      img.onload = () => {
        if (isCancelled) return;
        imagesRef.current[idx] = img;
        loadedCount += 1;
        if (idx === 0) {
          setFirstFrameReady(true);
          drawFrameToCanvas(0);
        }
        if (loadedCount % 5 === 0 || loadedCount === BELLAVISTA_FRAME_COUNT) {
          setLoadedFrames(loadedCount);
        }
      };
      img.onerror = () => {
        if (isCancelled) return;
        loadedCount += 1;
        if (loadedCount % 10 === 0 || loadedCount === BELLAVISTA_FRAME_COUNT) {
          setLoadedFrames(loadedCount);
        }
      };
    };

    // Cargar primero el cuadro 0 y fotogramas clave cada 6 cuadros para respuesta instantánea
    loadSingleFrame(0);
    for (let i = 1; i < BELLAVISTA_FRAME_COUNT; i += 6) {
      loadSingleFrame(i);
    }
    // Cargar el resto de fotogramas intermedios
    const restTimer = setTimeout(() => {
      for (let i = 1; i < BELLAVISTA_FRAME_COUNT; i++) {
        if (i % 6 !== 0) loadSingleFrame(i);
      }
    }, 120);

    return () => {
      isCancelled = true;
      clearTimeout(restTimer);
    };
  }, []);

  // Sincronización suave con la rueda del ratón (Scroll) y modo Auto-Play
  useEffect(() => {
    isAutoPlayingRef.current = isAutoPlaying;
  }, [isAutoPlaying]);

  useEffect(() => {
    const handleScroll = () => {
      if (isAutoPlayingRef.current) return;
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const scrollableDistance = rect.height - window.innerHeight;
      if (scrollableDistance <= 0) return;

      const scrolledInside = Math.min(Math.max(-rect.top, 0), scrollableDistance);
      const progress = scrolledInside / scrollableDistance;
      targetFrameRef.current = progress * (BELLAVISTA_FRAME_COUNT - 1);
      setScrollPct(Math.round(progress * 100));
    };

    const handleResize = () => {
      drawFrameToCanvas(Math.round(currentFrameRef.current));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);
    handleScroll();

    let rafId;
    const renderLoop = () => {
      if (isAutoPlayingRef.current) {
        targetFrameRef.current += 0.38;
        if (targetFrameRef.current >= BELLAVISTA_FRAME_COUNT - 1) {
          targetFrameRef.current = 0;
        }
        setScrollPct(Math.round((targetFrameRef.current / (BELLAVISTA_FRAME_COUNT - 1)) * 100));
      }

      // Interpolación física (lerp) para movimiento sedoso al girar la rueda del mouse
      const diff = targetFrameRef.current - currentFrameRef.current;
      if (Math.abs(diff) > 0.04) {
        currentFrameRef.current += diff * 0.16;
        drawFrameToCanvas(Math.round(currentFrameRef.current));
      }

      rafId = requestAnimationFrame(renderLoop);
    };

    rafId = requestAnimationFrame(renderLoop);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(rafId);
    };
  }, []);

  // Determinar etapa narrativa según el avance del scroll (0% -> 100%)
  const currentStage =
    scrollPct < 36
      ? {
          step: '01 · EJECUCIÓN EN OBRA & ACABADOS',
          title: 'Del Casco Estructural',
          highlight: 'a la Arquitectura Viva.',
          subtitle:
            'Gira la rueda del ratón para construir en tiempo real el Multifamiliar Bellavista (1044): andamios, revestimientos y control técnico en campo.',
          accent: '#FFB400'
        }
      : scrollPct < 72
      ? {
          step: '02 · ENVOLVENTE & ÓRBITA BIM',
          title: 'Carpintería, Luz Cálida',
          highlight: '& Precisión Espacial.',
          subtitle:
            'Cristales templados, barandas limpias, iluminación LED integrada y transición orbital desde la esquina hacia la elevación frontal.',
          accent: '#7AA2F7'
        }
      : {
          step: '03 · DETALLE ARQUITECTÓNICO & AZOTEA',
          title: 'Viviendas Únicas',
          highlight: '& Alta Ingeniería.',
          subtitle:
            'Pérgola social en azotea, voladizos limpios y estándares de diseño boutique (máximo 2 proyectos en simultáneo).',
          accent: '#D4A359'
        };

  const loadPercent = Math.round((loadedFrames / BELLAVISTA_FRAME_COUNT) * 100);

  return (
    <section
      id="inicio"
      ref={containerRef}
      className="relative h-[420vh] w-full bg-[#090A0D] border-b border-white/[0.08]"
    >
      {/* Lienzo Fijo (Sticky Viewport 100% Pantalla) mientras el usuario recorre los 147 fotogramas */}
      <div className="sticky top-0 left-0 h-screen min-h-[100dvh] w-full overflow-hidden flex flex-col justify-between">
        {/* Imagen de respaldo instantánea mientras carga el frame 000 */}
        {!firstFrameReady && (
          <img
            src="/renders/proyecto-1044/1.jpg"
            alt="Multifamiliar Bellavista 1044 — Vertical Estudio"
            className="absolute inset-0 w-full h-full object-cover brightness-90"
          />
        )}

        {/* Canvas Interactivo de 147 Fotogramas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full block"
        />

        {/* Viñeta sutil para legibilidad tipográfica sin tapar el edificio */}
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-500"
          style={{
            opacity: pureViewMode ? 0.1 : 0.85,
            background:
              'linear-gradient(to top, rgba(9,10,13,0.92) 0%, rgba(9,10,13,0.22) 38%, rgba(9,10,13,0.45) 100%)'
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-500"
          style={{
            opacity: pureViewMode ? 0.05 : 0.72,
            background:
              'linear-gradient(to right, rgba(9,10,13,0.82) 0%, rgba(9,10,13,0.12) 48%, transparent 100%)'
          }}
        />

        {/* Barra Superior Espaciadora + Indicador Técnico de Fotograma */}
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 sm:px-12 pt-24 sm:pt-28 flex items-start justify-between gap-4">
          <div
            className={`transition-opacity duration-500 ${
              pureViewMode ? 'opacity-0 pointer-events-none' : 'opacity-100'
            }`}
          >
            <div className="inline-flex items-center gap-2.5 bg-[#090A0D]/80 backdrop-blur-md border border-white/15 px-3.5 py-2">
              <span
                className="w-2 h-2 rounded-full animate-pulse"
                style={{ backgroundColor: currentStage.accent }}
              />
              <span className="text-[10px] uppercase tracking-[0.24em] font-bold text-white">
                {currentStage.step}
              </span>
            </div>
          </div>

          {/* Telemetría de Secuencia 3D en Esquina Superior Derecha */}
          <div className="bg-[#090A0D]/80 backdrop-blur-md border border-white/15 px-3.5 py-2 text-right font-mono">
            <div className="text-[10px] uppercase tracking-[0.2em] text-[#D4A359] font-bold">
              FRAME {String(Math.round((scrollPct / 100) * (BELLAVISTA_FRAME_COUNT - 1)) + 1).padStart(3, '0')} / {BELLAVISTA_FRAME_COUNT}
            </div>
            <div className="text-[9px] uppercase tracking-[0.18em] text-zinc-400">
              {loadPercent < 100 ? `Cargando secuencia ${loadPercent}%` : 'Scrollytelling 3D Activo'}
            </div>
          </div>
        </div>

        {/* Sello Discreto de Marca en la parte superior central */}
        <div
          className={`relative z-10 pointer-events-none flex flex-col items-center text-center px-6 transition-opacity duration-500 ${
            pureViewMode || scrollPct > 12 ? 'opacity-0' : 'opacity-90'
          }`}
        >
          <VerticalBrandMark className="w-16 h-16 sm:w-20 sm:h-20 drop-shadow-[0_10px_28px_rgba(0,0,0,0.85)]" />
          <span
            className="mt-2.5 text-xs sm:text-sm font-bold uppercase tracking-[0.4em] text-white drop-shadow"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            VERTICAL ESTUDIO
          </span>
        </div>

        {/* Contenido Inferior Dinámico + Controles Interactivos */}
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 sm:px-12 pb-8 sm:pb-12">
          <div
            className={`transition-all duration-500 ${
              pureViewMode
                ? 'opacity-0 translate-y-4 pointer-events-none'
                : 'opacity-100 translate-y-0'
            }`}
          >
            <h1
              className="text-3xl sm:text-5xl lg:text-[4.2rem] font-light uppercase leading-[1.02] tracking-[-0.025em] text-white max-w-4xl drop-shadow-[0_4px_24px_rgba(0,0,0,0.75)]"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              {currentStage.title}{' '}
              <span className="font-bold" style={{ color: currentStage.accent }}>
                {currentStage.highlight}
              </span>
            </h1>

            <p className="text-xs sm:text-sm text-zinc-200 font-light tracking-wide max-w-xl mt-3 drop-shadow">
              {currentStage.subtitle}
            </p>
          </div>

          {/* Barra de Progreso de Construcción + Botones de Acción */}
          <div className="mt-6 pt-5 border-t border-white/15 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenBellavistaProject}
                className="inline-flex items-center gap-2.5 bg-[#00479B] hover:bg-[#D4A359] text-white hover:text-[#090A0D] text-[10.5px] uppercase tracking-[0.2em] font-bold px-5 py-3 transition-colors cursor-pointer"
              >
                <span>Ver Ficha Bellavista 1044</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={onExploreProjects}
                className="inline-flex items-center gap-2 bg-black/55 hover:bg-black/80 backdrop-blur-md border border-white/20 hover:border-[#D4A359] text-white hover:text-[#D4A359] text-[10.5px] uppercase tracking-[0.2em] px-5 py-3 transition-colors cursor-pointer"
              >
                <span>Más Proyectos</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={onExploreBim}
                className="hidden sm:inline-flex items-center gap-2 bg-black/55 hover:bg-black/80 backdrop-blur-md border border-white/20 hover:border-[#7AA2F7] text-zinc-200 hover:text-[#7AA2F7] text-[10.5px] uppercase tracking-[0.2em] px-5 py-3 transition-colors cursor-pointer"
              >
                <span>Niveles BIM</span>
              </button>
            </div>

            {/* Indicador de Scroll + Control Auto-Play + Vista Pura */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-3 bg-[#090A0D]/80 backdrop-blur-md border border-white/15 px-3.5 py-2">
                <span className="text-[9.5px] uppercase tracking-[0.2em] text-zinc-400">
                  {isAutoPlaying ? 'Reproducción Continua' : 'Mueve la rueda'}
                </span>
                <div className="w-24 sm:w-32 h-1.5 bg-white/15 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#FFB400] via-[#7AA2F7] to-[#D4A359] transition-all duration-100"
                    style={{ width: `${Math.max(4, scrollPct)}%` }}
                  />
                </div>
                <span className="text-[10px] font-mono font-bold text-[#FFB400]">
                  {scrollPct}%
                </span>
              </div>

              <button
                type="button"
                onClick={() => setIsAutoPlaying((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 border text-[10px] uppercase tracking-[0.2em] font-bold transition-colors cursor-pointer ${
                  isAutoPlaying
                    ? 'bg-[#FFB400] text-[#090A0D] border-[#FFB400]'
                    : 'bg-[#090A0D]/80 text-white border-white/20 hover:border-[#FFB400]'
                }`}
              >
                <Play className="w-3 h-3 fill-current" />
                <span>{isAutoPlaying ? 'Pausar' : 'Auto'}</span>
              </button>

              <button
                type="button"
                onClick={() => setPureViewMode((prev) => !prev)}
                className="inline-flex items-center gap-1.5 bg-[#090A0D]/80 hover:bg-[#162C4E] backdrop-blur-md border border-white/20 px-3.5 py-2 text-[10px] uppercase tracking-[0.2em] text-zinc-200 hover:text-white transition-colors cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5 text-[#D4A359]" />
                <span>{pureViewMode ? 'Texto' : 'Vista Pura'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// LOGOS VECTORIALES DE CLIENTES CORPORATIVOS
// ============================================================================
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
    detail: 'Arquitectura, ingeniería, modelado BIM y obras ejecutadas'
  },
  {
    target: 100,
    prefix: '',
    suffix: '%',
    label: 'Compatibilización BIM',
    detail: 'Cero interferencias antes de iniciar obra en campo'
  },
  {
    target: 5,
    prefix: '',
    suffix: ' Países',
    label: 'Alcance Internacional',
    detail: 'Perú · Brasil · España · México · EE.UU.'
  },
  {
    target: 15,
    prefix: '+',
    suffix: ' Años',
    label: 'Experiencia Técnica',
    detail: 'Diseño de autor, seguridad estructural y dirección de obra'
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
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');

  // Estados de Portafolio estilo ZHA
  const [viewMode, setViewMode] = useState('grid');
  const [hoveredProjectIndex, setHoveredProjectIndex] = useState(0);
  const [activeFilter, setActiveFilter] = useState('Todos');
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
  const [isDraggingPan, setIsDraggingPan] = useState(false);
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
        'explorador-bim',
        'clientes-metricas',
        'cine-bim',
        'metodologia',
        'vertical-concretos',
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
    updatePanProgress();
  };

  const handlePanMouseUpOrLeave = () => {
    setIsDraggingPan(false);
    setTimeout(() => setDragMoved(false), 60);
  };

  const panByOffset = (offset) => {
    const el = horizontalTrackRef.current;
    if (!el) return;
    el.scrollBy({ left: offset, behavior: 'smooth' });
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!selectedProject || lightboxImage) return;
      if (e.key === 'Escape') setSelectedProject(null);
      if (e.key === 'ArrowRight') {
        setActiveSlideIndex((prev) =>
          prev === selectedProject.gallery.length - 1 ? 0 : prev + 1
        );
      }
      if (e.key === 'ArrowLeft') {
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

  const filterCategories = ['Todos', 'Residencial', 'Comercial & Industrial', 'Multifamiliar'];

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
    const formattedMsg = `Hola *VERTICAL ESTUDIO*, me gustaría solicitar una cotización:%0A%0A• *Nombre:* ${encodeURIComponent(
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
      className="min-h-screen bg-[#090A0D] text-[#EAECEF] selection:bg-[#1E4B8F] selection:text-white"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      {/* PRELOADER CINEMATOGRÁFICO (0% -> 100%) */}
      {showPreloader && <ArchitecturalPreloader onComplete={() => setShowPreloader(false)} />}

      {/* =====================================================================
          1. BARRA DE NAVEGACIÓN MINIMALISTA (TIPOGRAFÍA LIMPIA ESTILO ZHA)
         ===================================================================== */}
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
          scrolled
            ? 'bg-[#090A0D]/92 backdrop-blur-md border-b border-white/10 py-3.5'
            : 'bg-gradient-to-b from-black/75 via-black/35 to-transparent py-6'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 sm:px-12 flex items-center justify-between gap-4">
          <button
            onClick={() => scrollToSection('inicio')}
            className="text-left group cursor-pointer"
          >
            <div
              className="text-base sm:text-lg font-bold tracking-[0.18em] text-white leading-none"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              <span className="text-[#4F9CF9]">VER</span>TICAL{' '}
              <span className="font-light text-zinc-300 group-hover:text-white transition-colors">
                ESTUDIO
              </span>
            </div>
            <div className="flex items-center gap-2 mt-1.5">
              <span className="text-[9px] uppercase tracking-[0.24em] text-zinc-400">
                Architects | Engineers
              </span>
              <span className="text-[9px] font-bold tracking-[0.16em] text-[#D4A359]">
                PE · BR · ES · MX
              </span>
            </div>
          </button>

          <nav className="hidden lg:flex items-center gap-6 text-[11px] uppercase tracking-[0.2em]">
            {[
              { id: 'proyectos', label: 'Obras' },
              { id: 'explorador-bim', label: 'Niveles BIM' },
              { id: 'clientes-metricas', label: 'Clientes' },
              { id: 'cine-bim', label: 'Cine BIM' },
              { id: 'metodologia', label: 'Metodología' },
              { id: 'vertical-concretos', label: 'Concretos' },
              { id: 'quienes-somos', label: 'Estudio' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`transition-colors cursor-pointer ${
                  activeSection === item.id
                    ? 'text-[#D4A359] font-bold'
                    : 'text-zinc-300 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => scrollToSection('contacto')}
              className="bg-[#00479B] hover:bg-[#D4A359] text-white hover:text-[#090A0D] font-bold px-5 py-2.5 transition-colors cursor-pointer"
            >
              Cotizar
            </button>
          </nav>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Abrir menú"
            className="lg:hidden p-2.5 bg-black/50 border border-white/15 text-white cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#090A0D]/98 border-b border-white/15 px-6 py-6 space-y-4">
            {[
              { id: 'proyectos', label: '01 · Obras & Proyectos' },
              { id: 'explorador-bim', label: '02 · Explorador Interactivo Niveles BIM' },
              { id: 'clientes-metricas', label: '03 · Clientes & Trayectoria' },
              { id: 'cine-bim', label: '04 · Cine & Recorridos BIM' },
              { id: 'metodologia', label: '05 · Metodología' },
              { id: 'vertical-concretos', label: '06 · Vertical Concretos & Antes/Después' },
              { id: 'quienes-somos', label: '07 · Quiénes Somos' },
              { id: 'contacto', label: '08 · Cotizar Proyecto' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="block w-full text-left text-xs uppercase tracking-[0.22em] text-zinc-200 hover:text-[#D4A359] py-2 border-b border-white/5 cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* =====================================================================
          2. HERO SCROLLYTELLING 3D INTERACTIVO (147 FOTOGRAMAS BELLAVISTA 1044)
         ===================================================================== */}
      <BellavistaScrollytellingHero
        onExploreProjects={() => scrollToSection('proyectos')}
        onExploreBim={() => scrollToSection('explorador-bim')}
        onOpenBellavistaProject={() => {
          const bellavista = PROJECTS_DATA.find((p) => p.id === 'proyecto-1044-bellavista');
          if (bellavista) openProjectModal(bellavista);
        }}
      />

      {/* =====================================================================
          3. ARCHIVO DE PROYECTOS CON PANEO HORIZONTAL INTERACTIVO + ÍNDICE ZHA
         ===================================================================== */}
      <section id="proyectos" className="py-24 sm:py-32 border-b border-white/[0.08]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 mb-10 border-b border-white/[0.08]">
            <div>
              <span className="text-[11px] uppercase tracking-[0.28em] text-[#7AA2F7] font-bold block mb-3">
                01 · Portafolio Seleccionado
              </span>
              <h2
                className="text-4xl sm:text-6xl font-light uppercase tracking-[-0.02em] text-white"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Obras & <span className="font-bold text-[#D4A359]">Proyectos</span>
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="relative">
                <Search className="w-4 h-4 text-[#D4A359] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar código, SIP, lujo..."
                  className="w-full sm:w-56 bg-[#111318] border border-white/15 focus:border-[#7AA2F7] pl-10 pr-8 py-2.5 text-xs text-white placeholder:text-zinc-500 outline-none transition-colors"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {filterCategories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setActiveFilter(category)}
                    className={`text-[11px] uppercase tracking-[0.18em] px-4 py-2.5 border transition-all cursor-pointer ${
                      activeFilter === category
                        ? 'bg-[#162C4E] text-white border-[#7AA2F7]/50 font-bold'
                        : 'bg-transparent text-zinc-400 border-white/10 hover:border-white/30 hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>

              <div className="flex items-center border border-white/15 bg-[#111318] self-start sm:self-auto">
                <button
                  onClick={() => setViewMode('grid')}
                  title="Vista Paneo Horizontal"
                  className={`p-2.5 flex items-center gap-1.5 text-[10px] uppercase tracking-wider cursor-pointer transition-colors ${
                    viewMode === 'grid'
                      ? 'bg-[#D4A359] text-[#090A0D] font-bold'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('index')}
                  title="Vista Índice Archivo ZHA"
                  className={`p-2.5 flex items-center gap-1.5 text-[10px] uppercase tracking-wider cursor-pointer transition-colors ${
                    viewMode === 'index'
                      ? 'bg-[#D4A359] text-[#090A0D] font-bold'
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
            <div className="border border-white/10 bg-[#111318] p-14 text-center space-y-4">
              <p
                className="text-2xl text-white uppercase tracking-wide"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Sin resultados para “{searchQuery}”
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setActiveFilter('Todos');
                }}
                className="bg-[#162C4E] text-white text-xs uppercase tracking-[0.2em] px-6 py-3 cursor-pointer"
              >
                Restablecer filtros
              </button>
            </div>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="relative">
            <div className="max-w-[1440px] mx-auto px-6 sm:px-12 mb-6 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5 text-[11px] uppercase tracking-[0.22em] text-zinc-400">
                <MoveHorizontal className="w-4 h-4 text-[#D4A359]" />
                <span>Arrastra o desliza horizontalmente para recorrer los proyectos</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => panByOffset(-460)}
                  aria-label="Desplazar proyectos a la izquierda"
                  className="p-3 bg-[#111318] hover:bg-[#162C4E] border border-white/15 text-white transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => panByOffset(460)}
                  aria-label="Desplazar proyectos a la derecha"
                  className="p-3 bg-[#111318] hover:bg-[#162C4E] border border-white/15 text-white transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div
              ref={horizontalTrackRef}
              onMouseDown={handlePanMouseDown}
              onMouseMove={handlePanMouseMove}
              onMouseUp={handlePanMouseUpOrLeave}
              onMouseLeave={handlePanMouseUpOrLeave}
              onScroll={updatePanProgress}
              className={`flex gap-7 overflow-x-auto px-6 sm:px-12 pb-6 select-none scroll-smooth ${
                isDraggingPan ? 'cursor-grabbing' : 'cursor-grab'
              }`}
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {filteredProjects.map((project, index) => (
                <article
                  key={project.id}
                  onClick={() => {
                    if (!dragMoved) openProjectModal(project);
                  }}
                  className="group shrink-0 w-[84vw] sm:w-[400px] lg:w-[430px] flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[3/4] overflow-hidden bg-[#050608] border border-white/10 group-hover:border-[#D4A359]/70 transition-colors">
                      {project.isPendingDesign ? (
                        <div className="w-full h-full bg-[#050608] flex flex-col items-center justify-center p-8 text-center select-none relative overflow-hidden">
                          <div className="absolute inset-5 border border-white/[0.07] pointer-events-none" />
                          <div className="w-12 h-[1px] bg-[#D4A359]/70 mb-5" />
                          <span className="text-[10px] uppercase tracking-[0.34em] text-[#D4A359] font-bold mb-2">
                            EN PROCESO DE DISEÑO
                          </span>
                          <p
                            className="text-2xl sm:text-3xl font-light uppercase tracking-[0.22em] text-white"
                            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                          >
                            {project.title}
                          </p>
                          <p className="text-[10px] uppercase tracking-[0.24em] text-zinc-500 mt-3 max-w-[240px] leading-relaxed">
                            Luxury Home · Tendencia Japonesa · 140 m²
                          </p>
                          <div className="mt-6 inline-flex items-center gap-2 px-3 py-1 border border-white/10 bg-white/[0.02] text-[9px] uppercase tracking-[0.26em] text-zinc-400">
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

                      <div className="absolute top-0 left-0 bg-[#090A0D]/80 backdrop-blur-md border-r border-b border-white/15 px-3.5 py-2 text-[10px] uppercase tracking-[0.24em] font-semibold text-[#D4A359]">
                        {project.code}
                      </div>

                      {!project.isPendingDesign && project.gallery && project.gallery.length > 1 && (
                        <div className="absolute top-0 right-0 bg-[#090A0D]/80 backdrop-blur-md border-l border-b border-white/15 px-3 py-2 text-[10px] uppercase tracking-[0.2em] font-semibold text-[#7AA2F7]">
                          {project.gallery.length} VISTAS
                        </div>
                      )}

                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-5 flex items-end justify-between">
                        <div>
                          <span className="text-[10px] font-mono text-[#D4A359] block mb-0.5">
                            0{index + 1} / 0{filteredProjects.length}
                          </span>
                          <span className="text-[11px] uppercase tracking-[0.2em] text-zinc-200 font-medium">
                            {project.area}
                          </span>
                        </div>
                        <span className="bg-[#090A0D]/85 backdrop-blur-md border border-white/20 group-hover:bg-[#D4A359] group-hover:border-[#D4A359] text-white group-hover:text-[#090A0D] p-2.5 transition-all duration-300">
                          <ArrowUpRight className="w-4 h-4" />
                        </span>
                      </div>
                    </div>

                    <div className="pt-5">
                      <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.24em] text-[#7AA2F7] font-semibold mb-1.5">
                        <span>{project.category}</span>
                        <span className="text-zinc-500">{project.location}</span>
                      </div>

                      <h3
                        className="text-2xl sm:text-[1.65rem] font-semibold uppercase tracking-[-0.01em] text-white group-hover:text-[#D4A359] transition-colors"
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        {project.title}
                      </h3>

                      {project.client && (
                        <p className="text-[11px] uppercase tracking-[0.18em] text-zinc-400 mt-1 flex items-center gap-1.5">
                          <UserCheck className="w-3.5 h-3.5 text-[#D4A359]" />
                          Cliente: {project.client}
                        </p>
                      )}

                      <p className="text-xs sm:text-sm text-zinc-400 font-light mt-2.5 leading-relaxed line-clamp-2">
                        {project.summary}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="max-w-[1440px] mx-auto px-6 sm:px-12 mt-4">
              <div className="h-[2px] w-full bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#1E4B8F] via-[#7AA2F7] to-[#D4A359] transition-all duration-150"
                  style={{ width: `${Math.max(18, panProgress)}%` }}
                />
              </div>
            </div>
          </div>
        ) : (
          <div className="max-w-[1440px] mx-auto px-6 sm:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-7 divide-y divide-white/10 border-t border-b border-white/10">
                {filteredProjects.map((project, idx) => {
                  const isHighlighted = hoveredProjectIndex === idx;
                  return (
                    <div
                      key={project.id}
                      onMouseEnter={() => setHoveredProjectIndex(idx)}
                      onClick={() => openProjectModal(project)}
                      className={`py-5 px-4 flex items-center justify-between gap-4 cursor-pointer transition-all ${
                        isHighlighted ? 'bg-[#00479B]/22 pl-6' : 'hover:bg-white/[0.02]'
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.24em]">
                          <span className="text-[#E5A93C] font-bold">{project.code}</span>
                          <span className="text-slate-500">·</span>
                          <span className="text-[#4F9CF9] font-semibold">{project.category}</span>
                        </div>
                        <h3
                          className={`text-xl sm:text-3xl uppercase tracking-tight transition-colors ${
                            isHighlighted ? 'text-white font-bold' : 'text-slate-300 font-light'
                          }`}
                          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                        >
                          {project.title}
                        </h3>
                      </div>

                      <div className="flex items-center gap-4 shrink-0">
                        <span className="hidden sm:inline text-xs text-slate-400 font-mono">
                          {project.year}
                        </span>
                        <ArrowUpRight
                          className={`w-5 h-5 transition-transform ${
                            isHighlighted
                              ? 'text-[#E5A93C] translate-x-0.5 -translate-y-0.5'
                              : 'text-slate-600'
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
                  className="lg:col-span-5 sticky top-28 bg-[#0B0E14] border border-white/15 cursor-pointer group overflow-hidden"
                >
                  <div className="relative aspect-[4/5] overflow-hidden bg-[#050608]">
                    {previewProject.isPendingDesign ? (
                      <div className="w-full h-full bg-[#050608] flex flex-col items-center justify-center p-8 text-center">
                        <span className="text-[10px] uppercase tracking-[0.32em] text-[#D4A359] font-bold mb-2">
                          EN PROCESO DE DISEÑO
                        </span>
                        <p
                          className="text-3xl font-light uppercase tracking-[0.2em] text-white"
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
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050608] via-transparent to-transparent" />
                    <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                      <div>
                        <span className="text-[10px] uppercase tracking-[0.24em] text-[#E5A93C] font-bold">
                          {previewProject.area}
                        </span>
                        <p className="text-xs text-slate-300 mt-1 line-clamp-2">
                          {previewProject.system}
                        </p>
                      </div>
                      <span className="bg-[#00479B] text-white text-[10px] uppercase tracking-[0.2em] font-bold px-3.5 py-2 shrink-0">
                        Abrir Ficha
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
          3.5 EXPLORADOR INTERACTIVO DE NIVELES & PLANTAS BIM (ESTILO DUBAI)
         ===================================================================== */}
      <section
        id="explorador-bim"
        className="py-24 sm:py-32 px-6 sm:px-12 bg-[#07090D] border-b border-white/[0.08]"
      >
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 mb-12 border-b border-white/[0.08]">
            <div>
              <span className="text-[11px] uppercase tracking-[0.28em] text-[#D4A359] font-bold block mb-3">
                02 · Explorador Interactivo 3D & BIM
              </span>
              <h2
                className="text-4xl sm:text-6xl font-light uppercase tracking-[-0.02em] text-white"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Niveles & <span className="font-bold text-[#7AA2F7]">Zonificación BIM</span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {INTERACTIVE_EXPLORER_PROJECTS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setExplorerProjIdx(idx);
                    setExplorerLevelIdx(0);
                    setHoveredZoneId(null);
                  }}
                  className={`px-4 py-2.5 text-[11px] uppercase tracking-[0.18em] border transition-all cursor-pointer ${
                    explorerProjIdx === idx
                      ? 'bg-[#00479B] text-white border-[#7AA2F7] font-bold'
                      : 'bg-[#0B0E14] text-zinc-400 border-white/10 hover:border-white/30 hover:text-white'
                  }`}
                >
                  {item.title}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between bg-[#0B0E14] border border-white/15 p-6 sm:p-8 space-y-6">
              <div>
                <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.24em] text-[#D4A359] font-bold mb-2">
                  <span>{currentExplorerProj.code}</span>
                  <span>{currentExplorerLevel.elevation}</span>
                </div>
                <h3
                  className="text-2xl sm:text-3xl font-semibold uppercase tracking-tight text-white"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {currentExplorerProj.title}
                </h3>
                <p className="text-xs text-zinc-400 mt-1">{currentExplorerProj.subtitle}</p>
              </div>

              <div className="space-y-2">
                <span className="text-[10px] uppercase tracking-[0.22em] text-zinc-400 font-semibold block mb-2">
                  Seleccione un nivel para iluminar su distribución:
                </span>
                {currentExplorerProj.levels.map((lvl, lIdx) => {
                  const isActiveLvl = explorerLevelIdx === lIdx;
                  return (
                    <button
                      key={lvl.code}
                      type="button"
                      onClick={() => {
                        setExplorerLevelIdx(lIdx);
                        setHoveredZoneId(null);
                      }}
                      className={`w-full text-left p-4 border transition-all cursor-pointer flex items-center justify-between gap-4 ${
                        isActiveLvl
                          ? 'bg-[#162C4E] border-[#D4A359] text-white shadow-lg'
                          : 'bg-[#080A0F] border-white/10 text-zinc-300 hover:border-white/30'
                      }`}
                    >
                      <div>
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`text-[10px] font-mono uppercase tracking-[0.22em] font-bold ${
                              isActiveLvl ? 'text-[#D4A359]' : 'text-[#7AA2F7]'
                            }`}
                          >
                            {lvl.code}
                          </span>
                          <span className="text-zinc-600">·</span>
                          <span className="text-[10px] font-mono text-zinc-400">
                            {lvl.elevation}
                          </span>
                        </div>
                        <p
                          className="text-sm sm:text-base font-semibold uppercase tracking-wide mt-1"
                          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                        >
                          {lvl.label}
                        </p>
                      </div>

                      <div className="text-right shrink-0">
                        <span className="text-xs font-mono font-bold text-[#D4A359] block">
                          {lvl.area}
                        </span>
                        <span className="text-[9px] uppercase tracking-widest text-zinc-400">
                          {isActiveLvl ? 'Activo' : 'Explorar'}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="bg-[#080A0F] border border-white/10 p-5 space-y-4">
                <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed">
                  {currentExplorerLevel.summary}
                </p>

                <div className="space-y-2 pt-2 border-t border-white/10">
                  {currentExplorerLevel.zones.map((zone) => {
                    const isZoneHovered = hoveredZoneId === zone.id;
                    return (
                      <div
                        key={zone.id}
                        onMouseEnter={() => setHoveredZoneId(zone.id)}
                        onMouseLeave={() => setHoveredZoneId(null)}
                        className={`flex items-center justify-between px-3 py-2 border text-xs transition-all cursor-pointer ${
                          isZoneHovered
                            ? 'bg-white/10 border-white/40 text-white'
                            : 'bg-[#0B0E14] border-white/10 text-zinc-300'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <span
                            className="w-2.5 h-2.5 shrink-0"
                            style={{ backgroundColor: zone.color }}
                          />
                          <span className="font-medium">{zone.name}</span>
                        </div>
                        <span className="font-mono font-bold text-[#D4A359] shrink-0">
                          {zone.area}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    const fullProj = PROJECTS_DATA.find(
                      (p) => p.id === currentExplorerProj.projectId
                    );
                    if (fullProj) openProjectModal(fullProj);
                  }}
                  className="inline-flex items-center gap-2 bg-[#00479B] hover:bg-[#D4A359] text-white hover:text-[#090A0D] text-[10px] uppercase tracking-[0.2em] font-bold px-5 py-3 transition-colors cursor-pointer"
                >
                  <span>Abrir Expediente Completo</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>

                <a
                  href={`${STUDIO_CONFIG.contact.whatsappBase}?text=Hola%20VERTICAL%20ESTUDIO,%20estuve%20revisando%20el%20explorador%20de%20niveles%20BIM%20de%20${encodeURIComponent(
                    currentExplorerProj.title
                  )}%20(${encodeURIComponent(
                    currentExplorerLevel.code
                  )})%20y%20quisiera%20consultar%20por%20un%20proyecto.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#D4A359] hover:underline"
                >
                  Consultar por WhatsApp →
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 relative min-h-[460px] sm:min-h-[580px] bg-[#040507] border border-white/15 overflow-hidden flex items-center justify-center">
              <img
                src={currentExplorerProj.renderImage}
                alt={`${currentExplorerProj.title} — ${currentExplorerLevel.label}`}
                onError={(e) => {
                  if (
                    currentExplorerProj.fallbackImage &&
                    e.currentTarget.src !== currentExplorerProj.fallbackImage
                  ) {
                    e.currentTarget.src = currentExplorerProj.fallbackImage;
                  }
                }}
                className="w-full h-full object-cover transition-all duration-700"
                style={{ filter: 'brightness(0.84) contrast(1.06)' }}
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#050608]/90 via-transparent to-[#050608]/50 pointer-events-none" />

              <div
                className="absolute inset-x-0 border-y border-[#D4A359]/60 bg-[#D4A359]/10 backdrop-blur-[1px] transition-all duration-500 pointer-events-none"
                style={{
                  top: currentExplorerLevel.bannerTop,
                  height: currentExplorerLevel.bannerHeight
                }}
              />

              {currentExplorerLevel.zones.map((zone) => {
                const isZoneHovered = hoveredZoneId === zone.id;
                return (
                  <div
                    key={zone.id}
                    onMouseEnter={() => setHoveredZoneId(zone.id)}
                    onMouseLeave={() => setHoveredZoneId(null)}
                    style={{
                      left: zone.x,
                      top: zone.y,
                      width: zone.w,
                      height: zone.h,
                      borderColor: zone.color,
                      backgroundColor: isZoneHovered
                        ? `${zone.color}55`
                        : `${zone.color}28`
                    }}
                    className="absolute border-2 backdrop-blur-[2px] transition-all duration-300 flex flex-col items-center justify-center p-2 text-center cursor-pointer shadow-[0_0_25px_rgba(0,0,0,0.65)]"
                  >
                    <span className="bg-[#090A0D]/90 px-2.5 py-1 text-[9px] sm:text-[10px] uppercase tracking-[0.16em] font-bold text-white border border-white/15">
                      {zone.name}
                    </span>
                    <span
                      className="mt-1 bg-[#090A0D]/90 px-2 py-0.5 text-[10px] font-mono font-bold"
                      style={{ color: zone.color }}
                    >
                      {zone.area}
                    </span>
                  </div>
                );
              })}

              <div className="absolute top-4 left-4 bg-[#090A0D]/88 backdrop-blur-md border border-white/15 px-4 py-2.5">
                <span className="text-[10px] uppercase tracking-[0.24em] text-[#D4A359] font-bold block">
                  {currentExplorerLevel.code} · {currentExplorerLevel.elevation}
                </span>
                <span className="text-xs font-semibold text-white uppercase tracking-wide">
                  {currentExplorerLevel.label}
                </span>
              </div>

              <div className="absolute bottom-4 inset-x-4 flex flex-wrap items-center justify-between gap-2 bg-[#090A0D]/88 backdrop-blur-md border border-white/15 px-4 py-3 text-[10px] uppercase tracking-[0.2em] text-zinc-300">
                <span>Modelo Coordinado BIM · Archicad 29</span>
                <span className="text-[#7AA2F7] font-bold">
                  Área Nivel: {currentExplorerLevel.area}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. CLIENTES, RESPALDO & CONTEO ANIMADO DE PROYECTOS
         ===================================================================== */}
      <section
        id="clientes-metricas"
        ref={metricsRef}
        className="py-24 sm:py-32 px-6 sm:px-12 bg-[#0C0E12] border-b border-white/[0.08]"
      >
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 mb-14 border-b border-white/[0.08]">
            <div>
              <span className="text-[11px] uppercase tracking-[0.28em] text-[#D4A359] font-bold block mb-3">
                03 · Trayectoria & Respaldo
              </span>
              <h2
                className="text-4xl sm:text-6xl font-light uppercase tracking-[-0.02em] text-white"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Clientes & <span className="font-bold text-[#7AA2F7]">Trayectoria</span>
              </h2>
            </div>

            <p className="text-sm text-zinc-400 font-light max-w-md leading-relaxed">
              Más de mil proyectos desarrollados entre diseño arquitectónico, modelado BIM de precisión, viviendas únicas de lujo y reforzamiento estructural en campo.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-white/10 mb-16">
            {STUDIO_METRICS.map((metric, idx) => (
              <div
                key={idx}
                className="border-r border-b border-white/10 bg-[#111318] p-8 sm:p-10 flex flex-col justify-between group hover:bg-[#161922] transition-colors"
              >
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#7AA2F7] font-bold">
                  0{idx + 1} · Indicador
                </span>
                <div
                  className="text-4xl sm:text-5xl lg:text-[3.4rem] font-bold text-white my-4 tracking-tight group-hover:text-[#D4A359] transition-colors"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  <AnimatedMetricCounter
                    target={metric.target}
                    prefix={metric.prefix}
                    suffix={metric.suffix}
                    start={metricsVisible}
                  />
                </div>
                <h3
                  className="text-base sm:text-lg font-semibold uppercase tracking-wide text-white"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {metric.label}
                </h3>
                <p className="text-xs text-zinc-400 font-light mt-1.5 leading-relaxed">
                  {metric.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="space-y-12">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="text-[11px] uppercase tracking-[0.26em] text-zinc-300 font-bold flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-[#D4A359]" />
                  Clientes Corporativos & Inmobiliarias (Seleccione un logo para ver alcance)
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
                          ? 'bg-[#161B26] border-[#D4A359] shadow-lg'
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
                            className="w-14 h-14 border border-white/15 bg-[#090A0D] flex items-center justify-center font-bold text-lg tracking-wider"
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
                          className="text-xs sm:text-sm font-bold uppercase tracking-wide text-white"
                          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                        >
                          {corp.name}
                        </p>
                        <p className="text-[10px] text-zinc-400 mt-0.5">{corp.location}</p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {CORPORATE_CLIENTS[activeCorporateClientIndex] && (
                <div className="mt-4 bg-[#111318] border border-white/15 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  <div className="space-y-2 max-w-3xl">
                    <div className="flex flex-wrap items-center gap-3 text-[10px] uppercase tracking-[0.22em]">
                      <span className="text-[#D4A359] font-mono font-bold">
                        {CORPORATE_CLIENTS[activeCorporateClientIndex].code}
                      </span>
                      <span className="text-zinc-600">·</span>
                      <span className="text-[#7AA2F7] font-bold">
                        {CORPORATE_CLIENTS[activeCorporateClientIndex].sector}
                      </span>
                      <span className="text-zinc-600">·</span>
                      <span className="text-zinc-400">
                        {CORPORATE_CLIENTS[activeCorporateClientIndex].location}
                      </span>
                    </div>

                    <h4
                      className="text-2xl sm:text-3xl font-semibold uppercase text-white"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      {CORPORATE_CLIENTS[activeCorporateClientIndex].name}
                    </h4>

                    <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed">
                      {CORPORATE_CLIENTS[activeCorporateClientIndex].summary}
                    </p>
                  </div>

                  <div className="shrink-0 bg-[#090A0D] border border-white/10 p-4 lg:max-w-xs">
                    <span className="text-[9.5px] uppercase tracking-[0.22em] text-[#D4A359] font-bold block">
                      Proyecto de Referencia
                    </span>
                    <p className="text-xs text-white font-medium mt-1">
                      {CORPORATE_CLIENTS[activeCorporateClientIndex].projectRef}
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div>
              <div className="flex items-center justify-between mb-5">
                <span className="text-[11px] uppercase tracking-[0.26em] text-zinc-300 font-bold flex items-center gap-2">
                  <Users className="w-4 h-4 text-[#7AA2F7]" />
                  Clientes Particulares & Familias en Viviendas
                </span>
                <span className="text-[10px] uppercase tracking-[0.22em] text-zinc-500">
                  Registro Residencial
                </span>
              </div>

              <div className="border-t border-white/10 divide-y divide-white/10 bg-[#111318]">
                {RESIDENTIAL_FAMILIES.map((item, idx) => (
                  <div
                    key={idx}
                    className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-[#161922] transition-colors"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-5">
                      <span
                        className="text-sm sm:text-base font-semibold uppercase text-white min-w-[210px]"
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        {item.family}
                      </span>
                      <span className="text-xs sm:text-sm text-zinc-400 font-light">
                        {item.project}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] shrink-0">
                      <span className="text-zinc-500">{item.city}</span>
                      <span className="text-zinc-700">·</span>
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
          5. CINE & RECORRIDOS BIM (YOUTUBE SHOWCASE)
         ===================================================================== */}
      <section
        id="cine-bim"
        className="py-24 sm:py-32 px-6 sm:px-12 bg-[#080A0F] border-b border-white/[0.08]"
      >
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 pb-8 border-b border-white/[0.08]">
            <div>
              <span className="text-[11px] uppercase tracking-[0.28em] text-[#E5A93C] font-bold block mb-3">
                04 · Visualización 3D & Supervisión en Obra
              </span>
              <h2
                className="text-4xl sm:text-6xl font-light uppercase tracking-[-0.02em] text-white"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Cine & <span className="font-bold text-[#4F9CF9]">Recorridos BIM</span>
              </h2>
            </div>

            <a
              href="https://www.youtube.com/@verticalestudio"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#00479B] hover:bg-[#E5A93C] text-white hover:text-[#050608] text-[11px] uppercase tracking-[0.22em] font-bold px-6 py-3.5 transition-all self-start md:self-auto"
            >
              <Youtube className="w-4 h-4" />
              <span>Canal @verticalestudio</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
              {YOUTUBE_SHOWCASE.map((video, idx) => {
                const isSelected = activeVideoIndex === idx;
                return (
                  <button
                    key={video.id}
                    onClick={() => setActiveVideoIndex(idx)}
                    className={`text-left p-6 border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#00479B] text-white border-[#4F9CF9]'
                        : 'bg-[#0B0E14] text-slate-300 border-white/10 hover:border-white/30'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span
                        className={`text-[10px] uppercase tracking-[0.24em] font-bold ${
                          isSelected ? 'text-[#E5A93C]' : 'text-[#4F9CF9]'
                        }`}
                      >
                        {video.tag}
                      </span>
                      <span className="text-[10px] tracking-[0.18em] text-slate-400">
                        {video.duration}
                      </span>
                    </div>
                    <h3
                      className="text-xl sm:text-2xl font-semibold uppercase tracking-tight text-white"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      {video.title}
                    </h3>
                    <p className="text-xs mt-2.5 leading-relaxed text-slate-300 font-light line-clamp-2">
                      {video.description}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 bg-[#0B0E14] border border-white/10 flex flex-col justify-between">
              <div className="relative aspect-[16/9] overflow-hidden group">
                <img
                  src={currentVideo.thumbnail}
                  alt={currentVideo.title}
                  onError={(e) => {
                    if (
                      currentVideo.fallbackThumbnail &&
                      e.currentTarget.src !== currentVideo.fallbackThumbnail
                    ) {
                      e.currentTarget.src = currentVideo.fallbackThumbnail;
                    }
                  }}
                  className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0E14] via-black/25 to-transparent" />

                <a
                  href={currentVideo.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Reproducir en YouTube"
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <div className="w-16 h-16 sm:w-20 sm:h-20 bg-[#E5A93C] hover:bg-[#00479B] text-[#050608] hover:text-white flex items-center justify-center transition-all duration-300 group-hover:scale-110">
                    <Play className="w-7 h-7 fill-current ml-1" />
                  </div>
                </a>

                <div className="absolute top-0 left-0 bg-[#00479B] px-4 py-2 text-[10px] uppercase tracking-[0.24em] text-white font-bold">
                  {currentVideo.tag}
                </div>
              </div>

              <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div className="space-y-2.5 max-w-xl">
                  <h4
                    className="text-2xl sm:text-3xl font-semibold uppercase tracking-tight text-white"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {currentVideo.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                    {currentVideo.description}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {currentVideo.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] uppercase tracking-[0.16em] border border-[#E5A93C]/40 px-3 py-1 text-slate-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <a
                  href={currentVideo.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center justify-center gap-2 bg-[#E5A93C] hover:bg-white text-[#050608] text-[11px] uppercase tracking-[0.2em] font-bold px-6 py-4 transition-colors"
                >
                  Ver en YouTube <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. DISCIPLINAS & METODOLOGÍA (4 PILARES)
         ===================================================================== */}
      <section id="metodologia" className="py-24 sm:py-32 px-6 sm:px-12 border-b border-white/[0.08]">
        <div className="max-w-[1440px] mx-auto">
          <div className="mb-16">
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#4F9CF9] font-bold block mb-3">
              05 · Disciplinas & Metodología
            </span>
            <h2
              className="text-4xl sm:text-6xl font-light uppercase tracking-[-0.02em] text-white max-w-4xl"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Cuatro pilares que conectan el{' '}
              <span className="font-bold text-[#E5A93C]">diseño de vanguardia</span> con la obra
              real.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-white/10">
            {METHODOLOGY_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.number}
                  className="border-r border-b border-white/10 bg-[#080A0F] hover:bg-[#0D1119] p-8 flex flex-col justify-between transition-colors group"
                >
                  <div>
                    <div className="flex items-center justify-between pb-6 mb-6 border-b border-white/10">
                      <span
                        className="text-3xl font-bold text-[#4F9CF9]"
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        {pillar.number}
                      </span>
                      <div className="p-2.5 border border-white/10 group-hover:bg-[#E5A93C] group-hover:border-[#E5A93C] transition-colors">
                        <Icon className="w-5 h-5 text-[#E5A93C] group-hover:text-[#050608]" />
                      </div>
                    </div>

                    <h3
                      className="text-xl sm:text-2xl font-semibold uppercase tracking-tight text-white mb-2.5 leading-snug"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      {pillar.title}
                    </h3>

                    <p className="text-[10px] uppercase tracking-[0.18em] text-[#E5A93C] font-bold mb-4">
                      {pillar.subtitle}
                    </p>

                    <p className="text-xs sm:text-sm text-slate-400 font-light leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="pt-8 mt-8 border-t border-white/10">
                    <button
                      onClick={() => scrollToSection('contacto')}
                      className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] font-bold text-slate-300 group-hover:text-[#E5A93C] transition-colors cursor-pointer"
                    >
                      Solicitar Alcance <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          6.5 DIVISIÓN ESPECIALIZADA: VERTICAL CONCRETOS + COMPARADOR ANTES/DESPUÉS
         ===================================================================== */}
      <section
        id="vertical-concretos"
        className="py-24 sm:py-32 px-6 sm:px-12 bg-[#0B0E14] border-b border-white/[0.08]"
      >
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 mb-14 border-b border-white/[0.08]">
            <div>
              <span className="text-[11px] uppercase tracking-[0.28em] text-[#FFB400] font-bold block mb-3">
                06 · División de Ingeniería, Reforzamiento e Insumos
              </span>
              <h2
                className="text-4xl sm:text-6xl font-light uppercase tracking-[-0.02em] text-white"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Vertical <span className="font-bold text-[#7AA2F7]">Concretos</span>
              </h2>
            </div>

            <p className="text-sm text-zinc-300 font-light max-w-lg leading-relaxed">
              Nuestro brazo ejecutor en ingeniería y construcción. Garantizamos que cada vivienda, edificio o almacén cuente con{' '}
              <strong className="text-white font-semibold">
                seguridad sismorresistente, columnas robustas, reforzamiento especializado e insumos certificados en obra
              </strong>
              .
            </p>
          </div>

          {/* COMPARADOR INTERACTIVO ANTES / DESPUÉS (ESTILO VIGA) */}
          <div className="mb-16 bg-[#07090E] border border-white/15 p-6 sm:p-8">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 mb-6 border-b border-white/10">
              <div>
                <span className="text-[10px] uppercase tracking-[0.26em] text-[#FFB400] font-bold block">
                  {currentComparison.code}
                </span>
                <h3
                  className="text-2xl sm:text-3xl font-semibold uppercase tracking-tight text-white mt-1"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {currentComparison.title}
                </h3>
                <p className="text-xs text-zinc-400 mt-1">{currentComparison.subtitle}</p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {BEFORE_AFTER_COMPARISONS.map((comp, idx) => (
                  <button
                    key={comp.id}
                    type="button"
                    onClick={() => {
                      setActiveComparisonIdx(idx);
                      setSliderPosition(50);
                    }}
                    className={`px-3.5 py-2 text-[10px] uppercase tracking-[0.18em] border transition-colors cursor-pointer ${
                      activeComparisonIdx === idx
                        ? 'bg-[#FFB400] text-[#050608] border-[#FFB400] font-bold'
                        : 'bg-[#0B0E14] text-zinc-300 border-white/15 hover:border-white/40'
                    }`}
                  >
                    Caso 0{idx + 1}
                  </button>
                ))}
              </div>
            </div>

            {/* Lienzo Deslizable Interactivo */}
            <div
              ref={comparisonBoxRef}
              onMouseDown={(e) => {
                setIsSlidingBeforeAfter(true);
                updateComparisonSliderFromClientX(e.clientX);
              }}
              onTouchStart={(e) => {
                setIsSlidingBeforeAfter(true);
                updateComparisonSliderFromClientX(e.touches[0].clientX);
              }}
              className="relative aspect-[16/9] max-h-[540px] w-full overflow-hidden select-none cursor-ew-resize border border-white/15 bg-[#040507]"
            >
              {/* Imagen Derecha (DESPUÉS / ACABADO FINAL) */}
              <img
                src={currentComparison.afterImage}
                alt={currentComparison.afterTag}
                draggable={false}
                onError={(e) => {
                  if (
                    currentComparison.afterFallback &&
                    e.currentTarget.src !== currentComparison.afterFallback
                  ) {
                    e.currentTarget.src = currentComparison.afterFallback;
                  }
                }}
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              />

              {/* Imagen Izquierda Recortada (ANTES / ESTRUCTURA & BIM) */}
              <div
                className="absolute inset-0 overflow-hidden pointer-events-none"
                style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
              >
                <img
                  src={currentComparison.beforeImage}
                  alt={currentComparison.beforeTag}
                  draggable={false}
                  onError={(e) => {
                    if (
                      currentComparison.beforeFallback &&
                      e.currentTarget.src !== currentComparison.beforeFallback
                    ) {
                      e.currentTarget.src = currentComparison.beforeFallback;
                    }
                  }}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Etiquetas Esquinas */}
              <div className="absolute top-4 left-4 bg-[#050608]/90 backdrop-blur-md border border-[#FFB400]/60 px-3.5 py-1.5 text-[10px] uppercase tracking-[0.22em] font-bold text-[#FFB400] pointer-events-none">
                {currentComparison.beforeTag}
              </div>
              <div className="absolute top-4 right-4 bg-[#050608]/90 backdrop-blur-md border border-[#7AA2F7]/60 px-3.5 py-1.5 text-[10px] uppercase tracking-[0.22em] font-bold text-[#7AA2F7] pointer-events-none">
                {currentComparison.afterTag}
              </div>

              {/* Línea Divisoria Vertical + Controlador Central */}
              <div
                className="absolute inset-y-0 w-[2px] bg-[#FFB400] shadow-[0_0_20px_rgba(255,180,0,0.85)] pointer-events-none"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-[#FFB400] text-[#050608] border-2 border-[#050608] shadow-2xl flex items-center justify-center">
                  <MoveHorizontal className="w-5 h-5" />
                </div>
              </div>

              {/* Pie de ayuda */}
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-[#050608]/85 backdrop-blur-md border border-white/15 px-4 py-1.5 text-[10px] uppercase tracking-[0.2em] text-zinc-200 pointer-events-none whitespace-nowrap">
                Deslice el control central para comparar ({Math.round(sliderPosition)}%)
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {VERTICAL_CONCRETOS_LINES.map((line) => (
              <div
                key={line.code}
                className="bg-[#080A0F] border border-white/10 hover:border-[#D4A359]/60 p-8 flex flex-col justify-between transition-colors group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 pb-5 mb-5 border-b border-white/10">
                    <span className="text-[10px] uppercase tracking-[0.24em] text-[#D4A359] font-bold">
                      {line.code}
                    </span>
                    <HardHat className="w-4 h-4 text-[#7AA2F7]" />
                  </div>

                  <h3
                    className="text-2xl font-semibold uppercase tracking-tight text-white mb-2"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {line.title}
                  </h3>

                  <p className="text-[10px] uppercase tracking-[0.18em] text-[#7AA2F7] font-bold mb-4">
                    {line.subtitle}
                  </p>

                  <p className="text-xs sm:text-sm text-zinc-400 font-light leading-relaxed mb-6">
                    {line.description}
                  </p>

                  <ul className="space-y-2.5 mb-8">
                    {line.benefits.map((benefit, bIdx) => (
                      <li
                        key={bIdx}
                        className="flex items-start gap-2.5 text-xs text-zinc-200 font-medium"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#D4A359] shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={`${STUDIO_CONFIG.contact.whatsappBase}?text=Hola%20VERTICAL%20CONCRETOS,%20quisiera%20cotizar:%20${encodeURIComponent(
                    line.whatsappTopic
                  )}.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between w-full bg-[#111622] group-hover:bg-[#00479B] border border-white/15 group-hover:border-[#7AA2F7]/50 text-white text-[11px] uppercase tracking-[0.2em] font-bold px-5 py-3.5 transition-all"
                >
                  <span>Cotizar con Vertical Concretos</span>
                  <ArrowUpRight className="w-4 h-4 text-[#D4A359]" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          7. QUIÉNES SOMOS & DIRECCIÓN TÉCNICA (IDENTIDAD CORPORATIVA)
         ===================================================================== */}
      <section
        id="quienes-somos"
        className="py-24 sm:py-32 px-6 sm:px-12 bg-[#080A0F] border-b border-white/[0.08]"
      >
        <div className="max-w-[1440px] mx-auto space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b border-white/[0.08] items-end">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-[11px] uppercase tracking-[0.28em] text-[#4F9CF9] font-bold block">
                07 · Quiénes Somos · Firma Boutique Multidisciplinaria
              </span>
              <h2
                className="text-4xl sm:text-6xl font-light uppercase tracking-[-0.02em] text-white leading-[1.05]"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Arquitectura, <span className="font-bold text-[#E5A93C]">Ingeniería BIM</span> y
                Reforzamiento bajo un mismo estándar.
              </h2>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                <strong className="text-white font-semibold">VERTICAL ESTUDIO</strong> junto a{' '}
                <span className="text-[#E5A93C] font-semibold">VERTICAL CONCRETOS</span> operan bajo un modelo boutique exclusivo —atendiendo un máximo de{' '}
                <strong className="text-white font-semibold">2 encargos integrales en simultáneo</strong>— para garantizar dirección técnica directa en viviendas únicas de lujo y reforzamiento estructural.
              </p>
              <div className="grid grid-cols-3 gap-3 pt-2">
                <div className="bg-[#0B0E14] border border-white/10 p-3.5">
                  <Building2 className="w-4 h-4 text-[#E5A93C] mb-1.5" />
                  <p className="text-[10px] uppercase tracking-wider text-white font-bold">
                    Vertical Estudio
                  </p>
                  <p className="text-[10px] text-slate-400 mt-0.5">Arquitectura & BIM</p>
                </div>
                <div className="bg-[#0B0E14] border border-white/10 p-3.5">
                  <HardHat className="w-4 h-4 text-[#4F9CF9] mb-1.5" />
                  <p className="text-[10px] uppercase tracking-wider text-white font-bold">
                    Vertical Concretos
                  </p>
                  <p className="text-[10px] text-slate-400 mt-0.5">Obras & Reforzamiento</p>
                </div>
                <div className="bg-[#0B0E14] border border-white/10 p-3.5">
                  <Layers className="w-4 h-4 text-[#E5A93C] mb-1.5" />
                  <p className="text-[10px] uppercase tracking-wider text-white font-bold">
                    3D · UE · IA
                  </p>
                  <p className="text-[10px] text-slate-400 mt-0.5">Anthropic & Google</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-3">
              <div className="bg-[#0B0E14] border border-white/15 p-3">
                <div className="aspect-[4/5] overflow-hidden bg-[#050608]">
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
                    <p className="text-[9px] uppercase tracking-[0.24em] text-[#E5A93C] font-bold">
                      Dirección Técnica
                    </p>
                    <p className="text-xs font-bold mt-0.5">{STUDIO_CONFIG.director.cap}</p>
                  </div>
                  <Award className="w-5 h-5 text-[#E5A93C]" />
                </div>
              </div>
            </div>

            <div className="lg:col-span-9 space-y-5">
              <div>
                <span className="text-[10px] uppercase tracking-[0.26em] text-[#E5A93C] font-bold">
                  Fundador & Coordinador BIM Certificado Autodesk
                </span>
                <h3
                  className="text-3xl sm:text-4xl font-semibold uppercase tracking-tight text-white mt-1"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {STUDIO_CONFIG.director.name}
                </h3>
              </div>

              <blockquote
                className="text-lg sm:text-xl font-light text-slate-200 border-l-2 border-[#E5A93C] pl-5 py-1 leading-relaxed"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                “Un buen proyecto arquitectónico une la belleza espacial con la constructibilidad real en obra: cada línea en el modelo BIM debe responder a cómo se va a ejecutar en campo.”
              </blockquote>

              <p className="text-sm text-slate-400 font-light leading-relaxed">
                {STUDIO_CONFIG.director.bio}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {STUDIO_CONFIG.director.highlights.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-3.5 bg-[#0B0E14] border border-white/10"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#E5A93C] shrink-0 mt-0.5" />
                    <span className="text-xs text-slate-200 font-medium leading-snug">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          8. COTIZADOR INTERACTIVO, REDES OFICIALES & FOOTER
         ===================================================================== */}
      <footer id="contacto" className="py-24 sm:py-32 px-6 sm:px-12 bg-[#050608]">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pb-20 border-b border-white/[0.08]">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="text-[11px] uppercase tracking-[0.28em] text-[#4F9CF9] font-bold block mb-3">
                  08 · Contacto Directo
                </span>
                <h2
                  className="text-4xl sm:text-6xl font-light uppercase tracking-[-0.02em] text-white"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  Iniciemos su <span className="font-bold text-[#E5A93C]">Proyecto</span>
                </h2>
                <p className="text-sm text-slate-400 font-light mt-4 leading-relaxed">
                  Atendemos ejecución de obras y reforzamiento estructural en Tacna, Lima y el sur del Perú, y diseño BIM / arquitectura de lujo a nivel internacional.
                </p>
              </div>

              <div className="space-y-5 pt-6 border-t border-white/[0.08]">
                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-[#E5A93C] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.22em] text-slate-500">
                      Estudio Principal
                    </p>
                    <p className="text-sm font-medium text-white mt-0.5">
                      {STUDIO_CONFIG.contact.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="w-5 h-5 text-[#4F9CF9] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.22em] text-slate-500">
                      WhatsApp Directo
                    </p>
                    <a
                      href={`${STUDIO_CONFIG.contact.whatsappBase}?text=Hola%20Vertical%20Estudio,%20quisiera%20conversar%20sobre%20un%20proyecto.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-bold text-[#E5A93C] hover:underline mt-0.5 block"
                    >
                      {STUDIO_CONFIG.contact.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail className="w-5 h-5 text-[#4F9CF9] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.22em] text-slate-500">
                      Correo Electrónico
                    </p>
                    <a
                      href={`mailto:${STUDIO_CONFIG.contact.email}`}
                      className="text-sm font-medium text-white hover:text-[#4F9CF9] mt-0.5 block"
                    >
                      {STUDIO_CONFIG.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Globe className="w-5 h-5 text-[#E5A93C] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.22em] text-slate-500">
                      Cobertura Regional e Internacional
                    </p>
                    <p className="text-xs font-semibold text-slate-300 mt-0.5">
                      Tacna · Moquegua · Ilo · Arequipa · Lima · PE · BR · ES · MX · EE.UU.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-[#0B0E14] border border-white/15 p-8 sm:p-10">
              <div className="mb-6 pb-4 border-b border-white/10 flex items-center justify-between gap-4">
                <div>
                  <h3
                    className="text-2xl sm:text-3xl font-semibold uppercase tracking-tight text-white"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    Configurador Técnico de Cotización
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Seleccione especialidad, modalidad y área para enviar su ficha directa a WhatsApp.
                  </p>
                </div>
                <Calculator className="w-6 h-6 text-[#E5A93C] shrink-0 hidden sm:block" />
              </div>

              <form onSubmit={handleWhatsAppSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] text-slate-400 font-semibold mb-2">
                      Nombre o Empresa *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ej. Sr. Carlos Mendoza"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#050608] border border-white/15 focus:border-[#4F9CF9] px-4 py-3 text-sm text-white outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] text-slate-400 font-semibold mb-2">
                      Especialidad / Obra *
                    </label>
                    <select
                      value={formData.projectType}
                      onChange={(e) =>
                        setFormData({ ...formData, projectType: e.target.value })
                      }
                      className="w-full bg-[#050608] border border-white/15 focus:border-[#4F9CF9] px-4 py-3 text-sm text-white outline-none"
                    >
                      <option value="Obra Nueva / Vivienda Unifamiliar">
                        Obra Nueva / Vivienda Unifamiliar
                      </option>
                      <option value="Reforzamiento Estructural / Ampliación">
                        Reforzamiento Estructural / Ampliación
                      </option>
                      <option value="Vivienda de Lujo (Nacional / Extranjero)">
                        Vivienda de Lujo (Nacional / Extranjero)
                      </option>
                      <option value="Nave Industrial / Almacén">
                        Nave Industrial / Almacén
                      </option>
                      <option value="Edificio Multifamiliar">Edificio Multifamiliar</option>
                      <option value="Consultoría BIM / Modelado Archicad">
                        Consultoría BIM / Modelado Archicad
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-slate-400 font-semibold mb-2">
                    Modalidad de Servicio
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {[
                      'Diseño + BIM + Render',
                      'Ejecución de Obra / Reforzamiento',
                      'Diseño + BIM + Construcción'
                    ].map((scopeOption) => (
                      <button
                        type="button"
                        key={scopeOption}
                        onClick={() => setFormData({ ...formData, scope: scopeOption })}
                        className={`px-3 py-3 text-xs font-semibold border text-center transition-all cursor-pointer ${
                          formData.scope === scopeOption
                            ? 'bg-[#00479B] text-white border-[#4F9CF9]'
                            : 'bg-[#050608] text-slate-400 border-white/10 hover:border-white/30 hover:text-white'
                        }`}
                      >
                        {scopeOption}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="bg-[#050608] border border-white/10 p-4">
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="uppercase tracking-[0.18em] font-semibold text-slate-400">
                      Superficie Estimada
                    </span>
                    <span className="font-mono font-bold text-sm text-[#E5A93C]">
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
                    className="w-full accent-[#E5A93C] cursor-pointer"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] text-slate-400 font-semibold mb-2">
                      Ubicación del Proyecto *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Tacna / Lima / Moquegua / Extranjero"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className="w-full bg-[#050608] border border-white/15 focus:border-[#4F9CF9] px-4 py-3 text-sm text-white outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] text-slate-400 font-semibold mb-2">
                      Detalle Técnico
                    </label>
                    <input
                      type="text"
                      placeholder="Niveles, reforzamiento, licencia o BIM..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-[#050608] border border-white/15 focus:border-[#4F9CF9] px-4 py-3 text-sm text-white outline-none"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-3 bg-[#00479B] hover:bg-[#E5A93C] text-white hover:text-[#050608] text-xs uppercase tracking-[0.22em] font-bold px-8 py-4 transition-all cursor-pointer"
                  >
                    <span>Enviar Ficha a WhatsApp (+51 937 388 308)</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>

                  {formSent && (
                    <span className="text-xs text-[#E5A93C] flex items-center gap-1.5 font-semibold">
                      <CheckCircle2 className="w-4 h-4" />
                      Abriendo WhatsApp...
                    </span>
                  )}
                </div>
              </form>
            </div>
          </div>

          <div className="pt-14 pb-12">
            <span className="text-[10px] uppercase tracking-[0.28em] text-[#E5A93C] font-bold">
              Ecosistema Digital Oficial
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-l border-white/10 mt-5">
              {STUDIO_CONFIG.socials.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group border-r border-b border-white/10 bg-[#080A0F] hover:bg-[#00479B] p-5 flex flex-col justify-between transition-all"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[10px] uppercase tracking-[0.2em] text-[#4F9CF9] group-hover:text-[#E5A93C] font-bold">
                        {social.tag}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-[#E5A93C]" />
                    </div>
                    <h4
                      className="text-xl font-semibold uppercase text-white"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      {social.name}
                    </h4>
                    <p className="text-xs text-[#E5A93C] font-mono mt-0.5">{social.handle}</p>
                    <p className="text-xs text-slate-400 group-hover:text-white/90 mt-2.5 font-light leading-relaxed">
                      {social.description}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] uppercase tracking-[0.22em] text-slate-500">
            <div className="flex items-center gap-3">
              <VerticalBrandMark className="w-8 h-8" />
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
        aria-label="Contactar por WhatsApp a Vertical Estudio"
        className="fixed bottom-5 right-5 z-40 group flex items-center gap-3 bg-[#090A0D]/90 hover:bg-[#00479B] backdrop-blur-md border border-[#D4A359]/60 hover:border-[#D4A359] text-white px-4 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.75)] transition-all duration-300"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
        </span>
        <MessageCircle className="w-4 h-4 text-[#D4A359] group-hover:text-white transition-colors" />
        <span className="hidden sm:inline text-[10px] uppercase tracking-[0.22em] font-bold">
          WhatsApp Directo
        </span>
      </a>
    </div>
  );
}
