import type { Dictionary } from "./types";

export const es: Dictionary = {
  skipToContent: "Saltar al contenido",
  nav: {
    home: "Inicio",
    about: "Sobre mí",
    projects: "Proyectos",
    process: "Cómo trabajo",
    stack: "Stack",
    experience: "Experiencia",
    contact: "Contacto",
    menuOpen: "Abrir menú",
    menuClose: "Cerrar menú",
    primary: "Principal",
    mobile: "Móvil",
  },
  cv: {
    download: "Descargar CV",
    es: "CV en español",
    en: "CV in English",
  },
  lang: {
    switchTo: "Cambiar idioma",
    es: "ES",
    en: "EN",
  },
  theme: {
    toLight: "Cambiar a modo claro",
    toDark: "Cambiar a modo oscuro",
  },
  hero: {
    credential: "Técnico Universitario en Sistemas de Información",
    title: "Tecnología,",
    em: "del análisis a la operación",
    description:
      "Trabajo en desarrollo de software, bases de datos, automatización, inteligencia artificial aplicada, infraestructura y soporte técnico.",
    viewProjects: "Ver proyectos",
    photoAlt: "Retrato de Juan Cruz Mora",
  },
  askAi: {
    title: "MorAI",
    chatTitle: "Chat con MorAI",
    thinkingLabel: "Pensando…",
    doneLabel: "Pensé durante",
    prompt: "Sugerencias",
    greeting:
      "Hola. Preguntame por mi perfil, proyectos, stack o disponibilidad. Elegí una sugerencia para empezar.",
    youLabel: "Vos",
    assistantLabel: "Asistente",
    composerHint: "Elegí una sugerencia para enviar…",
    viewPortfolio: "Ver portfolio",
    openChat: "Abrir chat",
    openChatAria: "Abrir chat del perfil",
    fabTeaser: "MorAI responde consultas sobre mi perfil y mis proyectos",
    askAnother: "Otra pregunta",
    clearChat: "Limpiar chat",
    questions: {
      who: {
        label: "¿Quién sos y cuál es tu enfoque?",
        steps: [
          "Leyendo la pregunta",
          "Revisando formación y ubicación",
          "Resumiendo el enfoque profesional",
        ],
        answer:
          "Soy Juan Cruz Mora, Técnico Universitario en Sistemas de Información (UNSJ) y vivo en San Juan, Argentina. Continúo mis estudios en la Licenciatura en Sistemas de Información. Trabajo en desarrollo de software, bases de datos, automatización, IA aplicada, infraestructura y soporte técnico, y busco puestos en cualquiera de esas áreas. Uso agentes de IA para acelerar el diseño y la entrega, y reviso cada cambio antes de incorporarlo.",
      },
      projects: {
        label: "¿Qué productos construiste y qué problema resolvía cada uno?",
        steps: [
          "Leyendo la pregunta",
          "Recorriendo los casos del portfolio",
          "Armando un resumen por producto",
        ],
        answer:
          "Chimento: e-commerce infantil (FastAPI + Next.js) con catálogo, stock y pagos. Studio Manager: gestión de un estudio de Pilates con bot de WhatsApp para reservas. Clínica San Juan: turnos médicos online con panel para el staff. Comandante: mesas, cocina, caja y stock para restaurantes (Go + React). MiKiosco: punto de venta que sigue cobrando sin internet. Arraigo: acreditación de proveedores mineros con IA y un motor de reglas auditable. SafeShot: censura datos sensibles en capturas. Ruta Minera SJ: puestos, cursos y minas para quienes buscan empleo en la minería de San Juan. En el portfolio podés abrir cada caso completo.",
      },
      "ai-work": {
        label: "¿Cómo usás agentes de IA en el día a día?",
        steps: [
          "Leyendo la pregunta",
          "Mapeando el flujo con agentes",
          "Conectando tools con entregables reales",
        ],
        answer:
          "Trabajo orquestando agentes (Cursor, Claude, Codex): investigar, proponer diseño, implementar, revisar y documentar. No dejo que el modelo “decida solo”: defino contratos, reviso diffs y valido en entorno real. También aplico IA en producto — por ejemplo OCR + reglas + LLM opcional en SafeShot, o bots de atención sincronizados con un panel. Las decisiones técnicas quedan a mi cargo.",
      },
      stack: {
        label: "¿Con qué stack te movés hoy?",
        steps: [
          "Leyendo la pregunta",
          "Agrupando backend, frontend e infra",
          "Priorizando lo que más uso",
        ],
        answer:
          "Backend: Python/FastAPI, Go, TypeScript/Node y APIs REST. Frontend: React, Next.js y Tailwind. Datos: PostgreSQL, SQLAlchemy/Prisma/Alembic y Redis cuando hace falta. Infra: Docker, Linux, GitHub, Railway, Vercel y AWS. En el lado AI: orquestación de agentes y pipelines OCR/LLM. Elijo las herramientas según el problema.",
      },
      safeshot: {
        label: "Contame más de SafeShot y el ángulo de IA",
        steps: [
          "Leyendo la pregunta",
          "Repasando el pipeline OCR/LLM",
          "Explicando decisiones de privacidad",
        ],
        answer:
          "SafeShot se engancha al pipeline de ShareX después de capturar. Un servicio local en FastAPI corre OCR (Tesseract) y reglas determinísticas (emails, tarjetas, tokens, DNI, etc.). El LLM es opcional y pide consentimiento por captura; si el servicio falla, se conserva el original y se corta la subida automática. Es un ejemplo de IA aplicada con modo local-first y fallback seguro.",
      },
      available: {
        label: "¿Estás disponible y cómo te contacto?",
        steps: [
          "Leyendo la pregunta",
          "Revisando disponibilidad",
          "Dejando canales de contacto",
        ],
        answer:
          "Sí, estoy abierto a roles, proyectos freelance y conversaciones técnicas. Escribime a juancruzmora26@gmail.com o por LinkedIn (linkedin.com/in/juan-cruz-mora). También está el CV para descargar desde el portfolio. Respondo consultas por ambos medios.",
      },
    },
  },
  about: {
    label: "Sobre mí",
    title: "Técnico en sistemas",
    em: "con formación universitaria",
    lead: "Soy Técnico Universitario en Sistemas de Información por la Universidad Nacional de San Juan. Tengo experiencia en desarrollo, datos, automatización, infraestructura y soporte a usuarios, y puedo ocupar distintos puestos dentro de un área de tecnología.",
    body: [
      "Entre 2022 y 2024 di soporte técnico y automaticé tareas administrativas en Conectar Igualdad. Desde 2024 desarrollo, despliego y mantengo software en producción.",
      "Trabajo a diario con agentes de código. Reviso cada cambio antes de incorporarlo: las decisiones técnicas quedan a mi cargo. Actualmente continúo mis estudios en la Licenciatura en Sistemas de Información.",
    ],
    facts: [
      {
        term: "Formación",
        items: [
          {
            name: "Técnico Universitario en Sistemas de Información",
            detail: "Universidad Nacional de San Juan, 2020 – 2026 (finalizado)",
          },
          {
            name: "Licenciatura en Sistemas de Información",
            detail: "Universidad Nacional de San Juan, 2020 – en curso",
          },
          {
            name: "Desarrollo Web Full Stack",
            detail: "Coderhouse, 2021",
          },
        ],
      },
      {
        term: "Idiomas",
        items: [
          { name: "Español", detail: "Nativo" },
          { name: "Inglés", detail: "Intermedio (B1)" },
        ],
      },
    ],
  },
  projects: {
    label: "Proyectos",
    title: "Proyectos",
    em: "seleccionados",
    text: "Ocho desarrollos para comercio, salud, gastronomía, minería y protección de datos. Cada caso presenta el problema, la solución y las decisiones técnicas.",
    openCase: "Ver caso",
    close: "Cerrar proyecto",
    problem: "Problema",
    built: "Qué se desarrolló",
    decisions: "Decisiones técnicas",
    stack: "Stack",
    screenshots: "Capturas",
    repository: "Repositorio",
    demo: "Demo",
    walkthrough: "Ver recorrido",
    walkthroughCaption: "Recorrido del panel y del bot (demo anónima)",
    moreOnGithub: "Ver más proyectos en GitHub",
    status: {
      shipped: "Disponible",
      "in-progress": "En desarrollo",
      draft: "Borrador",
    },
    items: {
      "ruta-minera": {
        tagline: "Plataforma que orienta a quienes buscan empleo en la minería de San Juan.",
        problem: "Quien busca trabajo en la minería sanjuanina encuentra dispersa la información sobre los puestos, los requisitos, los cursos disponibles y los canales de postulación.",
        built: [
          "33 puestos con una hoja de ruta de requisitos para cada uno.",
          "50 cursos y carreras locales, con filtros por tipo, modalidad y puesto.",
          "Mapa interactivo de 7 minas con su etapa y su canal de postulación.",
          "Analizador de CV en PDF y Word que lo compara con cada puesto.",
          "Panel de administración con autenticación, auditoría y respaldos.",
        ],
        decisions: [
          "El CV se analiza en el dispositivo del usuario: no se envía ni se guarda.",
          "SQLite como base de datos y MapLibre para el mapa.",
          "Tests y despliegue con Docker.",
        ],
        imageCaptions: {
          inicio: "Página de inicio",
          minas: "Mapa de las minas",
          puestos: "Buscador de puestos",
          cv: "Comparación del CV",
        },
        imageAlts: {
          inicio: "Página de inicio de Ruta Minera SJ",
          minas: "Mapa de San Juan con la ubicación de siete minas",
          puestos: "Listado de puestos mineros con filtros por área",
          cv: "Pantalla para cargar un CV y compararlo con los puestos",
        },
      },
      comandante: {
        tagline:
          "Mesas, cocina, caja y stock de varios locales en una sola plataforma.",
        problem:
          "En un restaurante, el salón, la cocina y la caja deben trabajar con la misma información. Sin un sistema común se pierden comandas, una mesa puede cobrarse dos veces y el propietario depende de estar en el local para conocer las ventas.",
        built: [
          "Plano del salón con mesas libres y ocupadas, comensales y total consumido.",
          "Rondas que pasan del mozo a cocina y vuelven como listas, filtrables por sector.",
          "Caja con apertura, arqueo, cobros parciales, combinados o divididos.",
          "Carta compartida por todo el comercio, con precio y disponibilidad por sucursal.",
          "Roles de propietario, encargado, cajero, mozo y cocina, más un panel de plataforma.",
        ],
        decisions: [
          "Aislamiento entre comercios en la base de datos con Row-Level Security, no solo en el código.",
          "Escrituras idempotentes: un reintento por un corte de red no cobra dos veces.",
          "Control de versiones en pedidos y cuentas para que dos personas no pisen la misma mesa.",
          "Importes en decimales exactos; ningún monto pasa por un float.",
        ],
        imageCaptions: {
          mesas: "Plano del salón",
          atencion: "Atención de una mesa",
          cocina: "Comandas en cocina",
          caja: "Caja y arqueo",
        },
        imageAlts: {
          mesas: "Plano del salón de Comandante con mesas libres y ocupadas",
          atencion: "Panel de atención de una mesa en Comandante",
          cocina: "Pantalla de cocina con platos pendientes",
          caja: "Pantalla de caja con saldo y movimientos",
        },
      },
      mikiosco: {
        tagline:
          "Punto de venta para kioscos que continúa operando sin conexión a internet.",
        problem:
          "Un kiosco atiende con fila, equipos antiguos y una conexión inestable. Un sistema lento o que dependa de internet termina reemplazado por el registro en papel.",
        built: [
          "Venta completa con teclado y lector: escaneo, cantidades, medios de pago y vuelto.",
          "Modo sin conexión: las ventas quedan en la base local y se suben cuando vuelve la red.",
          "Cuenta corriente de clientes con fiado, pagos y antigüedad de la deuda.",
          "Actualización masiva de precios por porcentaje o con la lista del proveedor en Excel o CSV.",
          "Caja con arqueo por medio de pago y roles de dueño y empleado.",
        ],
        decisions: [
          "La caja tiene su propia base en IndexedDB; la nube junta los datos pero no es requisito para vender.",
          "Las ventas solo se agregan: una anulación es una venta en negativo, así no hay conflictos al sincronizar.",
          "Cada venta nace con un UUID v7 en la caja, de modo que subir dos veces no duplica.",
          "Las reglas de negocio viven en un paquete compartido entre la caja y la API.",
        ],
        imageCaptions: {
          cobro: "Venta y cobro",
          precios: "Aumento de precios con vista previa",
          clientes: "Cuentas corrientes",
          "sin-conexion": "Venta sin internet",
        },
        imageAlts: {
          cobro: "Pantalla de venta de MiKiosco con el panel de cobro",
          precios: "Vista previa de un aumento de precios en MiKiosco",
          clientes: "Lista de clientes con saldo fiado",
          "sin-conexion": "MiKiosco vendiendo sin conexión",
        },
      },
      arraigo: {
        tagline:
          "Acreditación de proveedores mineros con extracción por IA y veredictos auditables.",
        problem:
          "Un proyecto minero en San Juan tiene que demostrar que compra a proveedores locales, y el RIGI y la ley provincial no definen «local» igual. La verificación actual exige abrir seis documentos por proveedor y comparar los datos manualmente.",
        built: [
          "Carga del expediente y extracción de campos con IA en segundo plano.",
          "Validación cruzada de CUIT, nómina, cobertura de ART y vencimientos.",
          "Motor de reglas que devuelve el valor observado contra el exigido en cada régimen.",
          "Tablero de la minera con compra local contra la meta del proyecto.",
          "Simulador normativo y cola de revisión humana.",
        ],
        decisions: [
          "Los umbrales legales son archivos JSON versionados con fecha de vigencia, no código.",
          "Si el modelo duda en un campo crítico, el documento va a revisión humana.",
          "Las evaluaciones son inmutables: una regla nueva no reescribe el historial.",
          "El modelo de IA es intercambiable por configuración, incluso por uno local.",
        ],
        imageCaptions: {
          dashboard: "Tablero de la minera (datos ficticios)",
          verdict: "Veredicto por régimen",
          simulator: "Simulador normativo",
          review: "Revisión humana",
        },
        imageAlts: {
          dashboard: "Tablero de Arraigo con el porcentaje de compra local",
          verdict: "Veredicto de un proveedor con el detalle de cada regla",
          simulator: "Simulador de cambios normativos de Arraigo",
          review: "Cola de revisión humana de Arraigo",
        },
      },
      clinica: {
        tagline:
          "Turnos médicos online para pacientes y panel de gestión para el staff.",
        problem:
          "Una clínica necesita que los pacientes reserven por su cuenta, con o sin registro, y que la secretaría administre médicos, horarios y turnos desde un mismo lugar.",
        built: [
          "Reserva en pasos por especialidad, médico, fecha y horario disponible.",
          "Reserva como invitado o con cuenta, y cancelación hasta 2 horas antes.",
          "Panel para pacientes, médicos, especialidades, horarios y turnos.",
          "Dashboard con métricas y gestión de usuarios para administradores.",
        ],
        decisions: [
          "Los horarios libres se calculan en el momento, a partir de la agenda y los turnos ya tomados.",
          "Access token de corta vida y refresh token en cookie httpOnly.",
          "Permisos por rol resueltos en el servidor.",
          "Bajas lógicas para conservar el historial.",
        ],
        imageCaptions: {
          turno: "Reserva de turno",
          medicos: "Gestión de médicos (datos de prueba)",
        },
        imageAlts: {
          turno: "Formulario de reserva de turno de la clínica",
          medicos: "Listado de médicos en el panel de administración",
        },
      },
      safeshot: {
        tagline:
          "Pipeline OCR/LLM para censurar datos sensibles en capturas, integrado a ShareX.",
        problem:
          "Al compartir capturas de soporte, demos o documentación es fácil filtrar emails, tarjetas, tokens, DNI, CUIL, CBU o teléfonos. El riesgo aparece después de capturar, cuando la imagen ya está lista para portapapeles, disco o un host remoto.",
        built: [
          "Extensión del pipeline de ShareX en el punto DoAfterCaptureJobs, antes de copiar, guardar o subir.",
          "Servicio local en FastAPI que recibe la imagen, ejecuta OCR con Tesseract y aplica reglas determinísticas de detección.",
          "Capa opcional de LLM para reforzar detección, con consentimiento explícito por captura.",
          "Flujo de revisión original | censurada dentro de ShareX, con opción de continuar o cancelar.",
          "Documentación del análisis de ingeniería inversa sobre ShareX v21.0.0 y un parche exportable reproducible.",
        ],
        decisions: [
          "Modo base 100% local: el OCR y las reglas corren en el equipo; el LLM externo es opcional y requiere consentimiento explícito por captura.",
          "Si el servicio no responde, se conserva el original, se avisa y se desactiva la subida automática de esa captura.",
          "Detección por patrones (email, tarjeta Luhn, JWT, API keys, DNI, CUIL/CUIT, CBU, teléfono) en lugar de depender solo de un modelo.",
          "Evaluación con dataset sintético y suite de pruebas del servicio para validar precisión y límites del OCR.",
        ],
        imageCaptions: {
          before: "Antes — datos sensibles visibles",
          after: "Después — datos censurados",
          "before-2": "Antes — otro caso de prueba",
          "after-2": "Después — censura aplicada",
        },
        imageAlts: {
          before: "Captura sintética con datos sensibles visibles",
          after: "Misma captura con datos sensibles censurados",
          "before-2": "Segunda captura de prueba con datos sensibles",
          "after-2": "Segunda captura con datos censurados",
        },
      },
      chimento: {
        tagline:
          "E-commerce para retail infantil: catálogo, variantes, inventario y checkout.",
        problem:
          "Un comercio de productos infantiles necesita una tienda online con gestión de catálogo, control de stock y un flujo de compra confiable, sin depender de una plantilla rígida que limite la lógica de negocio.",
        built: [
          "Backend con FastAPI orientado a catálogo, productos y operaciones de compra.",
          "Frontend en Next.js para vitrina, navegación de productos y experiencia de compra.",
          "Persistencia en PostgreSQL con modelado orientado a productos, variantes e inventario.",
          "Integración de pasarela de pagos y carrito de compras según el alcance del proyecto.",
        ],
        decisions: [
          "Separar API y frontend para mantener contratos claros entre catálogo, stock y checkout.",
          "Usar SQLAlchemy / SQL para modelar productos y pedidos con control explícito de inventario.",
          "Priorizar rendimiento y SEO en la capa Next.js de la tienda.",
        ],
        imageCaptions: {
          home: "Inicio de la tienda",
          catalog: "Catálogo con filtros y búsqueda",
          product: "Detalle de producto con variantes",
        },
        imageAlts: {
          home: "Página de inicio del e-commerce",
          catalog: "Listado de productos con filtros",
          product: "Página de detalle de un producto",
        },
      },
      pilates: {
        tagline:
          "Gestión de estudio con panel full-stack y bot de WhatsApp para reservas.",
        problem:
          "Un estudio necesita centralizar alumnos, profesores, turnos, planes y comprobantes, y ofrecer un canal de atención que reduzca fricción en la reserva y la consulta de disponibilidad.",
        built: [
          "Panel administrativo para alumnos, profesores, horarios, reservas, planes y pagos.",
          "Backend con FastAPI y PostgreSQL; frontend en React.",
          "Bot de WhatsApp como agente de atención para reserva y consulta, sincronizado con el panel.",
          "Versión de demostración con datos de prueba, sin identidad comercial real.",
        ],
        decisions: [
          "Separar panel web y automatización de mensajería manteniendo una sola fuente de verdad.",
          "Usar datos de demo para documentar el producto sin exponer información real de clientes.",
          "Modelar reservas y planes como dominio explícito en backend, no solo como formularios de UI.",
        ],
        imageCaptions: {
          login: "Acceso a la demo anónima del estudio",
        },
        imageAlts: {
          login: "Pantalla de inicio de sesión de la demo del estudio",
        },
      },
    },
  },
  process: {
    label: "Cómo trabajo",
    title: "Un proceso definido,",
    em: "etapa por etapa",
    steps: [
      {
        name: "Relevamiento",
        text: "Analizo cómo trabaja la organización y qué debe resolver el sistema.",
      },
      {
        name: "Modelado",
        text: "Defino las entidades, los procesos y el alcance antes de programar.",
      },
      {
        name: "API",
        text: "Diseño APIs REST con contratos claros, autenticación JWT y permisos por rol.",
      },
      {
        name: "Datos",
        text: "Modelo la base de datos según el dominio, con PostgreSQL o MySQL.",
      },
      {
        name: "Interfaz",
        text: "Desarrollo la aplicación web en React y Next.js, pensada para el uso diario.",
      },
      {
        name: "Integraciones",
        text: "Integro WhatsApp, pasarelas de pago y tiendas WooCommerce.",
      },
      {
        name: "Despliegue",
        text: "Publico y administro la aplicación en la nube.",
      },
      {
        name: "Soporte",
        text: "Mantengo el sistema en producción, resuelvo incidencias e incorporo mejoras.",
      },
    ],
  },
  stack: {
    label: "Stack",
    title: "Tecnologías",
    em: "y herramientas",
    text: "Las que utilizo actualmente, desde los lenguajes hasta las integraciones.",
    groups: {
      languages: "Lenguajes",
      backend: "Backend",
      frontend: "Frontend",
      databases: "Bases de datos",
      ai: "IA aplicada",
      agents: "Agentes de código",
      infra: "Cloud y DevOps",
      integrations: "Integraciones",
    },
  },
  experience: {
    label: "Experiencia",
    title: "Trayectoria",
    em: "profesional",
    roles: [
      {
        period: "2026 – presente",
        role: "Desarrollador Web",
        organization: "Lean on Agency Multimedia, remoto",
        text: "Desarrollo sitios web y tiendas online a medida para clientes de Argentina, Latinoamérica, España y Estados Unidos.",
        results: [
          "Trabajo en frontend, backend e integraciones, además del mantenimiento y la mejora de sitios en producción.",
          "Automaticé en Python la importación del catálogo WooCommerce de Bemohr desde la API del proveedor.",
          "Actualizo por lote más de 1.700 productos, con unas 4.000 variantes.",
        ],
      },
      {
        period: "2024 – presente",
        role: "Desarrollador Full Stack",
        organization: "Profesional independiente, remoto",
        text: "Desarrollo sistemas de gestión y comercio electrónico con FastAPI, Next.js y PostgreSQL.",
        results: [
          "Sistemas de turnos para una clínica y un estudio de Pilates.",
          "Bot de WhatsApp con un modelo de lenguaje que reserva turnos y es el principal canal de atención de esos sistemas.",
          "Tienda online de Chimento Kids, con variantes, inventario y pasarela de pagos: más de 100 ventas desde su lanzamiento.",
        ],
      },
      {
        period: "2022 – 2024",
        role: "Técnico en Soporte Tecnológico",
        organization: "Conectar Igualdad, Ministerio de Educación de la Nación",
        text: "Brindé soporte técnico a usuarios y desarrollé herramientas internas.",
        results: [
          "Aplicaciones en Python que automatizan tareas administrativas, usadas por más de 500 personas.",
          "Más de 100 incidencias resueltas.",
        ],
      },
    ],
  },
  contact: {
    label: "Contacto",
    title: "Disponible para",
    em: "puestos y proyectos",
    text: "Considero puestos en cualquier área de tecnología que pueda cubrir: desarrollo, datos, automatización, infraestructura o soporte. También proyectos independientes y consultas técnicas.",
    email: "Correo electrónico",
  },
  footer: {
    toTop: "Volver arriba",
  },
};
