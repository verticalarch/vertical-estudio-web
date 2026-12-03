import React, { useState, useEffect } from 'react';
import {
  ArrowUpRight,
  ArrowRight,
  Menu,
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
  Building2,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  UserCheck,
  Maximize2
} from 'lucide-react';

// ============================================================================
// CONFIGURACIÓN Y DATOS DEL ESTUDIO (VERTICAL ESTUDIO - TACNA / PERÚ)
// ============================================================================
const STUDIO_CONFIG = {
  name: 'VERTICAL ESTUDIO',
  subName: 'ARQUITECTURA · BIM · CONSTRUCCIÓN',
  heroMedia: {
    // Opción 1 (Recomendada): Sube tu video corto MP4 a public/hero/portada.mp4 en GitHub
    videoSrc: '/hero/portada.mp4',
    // Opción 2 (Alternativa YouTube): Si prefieres usar un video de YouTube de fondo, pega aquí su ID de 11 caracteres (ej. 'dQw4w9WgXcQ') y deja videoSrc vacío ''
    youtubeEmbedId: '',
    posterImage:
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
    bio: 'Arquitecto colegiado con trayectoria internacional en Brasil y EE.UU., y sólida experiencia en el desarrollo de proyectos arquitectónicos, coordinación BIM de alta complejidad y ejecución directa en obra en Tacna, Lima y todo el Perú. Combina la sensibilidad estética del diseño contemporáneo con la rigurosidad técnica de la constructibilidad real y el control estructural.',
    highlights: [
      'Colegiatura Oficial CAP N° 25735 — Colegio de Arquitectos del Perú',
      'Coordinador BIM & Modelador BIM Certificado por Autodesk',
      'Experiencia Internacional en Proyectos (Brasil & EE.UU.)',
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
    title: 'Construcción y Supervisión de Obra',
    subtitle: 'Casco Gris · Acabados · Control Sismorresistente',
    description:
      'Ejecutamos directamente en obra con control técnico permanente en partidas estructurales, recubrimientos normativos de concreto, instalaciones y acabados arquitectónicos de primer nivel.'
  }
];

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('Todos');
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [lightboxImage, setLightboxImage] = useState(null);
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [missingImages, setMissingImages] = useState({});

  // Estado del formulario de cotización
  const [formData, setFormData] = useState({
    name: '',
    projectType: 'Vivienda Unifamiliar',
    location: '',
    message: ''
  });
  const [formSent, setFormSent] = useState(false);

  // Cargar tipografías editoriales Cormorant Garamond + Plus Jakarta Sans
  useEffect(() => {
    const link = document.createElement('link');
    link.href =
      'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);

    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const filterCategories = ['Todos', 'Residencial', 'Comercial & Industrial', 'Multifamiliar'];

  const filteredProjects =
    activeFilter === 'Todos'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter(
          (project) =>
            project.category === activeFilter || project.secondaryCategory === activeFilter
        );

  const currentVideo = YOUTUBE_SHOWCASE[activeVideoIndex];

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
    )}%0A• *Ubicación:* ${encodeURIComponent(
      formData.location || 'Tacna / Perú'
    )}%0A• *Detalle:* ${encodeURIComponent(
      formData.message || 'Solicito información sobre diseño arquitectónico, BIM y/o construcción.'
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
      className="min-h-screen bg-[#F5F4F0] text-[#141413] selection:bg-[#A88958] selection:text-white"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      {/* =====================================================================
          1. HEADER / NAVEGACIÓN FIJA MINIMALISTA
         ===================================================================== */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#F5F4F0]/95 backdrop-blur-md border-b border-[#141413]/12 py-3.5'
            : 'bg-[#F5F4F0]/85 backdrop-blur-sm py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
          {/* Marca a la izquierda */}
          <a href="#inicio" className="flex flex-col group">
            <span
              className="text-xl sm:text-2xl font-semibold tracking-[0.22em] text-[#141413]"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              VERTICAL ESTUDIO
            </span>
            <span className="text-[9px] tracking-[0.28em] text-[#A88958] font-semibold uppercase">
              Arquitectura · BIM · Construcción
            </span>
          </a>

          {/* Enlaces de navegación */}
          <nav className="hidden lg:flex items-center gap-8 text-xs uppercase tracking-[0.18em] font-medium text-[#141413]/85">
            <a href="#proyectos" className="hover:text-[#A88958] transition-colors">
              Proyectos
            </a>
            <a href="#cine-bim" className="hover:text-[#A88958] transition-colors">
              Cine & BIM
            </a>
            <a href="#metodologia" className="hover:text-[#A88958] transition-colors">
              Metodología
            </a>
            <a href="#director" className="hover:text-[#A88958] transition-colors">
              El Director
            </a>
            <a href="#contacto" className="hover:text-[#A88958] transition-colors">
              Contacto
            </a>
          </nav>

          {/* Acceso directo YouTube + CTA Cotizar Proyecto */}
          <div className="flex items-center gap-3">
            <a
              href="https://www.youtube.com/@verticalestudio"
              target="_blank"
              rel="noreferrer"
              title="Canal Oficial YouTube @verticalestudio"
              className="hidden sm:inline-flex items-center gap-2 border border-[#141413]/20 hover:border-[#A88958] bg-[#ECEAE4] hover:bg-[#F5F4F0] text-[#141413] text-xs uppercase tracking-[0.14em] font-medium px-4 py-2.5 transition-colors"
            >
              <Youtube className="w-4 h-4 text-[#A88958]" />
              <span>YouTube</span>
            </a>

            <a
              href="#contacto"
              className="hidden sm:inline-flex items-center gap-2 bg-[#141413] hover:bg-[#A88958] text-[#F5F4F0] text-xs uppercase tracking-[0.16em] font-medium px-5 py-2.5 transition-colors"
            >
              <span>Cotizar Proyecto</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2.5 border border-[#141413]/20 text-[#141413] hover:border-[#A88958]"
              aria-label="Abrir navegación"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Menú Móvil */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#F5F4F0] border-b border-[#141413]/15 px-6 py-6 space-y-4">
            <nav className="flex flex-col space-y-3 text-xs uppercase tracking-[0.2em] font-medium">
              <a
                href="#proyectos"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 border-b border-[#141413]/10"
              >
                Proyectos
              </a>
              <a
                href="#cine-bim"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 border-b border-[#141413]/10"
              >
                Cine & BIM
              </a>
              <a
                href="#metodologia"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 border-b border-[#141413]/10"
              >
                Metodología
              </a>
              <a
                href="#director"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 border-b border-[#141413]/10"
              >
                El Director
              </a>
              <a
                href="#contacto"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2"
              >
                Contacto
              </a>
            </nav>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <a
                href="https://www.youtube.com/@verticalestudio"
                target="_blank"
                rel="noreferrer"
                className="inline-flex justify-center items-center gap-2 border border-[#141413]/25 bg-[#ECEAE4] text-[#141413] text-xs uppercase tracking-[0.14em] py-3"
              >
                <Youtube className="w-4 h-4 text-[#A88958]" /> YouTube
              </a>
              <a
                href={`${STUDIO_CONFIG.contact.whatsappBase}?text=Hola%20Vertical%20Estudio,%20quisiera%20cotizar%20un%20proyecto.`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex justify-center items-center gap-2 bg-[#141413] text-[#F5F4F0] text-xs uppercase tracking-[0.14em] py-3"
              >
                Cotizar <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        )}
      </header>

      {/* =====================================================================
          2. HERO SECTION EDITORIAL
         ===================================================================== */}
      <section
        id="inicio"
        className="pt-28 sm:pt-36 pb-16 sm:pb-24 px-5 sm:px-8 border-b border-[#141413]/12"
      >
        <div className="max-w-7xl mx-auto">
          {/* Barra superior de credenciales */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-10 border-b border-[#141413]/12">
            <span className="text-xs uppercase tracking-[0.24em] text-[#A88958] font-semibold">
              Tacna · Lima · Perú — Estudio de Arquitectura e Ingeniería BIM
            </span>
            <span className="text-xs uppercase tracking-[0.18em] text-[#5A5852]">
              Dirección: Arq. Alberto Aguilar Chanini · CAP N° 25735
            </span>
          </div>

          {/* Titular de gran formato + Subtítulo */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end mb-14">
            <div className="lg:col-span-8">
              <h1
                className="text-4xl sm:text-6xl lg:text-[4.5rem] font-normal leading-[1.05] tracking-[-0.01em] text-[#141413]"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                Arquitectura de precisión,{' '}
                <span className="italic text-[#A88958]">ingeniería BIM</span> y ejecución directa.
              </h1>
            </div>

            <div className="lg:col-span-4 space-y-6">
              <p className="text-sm sm:text-base text-[#5A5852] leading-relaxed font-normal">
                Integramos diseño arquitectónico contemporáneo, modelado BIM colaborativo (Archicad, BIMcloud), visualización 3D fotorrealista (3ds Max, Corona Renderer, Omni Flow) y construcción real en Tacna y todo el Perú.
              </p>

              <div className="flex flex-wrap gap-3">
                <a
                  href="#proyectos"
                  className="inline-flex items-center gap-2.5 bg-[#141413] hover:bg-[#A88958] text-[#F5F4F0] text-xs uppercase tracking-[0.18em] font-medium px-6 py-3.5 transition-colors"
                >
                  Explorar Portafolio <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="https://www.youtube.com/@verticalestudio"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-[#141413]/25 hover:border-[#A88958] bg-[#ECEAE4] text-[#141413] text-xs uppercase tracking-[0.16em] font-medium px-5 py-3.5 transition-colors"
                >
                  <Youtube className="w-4 h-4 text-[#A88958]" />
                  Ver Canal YouTube
                </a>
              </div>
            </div>
          </div>

          {/* Video Hero Arquitectónico + Estadísticas clave en línea */}
          <div className="bg-[#141413] border border-[#141413]/15 overflow-hidden">
            <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden bg-[#141413]">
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
                  className="w-full h-full object-cover opacity-95"
                />
              )}

              {/* Etiqueta sutil de recorrido en vivo */}
              <div className="absolute bottom-4 left-4 bg-[#141413]/80 backdrop-blur-sm border border-white/15 px-3.5 py-1.5 text-[10px] uppercase tracking-[0.2em] text-[#F5F4F0] flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#A88958] animate-pulse" />
                <span>Recorrido Arquitectónico & BIM — Vertical Estudio</span>
              </div>
            </div>

            {/* 4 Estadísticas clave en línea */}
            <div className="bg-[#ECEAE4] text-[#141413] px-6 sm:px-10 py-6 grid grid-cols-2 lg:grid-cols-4 gap-6 border-t border-[#141413]/12">
              <div className="lg:border-r border-[#141413]/12 pr-4">
                <p
                  className="text-2xl sm:text-3xl font-semibold text-[#141413]"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  +8 Años de Experiencia
                </p>
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#5A5852] mt-1">
                  Diseño, BIM y Obra Ejecutada
                </p>
              </div>

              <div className="lg:border-r border-[#141413]/12 pr-4">
                <p
                  className="text-2xl sm:text-3xl font-semibold text-[#141413]"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  CAP N° 25735
                </p>
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#5A5852] mt-1">
                  Colegio de Arquitectos del Perú
                </p>
              </div>

              <div className="lg:border-r border-[#141413]/12 pr-4">
                <p
                  className="text-2xl sm:text-3xl font-semibold text-[#A88958]"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  Coordinador BIM Autodesk
                </p>
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#5A5852] mt-1">
                  Certificación Internacional Oficial
                </p>
              </div>

              <div>
                <p
                  className="text-2xl sm:text-3xl font-semibold text-[#141413]"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  Tacna · Lima · Perú
                </p>
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#5A5852] mt-1">
                  Cobertura Nacional y Remota BIMcloud
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. PORTAFOLIO FILTRABLE CON MODAL DE FICHA TÉCNICA
         ===================================================================== */}
      <section
        id="proyectos"
        className="py-20 sm:py-28 px-5 sm:px-8 border-b border-[#141413]/12"
      >
        <div className="max-w-7xl mx-auto">
          {/* Cabecera y Filtros */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] text-[#A88958] font-semibold block mb-3">
                Portafolio Seleccionado — Obras & Proyectos
              </span>
              <h2
                className="text-4xl sm:text-5xl font-normal text-[#141413]"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                Proyectos <span className="italic">Arquitectónicos & BIM</span>
              </h2>
            </div>

            {/* Filtros Interactivos */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs uppercase tracking-[0.18em] text-[#5A5852] mr-2 flex items-center gap-1.5">
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#A88958]" /> Filtrar:
              </span>
              {filterCategories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveFilter(category)}
                  className={`text-xs uppercase tracking-[0.15em] px-4 py-2 border transition-colors cursor-pointer ${
                    activeFilter === category
                      ? 'bg-[#141413] text-[#F5F4F0] border-[#141413]'
                      : 'bg-[#ECEAE4] text-[#141413] border-[#141413]/15 hover:border-[#A88958]'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Grid de Proyectos en Proporción Vertical (aspect-[3/4]) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                onClick={() => openProjectModal(project)}
                className="group cursor-pointer bg-[#ECEAE4] border border-[#141413]/12 hover:border-[#A88958] flex flex-col justify-between transition-all duration-300"
              >
                <div>
                  {/* Imagen del proyecto en proporción vertical 3:4 para renders 9:16 */}
                  <div className="relative aspect-[3/4] overflow-hidden bg-[#141413]">
                    <img
                      src={project.image}
                      alt={project.title}
                      onError={(e) => {
                        setMissingImages((prev) => ({ ...prev, [project.id]: project.image }));
                        if (project.fallbackImage && e.currentTarget.src !== project.fallbackImage) {
                          e.currentTarget.src = project.fallbackImage;
                        }
                      }}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    {missingImages[project.id] && (
                      <div className="absolute inset-x-3 bottom-12 bg-black/85 border border-[#A88958]/60 px-2.5 py-1.5 text-[10px] font-mono text-[#F5F4F0]">
                        Ruta esperada en public: {missingImages[project.id]}
                      </div>
                    )}
                    <div className="absolute top-3.5 left-3.5 bg-[#F5F4F0]/95 backdrop-blur-sm px-3 py-1 text-[10px] uppercase tracking-[0.2em] font-semibold text-[#141413]">
                      {project.code}
                    </div>
                    {project.gallery && project.gallery.length > 1 && (
                      <div className="absolute top-3.5 right-3.5 bg-[#141413]/85 text-[#F5F4F0] px-2.5 py-1 text-[10px] uppercase tracking-[0.16em]">
                        {project.gallery.length} Vistas
                      </div>
                    )}
                    <div className="absolute bottom-3.5 right-3.5 bg-[#141413]/90 group-hover:bg-[#A88958] text-[#F5F4F0] px-3.5 py-1.5 text-[11px] uppercase tracking-[0.14em] flex items-center gap-1.5 transition-colors">
                      Ficha Técnica <ArrowUpRight className="w-3.5 h-3.5" />
                    </div>
                  </div>

                  {/* Información */}
                  <div className="p-6">
                    <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.18em] text-[#A88958] font-semibold mb-2">
                      <span>{project.category}</span>
                      <span className="text-[#5A5852]">{project.location}</span>
                    </div>

                    <h3
                      className="text-2xl sm:text-[1.7rem] font-semibold text-[#141413] group-hover:text-[#A88958] transition-colors leading-snug"
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    >
                      {project.title}
                    </h3>

                    {project.client && (
                      <p className="text-xs uppercase tracking-[0.14em] text-[#141413]/75 font-medium mt-1.5 flex items-center gap-1.5">
                        <UserCheck className="w-3.5 h-3.5 text-[#A88958]" />
                        Cliente: {project.client}
                      </p>
                    )}

                    <p className="text-xs sm:text-sm text-[#5A5852] mt-3 leading-relaxed line-clamp-3">
                      {project.summary}
                    </p>
                  </div>
                </div>

                {/* Pie de tarjeta */}
                <div className="px-6 py-4 border-t border-[#141413]/10 flex items-center justify-between text-xs text-[#5A5852]">
                  <span>
                    {project.id === 'proyecto-1042-sip'
                      ? 'Sistema SIP · SIPLAVAROCK'
                      : `Área: ${project.area}`}
                  </span>
                  <span className="uppercase tracking-[0.15em] font-semibold text-[#141413] group-hover:text-[#A88958] transition-colors">
                    Ver Galería →
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. SECCIÓN "CINE & RECORRIDOS BIM" (INTEGRACIÓN YOUTUBE)
         ===================================================================== */}
      <section
        id="cine-bim"
        className="py-20 sm:py-28 px-5 sm:px-8 bg-[#ECEAE4] border-b border-[#141413]/12"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-8 border-b border-[#141413]/12">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] text-[#A88958] font-semibold block mb-3">
                Producción Audiovisual & Control Técnico
              </span>
              <h2
                className="text-4xl sm:text-5xl font-normal text-[#141413]"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                Cine & <span className="italic">Recorridos BIM</span>
              </h2>
            </div>

            <a
              href="https://www.youtube.com/@verticalestudio"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 bg-[#141413] hover:bg-[#A88958] text-[#F5F4F0] text-xs uppercase tracking-[0.18em] font-medium px-6 py-3.5 transition-colors self-start md:self-auto"
            >
              <Youtube className="w-4 h-4 text-[#A88958]" />
              <span>Canal Oficial @verticalestudio</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Selector interactivo izquierdo */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
              {YOUTUBE_SHOWCASE.map((video, idx) => {
                const isSelected = activeVideoIndex === idx;
                return (
                  <button
                    key={video.id}
                    onClick={() => setActiveVideoIndex(idx)}
                    className={`text-left p-6 border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#141413] text-[#F5F4F0] border-[#141413]'
                        : 'bg-[#F5F4F0] text-[#141413] border-[#141413]/15 hover:border-[#A88958]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[10px] uppercase tracking-[0.2em] text-[#A88958] font-semibold">
                        {video.tag}
                      </span>
                      <span
                        className={`text-[11px] ${
                          isSelected ? 'text-white/65' : 'text-[#5A5852]'
                        }`}
                      >
                        {video.duration}
                      </span>
                    </div>

                    <h3
                      className="text-2xl font-medium leading-snug"
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    >
                      {video.title}
                    </h3>

                    <p
                      className={`text-xs mt-2 leading-relaxed line-clamp-2 ${
                        isSelected ? 'text-white/75' : 'text-[#5A5852]'
                      }`}
                    >
                      {video.description}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Visor cinematográfico derecho */}
            <div className="lg:col-span-7 bg-[#141413] text-[#F5F4F0] border border-[#141413]/15 flex flex-col justify-between">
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
                  className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141413] via-[#141413]/30 to-transparent" />

                {/* Botón Play central hacia YouTube */}
                <a
                  href={currentVideo.youtubeUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Reproducir en YouTube"
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#F5F4F0]/95 hover:bg-[#A88958] text-[#141413] hover:text-white flex items-center justify-center shadow-2xl transition-all duration-300 group-hover:scale-110">
                    <Play className="w-7 h-7 fill-current ml-1" />
                  </div>
                </a>

                <div className="absolute top-4 left-4 bg-[#141413]/85 backdrop-blur-sm border border-white/15 px-3.5 py-1.5 text-[10px] uppercase tracking-[0.2em] text-[#A88958] font-semibold">
                  {currentVideo.tag}
                </div>
              </div>

              <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div className="space-y-2 max-w-xl">
                  <h4
                    className="text-2xl sm:text-3xl font-normal text-white"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    {currentVideo.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                    {currentVideo.description}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {currentVideo.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] border border-white/15 bg-white/5 px-3 py-1 text-white/85"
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
                  className="shrink-0 inline-flex items-center justify-center gap-2 bg-[#A88958] hover:bg-[#F5F4F0] text-[#141413] text-xs uppercase tracking-[0.16em] font-semibold px-5 py-3.5 transition-colors"
                >
                  Abrir en YouTube <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. SERVICIOS Y METODOLOGÍA TECNOLÓGICA (4 PILARES)
         ===================================================================== */}
      <section
        id="metodologia"
        className="py-20 sm:py-28 px-5 sm:px-8 border-b border-[#141413]/12"
      >
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-16">
            <span className="text-xs uppercase tracking-[0.25em] text-[#A88958] font-semibold block mb-3">
              Servicios y Metodología Tecnológica
            </span>
            <h2
              className="text-4xl sm:text-5xl font-normal text-[#141413] leading-tight"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Cuatro pilares que conectan el{' '}
              <span className="italic">diseño de autor</span> con la obra real.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7">
            {METHODOLOGY_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.number}
                  className="bg-[#ECEAE4] border border-[#141413]/12 hover:border-[#A88958] p-7 flex flex-col justify-between transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#141413]/12">
                      <span
                        className="text-3xl font-semibold text-[#A88958]"
                        style={{ fontFamily: "'Cormorant Garamond', serif" }}
                      >
                        {pillar.number}.
                      </span>
                      <Icon className="w-5 h-5 text-[#141413]" />
                    </div>

                    <h3
                      className="text-2xl font-semibold text-[#141413] mb-2 leading-snug"
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    >
                      {pillar.title}
                    </h3>

                    <p className="text-[11px] uppercase tracking-[0.15em] text-[#A88958] font-semibold mb-4">
                      {pillar.subtitle}
                    </p>

                    <p className="text-sm text-[#5A5852] leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="pt-6 mt-6 border-t border-[#141413]/10">
                    <a
                      href="#contacto"
                      className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] font-semibold text-[#141413] hover:text-[#A88958] transition-colors"
                    >
                      Solicitar Alcance <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. EL DIRECTOR / PERFIL PROFESIONAL
         ===================================================================== */}
      <section
        id="director"
        className="py-20 sm:py-28 px-5 sm:px-8 bg-[#ECEAE4] border-b border-[#141413]/12"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Tarjeta / Retrato Editorial */}
          <div className="lg:col-span-5">
            <div className="bg-[#F5F4F0] p-4 border border-[#141413]/15">
              <div className="aspect-[4/5] overflow-hidden bg-[#141413]">
                <img
                  src={STUDIO_CONFIG.director.photo}
                  onError={(e) => {
                    if (e.currentTarget.src !== STUDIO_CONFIG.director.fallbackPhoto) {
                      e.currentTarget.src = STUDIO_CONFIG.director.fallbackPhoto;
                    }
                  }}
                  alt="Arq. Alberto Aguilar Chanini - Director Vertical Estudio"
                  className="w-full h-full object-cover object-top transition-all duration-700"
                />
              </div>

              <div className="bg-[#141413] text-[#F5F4F0] p-5 flex items-center justify-between mt-4">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#A88958] font-semibold">
                    Registro Profesional Oficial
                  </p>
                  <p className="text-sm font-medium mt-0.5">{STUDIO_CONFIG.director.cap}</p>
                </div>
                <Award className="w-6 h-6 text-[#A88958]" />
              </div>
            </div>
          </div>

          {/* Perfil Profesional Detallado */}
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs uppercase tracking-[0.25em] text-[#A88958] font-semibold block">
              El Director — Liderazgo Técnico & Arquitectónico
            </span>

            <h2
              className="text-4xl sm:text-5xl font-normal text-[#141413]"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              {STUDIO_CONFIG.director.name}
            </h2>

            <div className="space-y-1">
              <p className="text-xs sm:text-sm uppercase tracking-[0.18em] text-[#141413] font-semibold">
                {STUDIO_CONFIG.director.role}
              </p>
              <p className="text-xs uppercase tracking-[0.16em] text-[#A88958] font-medium">
                {STUDIO_CONFIG.director.companies}
              </p>
            </div>

            <blockquote
              className="text-2xl sm:text-[1.85rem] italic text-[#141413] border-l-2 border-[#A88958] pl-6 py-2 leading-snug"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              “Un buen proyecto arquitectónico une la belleza espacial con la constructibilidad real en obra: cada línea en el modelo BIM debe responder a cómo se va a ejecutar en campo.”
            </blockquote>

            <p className="text-sm sm:text-base text-[#5A5852] leading-relaxed">
              {STUDIO_CONFIG.director.bio}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3">
              {STUDIO_CONFIG.director.highlights.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-4 bg-[#F5F4F0] border border-[#141413]/12"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#A88958] shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-[#141413] font-medium leading-snug">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          7. CONTACTO, REDES OFICIALES Y COTIZADOR DIRECTO A WHATSAPP
         ===================================================================== */}
      <section id="contacto" className="py-20 sm:py-28 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 mb-20">
            {/* Datos de Contacto Directo */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <span className="text-xs uppercase tracking-[0.25em] text-[#A88958] font-semibold block mb-3">
                  Contacto & Cotizaciones
                </span>
                <h2
                  className="text-4xl sm:text-5xl font-normal text-[#141413]"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  Iniciemos su <span className="italic">Proyecto</span>
                </h2>
                <p className="text-sm sm:text-base text-[#5A5852] mt-4 leading-relaxed">
                  Atendemos proyectos residenciales, multifamiliares, industriales, servicios BIM y ejecución de obra en Tacna, Lima y todo el Perú.
                </p>
              </div>

              <div className="space-y-5 pt-6 border-t border-[#141413]/15">
                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-[#A88958] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#5A5852]">
                      Estudio Principal
                    </p>
                    <p className="text-sm font-medium text-[#141413] mt-0.5">
                      {STUDIO_CONFIG.contact.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="w-5 h-5 text-[#A88958] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#5A5852]">
                      Teléfono / WhatsApp Directo
                    </p>
                    <a
                      href={`${STUDIO_CONFIG.contact.whatsappBase}?text=Hola%20Vertical%20Estudio,%20quisiera%20conversar%20sobre%20un%20proyecto.`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm font-semibold text-[#141413] hover:text-[#A88958] mt-0.5 block transition-colors"
                    >
                      {STUDIO_CONFIG.contact.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail className="w-5 h-5 text-[#A88958] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#5A5852]">
                      Correo Electrónico
                    </p>
                    <a
                      href={`mailto:${STUDIO_CONFIG.contact.email}`}
                      className="text-sm font-medium text-[#141413] hover:text-[#A88958] mt-0.5 block transition-colors"
                    >
                      {STUDIO_CONFIG.contact.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Formulario Cotizador Directo a WhatsApp */}
            <div className="lg:col-span-7 bg-[#ECEAE4] border border-[#141413]/15 p-6 sm:p-10">
              <div className="mb-6 pb-4 border-b border-[#141413]/12">
                <h3
                  className="text-2xl sm:text-3xl font-medium text-[#141413]"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  Cotizador Técnico Directo
                </h3>
                <p className="text-xs text-[#5A5852] mt-1">
                  Complete los datos y su solicitud se abrirá formateada directamente en el WhatsApp oficial del estudio.
                </p>
              </div>

              <form onSubmit={handleWhatsAppSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs uppercase tracking-[0.16em] text-[#141413]/80 font-medium mb-2">
                      Nombre Completo *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ej. Arq. / Ing. / Sr. Carlos Mendoza"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#F5F4F0] border border-[#141413]/20 focus:border-[#A88958] px-4 py-3 text-sm text-[#141413] outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-[0.16em] text-[#141413]/80 font-medium mb-2">
                      Tipo de Proyecto *
                    </label>
                    <select
                      value={formData.projectType}
                      onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                      className="w-full bg-[#F5F4F0] border border-[#141413]/20 focus:border-[#A88958] px-4 py-3 text-sm text-[#141413] outline-none transition-colors"
                    >
                      <option value="Vivienda Unifamiliar">Vivienda Unifamiliar</option>
                      <option value="Edificio Multifamiliar">Edificio Multifamiliar</option>
                      <option value="Nave Industrial">Nave Industrial</option>
                      <option value="Remodelación">Remodelación</option>
                      <option value="Servicio BIM">Servicio BIM</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-[0.16em] text-[#141413]/80 font-medium mb-2">
                    Ubicación del Terreno o Proyecto *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. Tacna / Lima / Moquegua / Arequipa"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full bg-[#F5F4F0] border border-[#141413]/20 focus:border-[#A88958] px-4 py-3 text-sm text-[#141413] outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-[0.16em] text-[#141413]/80 font-medium mb-2">
                    Mensaje o Alcance Requerido
                  </label>
                  <textarea
                    rows="4"
                    placeholder="Indique área aproximada del lote, número de niveles o el servicio técnico que necesita..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-[#F5F4F0] border border-[#141413]/20 focus:border-[#A88958] px-4 py-3 text-sm text-[#141413] outline-none transition-colors resize-none"
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-3 bg-[#141413] hover:bg-[#A88958] text-[#F5F4F0] text-xs uppercase tracking-[0.18em] font-semibold px-7 py-4 transition-colors cursor-pointer"
                  >
                    <span>Enviar a WhatsApp (+51 937 388 308)</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>

                  {formSent && (
                    <span className="text-xs text-[#141413] flex items-center gap-1.5 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-[#A88958]" />
                      Abriendo WhatsApp del estudio...
                    </span>
                  )}
                </div>
              </form>
            </div>
          </div>

          {/* Directorio de Redes Sociales Oficiales */}
          <div className="pt-12 border-t border-[#141413]/15">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
              <div>
                <span className="text-xs uppercase tracking-[0.22em] text-[#A88958] font-semibold">
                  Canales Digitales Oficiales
                </span>
                <h3
                  className="text-2xl sm:text-3xl font-normal text-[#141413] mt-1"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  Conecta con Vertical Estudio en Redes
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {STUDIO_CONFIG.socials.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group bg-[#ECEAE4] hover:bg-[#141413] border border-[#141413]/15 hover:border-[#141413] p-5 flex flex-col justify-between transition-all duration-300"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[10px] uppercase tracking-[0.18em] text-[#A88958] font-semibold">
                        {social.tag}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-[#141413]/50 group-hover:text-[#A88958] transition-colors" />
                    </div>
                    <h4
                      className="text-xl font-semibold text-[#141413] group-hover:text-[#F5F4F0] transition-colors"
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    >
                      {social.name}
                    </h4>
                    <p className="text-xs text-[#A88958] font-mono mt-0.5">{social.handle}</p>
                    <p className="text-xs text-[#5A5852] group-hover:text-white/75 mt-3 leading-relaxed transition-colors">
                      {social.description}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          FOOTER EDITORIAL
         ===================================================================== */}
      <footer className="bg-[#141413] text-[#F5F4F0]/75 py-10 px-5 sm:px-8 border-t border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs tracking-[0.14em]">
          <div className="flex items-center gap-3">
            <Building2 className="w-4 h-4 text-[#A88958]" />
            <span className="text-white font-semibold">
              VERTICAL ESTUDIO — Tacna, Perú
            </span>
          </div>
          <p className="text-center sm:text-right">
            Arq. Alberto Aguilar Chanini · CAP N° 25735 · Calle Elías Bodero 012 (GAL-Tacna)
          </p>
        </div>
      </footer>

      {/* =====================================================================
          MODAL DE FICHA TÉCNICA DE PROYECTO CON GALERÍA AMPLIADA
         ===================================================================== */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-[#141413]/88 backdrop-blur-sm flex items-center justify-center p-2 sm:p-5"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-[#F5F4F0] text-[#141413] max-w-6xl w-full max-h-[94vh] overflow-y-auto lg:overflow-hidden border border-[#141413]/20 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 lg:h-[90vh]">
              {/* Visor de Galería Izquierdo — Amplio y sin bordes negros innecesarios */}
              <div className="lg:col-span-7 bg-[#141413] text-[#F5F4F0] flex flex-col justify-between lg:h-full overflow-hidden">
                {(() => {
                  const slides =
                    selectedProject.gallery && selectedProject.gallery.length > 0
                      ? selectedProject.gallery
                      : [{ src: selectedProject.image, caption: selectedProject.title }];
                  const currentSlide = slides[activeSlideIndex] || slides[0];

                  return (
                    <>
                      <div className="relative flex-1 min-h-[54vh] lg:min-h-0 w-full overflow-hidden bg-[#0E0E0D] flex items-center justify-center group">
                        {/* Fondo ambiental difuminado para evitar franjas negras vacías en cualquier proporción */}
                        <img
                          src={currentSlide.src}
                          alt=""
                          aria-hidden="true"
                          className="absolute inset-0 w-full h-full object-cover blur-2xl scale-110 opacity-35 pointer-events-none"
                        />

                        {/* Imagen principal a tamaño completo */}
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

                        {/* Etiqueta de código */}
                        <div className="absolute z-20 top-4 left-4 bg-[#F5F4F0] px-3.5 py-1.5 text-[10px] uppercase tracking-[0.2em] font-semibold text-[#141413] shadow">
                          {selectedProject.code}
                        </div>

                        {/* Botón Pantalla Completa */}
                        <button
                          onClick={() => setLightboxImage(currentSlide)}
                          title="Ver render en pantalla completa"
                          className="absolute z-20 top-4 right-4 bg-[#141413]/85 hover:bg-[#A88958] text-white px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] border border-white/15 flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <Maximize2 className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">Ampliar</span>
                        </button>

                        {/* Controles Anterior / Siguiente */}
                        {slides.length > 1 && (
                          <>
                            <button
                              onClick={handlePrevSlide}
                              aria-label="Vista anterior"
                              className="absolute z-20 left-3 top-1/2 -translate-y-1/2 bg-[#141413]/85 hover:bg-[#A88958] text-white p-3 border border-white/15 transition-colors cursor-pointer"
                            >
                              <ChevronLeft className="w-5 h-5" />
                            </button>
                            <button
                              onClick={handleNextSlide}
                              aria-label="Siguiente vista"
                              className="absolute z-20 right-3 top-1/2 -translate-y-1/2 bg-[#141413]/85 hover:bg-[#A88958] text-white p-3 border border-white/15 transition-colors cursor-pointer"
                            >
                              <ChevronRight className="w-5 h-5" />
                            </button>
                          </>
                        )}

                        {/* Pie de foto activo */}
                        <div className="absolute z-20 bottom-0 inset-x-0 bg-gradient-to-t from-black/95 via-black/70 to-transparent px-5 py-3.5 flex items-center justify-between gap-3 text-xs">
                          <span className="text-white/95 truncate">
                            {currentSlide.caption}
                          </span>
                          <span className="shrink-0 text-[#A88958] font-mono text-xs font-semibold">
                            {activeSlideIndex + 1} / {slides.length}
                          </span>
                        </div>
                      </div>

                      {/* Tira horizontal compacta de miniaturas */}
                      {slides.length > 1 && (
                        <div className="p-2.5 bg-[#141413] border-t border-white/10 flex items-center gap-2 overflow-x-auto shrink-0">
                          {slides.map((slide, idx) => (
                            <button
                              key={idx}
                              onClick={() => setActiveSlideIndex(idx)}
                              className={`relative w-14 h-16 sm:w-16 sm:h-20 shrink-0 overflow-hidden border-2 transition-all cursor-pointer ${
                                activeSlideIndex === idx
                                  ? 'border-[#A88958] opacity-100 scale-[1.02]'
                                  : 'border-transparent opacity-50 hover:opacity-90'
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

              {/* Contenido Técnico Derecho con Scroll Propio */}
              <div className="lg:col-span-5 p-6 sm:p-8 lg:h-full lg:overflow-y-auto flex flex-col justify-between space-y-6">
                <div className="space-y-5">
                  <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#141413]/15">
                    <div>
                      <span className="text-xs uppercase tracking-[0.2em] text-[#A88958] font-semibold">
                        {selectedProject.category} · {selectedProject.location}
                      </span>
                      <h3
                        className="text-3xl sm:text-4xl font-semibold text-[#141413] mt-1"
                        style={{ fontFamily: "'Cormorant Garamond', serif" }}
                      >
                        {selectedProject.title}
                      </h3>
                      {selectedProject.client && (
                        <p className="text-xs uppercase tracking-[0.16em] text-[#141413] font-semibold mt-1.5">
                          Cliente: {selectedProject.client} · Estado:{' '}
                          <span className="text-[#A88958]">{selectedProject.status}</span>
                        </p>
                      )}
                    </div>

                    <button
                      onClick={() => setSelectedProject(null)}
                      className="bg-[#141413] hover:bg-[#A88958] text-[#F5F4F0] p-2.5 transition-colors cursor-pointer shrink-0"
                      aria-label="Cerrar ficha técnica"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Metadatos rápidos */}
                  <div className="grid grid-cols-2 gap-3 text-xs bg-[#ECEAE4] p-4 border border-[#141413]/12">
                    <div>
                      <span className="uppercase tracking-[0.14em] text-[#5A5852] block text-[10px]">
                        Superficie / Alcance
                      </span>
                      <span className="font-semibold text-[#141413] mt-0.5 block">
                        {selectedProject.area}
                      </span>
                    </div>
                    <div>
                      <span className="uppercase tracking-[0.14em] text-[#5A5852] block text-[10px]">
                        Sistema Constructivo
                      </span>
                      <span className="font-semibold text-[#141413] mt-0.5 block">
                        {selectedProject.system || 'Concreto Armado & BIM'}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-[#5A5852] leading-relaxed">
                    {selectedProject.summary}
                  </p>

                  {/* Especificaciones técnicas */}
                  <div className="bg-[#ECEAE4] border border-[#141413]/12 p-5 space-y-2.5">
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#141413] font-semibold">
                      Especificaciones & Criterios Técnicos
                    </p>
                    <ul className="space-y-2">
                      {selectedProject.specs.map((spec, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-[#141413]/85"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#A88958] shrink-0 mt-0.5" />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Herramientas BIM / Render */}
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#5A5852] mb-2">
                      Tecnología & Sistema Aplicado
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.software.map((tool) => (
                        <span
                          key={tool}
                          className="text-xs bg-[#ECEAE4] border border-[#141413]/15 px-3 py-1 font-medium text-[#141413]"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Etiquetas del proyecto */}
                  {selectedProject.tags && (
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] font-mono text-[#A88958] font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Acciones del Modal */}
                <div className="pt-5 border-t border-[#141413]/15 flex flex-wrap items-center justify-between gap-4">
                  <a
                    href={selectedProject.externalLink}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 bg-[#141413] hover:bg-[#A88958] text-[#F5F4F0] text-xs uppercase tracking-[0.16em] font-medium px-5 py-3 transition-colors"
                  >
                    <span>{selectedProject.externalLabel}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>

                  <a
                    href={`${STUDIO_CONFIG.contact.whatsappBase}?text=Hola%20Vertical%20Estudio,%20quisiera%20solicitar%20información%20sobre%20un%20proyecto%20similar%20a%20${encodeURIComponent(
                      selectedProject.title
                    )}.`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs uppercase tracking-[0.16em] font-semibold text-[#A88958] hover:text-[#141413] transition-colors"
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
            className="absolute top-5 right-5 bg-[#141413] hover:bg-[#A88958] text-white p-3 border border-white/20 transition-colors cursor-pointer z-10"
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
              <p className="text-xs sm:text-sm text-white/85 text-center bg-black/60 px-4 py-2 border border-white/10">
                {lightboxImage.caption}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
