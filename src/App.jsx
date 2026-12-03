import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowUpRight,
  ArrowRight,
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
  SlidersHorizontal,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  UserCheck,
  Maximize2,
  Search,
  Calculator,
  Globe,
  LayoutGrid,
  MonitorPlay,
  Briefcase,
  Sparkles
} from 'lucide-react';

// ============================================================================
// ISOTIPO VECTORIAL OFICIAL DE VERTICAL ESTUDIO (AZUL COBALTO + ÁMBAR)
// ============================================================================
function VerticalBrandMark({ className = 'w-10 h-10' }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Isotipo Vertical Estudio"
    >
      {/* Bloque izquierdo Ámbar / Dorado Técnico */}
      <path
        d="M36 12H45L21 102C15.5 96.5 12 88.8 12 80V36C12 22.745 22.745 12 36 12Z"
        fill="#F4A900"
      />
      {/* Bloque derecho Azul Cobalto Profundo */}
      <path
        d="M52 12H84C97.255 12 108 22.745 108 36V84C108 97.255 97.255 108 84 108H36C32.2 108 28.6 107.1 25.4 105.5L52 12Z"
        fill="#00479B"
      />
      {/* Arco interior en blanco puro */}
      <path
        d="M66 30C75.5 30 82 37.5 84.5 47L93 80C94.2 84.5 90.8 88 86 88H46C41.2 88 37.8 84.5 39 80L47.5 47C50 37.5 56.5 30 66 30Z"
        fill="#FFFFFF"
      />
      {/* Núcleo interior Azul + Triángulo Ámbar */}
      <path
        d="M65 39C60.5 39 57.5 42.5 56.2 47.5L49.5 74C49 76 50.5 78 52.5 78H56L66.5 39.2C66 39.1 65.5 39 65 39Z"
        fill="#00479B"
      />
      <path
        d="M72.5 44L80.5 74C81 76 79.5 78 77.5 78H63.5L72.5 44Z"
        fill="#F4A900"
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
  countries: ['PE', 'BR', 'ES', 'MX'],
  heroMedia: {
    videoSrc: '/hero/portada.mp4',
    youtubeEmbedId: '',
    posterImage: '/renders/proyecto-1017/A0.jpg',
    fallbackPoster:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=85'
  },
  director: {
    name: 'Arq. Alberto Aguilar Chanini',
    cap: 'CAP N° 25735',
    role: 'Fundador & Coordinador BIM Certificado Autodesk',
    companies: 'Vertical Estudio · IVVARQUITECTOS S.A.C. · Vertical Concretos',
    photo: '/director/alberto-aguilar.jpg',
    fallbackPhoto:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=85',
    bio: 'Arquitecto colegiado con trayectoria internacional en Brasil, EE.UU., España y México, y sólida experiencia en el desarrollo de proyectos arquitectónicos, coordinación BIM de alta complejidad, reforzamiento estructural y ejecución directa en obra en Tacna, sur del Perú y Lima. Combina la sensibilidad estética del diseño contemporáneo con la rigurosidad técnica de la ingeniería y constructibilidad real.',
    highlights: [
      'Colegiatura Oficial CAP N° 25735 — Colegio de Arquitectos del Perú',
      'Coordinador BIM & Modelador BIM Certificado por Autodesk',
      'Experiencia Internacional en Arquitectura e Ingeniería (PE · BR · ES · MX · EE.UU.)',
      'Fundador de Vertical Estudio, IVVARQUITECTOS S.A.C. y Vertical Concretos'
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
    id: 'proyecto-1042-sip',
    code: 'PROYECTO 1042 · EN EJECUCIÓN',
    title: 'CASA CON SISTEMA SIP',
    category: 'Residencial',
    status: 'En Ejecución',
    client: 'Familia Ventura',
    location: 'Tacna, Perú',
    year: '2026',
    area: '210 m² (3 Niveles + Azotea)',
    system: 'Paneles Estructurales SIP (SIPLAVAROCK) + Estructura Metálica',
    image: '/renders/proyecto-1042/fachada-dia.jpg',
    fallbackImage:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85',
    gallery: [
      {
        src: '/renders/proyecto-1042/fachada-dia.jpg',
        fallback:
          'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85',
        caption: 'Fachada Principal Diurna — Entre medianeras con pérgola metálica y policarbonato'
      },
      {
        src: '/renders/proyecto-1042/fachada-noche.jpg',
        fallback:
          'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=85',
        caption: 'Fachada Principal Nocturna — Iluminación arquitectónica cálida integrada'
      },
      {
        src: '/renders/proyecto-1042/sala-escalera.jpg',
        fallback:
          'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85',
        caption: 'Sala Principal — Escalera metálica ligera con peldaños de madera natural'
      },
      {
        src: '/renders/proyecto-1042/dormitorio-balcon.jpg',
        fallback:
          'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=85',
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
    id: 'proyecto-1025-chl',
    code: 'PROYECTO 1025',
    title: 'QUINTA MULTIFAMILIAR CHL (3 MÓDULOS)',
    category: 'Multifamiliar',
    status: 'Diseño Arquitectónico & BIM',
    location: 'Tacna, Perú',
    year: '2025',
    area: '420 m² (Lote 10x25m · 3 Unidades)',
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
    code: 'PRY — 980',
    title: 'BUILDING BGA | 980',
    category: 'Multifamiliar',
    secondaryCategory: 'Comercial & Industrial',
    status: 'Diseño Ejecutivo & BIM',
    location: 'Tacna, Perú',
    year: '2025',
    area: '1,850 m² (Locales + Loft, Flat & Dúplex)',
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
    code: 'PROYECTO 957',
    title: 'CASA 410 (LOTE 4x10m)',
    category: 'Residencial',
    status: 'Diseño Arquitectónico & BIM',
    location: 'Tacna, Perú',
    year: '2026',
    area: '135 m² (Terreno Compacto 4x10 m)',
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
    code: 'PROYECTO 1015',
    title: 'CASA LINE',
    category: 'Residencial',
    status: 'Diseño Ejecutivo & BIM',
    location: 'Tacna, Perú',
    year: '2025 — 2026',
    area: '260 m² (2 Niveles + Azotea)',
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
    code: 'PROYECTO 1043',
    title: 'NAVE INDUSTRIAL MOON LIGHT',
    category: 'Comercial & Industrial',
    status: 'Diseño Ejecutivo & BIM',
    client: 'Moon Light Industrias',
    location: 'Tacna, Perú',
    year: '2025',
    area: '675 m² (15x45 m)',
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
      'Almacén industrial Moon Light Industrias de 15x45 metros (675 m²) en Tacna. Diseñado bajo criterios de máxima eficiencia logística con cobertura parabólica metálica de luz libre, franjas de iluminación cenital natural, cerramiento térmico Termomuro de 50 mm, bloque administrativo en dos niveles y losa industrial de alta resistencia señalizada.',
    specs: [
      'Cobertura parabólica metálica de luz libre (15 m) con lucernarios translúcidos integrados',
      'Cerramiento superior con paneles aislantes Termomuro de 50 mm y zócalo de concreto/ladrillo',
      'Losa industrial de concreto armado de alta capacidad portante con señalización operativa',
      'Bloque interno de oficinas administrativas en dos niveles y portón vehicular de gran altura'
    ],
    tags: ['#naveindustrial', '#arquitecturaindustrial', '#bim', '#estructurasmetalicas', '#tacna'],
    software: ['Archicad 29', 'Estructuras Metálicas', '3ds Max', 'Corona Renderer'],
    externalLink: 'https://www.facebook.com/verticalconstrucciones',
    externalLabel: 'Ver Ficha en Facebook'
  },
  {
    id: 'proyecto-1017-angular',
    code: 'PROYECTO 1017',
    title: 'CASA DE LUJO ANGULAR',
    category: 'Residencial',
    status: 'Diseño Ejecutivo & Visualización',
    location: 'Tacna, Perú',
    year: '2025 — 2026',
    area: '640 m²',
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
  }
];

const YOUTUBE_SHOWCASE = [
  {
    id: 'recorrido-3d',
    tag: 'Visualización & Omni Flow',
    duration: '4K · Recorrido Virtual',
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
    tag: 'Ingeniería & Campo',
    duration: 'Tacna · Supervisión Técnica',
    title: 'Supervisión y Criterio Estructural en Obra — Tacna',
    description:
      'Control directo en campo: verificación de acero de refuerzo, estribado sismorresistente, recubrimientos normativos y calidad de vaciado de concreto junto a Vertical Concretos.',
    thumbnail: '/youtube/supervision-obra.jpg',
    fallbackThumbnail:
      'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1400&q=85',
    highlights: ['Control Sismorresistente E.060', 'Recubrimientos Normativos', 'Ejecución Directa'],
    youtubeUrl: 'https://www.youtube.com/@verticalestudio'
  },
  {
    id: 'flujo-bim',
    tag: 'Metodología Autodesk & Graphisoft',
    duration: 'BIMcloud · Archicad 29',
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
    subtitle: 'Archicad · BIMcloud · BIMx · Auditoría Estructural',
    description:
      'Construimos digitalmente el proyecto antes de iniciar obra. Coordinamos arquitectura, estructuras e instalaciones en entornos colaborativos BIMcloud para detectar interferencias y optimizar presupuestos.'
  },
  {
    number: '03',
    icon: Eye,
    title: 'Visualización 3D y Animación IA',
    subtitle: '3ds Max · Corona Renderer · Tours 360° · Omni Flow',
    description:
      'Creamos imágenes fotorrealistas de alta gama, recorridos virtuales 360° y cinematografía arquitectónica impulsada por Omni Flow para que tomes decisiones seguras sobre cada espacio y acabado.'
  },
  {
    number: '04',
    icon: HardHat,
    title: 'Construcción y Reforzamiento',
    subtitle: 'Obras en Sur del Perú · Reforzamiento E.060 · Casco Gris',
    description:
      'Ejecutamos obras nuevas y reforzamiento estructural con control técnico permanente en partidas de concreto armado, recubrimientos normativos (Vertical Concretos), instalaciones y acabados.'
  }
];

const PRESENTATION_WINDOWS = [
  { id: 'inicio', code: '01', label: 'Inicio & Visor', icon: Sparkles },
  { id: 'proyectos', code: '02', label: 'Portafolio BIM', icon: LayoutGrid },
  { id: 'cine-bim', code: '03', label: 'Cine & Servicios', icon: MonitorPlay },
  { id: 'contacto', code: '04', label: 'Director & Cotizar', icon: Briefcase }
];

export default function App() {
  // Ventana táctil activa ('inicio' | 'proyectos' | 'cine-bim' | 'contacto')
  const [activeWindow, setActiveWindow] = useState('inicio');
  const [activeFilter, setActiveFilter] = useState('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [lightboxImage, setLightboxImage] = useState(null);
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const [missingImages, setMissingImages] = useState({});

  // Soporte táctil Swipe izquierda / derecha entre ventanas
  const touchStartX = useRef(null);
  const touchStartY = useRef(null);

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

  // Cargar tipografías editoriales
  useEffect(() => {
    const link = document.createElement('link');
    link.href =
      'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
  }, []);

  // Navegación por teclado (Flechas izquierda / derecha cuando no hay modal abierto)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedProject || lightboxImage) return;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;

      const idx = PRESENTATION_WINDOWS.findIndex((w) => w.id === activeWindow);
      if (e.key === 'ArrowRight' && idx < PRESENTATION_WINDOWS.length - 1) {
        switchWindow(PRESENTATION_WINDOWS[idx + 1].id);
      } else if (e.key === 'ArrowLeft' && idx > 0) {
        switchWindow(PRESENTATION_WINDOWS[idx - 1].id);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeWindow, selectedProject, lightboxImage]);

  const switchWindow = (windowId) => {
    setActiveWindow(windowId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Gestos táctiles (Touch Swipe) para pasar ventanas como pantalla táctil
  const handleTouchStart = (e) => {
    if (selectedProject || lightboxImage) return;
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e) => {
    if (selectedProject || lightboxImage || touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    const deltaY = e.changedTouches[0].clientY - touchStartY.current;

    // Solo cambia ventana si el deslizamiento horizontal es claro (> 75px) y mayor que el vertical
    if (Math.abs(deltaX) > 75 && Math.abs(deltaX) > Math.abs(deltaY) * 1.4) {
      const idx = PRESENTATION_WINDOWS.findIndex((w) => w.id === activeWindow);
      if (deltaX < 0 && idx < PRESENTATION_WINDOWS.length - 1) {
        switchWindow(PRESENTATION_WINDOWS[idx + 1].id);
      } else if (deltaX > 0 && idx > 0) {
        switchWindow(PRESENTATION_WINDOWS[idx - 1].id);
      }
    }
    touchStartX.current = null;
    touchStartY.current = null;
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
  const currentWindowIndex = PRESENTATION_WINDOWS.findIndex((w) => w.id === activeWindow);

  const openProjectModal = (project) => {
    setSelectedProject(project);
    setActiveSlideIndex(0);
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
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="min-h-screen bg-[#090C10] text-[#F1F5F9] selection:bg-[#00479B] selection:text-white pb-24 relative overflow-x-hidden"
      style={{
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        backgroundImage:
          'radial-gradient(circle at 15% 15%, rgba(0, 71, 155, 0.16), transparent 40%), radial-gradient(circle at 85% 80%, rgba(244, 169, 0, 0.08), transparent 40%), linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)',
        backgroundSize: '100% 100%, 100% 100%, 48px 48px, 48px 48px'
      }}
    >
      {/* =====================================================================
          1. BARRA SUPERIOR TÁCTIL DE VENTANAS (ESTILO BIMx / STUDIO DISPLAY)
         ===================================================================== */}
      <header className="sticky top-0 z-40 bg-[#0B0F17]/90 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3 flex items-center justify-between gap-4">
          {/* Marca Oficial con Isotipo Vectorial */}
          <button
            onClick={() => switchWindow('inicio')}
            className="flex items-center gap-3 group text-left cursor-pointer"
          >
            <VerticalBrandMark className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 transition-transform duration-300 group-hover:scale-105" />
            <div className="flex flex-col">
              <div className="flex items-baseline gap-0.5 leading-none">
                <span
                  className="text-xl sm:text-2xl font-bold tracking-[0.14em] text-[#3B82F6]"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  VER
                </span>
                <span
                  className="text-xl sm:text-2xl font-bold tracking-[0.14em] text-white"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  TICAL
                </span>
                <span className="ml-1.5 text-[10px] sm:text-xs font-bold tracking-[0.2em] text-[#F4A900]">
                  ESTUDIO
                </span>
              </div>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-[9px] tracking-[0.2em] text-slate-400 font-semibold uppercase">
                  Architects · Engineers · BIM
                </span>
                <span className="hidden md:inline-flex items-center gap-1 text-[9px] font-bold tracking-[0.14em]">
                  <span className="text-[#F4A900]">PE</span>
                  <span className="text-white/25">·</span>
                  <span className="text-[#F4A900]">BR</span>
                  <span className="text-white/25">·</span>
                  <span className="text-[#3B82F6]">ES</span>
                  <span className="text-white/25">·</span>
                  <span className="text-[#3B82F6]">MX</span>
                </span>
              </div>
            </div>
          </button>

          {/* Pestañas Táctiles de Ventanas en Escritorio */}
          <nav
            aria-label="Ventanas de presentación"
            className="hidden lg:flex items-center bg-[#121824] p-1.5 rounded-2xl border border-white/10 shadow-inner"
          >
            {PRESENTATION_WINDOWS.map((win) => {
              const Icon = win.icon;
              const isActive = activeWindow === win.id;
              return (
                <button
                  key={win.id}
                  onClick={() => switchWindow(win.id)}
                  className={`flex items-center gap-2.5 px-4 py-2 rounded-xl text-xs uppercase tracking-[0.15em] font-semibold transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-[#00479B] text-white shadow-lg shadow-[#00479B]/40 border border-[#3B82F6]/50'
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <span
                    className={`font-mono text-[10px] ${
                      isActive ? 'text-[#F4A900]' : 'text-slate-500'
                    }`}
                  >
                    {win.code}
                  </span>
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#F4A900]' : ''}`} />
                  <span>{win.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Botones Rápidos Derecho */}
          <div className="flex items-center gap-2.5">
            <a
              href="https://www.youtube.com/@verticalestudio"
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-2 rounded-xl border border-white/15 hover:border-[#F4A900] bg-[#121824] hover:bg-[#192234] text-slate-200 text-xs uppercase tracking-[0.14em] font-medium px-3.5 py-2.5 transition-all"
            >
              <Youtube className="w-4 h-4 text-[#F4A900]" />
              <span>YouTube</span>
            </a>

            <button
              onClick={() => switchWindow('contacto')}
              className="inline-flex items-center gap-2 rounded-xl bg-[#00479B] hover:bg-[#0059C2] text-white text-xs uppercase tracking-[0.15em] font-bold px-4 py-2.5 transition-all shadow-lg shadow-[#00479B]/30 border border-[#3B82F6]/40 cursor-pointer"
            >
              <span>Cotizar</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#F4A900]" />
            </button>
          </div>
        </div>
      </header>

      {/* =====================================================================
          CONTENEDOR PRINCIPAL DE VENTANAS INTERACTIVAS
         ===================================================================== */}
      <main className="max-w-7xl mx-auto px-4 sm:px-8 pt-6 sm:pt-8">
        {/* ===================================================================
            VENTANA 01: INICIO & VISOR BIM INTERACTIVO
           =================================================================== */}
        {activeWindow === 'inicio' && (
          <section className="animate-fadeIn space-y-6">
            {/* Barra superior de ventana táctil */}
            <div className="bg-[#111722]/90 backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-10 shadow-2xl">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-7 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#F4A900] animate-pulse" />
                  <span className="text-[11px] uppercase tracking-[0.22em] text-[#F4A900] font-bold">
                    Ventana 01 / 04 · Presentación Ejecutiva
                  </span>
                </div>
                <span className="text-xs uppercase tracking-[0.16em] text-slate-400">
                  Arq. Alberto Aguilar Chanini ·{' '}
                  <strong className="text-white">CAP N° 25735</strong> · Autodesk BIM
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-8">
                <div className="lg:col-span-8">
                  <h1
                    className="text-4xl sm:text-6xl lg:text-[4.2rem] font-normal leading-[1.06] text-white"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    Arquitectura de precisión,{' '}
                    <span className="italic text-[#3B82F6] font-semibold">ingeniería BIM</span> y
                    ejecución directa de obra.
                  </h1>
                </div>

                <div className="lg:col-span-4 space-y-5">
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Construcción de obras y reforzamiento estructural en Tacna y el sur del Perú, junto a diseño BIM y visualización 3D de viviendas de lujo e industria a nivel internacional.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <button
                      onClick={() => switchWindow('proyectos')}
                      className="inline-flex items-center gap-2.5 rounded-xl bg-[#00479B] hover:bg-[#0059C2] text-white text-xs uppercase tracking-[0.16em] font-bold px-5 py-3.5 transition-all shadow-lg shadow-[#00479B]/40 cursor-pointer"
                    >
                      Abrir Portafolio (7 Obras) <ArrowRight className="w-4 h-4 text-[#F4A900]" />
                    </button>
                    <button
                      onClick={() => switchWindow('cine-bim')}
                      className="inline-flex items-center gap-2 rounded-xl border border-[#F4A900]/60 hover:bg-[#F4A900] text-[#F4A900] hover:text-[#090C10] text-xs uppercase tracking-[0.15em] font-bold px-4 py-3.5 transition-all cursor-pointer"
                    >
                      Cine & BIM
                    </button>
                  </div>
                </div>
              </div>

              {/* Visor Panorámico Oscuro */}
              <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full rounded-2xl overflow-hidden bg-[#070A0F] border border-white/10 group">
                {STUDIO_CONFIG.heroMedia.youtubeEmbedId ? (
                  <iframe
                    className="w-full h-full object-cover pointer-events-none scale-125"
                    src={`https://www.youtube.com/embed/${STUDIO_CONFIG.heroMedia.youtubeEmbedId}?autoplay=1&mute=1&loop=1&playlist=${STUDIO_CONFIG.heroMedia.youtubeEmbedId}&controls=0&showinfo=0&rel=0&modestbranding=1`}
                    title="Video Portada Vertical Estudio"
                    allow="autoplay; encrypted-media"
                  />
                ) : (
                  <video
                    src={STUDIO_CONFIG.heroMedia.videoSrc}
                    poster={STUDIO_CONFIG.heroMedia.posterImage}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover opacity-90"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#090C10] via-transparent to-transparent opacity-80" />

                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="bg-[#0B0F17]/85 backdrop-blur-md border-l-4 border-[#F4A900] px-4 py-2 rounded-r-xl text-[10px] uppercase tracking-[0.2em] text-white flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-[#F4A900] animate-pulse" />
                    <span>Recorrido Arquitectónico & BIM — Vertical Estudio</span>
                  </div>

                  <button
                    onClick={() => switchWindow('proyectos')}
                    className="bg-[#00479B]/90 hover:bg-[#F4A900] text-white hover:text-[#090C10] backdrop-blur-md px-4 py-2 rounded-xl text-[11px] uppercase tracking-[0.16em] font-bold transition-colors cursor-pointer"
                  >
                    Tocar para explorar proyectos →
                  </button>
                </div>
              </div>

              {/* 4 Tarjetas Táctiles de Acceso Rápido a Ventanas */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
                <button
                  onClick={() => switchWindow('proyectos')}
                  className="text-left bg-[#161E2E] hover:bg-[#00479B]/30 border border-white/10 hover:border-[#3B82F6] rounded-2xl p-5 transition-all group cursor-pointer"
                >
                  <p
                    className="text-2xl sm:text-3xl font-bold text-[#3B82F6] group-hover:text-white"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    +1,045 Proyectos
                  </p>
                  <p className="text-[11px] uppercase tracking-[0.15em] text-slate-400 mt-1">
                    Abrir Galería de Obras & Renders →
                  </p>
                </button>

                <button
                  onClick={() => switchWindow('cine-bim')}
                  className="text-left bg-[#161E2E] hover:bg-[#00479B]/30 border border-white/10 hover:border-[#F4A900] rounded-2xl p-5 transition-all group cursor-pointer"
                >
                  <p
                    className="text-2xl sm:text-3xl font-bold text-[#F4A900]"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    BIM Autodesk
                  </p>
                  <p className="text-[11px] uppercase tracking-[0.15em] text-slate-400 mt-1">
                    Ver Servicios, Reforzamiento & Cine →
                  </p>
                </button>

                <button
                  onClick={() => switchWindow('contacto')}
                  className="text-left bg-[#161E2E] hover:bg-[#00479B]/30 border border-white/10 hover:border-[#3B82F6] rounded-2xl p-5 transition-all group cursor-pointer"
                >
                  <p
                    className="text-2xl sm:text-3xl font-bold text-white"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    CAP N° 25735
                  </p>
                  <p className="text-[11px] uppercase tracking-[0.15em] text-slate-400 mt-1">
                    Perfil del Director & Redes →
                  </p>
                </button>

                <button
                  onClick={() => switchWindow('contacto')}
                  className="text-left bg-[#00479B]/25 hover:bg-[#00479B] border border-[#3B82F6]/40 rounded-2xl p-5 transition-all group cursor-pointer"
                >
                  <p
                    className="text-2xl sm:text-3xl font-bold text-[#F4A900] group-hover:text-white"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    Cotizador Táctil
                  </p>
                  <p className="text-[11px] uppercase tracking-[0.15em] text-slate-200 mt-1">
                    Calcular m² y enviar a WhatsApp →
                  </p>
                </button>
              </div>
            </div>
          </section>
        )}

        {/* ===================================================================
            VENTANA 02: PORTAFOLIO INTERACTIVO DE VENTANAS DE PROYECTOS
           =================================================================== */}
        {activeWindow === 'proyectos' && (
          <section className="animate-fadeIn space-y-6">
            <div className="bg-[#111722]/90 backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-10 shadow-2xl">
              {/* Cabecera y Controles Táctiles */}
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 mb-8 border-b border-white/10">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.22em] text-[#F4A900] font-bold flex items-center gap-2 mb-2">
                    <span className="w-2 h-2 rounded-full bg-[#F4A900]" />
                    Ventana 02 / 04 · Explorador Táctil de Obras y Renders
                  </span>
                  <h2
                    className="text-4xl sm:text-5xl font-normal text-white"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    Proyectos <span className="italic text-[#3B82F6]">Arquitectónicos & BIM</span>
                  </h2>
                </div>

                {/* Buscador instantáneo + Filtros táctiles */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <div className="relative">
                    <Search className="w-4 h-4 text-[#F4A900] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Buscar código (1042, 1017), SIP, lujo..."
                      className="w-full sm:w-64 rounded-xl bg-[#090C10] border border-white/15 focus:border-[#3B82F6] pl-10 pr-8 py-2.5 text-xs text-white placeholder:text-slate-500 outline-none transition-colors"
                    />
                    {searchQuery && (
                      <button
                        onClick={() => setSearchQuery('')}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {filterCategories.map((category) => (
                      <button
                        key={category}
                        onClick={() => setActiveFilter(category)}
                        className={`rounded-xl text-xs uppercase tracking-[0.14em] px-4 py-2.5 border font-semibold transition-all cursor-pointer ${
                          activeFilter === category
                            ? 'bg-[#00479B] text-white border-[#3B82F6] shadow-lg shadow-[#00479B]/30'
                            : 'bg-[#161E2E] text-slate-300 border-white/10 hover:border-[#3B82F6]/50 hover:text-white'
                        }`}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Grid de Ventanas de Proyectos */}
              {filteredProjects.length === 0 ? (
                <div className="bg-[#161E2E] border border-white/10 rounded-2xl p-12 text-center space-y-4">
                  <p
                    className="text-2xl text-white"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    No encontramos proyectos que coincidan con “{searchQuery}”.
                  </p>
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setActiveFilter('Todos');
                    }}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#00479B] text-white text-xs uppercase tracking-[0.16em] px-5 py-2.5 cursor-pointer"
                  >
                    Mostrar todos los proyectos
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                  {filteredProjects.map((project) => (
                    <article
                      key={project.id}
                      onClick={() => openProjectModal(project)}
                      className="group cursor-pointer rounded-2xl overflow-hidden bg-[#161E2E] border border-white/10 hover:border-[#3B82F6] hover:shadow-2xl hover:shadow-[#00479B]/25 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1"
                    >
                      <div>
                        {/* Imagen vertical 3:4 */}
                        <div className="relative aspect-[3/4] overflow-hidden bg-[#090C10]">
                          <img
                            src={project.image}
                            alt={project.title}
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
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                          />
                          {missingImages[project.id] && (
                            <div className="absolute inset-x-3 bottom-12 bg-black/90 border border-[#F4A900] rounded-lg px-2.5 py-1.5 text-[10px] font-mono text-white">
                              Ruta esperada en public: {missingImages[project.id]}
                            </div>
                          )}
                          <div className="absolute top-3.5 left-3.5 bg-[#00479B]/95 backdrop-blur-md px-3 py-1 rounded-lg text-[10px] uppercase tracking-[0.18em] font-bold text-white shadow">
                            {project.code}
                          </div>
                          {project.gallery && project.gallery.length > 1 && (
                            <div className="absolute top-3.5 right-3.5 bg-[#090C10]/85 backdrop-blur-md text-[#F4A900] border border-[#F4A900]/40 px-2.5 py-1 rounded-lg text-[10px] uppercase tracking-[0.16em] font-bold">
                              {project.gallery.length} Vistas
                            </div>
                          )}
                          <div className="absolute bottom-3.5 right-3.5 bg-[#090C10]/90 group-hover:bg-[#F4A900] text-white group-hover:text-[#090C10] font-bold px-3.5 py-1.5 rounded-lg text-[11px] uppercase tracking-[0.14em] flex items-center gap-1.5 transition-colors shadow-lg">
                            Abrir Ventana <ArrowUpRight className="w-3.5 h-3.5" />
                          </div>
                        </div>

                        {/* Info */}
                        <div className="p-6">
                          <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.18em] text-[#3B82F6] font-bold mb-2">
                            <span>{project.category}</span>
                            <span className="text-slate-400 font-medium">{project.location}</span>
                          </div>

                          <h3
                            className="text-2xl sm:text-[1.7rem] font-semibold text-white group-hover:text-[#F4A900] transition-colors leading-snug"
                            style={{ fontFamily: "'Cormorant Garamond', serif" }}
                          >
                            {project.title}
                          </h3>

                          {project.client && (
                            <p className="text-xs uppercase tracking-[0.14em] text-slate-300 font-medium mt-1.5 flex items-center gap-1.5">
                              <UserCheck className="w-3.5 h-3.5 text-[#F4A900]" />
                              Cliente: {project.client}
                            </p>
                          )}

                          <p className="text-xs sm:text-sm text-slate-400 mt-3 leading-relaxed line-clamp-3">
                            {project.summary}
                          </p>
                        </div>
                      </div>

                      <div className="px-6 py-4 border-t border-white/10 bg-[#111722]/60 flex items-center justify-between text-xs text-slate-400">
                        <span>
                          {project.id === 'proyecto-1042-sip'
                            ? 'Sistema SIP · SIPLAVAROCK'
                            : `Área: ${project.area}`}
                        </span>
                        <span className="uppercase tracking-[0.15em] font-bold text-[#F4A900] group-hover:translate-x-1 transition-transform">
                          Explorar →
                        </span>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {/* ===================================================================
            VENTANA 03: CINE 3D (YOUTUBE) + 4 PILARES DE SERVICIOS & BIM
           =================================================================== */}
        {activeWindow === 'cine-bim' && (
          <section className="animate-fadeIn space-y-6">
            {/* Bloque Cine & Recorridos BIM */}
            <div className="bg-[#111722]/90 backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-10 shadow-2xl">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 pb-6 border-b border-white/10">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.22em] text-[#F4A900] font-bold flex items-center gap-2 mb-2">
                    <span className="w-2 h-2 rounded-full bg-[#F4A900]" />
                    Ventana 03 / 04 · Visualización 3D, Supervisión & Metodología BIM
                  </span>
                  <h2
                    className="text-4xl sm:text-5xl font-normal text-white"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    Cine & <span className="italic text-[#3B82F6]">Recorridos BIM</span>
                  </h2>
                </div>

                <a
                  href="https://www.youtube.com/@verticalestudio"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-xl bg-[#00479B] hover:bg-[#0059C2] text-white text-xs uppercase tracking-[0.16em] font-bold px-5 py-3 transition-all self-start md:self-auto"
                >
                  <Youtube className="w-4 h-4 text-[#F4A900]" />
                  <span>Canal @verticalestudio</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
                {/* Selector izquierdo */}
                <div className="lg:col-span-5 flex flex-col justify-between space-y-3.5">
                  {YOUTUBE_SHOWCASE.map((video, idx) => {
                    const isSelected = activeVideoIndex === idx;
                    return (
                      <button
                        key={video.id}
                        onClick={() => setActiveVideoIndex(idx)}
                        className={`text-left p-5 rounded-2xl border transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-[#00479B] text-white border-[#3B82F6] shadow-lg shadow-[#00479B]/30'
                            : 'bg-[#161E2E] text-slate-200 border-white/10 hover:border-[#3B82F6]/50'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span
                            className={`text-[10px] uppercase tracking-[0.2em] font-bold ${
                              isSelected ? 'text-[#F4A900]' : 'text-[#3B82F6]'
                            }`}
                          >
                            {video.tag}
                          </span>
                          <span className="text-[11px] text-slate-300">{video.duration}</span>
                        </div>
                        <h3
                          className="text-2xl font-medium leading-snug text-white"
                          style={{ fontFamily: "'Cormorant Garamond', serif" }}
                        >
                          {video.title}
                        </h3>
                        <p className="text-xs mt-2 leading-relaxed text-slate-300 line-clamp-2">
                          {video.description}
                        </p>
                      </button>
                    );
                  })}
                </div>

                {/* Visor derecho */}
                <div className="lg:col-span-7 rounded-2xl overflow-hidden bg-[#090C10] border border-white/10 flex flex-col justify-between">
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
                    <div className="absolute inset-0 bg-gradient-to-t from-[#090C10] via-[#090C10]/30 to-transparent" />

                    <a
                      href={currentVideo.youtubeUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Reproducir en YouTube"
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#F4A900] hover:bg-[#00479B] text-[#090C10] hover:text-white flex items-center justify-center shadow-2xl transition-all duration-300 group-hover:scale-110">
                        <Play className="w-7 h-7 fill-current ml-1" />
                      </div>
                    </a>

                    <div className="absolute top-4 left-4 bg-[#00479B] px-3.5 py-1.5 rounded-lg text-[10px] uppercase tracking-[0.2em] text-white font-bold">
                      {currentVideo.tag}
                    </div>
                  </div>

                  <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                    <div className="space-y-2 max-w-xl">
                      <h4
                        className="text-2xl sm:text-3xl font-normal text-white"
                        style={{ fontFamily: "'Cormorant Garamond', serif" }}
                      >
                        {currentVideo.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                        {currentVideo.description}
                      </p>
                      <div className="flex flex-wrap gap-2 pt-1">
                        {currentVideo.highlights.map((tag) => (
                          <span
                            key={tag}
                            className="text-[11px] rounded-lg border border-[#F4A900]/35 bg-white/5 px-3 py-1 text-slate-200"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <a
                      href={currentVideo.youtubeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="shrink-0 inline-flex items-center justify-center gap-2 rounded-xl bg-[#F4A900] hover:bg-white text-[#090C10] text-xs uppercase tracking-[0.16em] font-bold px-5 py-3.5 transition-colors"
                    >
                      Ver en YouTube <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* 4 Pilares de Servicios y Metodología */}
            <div className="bg-[#111722]/90 backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-10 shadow-2xl">
              <div className="mb-8">
                <span className="text-xs uppercase tracking-[0.22em] text-[#3B82F6] font-bold">
                  Especialidades & Alcance Técnico
                </span>
                <h3
                  className="text-3xl sm:text-4xl font-normal text-white mt-1"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  Cuatro pilares que conectan el{' '}
                  <span className="italic text-[#F4A900]">diseño de autor</span> con la obra real.
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                {METHODOLOGY_PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.number}
                      className="rounded-2xl bg-[#161E2E] border border-white/10 hover:border-[#3B82F6] p-6 flex flex-col justify-between transition-all group"
                    >
                      <div>
                        <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/10">
                          <span
                            className="text-3xl font-bold text-[#3B82F6]"
                            style={{ fontFamily: "'Cormorant Garamond', serif" }}
                          >
                            {pillar.number}.
                          </span>
                          <div className="p-2 rounded-xl bg-[#090C10] border border-white/10 group-hover:bg-[#F4A900] transition-colors">
                            <Icon className="w-5 h-5 text-[#F4A900] group-hover:text-[#090C10]" />
                          </div>
                        </div>

                        <h4
                          className="text-2xl font-semibold text-white mb-2 leading-snug"
                          style={{ fontFamily: "'Cormorant Garamond', serif" }}
                        >
                          {pillar.title}
                        </h4>

                        <p className="text-[11px] uppercase tracking-[0.14em] text-[#F4A900] font-bold mb-3">
                          {pillar.subtitle}
                        </p>

                        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                          {pillar.description}
                        </p>
                      </div>

                      <div className="pt-5 mt-5 border-t border-white/10">
                        <button
                          onClick={() => switchWindow('contacto')}
                          className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] font-bold text-[#3B82F6] hover:text-[#F4A900] transition-colors cursor-pointer"
                        >
                          Cotizar Alcance <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* ===================================================================
            VENTANA 04: EL DIRECTOR + COTIZADOR TÁCTIL + REDES OFICIALES
           =================================================================== */}
        {activeWindow === 'contacto' && (
          <section className="animate-fadeIn space-y-6">
            {/* Bloque El Director */}
            <div className="bg-[#111722]/90 backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-10 shadow-2xl">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-4">
                  <div className="bg-[#161E2E] p-3.5 rounded-2xl border border-white/10">
                    <div className="aspect-[4/5] rounded-xl overflow-hidden bg-[#090C10]">
                      <img
                        src={STUDIO_CONFIG.director.photo}
                        onError={(e) => {
                          if (e.currentTarget.src !== STUDIO_CONFIG.director.fallbackPhoto) {
                            e.currentTarget.src = STUDIO_CONFIG.director.fallbackPhoto;
                          }
                        }}
                        alt="Arq. Alberto Aguilar Chanini - Director Vertical Estudio"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="bg-[#00479B] text-white p-4 rounded-xl flex items-center justify-between mt-3">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.2em] text-[#F4A900] font-bold">
                          Registro Profesional
                        </p>
                        <p className="text-sm font-bold mt-0.5">{STUDIO_CONFIG.director.cap}</p>
                      </div>
                      <Award className="w-6 h-6 text-[#F4A900]" />
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-8 space-y-5">
                  <span className="text-[11px] uppercase tracking-[0.22em] text-[#F4A900] font-bold flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#F4A900]" />
                    Ventana 04 / 04 · Dirección Técnica & Contacto Directo
                  </span>

                  <h2
                    className="text-4xl sm:text-5xl font-normal text-white"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    {STUDIO_CONFIG.director.name}
                  </h2>

                  <div>
                    <p className="text-xs sm:text-sm uppercase tracking-[0.16em] text-white font-bold">
                      {STUDIO_CONFIG.director.role}
                    </p>
                    <p className="text-xs uppercase tracking-[0.15em] text-[#3B82F6] font-semibold mt-1">
                      {STUDIO_CONFIG.director.companies}
                    </p>
                  </div>

                  <blockquote
                    className="text-xl sm:text-2xl italic text-slate-200 border-l-4 border-[#F4A900] pl-5 py-1 leading-snug"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    “Un buen proyecto arquitectónico une la belleza espacial con la constructibilidad real en obra: cada línea en el modelo BIM debe responder a cómo se va a ejecutar en campo.”
                  </blockquote>

                  <p className="text-sm text-slate-300 leading-relaxed">
                    {STUDIO_CONFIG.director.bio}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {STUDIO_CONFIG.director.highlights.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-3 p-3.5 rounded-xl bg-[#161E2E] border border-white/10"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#F4A900] shrink-0 mt-0.5" />
                        <span className="text-xs text-slate-200 font-medium leading-snug">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Bloque Cotizador Interactivo + Datos + Redes */}
            <div className="bg-[#111722]/90 backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-10 shadow-2xl">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-12">
                {/* Info de contacto */}
                <div className="lg:col-span-5 space-y-6">
                  <div>
                    <span className="text-xs uppercase tracking-[0.22em] text-[#3B82F6] font-bold">
                      Canales Directos
                    </span>
                    <h3
                      className="text-3xl sm:text-4xl font-normal text-white mt-1"
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    >
                      Iniciemos su <span className="italic text-[#F4A900]">Proyecto</span>
                    </h3>
                    <p className="text-sm text-slate-300 mt-3 leading-relaxed">
                      Atendemos ejecución de obras y reforzamiento estructural en Tacna y el sur del Perú, y diseño BIM / arquitectura de lujo e industria a nivel internacional.
                    </p>
                  </div>

                  <div className="space-y-4 pt-4 border-t border-white/10">
                    <div className="flex items-start gap-3.5">
                      <MapPin className="w-5 h-5 text-[#F4A900] shrink-0 mt-0.5" />
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.16em] text-slate-400">
                          Estudio Principal
                        </p>
                        <p className="text-sm font-semibold text-white mt-0.5">
                          {STUDIO_CONFIG.contact.address}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <Phone className="w-5 h-5 text-[#3B82F6] shrink-0 mt-0.5" />
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.16em] text-slate-400">
                          WhatsApp Directo
                        </p>
                        <a
                          href={`${STUDIO_CONFIG.contact.whatsappBase}?text=Hola%20Vertical%20Estudio,%20quisiera%20conversar%20sobre%20un%20proyecto.`}
                          target="_blank"
                          rel="noreferrer"
                          className="text-sm font-bold text-[#F4A900] hover:underline mt-0.5 block"
                        >
                          {STUDIO_CONFIG.contact.phoneDisplay}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <Mail className="w-5 h-5 text-[#3B82F6] shrink-0 mt-0.5" />
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.16em] text-slate-400">
                          Correo Electrónico
                        </p>
                        <a
                          href={`mailto:${STUDIO_CONFIG.contact.email}`}
                          className="text-sm font-medium text-white hover:text-[#3B82F6] mt-0.5 block"
                        >
                          {STUDIO_CONFIG.contact.email}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <Globe className="w-5 h-5 text-[#F4A900] shrink-0 mt-0.5" />
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.16em] text-slate-400">
                          Cobertura
                        </p>
                        <p className="text-xs font-semibold text-slate-200 mt-0.5">
                          Tacna · Moquegua · Ilo · Arequipa · Lima · PE · BR · ES · MX · EE.UU.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Configurador Táctil de Cotización */}
                <div className="lg:col-span-7 bg-[#161E2E] border border-[#3B82F6]/30 rounded-2xl p-6 sm:p-8">
                  <div className="mb-5 pb-4 border-b border-white/10 flex items-center justify-between gap-4">
                    <div>
                      <h4
                        className="text-2xl sm:text-3xl font-semibold text-white"
                        style={{ fontFamily: "'Cormorant Garamond', serif" }}
                      >
                        Configurador Técnico de Proyecto
                      </h4>
                      <p className="text-xs text-slate-400 mt-1">
                        Seleccione especialidad, modalidad y área para enviar su ficha a WhatsApp.
                      </p>
                    </div>
                    <Calculator className="w-6 h-6 text-[#F4A900] shrink-0 hidden sm:block" />
                  </div>

                  <form onSubmit={handleWhatsAppSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs uppercase tracking-[0.14em] text-slate-300 font-semibold mb-1.5">
                          Nombre o Empresa *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Ej. Sr. Carlos Mendoza"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full rounded-xl bg-[#090C10] border border-white/15 focus:border-[#3B82F6] px-4 py-3 text-sm text-white outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs uppercase tracking-[0.14em] text-slate-300 font-semibold mb-1.5">
                          Especialidad / Obra *
                        </label>
                        <select
                          value={formData.projectType}
                          onChange={(e) =>
                            setFormData({ ...formData, projectType: e.target.value })
                          }
                          className="w-full rounded-xl bg-[#090C10] border border-white/15 focus:border-[#3B82F6] px-4 py-3 text-sm text-white outline-none"
                        >
                          <option value="Obra Nueva / Vivienda Unifamiliar">
                            Obra Nueva / Vivienda Unifamiliar
                          </option>
                          <option value="Reforzamiento Estructural E.060">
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
                      <label className="block text-xs uppercase tracking-[0.14em] text-slate-300 font-semibold mb-1.5">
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
                            className={`rounded-xl px-3 py-2.5 text-xs font-semibold border text-center transition-all cursor-pointer ${
                              formData.scope === scopeOption
                                ? 'bg-[#00479B] text-white border-[#3B82F6]'
                                : 'bg-[#090C10] text-slate-300 border-white/10 hover:border-[#3B82F6]/50'
                            }`}
                          >
                            {scopeOption}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-xl bg-[#090C10] border border-white/10 p-4">
                      <div className="flex items-center justify-between text-xs mb-2">
                        <span className="uppercase tracking-[0.14em] font-semibold text-slate-300">
                          Superficie Estimada
                        </span>
                        <span className="font-mono font-bold text-sm text-[#F4A900] bg-[#161E2E] px-2.5 py-0.5 rounded-lg border border-[#F4A900]/30">
                          {formData.areaM2} m²
                        </span>
                      </div>
                      <input
                        type="range"
                        min="40"
                        max="2500"
                        step="10"
                        value={formData.areaM2}
                        onChange={(e) =>
                          setFormData({ ...formData, areaM2: Number(e.target.value) })
                        }
                        className="w-full accent-[#F4A900] cursor-pointer"
                      />
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-[0.14em] text-slate-300 font-semibold mb-1.5">
                        Ubicación del Terreno o Proyecto *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Ej. Tacna / Moquegua / Ilo / Arequipa / Extranjero"
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        className="w-full rounded-xl bg-[#090C10] border border-white/15 focus:border-[#3B82F6] px-4 py-3 text-sm text-white outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-[0.14em] text-slate-300 font-semibold mb-1.5">
                        Detalle Técnico
                      </label>
                      <textarea
                        rows="2"
                        placeholder="Niveles, reforzamiento estructural, licencia o coordinación BIM..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full rounded-xl bg-[#090C10] border border-white/15 focus:border-[#3B82F6] px-4 py-3 text-sm text-white outline-none resize-none"
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-3 rounded-xl bg-[#00479B] hover:bg-[#0059C2] text-white text-xs uppercase tracking-[0.16em] font-bold px-6 py-3.5 transition-all shadow-lg shadow-[#00479B]/40 cursor-pointer"
                      >
                        <span>Enviar Ficha a WhatsApp (+51 937 388 308)</span>
                        <ArrowUpRight className="w-4 h-4 text-[#F4A900]" />
                      </button>

                      {formSent && (
                        <span className="text-xs text-[#F4A900] flex items-center gap-1.5 font-semibold">
                          <CheckCircle2 className="w-4 h-4" />
                          Abriendo WhatsApp...
                        </span>
                      )}
                    </div>
                  </form>
                </div>
              </div>

              {/* Redes Oficiales */}
              <div className="pt-8 border-t border-white/10">
                <span className="text-xs uppercase tracking-[0.2em] text-[#F4A900] font-bold">
                  Ecosistema Digital Oficial
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mt-4">
                  {STUDIO_CONFIG.socials.map((social) => (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noreferrer"
                      className="group rounded-2xl bg-[#161E2E] hover:bg-[#00479B] border border-white/10 hover:border-[#3B82F6] p-4 flex flex-col justify-between transition-all"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-[10px] uppercase tracking-[0.16em] text-[#3B82F6] group-hover:text-[#F4A900] font-bold">
                            {social.tag}
                          </span>
                          <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#F4A900]" />
                        </div>
                        <h4
                          className="text-xl font-semibold text-white"
                          style={{ fontFamily: "'Cormorant Garamond', serif" }}
                        >
                          {social.name}
                        </h4>
                        <p className="text-xs text-[#F4A900] font-mono mt-0.5">{social.handle}</p>
                        <p className="text-xs text-slate-400 group-hover:text-white/90 mt-2 leading-relaxed">
                          {social.description}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* =====================================================================
          DOCK TÁCTIL INFERIOR FLOTANTE (CAMBIO INSTANTÁNEO DE VENTANA)
         ===================================================================== */}
      <div className="fixed bottom-4 inset-x-0 z-40 px-4 pointer-events-none">
        <div className="max-w-xl mx-auto bg-[#0D131F]/92 backdrop-blur-2xl border border-white/15 rounded-2xl p-1.5 shadow-2xl shadow-black/80 pointer-events-auto flex items-center justify-between gap-1">
          <button
            onClick={() => {
              if (currentWindowIndex > 0) {
                switchWindow(PRESENTATION_WINDOWS[currentWindowIndex - 1].id);
              }
            }}
            disabled={currentWindowIndex === 0}
            aria-label="Ventana anterior"
            className="p-2.5 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 disabled:opacity-30 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex-1 grid grid-cols-4 gap-1">
            {PRESENTATION_WINDOWS.map((win) => {
              const Icon = win.icon;
              const isActive = activeWindow === win.id;
              return (
                <button
                  key={win.id}
                  onClick={() => switchWindow(win.id)}
                  className={`flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-1.5 py-2 px-2 rounded-xl text-[10px] sm:text-[11px] font-bold tracking-wider uppercase transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#00479B] text-white shadow-md shadow-[#00479B]/50 border border-[#3B82F6]/50'
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#F4A900]' : ''}`} />
                  <span className="truncate max-w-[76px] sm:max-w-none">
                    {win.id === 'inicio'
                      ? 'Inicio'
                      : win.id === 'proyectos'
                      ? 'Obras'
                      : win.id === 'cine-bim'
                      ? 'Cine/BIM'
                      : 'Cotizar'}
                  </span>
                </button>
              );
            })}
          </div>

          <button
            onClick={() => {
              if (currentWindowIndex < PRESENTATION_WINDOWS.length - 1) {
                switchWindow(PRESENTATION_WINDOWS[currentWindowIndex + 1].id);
              }
            }}
            disabled={currentWindowIndex === PRESENTATION_WINDOWS.length - 1}
            aria-label="Siguiente ventana"
            className="p-2.5 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 disabled:opacity-30 transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* =====================================================================
          VENTANA MODAL DE FICHA TÉCNICA DE PROYECTO (MODO OSCURO)
         ===================================================================== */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-2 sm:p-5"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-[#111722] text-white max-w-6xl w-full max-h-[94vh] overflow-y-auto lg:overflow-hidden rounded-3xl border border-[#3B82F6]/35 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 lg:h-[90vh]">
              {/* Visor Izquierdo */}
              <div className="lg:col-span-7 bg-[#070A0F] text-white flex flex-col justify-between lg:h-full overflow-hidden">
                {(() => {
                  const slides =
                    selectedProject.gallery && selectedProject.gallery.length > 0
                      ? selectedProject.gallery
                      : [{ src: selectedProject.image, caption: selectedProject.title }];
                  const currentSlide = slides[activeSlideIndex] || slides[0];

                  return (
                    <>
                      <div className="relative flex-1 min-h-[54vh] lg:min-h-0 w-full overflow-hidden flex items-center justify-center">
                        <img
                          src={currentSlide.src}
                          alt=""
                          aria-hidden="true"
                          className="absolute inset-0 w-full h-full object-cover blur-2xl scale-110 opacity-35 pointer-events-none"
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

                        <div className="absolute z-20 top-4 left-4 bg-[#00479B] px-3.5 py-1.5 rounded-lg text-[10px] uppercase tracking-[0.2em] font-bold text-white shadow">
                          {selectedProject.code}
                        </div>

                        <button
                          onClick={() => setLightboxImage(currentSlide)}
                          title="Ver render en pantalla completa"
                          className="absolute z-20 top-4 right-4 bg-[#090C10]/85 hover:bg-[#F4A900] text-white hover:text-[#090C10] px-3 py-1.5 rounded-lg text-[10px] uppercase tracking-[0.16em] font-bold border border-white/15 flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <Maximize2 className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">Ampliar</span>
                        </button>

                        {slides.length > 1 && (
                          <>
                            <button
                              onClick={handlePrevSlide}
                              aria-label="Vista anterior"
                              className="absolute z-20 left-3 top-1/2 -translate-y-1/2 bg-[#090C10]/85 hover:bg-[#00479B] text-white p-3 rounded-xl border border-white/15 transition-colors cursor-pointer"
                            >
                              <ChevronLeft className="w-5 h-5" />
                            </button>
                            <button
                              onClick={handleNextSlide}
                              aria-label="Siguiente vista"
                              className="absolute z-20 right-3 top-1/2 -translate-y-1/2 bg-[#090C10]/85 hover:bg-[#00479B] text-white p-3 rounded-xl border border-white/15 transition-colors cursor-pointer"
                            >
                              <ChevronRight className="w-5 h-5" />
                            </button>
                          </>
                        )}

                        <div className="absolute z-20 bottom-0 inset-x-0 bg-gradient-to-t from-black/95 via-black/75 to-transparent px-5 py-3.5 flex items-center justify-between gap-3 text-xs">
                          <span className="text-slate-100 truncate">{currentSlide.caption}</span>
                          <span className="shrink-0 text-[#F4A900] font-mono text-xs font-bold">
                            {activeSlideIndex + 1} / {slides.length}
                          </span>
                        </div>
                      </div>

                      {slides.length > 1 && (
                        <div className="p-2.5 bg-[#0B0F17] border-t border-white/10 flex items-center gap-2 overflow-x-auto shrink-0">
                          {slides.map((slide, idx) => (
                            <button
                              key={idx}
                              onClick={() => setActiveSlideIndex(idx)}
                              className={`relative w-14 h-16 sm:w-16 sm:h-20 shrink-0 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                                activeSlideIndex === idx
                                  ? 'border-[#F4A900] opacity-100 scale-[1.03]'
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

              {/* Contenido Técnico Derecho */}
              <div className="lg:col-span-5 p-6 sm:p-8 lg:h-full lg:overflow-y-auto flex flex-col justify-between space-y-6">
                <div className="space-y-5">
                  <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/10">
                    <div>
                      <span className="text-xs uppercase tracking-[0.2em] text-[#3B82F6] font-bold">
                        {selectedProject.category} · {selectedProject.location}
                      </span>
                      <h3
                        className="text-3xl sm:text-4xl font-semibold text-white mt-1"
                        style={{ fontFamily: "'Cormorant Garamond', serif" }}
                      >
                        {selectedProject.title}
                      </h3>
                      {selectedProject.client && (
                        <p className="text-xs uppercase tracking-[0.16em] text-slate-300 font-semibold mt-1.5">
                          Cliente: {selectedProject.client} · Estado:{' '}
                          <span className="text-[#F4A900]">{selectedProject.status}</span>
                        </p>
                      )}
                    </div>

                    <button
                      onClick={() => setSelectedProject(null)}
                      className="bg-[#00479B] hover:bg-[#F4A900] text-white hover:text-[#090C10] p-2.5 rounded-xl transition-colors cursor-pointer shrink-0"
                      aria-label="Cerrar ficha técnica"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs bg-[#161E2E] p-4 rounded-2xl border border-white/10">
                    <div>
                      <span className="uppercase tracking-[0.14em] text-slate-400 block text-[10px]">
                        Superficie / Alcance
                      </span>
                      <span className="font-semibold text-white mt-0.5 block">
                        {selectedProject.area}
                      </span>
                    </div>
                    <div>
                      <span className="uppercase tracking-[0.14em] text-slate-400 block text-[10px]">
                        Sistema Constructivo
                      </span>
                      <span className="font-semibold text-white mt-0.5 block">
                        {selectedProject.system || 'Concreto Armado & BIM'}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-slate-300 leading-relaxed">
                    {selectedProject.summary}
                  </p>

                  <div className="bg-[#161E2E] border border-white/10 rounded-2xl p-5 space-y-2.5">
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#F4A900] font-bold">
                      Especificaciones & Criterios Técnicos
                    </p>
                    <ul className="space-y-2">
                      {selectedProject.specs.map((spec, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#3B82F6] shrink-0 mt-0.5" />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-slate-400 mb-2">
                      Tecnología & Sistema Aplicado
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.software.map((tool) => (
                        <span
                          key={tool}
                          className="text-xs rounded-lg bg-[#090C10] border border-[#3B82F6]/30 px-3 py-1 font-medium text-slate-200"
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
                          className="text-[11px] font-mono text-[#3B82F6] font-semibold"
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
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#00479B] hover:bg-[#0059C2] text-white text-xs uppercase tracking-[0.16em] font-bold px-5 py-3 transition-colors"
                  >
                    <span>{selectedProject.externalLabel}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#F4A900]" />
                  </a>

                  <a
                    href={`${STUDIO_CONFIG.contact.whatsappBase}?text=Hola%20Vertical%20Estudio,%20quisiera%20solicitar%20información%20sobre%20un%20proyecto%20similar%20a%20${encodeURIComponent(
                      selectedProject.title
                    )}.`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs uppercase tracking-[0.16em] font-bold text-[#F4A900] hover:underline"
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
          VISOR DE PANTALLA COMPLETA (LIGHTBOX 100%)
         ===================================================================== */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
        >
          <button
            onClick={() => setLightboxImage(null)}
            className="absolute top-5 right-5 rounded-xl bg-[#00479B] hover:bg-[#F4A900] text-white hover:text-[#090C10] p-3 border border-white/20 transition-colors cursor-pointer z-10"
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
              className="max-h-[84vh] max-w-full object-contain shadow-2xl rounded-xl"
            />
            {lightboxImage.caption && (
              <p className="text-xs sm:text-sm text-white/95 text-center bg-[#111722]/90 px-4 py-2 rounded-xl border border-[#F4A900]/40">
                {lightboxImage.caption}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
