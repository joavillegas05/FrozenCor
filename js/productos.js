/* =====================================================================
   FROZENCOR · CATÁLOGO
   ---------------------------------------------------------------------
   Para agregar un producto, copiá un bloque { ... }, pegalo debajo y
   cambiá los datos. Para sacar uno, borrá su bloque entero.
   Las fotos van en la carpeta img/prod (cuadradas, ideal 640x640).

   categoria:  "pizzas" | "empanadas" | "packs" | "tartas" | "rebozados"
   integral:   true si es de masa integral (muestra la etiqueta verde)
   destacado:  true para que aparezca en el carrusel 3D de la portada
   unidad:     cómo se vende (texto corto). Empanadas: "paquete x6"
               (6 del mismo gusto). Rebozados: "bolsa de 0,5 kg".
   No se muestran precios: el cliente pide la lista por WhatsApp.
   ===================================================================== */

const CATEGORIAS = [
  { id: "pizzas",    nombre: "Pizzas",     icono: "🍕", texto: "Ovaladas, cocidas a la parrilla. 500 a 550 g." },
  { id: "empanadas", nombre: "Empanadas",  icono: "🥟", texto: "Caseras, de 80 g. Vienen en paquete de 6 del mismo gusto." },
  { id: "packs",     nombre: "Packs x6",   icono: "📦", texto: "Combos de empanadas para no pensar." },
  { id: "tartas",    nombre: "Tartas",     icono: "🥧", texto: "Individuales, de 300 a 320 g." },
  { id: "rebozados", nombre: "Rebozados",  icono: "🍗", texto: "Al horno o fritos, ideales para la picada." },
];

