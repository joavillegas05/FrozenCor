/* =====================================================================
   FROZENCOR · DATOS DEL NEGOCIO
   ---------------------------------------------------------------------
   Este es el archivo para cambiar teléfono, Instagram, días de pedido
   y tarifas de envío. Cambiá solo lo que está entre comillas o los
   números, guardá, y recargá la página.
   ===================================================================== */

const NEGOCIO = {
  nombre: "FrozenCor",
  eslogan: "Del freezer a la mesa en 15 minutos.",
  ciudad: "Córdoba Capital",

  // WhatsApp: código de país + 9 + característica + número, sin espacios ni signos.
  // Tomado de tu lista de precios: 351-208-3319
  whatsapp: "5493512083319",
  whatsappVisible: "351 208 3319",
  responsable: "Joaquín Villegas",

  // Usuario de Instagram, sin @. Vacío ("") = la web muestra
  // "Estamos renovando nuestra imagen" y no enlaza a ningún perfil.
  instagram: "",

  // Días: 0 = domingo, 1 = lunes, ... 5 = viernes, 6 = sábado
  // Se toman pedidos todos los días. Lo pedido hasta el día de cierre
  // se entrega el día de entrega siguiente.
  diaDeCierre: 0,                      // domingo
  diaDeEntrega: 5,                     // viernes

  // Texto de "Quiénes somos". Cambialo por tu historia con tus palabras:
  // cómo empezaste, por qué estos productos, qué te importa.
  historia: "FrozenCor es un emprendimiento de Córdoba Capital. Llevamos pizzas, empanadas, tartas y rebozados congelados a casas y a negocios de toda la ciudad, con entrega todas las semanas y trato directo: cuando escribís, te responde Joaquín.",

  // Qué muestra le ofrecés a un comercio antes de su primer pedido (sección "Para comercios").
  // Ej: "un pack de 6 empanadas sin cargo". Dejalo genérico si preferís.
  muestraComercios: "una muestra sin cargo",
};

/* ---------------------------------------------------------------------
   OPINIONES DE CLIENTES
   Solo opiniones REALES, con permiso del cliente. Mientras la lista
   esté vacía, el bloque no aparece en la página. Ejemplo de cómo cargar una:
   { texto: "Lo que dijo el cliente.", autor: "Nombre", negocio: "Nombre del local (opcional)" },
   --------------------------------------------------------------------- */
const OPINIONES = [
];

/* ---------------------------------------------------------------------
   ENVÍOS
   Dentro de Circunvalación: gratis.
   Afuera: tasa = BASE + (PRECIO POR KM × km fuera de Circunvalación),
   redondeada en zonas para que sea fácil de comunicar.
   Ver LEEME.md para la explicación del cálculo.
   --------------------------------------------------------------------- */
const ENVIOS = {
  base: 2000,          // $ fijos por salir de Circunvalación (tiempo + parada)
  porKm: 600,          // $ por km fuera de Circunvalación (ida y vuelta, nafta + desgaste)
  zonas: [
    {
      id: "dentro",
      nombre: "Dentro de Circunvalación",
      km: 0,
      precio: 0,
      ejemplos: "Centro, Nueva Córdoba, General Paz, Alta Córdoba, Cerro de las Rosas, Alberdi, Jardín, Barrio Juniors y todo el anillo interno.",
    },
    {
      id: "zona1",
      nombre: "Zona 1 · hasta 5 km afuera",
      km: 5,
      precio: 5000,
      ejemplos: "Argüello, Guiñazú, Valle Escondido, Los Boulevares y los barrios de la ciudad pegados a Circunvalación.",
    },
    {
      id: "zona2",
      nombre: "Zona 2 · de 5 a 10 km afuera",
      km: 10,
      precio: 8000,
      ejemplos: "Villa Rivera Indarte, Villa Warcalde, Villa Allende, Saldán, La Calera, Malagueño y Malvinas Argentinas.",
    },
    {
      id: "zona3",
      nombre: "Zona 3 · de 10 a 20 km afuera",
      km: 20,
      precio: 14000,
      ejemplos: "Mendiolaza, Unquillo, Estación Juárez Celman, Toledo, Montecristo y Villa Parque Santa Ana.",
    },
    {
      id: "consultar",
      nombre: "Más de 20 km",
      km: null,
      precio: null,
      ejemplos: "Río Ceballos, Carlos Paz, Alta Gracia y otras localidades: consultanos y lo coordinamos.",
    },
  ],
};

/* ---------------------------------------------------------------------
   TIPOS DE CLIENTE Y COMPRA MÍNIMA
   El cliente elige qué tipo es al mandar el pedido. El mensaje de
   WhatsApp llega con la etiqueta, así sabés con qué lista cotizar.
   La compra mínima se cuenta en PRODUCTOS: cada paquete de 6 empanadas,
   pack mix, pizza, tarta o bolsa de 0,5 kg de rebozados cuenta 1.
   Particular 2, local 4, mayorista 10 (confirmados por el dueño, 24/11/2026).
   --------------------------------------------------------------------- */
const TIPOS_CLIENTE = [
  { id: "particular",   nombre: "Particular (para mi casa)",                  corto: "particular",      etiqueta: "PEDIDO MINORISTA",    minimo: 2 },
  { id: "gastronomico", nombre: "Local de comida (resto, bar, rotisería)",    corto: "local de comida", etiqueta: "PEDIDO GASTRONÓMICO", minimo: 4 },
  { id: "mayorista",    nombre: "Tienda, almacén o súper (para revender)",    corto: "tienda o súper",  etiqueta: "PEDIDO MAYORISTA",    minimo: 10 },
];