const PRODUCTOS = [
  /* ---------- PIZZAS ---------- */
  { id: "pz-muzza",      categoria: "pizzas", nombre: "Muzzarella",          desc: "Salsa de tomates, muzzarella y orégano.", img: "pizza-muzzarella", unidad: "por unidad", destacado: true },
  { id: "pz-muzza-int",  categoria: "pizzas", nombre: "Muzzarella integral", desc: "La clásica, en masa integral con semillas.", img: "pizza-muzzarella", unidad: "por unidad", integral: true },
  { id: "pz-jamon",      categoria: "pizzas", nombre: "Jamón",               desc: "Salsa de tomates, muzzarella y jamón cocido.", img: "pizza-jamon", unidad: "por unidad", destacado: true },
  { id: "pz-3quesos",    categoria: "pizzas", nombre: "Tres quesos",         desc: "Salsa de tomates, muzzarella, provolone y queso azul.", img: "pizza-tres-quesos", unidad: "por unidad", destacado: true },
  { id: "pz-pepperoni",  categoria: "pizzas", nombre: "Pepperoni",           desc: "Salsa de tomates, muzzarella y pepperoni.", img: "pizza-pepperoni", unidad: "por unidad", destacado: true },
  { id: "pz-provolone",  categoria: "pizzas", nombre: "Provolone",           desc: "Salsa de tomates, muzzarella, provolone y orégano.", img: "pizza-provolone", unidad: "por unidad" },
  { id: "pz-morron",     categoria: "pizzas", nombre: "Morrón",              desc: "Salsa de tomates, muzzarella y morrón.", img: "pizza-morron", unidad: "por unidad" },
  { id: "pz-cebolla",    categoria: "pizzas", nombre: "Cebolla",             desc: "Salsa de tomates, muzzarella y cebolla.", img: "pizza-cebolla", unidad: "por unidad" },
  { id: "pz-merme",      categoria: "pizzas", nombre: "Merme",               desc: "Muzzarella, mermelada de cebollas y queso azul.", img: "pizza-merme", unidad: "por unidad", destacado: true },
  { id: "pz-merme-int",  categoria: "pizzas", nombre: "Merme integral",      desc: "Mermelada de cebollas y queso azul, en masa integral con semillas.", img: "pizza-merme", unidad: "por unidad", integral: true },
  { id: "pz-espinaca",   categoria: "pizzas", nombre: "Espinaca",            desc: "Espinaca, salsa blanca y provolone.", img: "pizza-espinaca", unidad: "por unidad" },
  { id: "pz-espinaca-int", categoria: "pizzas", nombre: "Espinaca integral", desc: "Espinaca, salsa blanca y provolone, en masa integral con semillas.", img: "pizza-espinaca", unidad: "por unidad", integral: true },

  /* ---------- EMPANADAS ---------- */
  { id: "em-carne",      categoria: "empanadas", nombre: "Carne",            desc: "Carne picada, cebolla, morrón y cebolla de verdeo.", img: "emp-carne", unidad: "paquete x6", destacado: true },
  { id: "em-carne-pic",  categoria: "empanadas", nombre: "Carne picante",    desc: "Nuestra de carne, con un toque picante.", img: "emp-carne", unidad: "paquete x6" },
  { id: "em-pollo",      categoria: "empanadas", nombre: "Pollo",            desc: "Cubos de pollo, cebolla, morrón y cebolla de verdeo.", img: "emp-pollo", unidad: "paquete x6", destacado: true },
  { id: "em-jyq",        categoria: "empanadas", nombre: "Jamón y queso",    desc: "Jamón cocido y muzzarella.", img: "emp-jyq", unidad: "paquete x6", destacado: true },
  { id: "em-cordero",    categoria: "empanadas", nombre: "Cordero",          desc: "Carne de cordero cortada a cuchillo.", img: "emp-cordero", unidad: "paquete x6", destacado: true },
  { id: "em-caprese",    categoria: "empanadas", nombre: "Caprese",          desc: "Muzzarella, tomate y albahaca.", img: "emp-caprese", unidad: "paquete x6" },
  { id: "em-cebolla",    categoria: "empanadas", nombre: "Cebolla",          desc: "Cebolla y muzzarella.", img: "emp-cebolla", unidad: "paquete x6" },
  { id: "em-humita",     categoria: "empanadas", nombre: "Humita",           desc: "Choclo, huevo, cebolla y morrón.", img: "emp-humita", unidad: "paquete x6", destacado: true },
  { id: "em-verdura",    categoria: "empanadas", nombre: "Verdura",          desc: "Espinaca y salsa blanca.", img: "emp-verdura", unidad: "paquete x6" },
  { id: "em-verdura-int", categoria: "empanadas", nombre: "Verdura integral", desc: "Espinaca y salsa blanca, en masa integral.", img: "emp-verdura-int", unidad: "paquete x6", integral: true },
  { id: "em-zapallo-int", categoria: "empanadas", nombre: "Zapallo y queso integral", desc: "Calabaza, muzzarella y cebolla caramelizada.", img: "emp-zapallo-int", unidad: "paquete x6", integral: true },
  { id: "em-pollo-champ-int", categoria: "empanadas", nombre: "Pollo, verdeo y champiñón integral", desc: "Pollo, champiñones y cebolla de verdeo en salsa blanca.", img: "emp-pollo-champ-int", unidad: "paquete x6", integral: true },

  /* ---------- PACKS X6 ---------- */
  { id: "pk-jagger",     categoria: "packs", nombre: "Mix Jagger",   desc: "2 de carne, 2 de jamón y queso y 2 de pollo.", img: "pack-jagger", unidad: "pack x6", destacado: true },
  { id: "pk-veggie",     categoria: "packs", nombre: "Mix Veggie",   desc: "2 de verdura, 2 de cebolla y 2 caprese.", img: "pack-veggie", unidad: "pack x6" },
  { id: "pk-integral",   categoria: "packs", nombre: "Mix Integral", desc: "2 de cada variedad integral.", img: "pack-integral", unidad: "pack x6", integral: true },

  /* ---------- TARTAS ---------- */
  { id: "ta-jyq",        categoria: "tartas", nombre: "Jamón y queso",     desc: "Jamón cocido y muzzarella.", img: "tarta-jyq", unidad: "por unidad", destacado: true },
  { id: "ta-pollo",      categoria: "tartas", nombre: "Pollo",             desc: "Pollo, salsa blanca, verdura y muzzarella.", img: "tarta-pollo", unidad: "por unidad" },
  { id: "ta-pollo-int",  categoria: "tartas", nombre: "Pollo integral",    desc: "La de pollo, en masa integral con semillas.", img: "tarta-pollo", unidad: "por unidad", integral: true },
  { id: "ta-acelga",     categoria: "tartas", nombre: "Acelga",            desc: "Acelga y muzzarella.", img: "tarta-acelga", unidad: "por unidad" },
  { id: "ta-calabaza",   categoria: "tartas", nombre: "Calabaza",          desc: "Calabaza, espinaca, ricota y muzzarella.", img: "tarta-calabaza", unidad: "por unidad", destacado: true },
  { id: "ta-calabaza-int", categoria: "tartas", nombre: "Calabaza integral", desc: "La de calabaza, en masa integral con semillas.", img: "tarta-calabaza", unidad: "por unidad", integral: true },
  { id: "ta-humita",     categoria: "tartas", nombre: "Humita",            desc: "Choclo y salsa blanca.", img: "tarta-humita", unidad: "por unidad" },
  { id: "ta-cebolla",    categoria: "tartas", nombre: "Cebolla",           desc: "Cebolla y muzzarella.", img: "tarta-cebolla", unidad: "por unidad" },
  { id: "ta-zapallitos", categoria: "tartas", nombre: "Zapallitos",        desc: "Zapallitos y muzzarella.", img: "tarta-zapallitos", unidad: "por unidad" },

  /* ---------- REBOZADOS ---------- */
  { id: "rb-bastoncitos", categoria: "rebozados", nombre: "Bastoncitos de pollo",    desc: "Pechuga de pollo rebozada con cereal. Al horno o fritos.", img: "bastoncitos", unidad: "bolsa de 0,5 kg", destacado: true },
  { id: "rb-croquetas",   categoria: "rebozados", nombre: "Croquetas de muzzarella", desc: "Muzzarella y queso sardo, rebozadas y condimentadas con ají molido, perejil, orégano y ajo.", img: "croquetas", unidad: "bolsa de 0,5 kg", destacado: true },
];
