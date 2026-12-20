// productos-data.js
const productos = [
  
// --- Vedetinas ---
  {
    id: "vedetinas-xl",
    sku: "Vedetinas XL",
    cat: "bombachas",
    subcat: "vedetina",
    name: "Vedetinas XL",
    img: ["images/vedetinasxl1.jpeg", "images/vedetinasxl2.jpeg", "images/vedetinasxl3.jpeg"],
    tipo: "multi",
    talle: "XL",
    precios: [
      { qty: 1, px: 4000 },
      { qty: 2, px: 7500 },
      { qty: 3, px: 10000 }
    ],
    colores: [
      { c: "T.XL · Crema", s: 1 }
    ]
  },
  {
    id: "vedetinas-xxl",
    sku: "Vedetinas XXL Con Puntilla",
    cat: "bombachas",
    subcat: "vedetina",
    name: "Vedetinas XXL Con Puntilla",
    img: ["images/vedetinasxxl1.jpeg", "images/vedetinasxxl2.jpeg", "images/vedetinasxxl3.jpeg"],
    tipo: "multi",
    talle: "XXL",
    precios: [
      { qty: 1, px: 4500 },
      { qty: 2, px: 8000 }
    ],
    colores: [
      { c: "T.XXL · Negra", s: 3 },
      { c: "T.XXL · Roja", s: 3 },
      { c: "T.XXL · Gris", s: 5 },
      { c: "T.XXL · Blanca", s: 3 },
      { c: "T.XXL · Beige", s: 3 },
      { c: "T.XXL · Crema", s: 1 }
    ]
  },
  {
    id: "culotte-xl",
    sku: "Vedetina/Culotte XL",
    cat: "bombachas",
    subcat: "culotte",
    name: "Vedetina/Culotte XL",
    img: ["images/culottexl1.jpeg", "images/culottexl2.jpeg", "images/culottexl3.jpeg"],
    tipo: "multi",
    talle: "XL",
    precios: [
      { qty: 1, px: 4500 },
      { qty: 2, px: 8000 }
    ],
    colores: [
      { c: "T.XL · Crema", s: 1 },
      { c: "T.XL · Roja", s: 1 },
      { c: "T.XL · Gris", s: 2 }
    ]
  },
  {
    id: "universales-de-senora",
    sku: "Bombachas Universales",
    cat: "bombachas",
    subcat: "universal",
    name: "Bombachas Universales",
    img: ["images/universales-de-senora1.jpeg", "images/universales-de-senora2.jpeg", "images/universales-de-senora3.jpeg"],
    tipo: "multi",
    talle: "Único",
    precios: [
      { qty: 1, px: 4500 },
      { qty: 2, px: 8000 }
    ],
    colores: [
      { c: "T.Único · Blancas", s: 2 },
      { c: "T.Único · Negras", s: 2 }
    ]
  },
  {
    id: "bombachas-especiales",
    sku: "Bombachas Especiales",
    cat: "bombachas",
    subcat: "universal",
    name: "Bombachas Especiales",
    img: ["images/bombachas-especiales1.jpeg", "images/bombachas-especiales2.jpeg"],
    tipo: "multi",
    talle: "Único",
    precios: [
      { qty: 1, px: 4500 },
      { qty: 2, px: 8000 }
    ],
    colores: [
      { c: "T.Único · Rojo", s: 2 },
      { c: "T.Único · Negras", s: 3 },
      { c: "T.Único · Beige", s: 3 },
      { c: "T.Único · Blanca", s: 2 },
      { c: "T.Único · Gris", s: 2 }
    ]
  },

  // --- Regulables ---
  {
    id: "less-doble-tira",
    sku: "Less Doble Tira",
    cat: "bombachas",
    subcat: "regulable",
    name: "Less Doble Tira",
    img: ["images/dobletira1.jpeg", "images/dobletira2.jpeg"],
    tipo: "multi",
    talle: "Único (ceden)",
    precios: [
      { qty: 1, px: 3000 },
      { qty: 2, px: 5500 },
      { qty: 3, px: 7000 }
    ],
    colores: [
      { c: "Crema", s: 2 },
      { c: "Blanca", s: 5 },
      { c: "Negra", s: 1 },
      { c: "Roja", s: 1 },
      { c: "Beige", s: 1 }
    ]
  },
  {
    id: "less-regulables-anchas-de-red",
    sku: "Less Regulables Anchas de Red",
    cat: "bombachas",
    subcat: "regulable",
    name: "Less Regulables Anchas de Red",
    img: ["images/lessred1.jpeg", "images/lessred2.jpeg", "images/lessred3.jpeg"],
    tipo: "multi",
    talle: "Único",
    precios: [
      { qty: 1, px: 3000 },
      { qty: 2, px: 5500 },
      { qty: 3, px: 7000 }
    ],
    colores: [
      { c: "Blanca", s: 1 }
    ]
  },
  {
    id: "less-regulables-encaje",
    sku: "Less Regulables Encaje",
    cat: "bombachas",
    subcat: "regulable",
    name: "Less Regulables Encaje",
    img: ["images/lessencaje4.jpeg", "images/lessencaje1.jpeg", "images/lessencaje2.jpeg", "images/lessencaje3.jpeg", "images/lessencaje4.jpeg"],
    tipo: "multi",
    talle: "Único",
    precios: [
      { qty: 1, px: 3000 },
      { qty: 2, px: 5500 },
      { qty: 3, px: 7000 }
    ],
    colores: [
      { c: "Negra", s: 1 },
      { c: "Blanca", s: 6 },
      { c: "Beige", s: 2 },
      { c: "Roja", s: 1 }
    ]
  },
  {
    id: "less-peonia-regulable-art253",
    sku: "Less Peonia Regulable",
    cat: "bombachas",
    subcat: "regulable",
    name: "Less Peonía Regulable",
    img: ["images/lesspeonia1.jpeg", "images/lesspeonia2.jpeg"],
    tipo: "multi",
    talle: "Único",
    precios: [
      { qty: 1, px: 3000 },
      { qty: 2, px: 5500 },
      { qty: 3, px: 7000 }
    ],
    colores: [
      { c: "Gris", s: 3 },
      { c: "Violeta", s: 3 }
    ]
  },
  {
    id: "less-amapola-regulables",
    sku: "Less Amapola Regulables",
    cat: "bombachas",
    subcat: "regulable",
    name: "Less Amapola Regulables",
    img: ["images/lessamapola1.jpeg", "images/lessamapola2.jpeg"],
    tipo: "multi",
    talle: "Único",
    precios: [
      { qty: 1, px: 3000 },
      { qty: 2, px: 5500 },
      { qty: 3, px: 7000 }
    ],
    colores: [
      { c: "Negra", s: 1 },
      { c: "Crema", s: 1 }
    ]
  },
  {
    id: "less-dalia-regulable",
    sku: "Less Dalia Regulable",
    cat: "bombachas",
    subcat: "regulable",
    name: "Less Dalia Regulable",
    img: ["images/lessdalia1.jpeg", "images/lessdalia2.jpeg"],
    tipo: "multi",
    talle: "Único",
    precios: [
      { qty: 1, px: 3500 },
      { qty: 2, px: 6000 }
    ],
    colores: [
      { c: "Beige", s: 1 }
    ]
  },
  {
    id: "less-zinnia-regulable",
    sku: "Less Zinnia Regulable",
    cat: "bombachas",
    subcat: "regulable",
    name: "Less Zinnia Regulable",
    img: ["images/lesszinnia1.jpeg", "images/lesszinnia2.jpeg"],
    tipo: "multi",
    talle: "Único",
    precios: [
      { qty: 1, px: 3500 },
      { qty: 2, px: 6000 }
    ],
    colores: [
      { c: "Rosa", s: 1 },
      { c: "Lila", s: 3 },
      { c: "Beige", s: 1 },
      { c: "Blanca", s: 2 }
    ]
  },
  {
    id: "less-regulables-margarita",
    sku: "Less Margarita Regulable",
    cat: "bombachas",
    subcat: "regulable",
    name: "Less Margarita Regulable",
    img: ["images/regulablescoquette1.jpeg", "images/regulablescoquette2.jpeg"],
    tipo: "multi",
    talle: "Único",
    precios: [
      { qty: 1, px: 3000 },
      { qty: 2, px: 5500 },
      { qty: 3, px: 7000 }
    ],
    colores: [
      { c: "Beige", s: 1 },
      { c: "Blanca", s: 1 }
    ]
  },
  {
    id: "less-regulables-argentina",
    sku: "Less Argentina Elastico Ancho",
    cat: "bombachas",
    subcat: "regulable",
    name: "Less Argentina Elástico Ancho",
    img: ["images/argentina1.jpeg", "images/argentina2.jpeg"],
    tipo: "multi",
    talle: "Único",
    precios: [
      { qty: 1, px: 3000 },
      { qty: 2, px: 5500 },
      { qty: 3, px: 7000 }
    ],
    colores: [
      { c: "Blanca", s: 3 }
    ]
  },
  {
    id: "regulables-camelia",
    sku: "Regulables Camelia",
    cat: "bombachas",
    subcat: "regulable",
    name: "Regulables Camelia",
    img: ["images/regulables-camelia1.jpeg", "images/regulables-camelia2.jpeg"],
    tipo: "multi",
    talle: "Único",
    precios: [
      { qty: 1, px: 3500 },
      { qty: 2, px: 6000 }
    ],
    colores: [
      { c: "Blanca", s: 3 }
    ]
  },
  {
    id: "less-de-algodon-con-puntilla-regulables",
    sku: "Less de Algodon con Puntilla Regulables",
    cat: "bombachas",
    subcat: "regulable",
    name: "Less de Algodón con Puntilla Regulables",
    img: ["images/less-algodon-puntilla1.jpeg", "images/less-algodon-puntilla2.jpeg"],
    tipo: "multi",
    talle: "Único",
    precios: [
      { qty: 1, px: 3500 },
      { qty: 2, px: 6000 }
    ],
    colores: [
      { c: "Blanca", s: 3 }
    ]
  },

  // --- Colaless ---
  {
    id: "colaless-algodon",
    sku: "Colaless Algodon y lycra",
    cat: "bombachas",
    subcat: "colaless",
    name: "Colaless Algodón y Lycra",
    img: ["images/lessalgodon1.jpeg", "images/lessalgodon2.jpeg", "images/lessalgodon3.jpeg"],
    tipo: "multi",
    talle: "Único",
    precios: [
      { qty: 1, px: 3000 },
      { qty: 2, px: 5500 },
      { qty: 3, px: 7000 }
    ],
    colores: [
      { c: "Blanca", s: 2 }
    ]
  },
  {
    id: "colaless-algodon-estampadas",
    sku: "Colaless de Algodon Estampadas",
    cat: "bombachas",
    subcat: "colaless",
    name: "Colaless de Algodón Estampadas",
    img: ["images/colaless-estampadas1.jpeg", "images/colaless-estampadas2.jpeg"], // Ajustar nombres de fotos
    tipo: "multi",
    talle: "Único",
    precios: [
      { qty: 1, px: 3000 },
      { qty: 2, px: 5500 },
      { qty: 3, px: 7000 }
    ],
    colores: [
      { c: "Blanco", s: 1 }
    ]
  },
  {
    id: "colaless-corte-v-algodon",
    sku: "Colaless Corte V Algodon",
    cat: "bombachas",
    subcat: "colaless",
    name: "Colaless Corte V Algodón",
    img: ["images/colaless-corte-v1.jpeg", "images/colaless-corte-v2.jpeg"], // Ajustar nombres de fotos
    tipo: "multi",
    talle: "Único",
    precios: [
      { qty: 1, px: 4000 },
      { qty: 2, px: 7500 },
      { qty: 3, px: 10000 }
    ],
    colores: [
      { c: "Roja", s: 2 }
    ]
  },
  {
    id: "colaless-peonia-art242",
    sku: "Colaless Peonia",
    cat: "bombachas",
    subcat: "colaless",
    name: "Colaless Peonía",
    img: ["images/colalesspeonia1.jpeg", "images/colalesspeonia2.jpeg"],
    tipo: "multi",
    talle: "Único",
    precios: [
      { qty: 1, px: 3000 },
      { qty: 2, px: 5500 },
      { qty: 3, px: 7000 }
    ],
    colores: [
      { c: "Gris", s: 2 },
      { c: "Rosa", s: 3 },
      { c: "Violeta", s: 2 }
    ]
  },
  {
    id: "colaless-xl",
    sku: "Colaless XL",
    cat: "bombachas",
    subcat: "colaless",
    name: "Colaless XL",
    img: ["images/lessxl4.jpeg", "images/lessxl5.jpeg", "images/lessxl6.jpeg"],
    tipo: "multi",
    talle: "XL",
    precios: [
      { qty: 1, px: 4000 },
      { qty: 2, px: 7500 },
      { qty: 3, px: 10000 }
    ],
    colores: [
      { c: "Crema", s: 3 },
      { c: "Blanca", s: 2 },
      { c: "Beige", s: 1 }
    ]
  },
  {
    id: "colaless-xl-estampadas",
    sku: "Colaless XL Estampadas",
    cat: "bombachas",
    subcat: "colaless",
    name: "Colaless XL Estampadas",
    img: ["images/lessxl-estampadas1.jpeg", "images/lessxl-estampadas2.jpeg"], // Ajustar nombres de fotos
    tipo: "multi",
    talle: "XL",
    precios: [
      { qty: 1, px: 4000 },
      { qty: 2, px: 7500 },
      { qty: 3, px: 10000 }
    ],
    colores: [
      { c: "Negra", s: 7 },
      { c: "Gris", s: 2 },
      { c: "Crema", s: 5 },
      { c: "Blanca", s: 5 },
      { c: "Roja", s: 3 }
    ]
  },
  {
    id: "colaless-xxl",
    sku: "Colaless XXL",
    cat: "bombachas",
    subcat: "colaless",
    name: "Colaless XXL Algodón",
    img: ["images/lessxxl1.jpeg", "images/lessxxl2.jpeg"],
    tipo: "multi",
    talle: "XXL",
    precios: [
      { qty: 1, px: 4000 },
      { qty: 2, px: 7500 },
      { qty: 3, px: 10000 }
    ],
    colores: [
      { c: "Blanca", s: 8 },
      { c: "Beige", s: 10 },
      { c: "Crema", s: 5 },
      { c: "Rojo", s: 5 },
      { c: "Gris", s: 3 },
      { c: "Negro", s: 3 }
    ]
  },
  {
    id: "colaless-xxl-con-encaje",
    sku: "Colaless XXL con Encaje",
    cat: "bombachas",
    subcat: "colaless",
    name: "Colaless XXL con Encaje",
    img: ["images/lessxxlencaje3.jpeg", "images/lessxxlencaje4.jpeg", "images/lessxxlencaje5.jpeg"],
    desc: "Colaless XXL con encaje.",
    tipo: "multi",
    talle: "XXL",
    precios: [
      { qty: 1, px: 4000 },
      { qty: 2, px: 7500 },
      { qty: 3, px: 10000 }
    ],
    colores: [
      { c: "Roja", s: 1 },
      { c: "Blanca", s: 2 },
      { c: "Crema", s: 2 }
    ]
  },
  {
    id: "colalessconpuntilla",
    sku: "Colaless de Algodon con Puntilla en Frente",
    cat: "bombachas",
    subcat: "colaless",
    name: "Colaless de Algodón con Puntilla en Frente",
    img: ["images/lesspuntilla4.jpeg", "images/lesspuntilla1.jpeg", "images/lesspuntilla3.jpeg", "images/lesspuntilla2.jpeg"],
    desc: "Frente de encaje, trasero de algodón. Talle 36-44",
    tipo: "multi",
    talle: "Único",
    precios: [
      { qty: 1, px: 3000 },
      { qty: 2, px: 5500 },
      { qty: 3, px: 7000 }
    ],
    colores: [
      { c: "Gris", s: 1 },
      { c: "Blanca", s: 1 }
    ]
  },
  {
    id: "colaless-cala",
    sku: "Colaless Cala",
    cat: "bombachas",
    subcat: "colaless",
    name: "Colaless Cala",
    img: ["images/colaless-cala1.jpeg", "images/colaless-cala2.jpeg"], // Ajustar nombres de fotos
    tipo: "multi",
    talle: "Único",
    precios: [
      { qty: 1, px: 3000 },
      { qty: 2, px: 5500 },
      { qty: 3, px: 7000 }
    ],
    colores: [
      { c: "Blanca", s: 1 }
    ]
  },
  {
    id: "colaless-begonia",
    sku: "Colaless Begonia",
    cat: "bombachas",
    subcat: "colaless",
    name: "Colaless Begonia",
    img: ["images/colalesscoquette1.jpeg", "images/colalesscoquette2.jpeg"],
    desc: "Tela de Morley. Talle 36-44",
    tipo: "multi",
    talle: "Único",
    precios: [
      { qty: 1, px: 3000 },
      { qty: 2, px: 5500 },
      { qty: 3, px: 7000 }
    ],
    colores: [
      { c: "Blanca", s: 1 },
      { c: "Beige", s: 1 }
    ]
  },
  {
    id: "less_lovely",
    sku: "Colaless Lovely",
    cat: "bombachas",
    subcat: "colaless",
    name: "Colaless Lovely",
    img: ["images/lesslovely1.jpeg", "images/lesslovely2.jpeg"],
    desc: "Tela con poliéster. Talle 36-44",
    tipo: "multi",
    talle: "Único",
    precios: [
      { qty: 1, px: 3000 },
      { qty: 2, px: 5500 },
      { qty: 3, px: 7000 }
    ],
    colores: [
      { c: "Blanca", s: 2 },
      { c: "Rosa", s: 1 }
    ]
  },
  {
    id: "less_rosa",
    sku: "Colaless Rosa",
    cat: "bombachas",
    subcat: "colaless",
    name: "Colaless Rosa",
    img: ["images/lessrosa1.jpeg", "images/lessrosa2.jpeg"],
    desc: "Tela de morley. Talle 36-44",
    tipo: "multi",
    talle: "Único",
    precios: [
      { qty: 1, px: 3000 },
      { qty: 2, px: 5500 },
      { qty: 3, px: 7000 }
    ],
    colores: [
      { c: "Violeta", s: 1 }
    ]
  },
  {
    id: "colalesslavanda",
    sku: "Colaless Lavanda",
    cat: "bombachas",
    subcat: "colaless",
    name: "Colaless Lavanda",
    img: ["images/lesslavanda1.jpeg", "images/lesslavanda2.jpeg"],
    desc: "Tela de algodón. Talle 36-44",
    tipo: "multi",
    talle: "Único",
    precios: [
      { qty: 1, px: 3000 },
      { qty: 2, px: 5500 },
      { qty: 3, px: 7000 }
    ],
    colores: [
      { c: "Rosa", s: 2 },
      { c: "Blanca", s: 1 }
    ]
  },
  {
    id: "colaless-ck-x2",
    sku: "Colaless Calvin Klein x2",
    cat: "bombachas",
    subcat: "colaless",
    name: "Colaless Calvin Klein (Pack x2)",
    img: ["images/colaless-ck1.jpeg", "images/colaless-ck2.jpeg"], // Ajustar nombres de fotos
    tipo: "var",
    px: 9500,
    var: [
      { id: "ck_s", l: "Talle S", s: 4, px: 5000 },
      { id: "ck_m", l: "Talle M", s: 4, px: 9500 },
      { id: "ck_l", l: "Talle L", s: 8, px: 9500 },
      { id: "ck_xl", l: "Talle XL", s: 8, px: 9500 }
    ]
  },
  {
    id: "colaless-fressia",
    sku: "Colaless Fressia",
    cat: "bombachas",
    subcat: "colaless",
    name: "Colaless Fressia",
    img: ["images/colaless-fressia1.jpeg", "images/colaless-fressia2.jpeg", "images/colaless-fressia3.jpeg"],
    tipo: "multi",
    talle: "Único",
    precios: [
      { qty: 1, px: 3000 },
      { qty: 2, px: 5500 },
      { qty: 3, px: 7000 }
    ],
    colores: [
      { c: "Crema", s: 2 }
    ]
  },
  {
    id: "colaless-tiras-brillosas",
    sku: "Colaless Tiras completas brillosas",
    cat: "bombachas",
    subcat: "colaless",
    name: "Colaless Tiras Completas Brillosas",
    img: ["images/colaless-tiras-brillosas1.jpeg", "images/colaless-tiras-brillosas2.jpeg"], // Ajustar nombres de fotos
    tipo: "multi",
    talle: "Único",
    precios: [
      { qty: 1, px: 3500 }, // Revisar precio (estaba vacío en la planilla)
      { qty: 2, px: 6000 }
    ],
    colores: [
      { c: "Crema", s: 1 }
    ]
  },

  // --- Hilo ---
  {
    id: "lesshilo",
    sku: "Less de Hilo",
    cat: "bombachas",
    subcat: "hilo",
    name: "Less de Hilo",
    img: ["images/hilo1.jpeg", "images/hilo2.jpeg", "images/hilo3.jpeg"],
    desc: "Less Hilo, frente encaje. Talle 36-44",
    tipo: "multi",
    talle: "Único",
    precios: [
      { qty: 1, px: 3500 },
      { qty: 2, px: 6000 }
    ],
    colores: [
      { c: "Beige", s: 1 }
    ]
  },
  {
    id: "less-hilo-con-mono",
    sku: "Less de Hilo con Moño",
    cat: "bombachas",
    subcat: "hilo",
    name: "Less de Hilo con Moño",
    img: ["images/lesshilomoño1.jpeg", "images/lesshilomoño2.jpeg"],
    desc: "Less de hilo con detalle de moño. Talle 36-44",
    tipo: "multi",
    talle: "Único",
    precios: [
      { qty: 1, px: 3500 },
      { qty: 2, px: 6000 }
    ],
    colores: [
      { c: "Blanca", s: 1 }
    ]
  },
  {
    id: "less-hilo-microtul",
    sku: "Less de Hilo Microtul",
    cat: "bombachas",
    subcat: "hilo",
    name: "Less de Hilo Microtul",
    img: ["images/lesshilomicrotul1.jpeg", "images/lesshilomicrotul2.jpeg"], // Ajustar nombres de fotos
    tipo: "multi",
    talle: "Único",
    precios: [
      { qty: 1, px: 3500 },
      { qty: 2, px: 6000 }
    ],
    colores: [
      { c: "Blanca", s: 1 },
      { c: "Negra", s: 2 },
      { c: "Roja", s: 1 }
    ]
  },
  {
    id: "less-hilo-encaje",
    sku: "Less de Hilo Encaje",
    cat: "bombachas",
    subcat: "hilo",
    name: "Less de Hilo Encaje",
    img: ["images/lesshiloencaje1.jpeg", "images/lesshiloencaje2.jpeg"], // Ajustar nombres de fotos
    tipo: "multi",
    talle: "Único",
    precios: [
      { qty: 1, px: 3500 },
      { qty: 2, px: 6000 }
    ],
    colores: [
      { c: "Rojo", s: 3 },
      { c: "Lila", s: 1 },
      { c: "Negra", s: 1 },
      { c: "Rosa", s: 3 }
    ]
  },
  
// --- Medias ---
  {
    id: "mediasmd",
    sku: "Medias MD",
    cat: "medias",
    name: "Medias MD (Pack x3 pares)",
    img: ["images/mediasmd1.jpeg"],
    desc: "Talle 34-40. De Damas.",
    tipo: "simple",
    px: 3000,
    s: 1
  },
  {
    id: "mediasdeplush",
    sku: "Medias de plush",
    cat: "medias",
    name: "Medias de Plush (Pack x2 pares)",
    img: ["images/mediasplush1.jpeg", "images/mediasplush2.jpeg", "images/mediasplush3.jpeg", "images/mediasplush4.jpeg", "images/mediasplush5.jpeg", "images/mediasplush6.jpeg", "images/mediasplush7.jpeg"],
    desc: "Talle único, elastizadas, de morley con polar interior.",
    tipo: "simple",
    px: 3000,
    s: 13
  },
  {
    id: "soquetesclasicos",
    sku: "Soquetes Clasicos",
    cat: "medias",
    name: "Medias Común (Pack x3 pares)",
    img: ["images/soquetes1.jpeg", "images/soquete2.jpeg", "images/soquete3.jpeg"],
    desc: "Soquetes clásicos. Pack x3 pares.",
    tipo: "simple",
    px: 3000,
    s: 4
  },
  
// --- CONJUNTOS ---
// --- Triángulo Soft ---
  {
    id: "cala",
    sku: "Cala Pia",
    cat: "conjuntos",
    subcat: "triangulo-soft",
    name: "Cala",
    img: ["images/cala1.jpeg"],
    desc: "...",
    tipo: "var",
    px: 9990,
    var: [
      { id: "cl100be", l: "T.100 · Beige", s: 1 }
    ]
  },
  {
    id: "anemona",
    sku: "Anemona Fay",
    cat: "conjuntos",
    subcat: "triangulo-soft",
    name: "Anemona",
    img: ["images/anemona1.jpeg", "images/anemona2.jpeg"],
    desc: "...",
    tipo: "var",
    px: 12490,
    var: [
      { id: "an100a", l: "T.100 · Amarillo", s: 1 },
      { id: "an100v", l: "T.100 · Violeta", s: 1 }
    ]
  },
  {
    id: "lunaria",
    sku: "Lunaria Star",
    cat: "conjuntos",
    subcat: "triangulo-soft",
    name: "Lunaria",
    img: ["images/lunaria1.jpeg", "images/lunaria2.jpeg"],
    desc: "...",
    tipo: "var",
    px: 9990,
    var: [
      { id: "ln95b", l: "T.95 · Blanco", s: 1 }
    ]
  },
  {
    id: "conjuntocrisantemo",
    sku: "Crisantemo Alessandra",
    cat: "conjuntos",
    subcat: "triangulo-soft",
    name: "Crisantemo",
    img: ["images/crisantemo1.jpeg", "images/crisantemo2.jpeg"],
    desc: "...",
    tipo: "var",
    px: 12490,
    var: [
      { id: "cr100be", l: "T.100 · Beige", s: 1 },
      { id: "cr100b", l: "T.100 · Blanco", s: 1 },
      { id: "cr100ce", l: "T.100 · Celeste", s: 1 }
    ]
  },
  {
    id: "magnolia",
    sku: "Magnolia Candy Minerva",
    cat: "conjuntos",
    subcat: "triangulo-soft",
    name: "Magnolia",
    img: ["images/magnolia1.jpeg", "images/magnolia2.jpeg", "images/magnolia3.jpeg", "images/magnolia4.jpeg"],
    desc: "...",
    tipo: "var",
    px: 11990,
    var: [
      { id: "mg90b", l: "T.90 · Blanco", s: 1 },
      { id: "mg95n", l: "T.95 · Negro", s: 2 },
      { id: "mg100v", l: "T.100 · Violeta", s: 1 },
      { id: "mg100r", l: "T.100 · Rosa", s: 2 },
      { id: "mg100b", l: "T.100 · Blanco", s: 1 }
    ]
  },
  {
    id: "anturio",
    sku: "Anturio Cherry Minerva",
    cat: "conjuntos",
    subcat: "triangulo-soft",
    name: "Anturio",
    img: ["images/anturio1.jpeg", "images/anturio2.jpeg", "images/anturio3.jpeg", "images/anturio4.jpeg"],
    desc: "...",
    tipo: "var",
    px: 11990,
    var: [
      { id: "an100rc", l: "T.100 · Rojo y Crema", s: 2 }
    ]
  },
  {
    id: "primula",
    sku: "Primula Anne",
    cat: "conjuntos",
    subcat: "triangulo-soft",
    name: "Primula",
    img: ["images/primula1.jpeg", "images/primula2.jpeg", "images/primula3.jpeg"],
    desc: "...",
    tipo: "var",
    px: 12490,
    var: [
      { id: "pr90be", l: "T.90 · Beige", s: 1 } // En la planilla decía "90 95?", revisalo por las dudas
    ]
  },
  {
    id: "campanilla",
    sku: "Campanilla Zinnia",
    cat: "conjuntos",
    subcat: "triangulo-soft",
    name: "Campanilla",
    img: ["images/campanilla1.jpeg", "images/campanilla2.jpeg", "images/campanilla3.jpeg", "images/campanilla4.jpeg"],
    desc: "...",
    tipo: "var",
    px: 12490,
    var: [
      { id: "cmp100v", l: "T.100 · Violeta", s: 1 },
      { id: "cmp100n", l: "T.100 · Negro", s: 1 }
    ]
  },
  {
    id: "samantha",
    sku: "Samantha",
    cat: "conjuntos",
    subcat: "triangulo-soft",
    name: "Samantha",
    img: ["images/samantha1.jpeg", "images/samantha2.jpeg"], // Ajustar nombres de fotos
    desc: "...",
    tipo: "var",
    px: 12490, // Revisar precio (estaba vacío en la planilla)
    var: [
      { id: "sm100r", l: "T.100 · Rosa", s: 1 }
    ]
  },
  
// --- Armados ---
  {
    id: "gardenia",
    sku: "Gardenia Kim",
    cat: "conjuntos",
    subcat: "armados",
    name: "Gardenia",
    img: ["images/gardenia1.jpeg", "images/gardenia2.jpeg"],
    desc: "...",
    tipo: "var",
    px: 12490,
    var: [
      { id: "gd100b", l: "T.100 · Blanco", s: 2 }
    ]
  },
  {
    id: "azalea",
    sku: "Azalea Penny",
    cat: "conjuntos",
    subcat: "armados",
    name: "Azalea",
    img: ["images/azalea1.jpeg", "images/azalea2.jpeg", "images/azalea3.jpeg"],
    desc: "...",
    tipo: "var",
    px: 12990,
    var: [
      { id: "az100r", l: "T.100 · Rosa", s: 1 }
    ]
  },
  {
    id: "iris",
    sku: "Iris Corina",
    cat: "conjuntos",
    subcat: "armados",
    name: "Iris",
    img: ["images/iris1.jpeg", "images/iris2.jpeg", "images/iris3.jpeg", "images/iris4.jpeg"],
    desc: "...",
    tipo: "var",
    px: 12490,
    var: [
      { id: "ir100n", l: "T.100 · Negro", s: 1 }
    ]
  },
  {
    id: "hortensia",
    sku: "Hortensia Art 317 Clara",
    cat: "conjuntos",
    subcat: "armados",
    name: "Hortensia",
    img: ["images/hortensia1.jpeg", "images/hortensia2.jpeg", "images/hortensia3.jpeg"],
    desc: "...",
    tipo: "var",
    px: 12990,
    var: [
      { id: "ht100b", l: "T.100 · Blanco", s: 1 }
    ]
  },
  {
    id: "sakura",
    sku: "Sakura Sabina",
    cat: "conjuntos",
    subcat: "armados",
    name: "Sakura",
    img: ["images/sakura1.jpeg", "images/sakura2.jpeg", "images/sakura3.jpeg"],
    desc: "...",
    tipo: "var",
    px: 12990,
    var: [
      { id: "sk100b", l: "T.100 · Blanco", s: 1 }
    ]
  },
  {
    id: "ipomea",
    sku: "Ipomea Art 354 Clara",
    cat: "conjuntos",
    subcat: "armados",
    name: "Ipomea",
    img: ["images/ipomea1.jpeg", "images/ipomea2.jpeg", "images/ipomea3.jpeg"],
    desc: "...",
    tipo: "var",
    px: 12490,
    var: [
      { id: "ip100cl", l: "T.100 · Celeste", s: 1 }
    ]
  },
  {
    id: "manzanilla",
    sku: "Manzanilla Art 367 Clara",
    cat: "conjuntos",
    subcat: "armados",
    name: "Manzanilla",
    img: ["images/manzanilla1.jpeg", "images/manzanilla2.jpeg", "images/manzanilla3.jpeg"],
    desc: "...",
    tipo: "var",
    px: 12490,
    var: [
      { id: "mzn100b", l: "T.100 · Blanco", s: 1 }
    ]
  },
  {
    id: "samantha-armado",
    sku: "Samantha",
    cat: "conjuntos",
    subcat: "armados",
    name: "Samantha",
    img: ["images/samantha-armado1.jpeg", "images/samantha-armado2.jpeg"], // Ajustar nombres de fotos
    desc: "...",
    tipo: "var",
    px: 13490, // Revisar precio (estaba vacío en la planilla)
    var: [
      { id: "sma90r", l: "T.90 · Rojo", s: 1 }
    ]
  },
  
 // --- Bralette ---
  {
    id: "begonia",
    sku: "Begonia Alice",
    cat: "conjuntos",
    subcat: "bralette",
    name: "Begonia",
    img: ["images/alice1.jpeg", "images/alice2.jpeg"],
    desc: "...",
    tipo: "var",
    px: 9990,
    var: [
      { id: "bg85b", l: "T.85 · Blanco", s: 1 }
    ]
  },
  {
    id: "coral",
    sku: "Coral Marie",
    cat: "conjuntos",
    subcat: "bralette",
    name: "Coral",
    img: ["images/coral1.jpeg"],
    desc: "...",
    tipo: "var",
    px: 9990,
    var: [
      { id: "cr90be", l: "T.90 · Beige", s: 1 }
    ]
  },
  {
    id: "lavanda",
    sku: "Lavanda Agatha",
    cat: "conjuntos",
    subcat: "bralette",
    name: "Lavanda",
    img: ["images/lavanda1.jpeg", "images/lavanda2.jpeg", "images/lavanda3.jpeg", "images/lavanda4.jpeg"],
    desc: "...",
    tipo: "var",
    px: 9990,
    var: [
      { id: "lv100b", l: "T.100 · Blanco", s: 1 }
    ]
  },
  {
    id: "alyssum",
    sku: "Alyssum Vilma",
    cat: "conjuntos",
    subcat: "bralette",
    name: "Alyssum",
    img: ["images/alyssum.jpeg"],
    desc: "...",
    tipo: "var",
    px: 9990,
    var: [
      { id: "al85n", l: "T.85 · Negro", s: 1 },
      { id: "al90n", l: "T.90 · Negro", s: 1 },
      { id: "al90g", l: "T.90 · Gris", s: 1 }
    ]
  },
  {
    id: "fressia",
    sku: "Fressia Andy",
    cat: "conjuntos",
    subcat: "bralette",
    name: "Fressia",
    img: ["images/fressia1.jpeg", "images/fressia2.jpeg"],
    desc: "...",
    tipo: "var",
    px: 9990,
    var: [
      { id: "fr90n", l: "T.90 · Negro", s: 1 }
    ]
  },
  {
    id: "lirio",
    sku: "Lirio Aylin Juvenil",
    cat: "conjuntos",
    subcat: "bralette",
    name: "Lirio",
    img: ["images/lirio1.jpeg", "images/lirio2.jpeg", "images/lirio3.jpeg"],
    desc: "...",
    tipo: "var",
    px: 9990,
    var: [
      { id: "lrT4b", l: "T.4 · Blanco", s: 1 },
      { id: "lrT4a", l: "T.4 · Amarillo", s: 2 }
    ]
  },
  {
    id: "calvin-klein",
    sku: "Calvin Klein",
    cat: "conjuntos",
    subcat: "bralette",
    name: "Calvin Klein",
    img: ["images/ck1.jpeg", "images/ck2.jpeg"],
    desc: "...",
    tipo: "var",
    px: 9990,
    var: [
      { id: "ck95g", l: "T.95 · Gris", s: 1 },
      { id: "ck100b", l: "T.100 · Blanco", s: 1 }
    ]
  },
  {
    id: "azucena",
    sku: "Azucena Lucille",
    cat: "conjuntos",
    subcat: "bralette",
    name: "Azucena",
    img: ["images/azucena1.jpeg", "images/azucena2.jpeg", "images/azucena3.jpeg"],
    desc: "...",
    tipo: "var",
    px: 10990,
    var: [
      { id: "azc95c", l: "T.95 · Celeste", s: 1 },
      { id: "azc100s", l: "T.100 · Salmon", s: 1 },
      { id: "azc100c", l: "T.100 · Celeste", s: 1 }
    ]
  },
  {
    id: "rosa",
    sku: "Rosa Rosetta",
    cat: "conjuntos",
    subcat: "bralette",
    name: "Rosa",
    img: ["images/rosa1.jpeg", "images/rosa2.jpeg"],
    desc: "...",
    tipo: "var",
    px: 9990,
    var: [
      { id: "rs90rj", l: "T.90 · Rojo", s: 1 }
    ]
  },
  {
    id: "malva",
    sku: "Malva Idara",
    cat: "conjuntos",
    subcat: "bralette",
    name: "Malva",
    img: ["images/malva1.jpeg", "images/malva2.jpeg", "images/malva3.jpeg"],
    desc: "...",
    tipo: "var",
    px: 10990,
    var: [
      { id: "mv95r", l: "T.95 · Rosa", s: 1 },
      { id: "mv95cr", l: "T.95 · Crema", s: 1 },
      { id: "mv100v", l: "T.100 · Verde", s: 1 },
      { id: "mv100cr", l: "T.100 · Crema", s: 1 }
    ]
  },
  {
    id: "amapola",
    sku: "Amapola Loretta",
    cat: "conjuntos",
    subcat: "bralette",
    name: "Amapola",
    img: ["images/amapola1.jpeg", "images/amapola2.jpeg", "images/amapola3.jpeg"],
    desc: "...",
    tipo: "var",
    px: 10990,
    var: [
      { id: "amp85m", l: "T.85 · Marron", s: 1 }
    ]
  },
  {
    id: "orquidea",
    sku: "Orquidea Lupi Minerva",
    cat: "conjuntos",
    subcat: "bralette",
    name: "Orquidea",
    img: ["images/orquidea1.jpeg", "images/orquidea2.jpeg", "images/orquidea3.jpeg"],
    desc: "...",
    tipo: "var",
    px: 11990,
    var: [
      { id: "orq85n", l: "T.85 · Negro", s: 1 },
      { id: "orq90b", l: "T.90 · Blanco", s: 1 },
      { id: "orq95rc", l: "T.95 · Rosa Claro", s: 1 },
      { id: "orq100ro", l: "T.100 · Rosa Oscuro", s: 1 },
      { id: "orq100rc", l: "T.100 · Rosa Claro", s: 1 }
    ]
  },
  {
    id: "nenufar",
    sku: "Nenufar Mavis",
    cat: "conjuntos",
    subcat: "bralette",
    name: "Nenufar",
    img: ["images/nenufar1.jpeg", "images/nenufar2.jpeg", "images/nenufar3.jpeg", "images/nenufar4.jpeg", "images/nenufar5.jpeg", "images/nenufar6.jpeg"],
    desc: "...",
    tipo: "var",
    px: 9990,
    var: [
      { id: "nn90cr", l: "T.90 · Crema", s: 1 },
      { id: "nn95rj", l: "T.95 · Rojo", s: 1 },
      { id: "nn95b", l: "T.95 · Blanco", s: 1 },
      { id: "nn100n", l: "T.100 · Negro", s: 1 },
      { id: "nn100cr", l: "T.100 · Crema", s: 1 }
    ]
  },
  {
    id: "red-bralette",
    sku: "Red",
    cat: "conjuntos",
    subcat: "bralette",
    name: "Red",
    img: ["images/red1.jpeg", "images/red2.jpeg"], // Ajustar nombres de fotos
    desc: "...",
    tipo: "var",
    px: 9990,
    var: [
      { id: "rd85b", l: "T.85 · Blanco", s: 1 }
    ]
  },
  {
    id: "samantha-conj-1",
    sku: "Samantha Conj 1",
    cat: "conjuntos",
    subcat: "bralette",
    name: "Samantha Conj 1",
    img: ["images/samantha-conj1-1.jpeg", "images/samantha-conj1-2.jpeg"], // Ajustar nombres de fotos
    desc: "...",
    tipo: "var",
    px: 10990, // Revisar precio (estaba vacío en la planilla)
    var: [
      { id: "smc1_85b", l: "T.85 · Blanco", s: 1 },
      { id: "smc1_85bo", l: "T.85 · Bordo", s: 1 },
      { id: "smc1_90bo", l: "T.90 · Bordo", s: 1 },
      { id: "smc1_95b", l: "T.95 · Blanco", s: 1 },
      { id: "smc1_100r", l: "T.100 · Rojo", s: 1 }
    ]
  },
  {
    id: "samantha-conj-2",
    sku: "Samantha Conj 2 Tiras Finas",
    cat: "conjuntos",
    subcat: "bralette",
    name: "Samantha Conj 2 Tiras Finas",
    img: ["images/samantha-conj2-1.jpeg", "images/samantha-conj2-2.jpeg"], // Ajustar nombres de fotos
    desc: "...",
    tipo: "var",
    px: 10990, // Revisar precio (estaba vacío en la planilla)
    var: [
      { id: "smc2_85be", l: "T.85 · Beige", s: 1 },
      { id: "smc2_85r", l: "T.85 · Rojo", s: 1 },
      { id: "smc2_90be", l: "T.90 · Beige", s: 1 },
      { id: "smc2_95b", l: "T.95 · Blanco", s: 1 },
      { id: "smc2_100n", l: "T.100 · Negro", s: 1 },
      { id: "smc2_100r", l: "T.100 · Rojo", s: 1 }
    ]
  },
      
 // --- Bralette con Aro ---
  {
    id: "loto",
    sku: "Loto Grecia 6",
    cat: "conjuntos",
    subcat: "bralette-con-aro",
    name: "Loto",
    img: ["images/loto1.jpeg", "images/loto2.jpeg", "images/loto3.jpeg"],
    desc: "...",
    tipo: "var",
    px: 11490,
    var: [
      { id: "lt85n", l: "T.85 · Negro", s: 1 },
      { id: "lt85b", l: "T.85 · Blanco", s: 1 }
    ]
  },
  {
    id: "violeta",
    sku: "Violeta Alessia",
    cat: "conjuntos",
    subcat: "bralette-con-aro",
    name: "Violeta",
    img: ["images/violeta1.jpeg", "images/violeta2.jpeg", "images/violeta3.jpeg", "images/violeta4.jpeg"],
    desc: "...",
    tipo: "var",
    px: 11490,
    var: [
      { id: "vt85b", l: "T.85 · Blanco", s: 1 },
      { id: "vt100rj", l: "T.100 · Rojo", s: 1 }
    ]
  },
  {
    id: "peonia",
    sku: "Peonia Linette",
    cat: "conjuntos",
    subcat: "bralette-con-aro",
    name: "Peonia",
    img: ["images/peonia1.jpeg", "images/peonia2.jpeg"],
    desc: "...",
    tipo: "var",
    px: 11490,
    var: [
      { id: "pn85b", l: "T.85 · Blanco", s: 1 },
      { id: "pn100r", l: "T.100 · Rosa", s: 1 }
    ]
  },
  {
    id: "belladona",
    sku: "Belladona Martha",
    cat: "conjuntos",
    subcat: "bralette-con-aro",
    name: "Belladona",
    img: ["images/belladona1.jpeg", "images/belladona2.jpeg"],
    desc: "...",
    tipo: "var",
    px: 11490,
    var: [
      { id: "bd85be", l: "T.85 · Beige", s: 1 },
      { id: "bd85b", l: "T.85 · Blanco", s: 1 }
    ]
  },
  {
    id: "diente-de-leon",
    sku: "Diente de Leon Conj aro de morley",
    cat: "conjuntos",
    subcat: "bralette-con-aro",
    name: "Diente de Leon",
    img: ["images/leon1.jpeg", "images/leon2.jpeg", "images/leon3.jpeg"],
    desc: "...",
    tipo: "var",
    px: 10990,
    var: [
      { id: "dl85r", l: "T.85 · Rosa", s: 1 },
      { id: "dl90n", l: "T.90 · Negro", s: 1 },
      { id: "dl95r", l: "T.95 · Rosa", s: 1 },
      { id: "dl95be", l: "T.95 · Beige", s: 1 },
      { id: "dl100n", l: "T.100 · Negro", s: 1 }
    ]
  },
  {
    id: "liz",
    sku: "Liz Art 510 Clara",
    cat: "conjuntos",
    subcat: "bralette-con-aro",
    name: "Liz",
    img: ["images/liz1.jpeg", "images/liz2.jpeg", "images/liz3.jpeg"],
    desc: "...",
    tipo: "var",
    px: 14490,
    var: [
      { id: "liz105g", l: "T.105 · Gris", s: 1 },
      { id: "liz110b", l: "T.110 · Blanco", s: 1 },
      { id: "liz115n", l: "T.115 · Negro", s: 1 },
      { id: "liz120c", l: "T.120 · Crema", s: 1 }
    ]
  },
  
// --- Prendas ---
 // --- Prendas ---
  {
    id: "pijama2piezas",
    sku: "Pijama 2 piezas",
    cat: "prendas",
    name: "Pijama 2 Piezas",
    img: ["images/pijama1.jpeg", "images/pijama2.jpeg", "images/pijama3.jpeg", "images/pijama4.jpeg", "images/pijama5.jpeg", "images/pijama6.jpeg", "images/pijama7.jpeg"],
    desc: "Hermoso pijama de 2 piezas, súper cómodo.",
    tipo: "var",
    px: 13990,
    var: [
      { id: "pijama_100_celeste", l: "T.100 · Celeste", s: 1 },
      { id: "pijama_100_marron", l: "T.100 · Marrón", s: 1 }
    ]
  },
  {
    id: "pijama-broche-adelante",
    sku: "Pijama Broche Adelante",
    cat: "prendas",
    name: "Pijama Broche Adelante",
    img: ["images/pijama-broche1.jpeg", "images/pijama-broche2.jpeg"], // Ajustar nombres de fotos
    desc: "...",
    tipo: "var",
    px: 13990,
    var: [
      { id: "pba_85_rojo", l: "T.85 · Rojo", s: 1 },
      { id: "pba_90_rojo", l: "T.90 · Rojo", s: 1 },
      { id: "pba_90_rosa", l: "T.90 · Rosa", s: 1 },
      { id: "pba_95_lila", l: "T.95 · Lila", s: 1 },
      { id: "pba_100_marron", l: "T.100 · Marrón", s: 1 },
      { id: "pba_100_celeste", l: "T.100 · Celeste", s: 1 }
    ]
  },
  {
    id: "pijama-morley",
    sku: "Pijama Morley",
    cat: "prendas",
    name: "Pijama Morley",
    img: ["images/pijama-morley1.jpeg", "images/pijama-morley2.jpeg"], // Ajustar nombres de fotos
    desc: "...",
    tipo: "var",
    px: 13990,
    var: [
      { id: "pm_85_gris", l: "T.85 · Gris", s: 1 },
      { id: "pm_95_azul", l: "T.95 · Azul", s: 1 },
      { id: "pm_100_rosa", l: "T.100 · Rosa", s: 1 },
      { id: "pm_100_gris", l: "T.100 · Gris", s: 1 }
    ]
  },
  {
    id: "camison-de-tul",
    sku: "Camison de Tul",
    cat: "prendas",
    name: "Camisón de Tul",
    img: ["images/camison-tul1.jpeg", "images/camison-tul2.jpeg"], // Ajustar nombres de fotos
    desc: "...",
    tipo: "var",
    px: 13990,
    var: [
      { id: "ct_85_negro", l: "T.85 · Negro", s: 1 },
      { id: "ct_85_rojo", l: "T.85 · Rojo", s: 1 },
      { id: "ct_90_blanco", l: "T.90 · Blanco", s: 1 },
      { id: "ct_95_negro", l: "T.95 · Negro", s: 1 },
      { id: "ct_100_rojo", l: "T.100 · Rojo", s: 1 }
    ]
  },
 {
    id: "body-de-tul-hilo",
    sku: "Body de Tul Hilo",
    cat: "prendas",
    name: "Body de Tul Hilo",
    img: ["images/body-tul1.jpeg", "images/body-tul2.jpeg"], // Ajustar nombres de fotos
    desc: "...",
    tipo: "var",
    px: 13990,
    var: [
      { id: "bth_85_blanco", l: "T.85 · Blanco", s: 1 },
      { id: "bth_85_gris", l: "T.85 · Gris", s: 1 },
      { id: "bth_90_gris", l: "T.90 · Gris", s: 1 },
      { id: "bth_90_negro", l: "T.90 · Negro", s: 1 },
      { id: "bth_90_bordo", l: "T.90 · Bordo", s: 1 },
      { id: "bth_95_rojo", l: "T.95 · Rojo", s: 1 },
      { id: "bth_95_negro", l: "T.95 · Negro", s: 1 },
      { id: "bth_95_blanco", l: "T.95 · Blanco", s: 1 },
      { id: "bth_100_negro", l: "T.100 · Negro", s: 1 },
      { id: "bth_100_rojo", l: "T.100 · Rojo", s: 1 },
      { id: "bth_100_blanco", l: "T.100 · Blanco", s: 1 }
    ]
  },
  {
    id: "calzasefectopiel",
    sku: "Calza Termica de Plush",
    cat: "prendas",
    name: "Calza Térmica de Plush",
    img: ["images/pantys1.jpeg", "images/pantys2.jpeg", "images/pantys3.jpeg", "images/pantys4.jpeg"],
    desc: "Calzas térmicas de plush, ideales para el invierno.",
    tipo: "var",
    px: 13990,
    var: [
      { id: "calza_piel_m", l: "M/L · Negro", s: 2 },
      { id: "calza_piel_l", l: "L/XL · Negro", s: 6 }
    ]
  },
  
      // --- Bikinis ---
  {
    id: "basica-estampada",
    sku: "Basica Estampada",
    cat: "bikinis",
    name: "Basica Estampada",
    img: ["images/basicaestampada1.jpeg", "images/basicaestampada2.jpeg"],
    desc: "...",
    tipo: "var",
    px: 18000,
    var: [
      { id: "be85f", l: "T.85 · Flores", s: 1 },
      { id: "be85n", l: "T.85 · Naranja", s: 1 }
    ]
  },
  {
    id: "alaska-print",
    sku: "Alaska Print",
    cat: "bikinis",
    name: "Alaska Print",
    img: ["images/alaskaprint1.jpeg", "images/alaskaprint2.jpeg"],
    desc: "...",
    tipo: "var",
    px: 19000,
    var: [
      { id: "ap8590", l: "T.85/90 · Unico", s: 2 }
    ]
  },
  {
    id: "triangulito-vintage",
    sku: "Triangulito Vintage",
    cat: "bikinis",
    name: "Triangulito Vintage",
    img: ["images/triangulitovintage1.jpeg", "images/triangulitovintage2.jpeg"],
    desc: "...",
    tipo: "var",
    px: 18000,
    var: [
      { id: "tvt2rs", l: "T.2 · Rosa", s: 2 }
    ]
  },
  {
    id: "cuba",
    sku: "Cuba",
    cat: "bikinis",
    name: "Cuba",
    img: ["images/cuba1.jpeg", "images/cuba2.jpeg"],
    desc: "...",
    tipo: "var",
    px: 18000,
    var: [
      { id: "cb8590n", l: "T.85/90 · Negro", s: 2 }
    ]
  },
  {
    id: "microbikini",
    sku: "Microbikini",
    cat: "bikinis",
    name: "Microbikini",
    img: ["images/microbikini1.jpeg", "images/microbikini2.jpeg"],
    desc: "...",
    tipo: "var",
    px: 18000,
    var: [
      { id: "mb8085rs", l: "T.80/85 · Rosa", s: 2 }
    ]
  },
  {
    id: "copacabana",
    sku: "Copacabana",
    cat: "bikinis",
    name: "Copacabana",
    img: ["images/copacabana1.jpeg", "images/copacabana2.jpeg"],
    desc: "...",
    tipo: "var",
    px: 19000,
    var: [
      { id: "cpt2n", l: "T.2 · Negro", s: 1 }
    ]
  },
  {
    id: "california",
    sku: "California",
    cat: "bikinis",
    name: "California",
    img: ["images/california1.jpeg", "images/california2.jpeg"],
    desc: "...",
    tipo: "var",
    px: 18000,
    var: [
      { id: "clf90r", l: "T.90 · Rojo", s: 1 },
      { id: "clf100r", l: "T.100 · Rojo", s: 1 },
      { id: "clf100v", l: "T.100 · Verde", s: 1 }
    ]
  },
  {
    id: "cancun",
    sku: "Cancun",
    cat: "bikinis",
    name: "Cancun",
    img: ["images/cancun1.jpeg", "images/cancun2.jpeg"],
    desc: "...",
    tipo: "var",
    px: 18000,
    var: [
      { id: "cn95100a", l: "T.95/100 · Aqua", s: 1 },
      { id: "cn105110a", l: "T.105/110 · Aqua", s: 1 }
    ]
  },
  {
    id: "basico-talle-amplio",
    sku: "Basico Talle Amplio",
    cat: "bikinis",
    name: "Basico Talle Amplio",
    img: ["images/basicotalleamplio1.jpeg", "images/basicotalleamplio2.jpeg"],
    desc: "...",
    tipo: "var",
    px: 18000,
    var: [
      { id: "bta95100rs", l: "T.95/100 · Rosa", s: 1 },
      { id: "bta100105rs", l: "T.100/105 · Rosa", s: 1 },
      { id: "bta105110a", l: "T.105/110 · Aqua", s: 1 }
    ]
  },
  {
    id: "cancun-metalizada",
    sku: "Cancun Metalizada",
    cat: "bikinis",
    name: "Cancun Metalizada",
    img: ["images/cancunmetalizada1.jpeg", "images/cancunmetalizada2.jpeg"],
    desc: "...",
    tipo: "var",
    px: 18000,
    var: [
      { id: "cm90az", l: "T.90 · Azul", s: 1 },
      { id: "cm95v", l: "T.95 · Verde", s: 1 },
      { id: "cm100az", l: "T.100 · Azul", s: 1 }
    ]
  },
  {
    id: "nudo",
    sku: "Nudo",
    cat: "bikinis",
    name: "Nudo",
    img: ["images/nudo1.jpeg", "images/nudo2.jpeg"],
    desc: "...",
    tipo: "var",
    px: 19500,
    var: [
      { id: "nd95105b", l: "T.95 al 105 · Blanco", s: 1 },
      { id: "nd105115b", l: "T.105/115 · Blanco", s: 1 }
    ]
  },
  {
    id: "santorini",
    sku: "Santorini",
    cat: "bikinis",
    name: "Santorini",
    img: ["images/santorini1.jpeg", "images/santorini2.jpeg"],
    desc: "...",
    tipo: "var",
    px: 19000,
    var: [
      { id: "snt115b", l: "T.115 · Blanco", s: 1 },
      { id: "snt115az", l: "T.115 · Azul", s: 1 }
    ]
  },
  {
    id: "enteriza-malibu",
    sku: "Enteriza Malibu",
    cat: "bikinis",
    name: "Enteriza Malibu",
    img: ["images/enterizamalibu1.jpeg", "images/enterizamalibu2.jpeg"],
    desc: "...",
    tipo: "var",
    px: 25000,
    var: [
      { id: "embm_nb", l: "Talle M · Negro b/blanco", s: 1 }
    ]
  },
 // --- Sin Stock ---
  // (Nuevos sin stock de las planillas actualizadas)
  {
    id: "less-regulable-clasicas-art30",
    sku: "Less Regulables Algodon Clasica",
    cat: "bombachas",
    subcat: "regulable",
    name: "Less Regulables Algodón Clásica",
    img: ["images/regulableclasica1.jpeg", "images/regulableclasica2.jpeg"],
    tipo: "multi",
    talle: "Único",
    precios: [
      { qty: 1, px: 3000 },
      { qty: 2, px: 5500 },
      { qty: 3, px: 7000 }
    ],
    colores: [
      { c: "Blanca", s: 0 }
    ]
  },
  {
    id: "less-de-algodon-elastico-ancho",
    sku: "Less de Algodon Elastico Ancho",
    cat: "bombachas",
    subcat: "regulable",
    name: "Less de Algodón Elástico Ancho",
    img: ["images/less-de-algodon-elastico-ancho1.jpeg", "images/less-de-algodon-elastico-ancho2.jpeg", "images/less-de-algodon-elastico-ancho3.jpeg"],
    tipo: "multi",
    talle: "Único",
    precios: [
      { qty: 1, px: 3000 },
      { qty: 2, px: 5500 },
      { qty: 3, px: 7000 }
    ],
    colores: [
      { c: "Blanco", s: 0 }
    ]
  },
  {
    id: "less-tiras-brillosas",
    sku: "Less Tiras Brillosas",
    cat: "bombachas",
    subcat: "regulable",
    name: "Less Tiras Brillosas",
    img: ["images/less-tiras-brillosas1.jpeg", "images/less-tiras-brillosas2.jpeg", "images/less-tiras-brillosas3.jpeg"],
    tipo: "multi",
    talle: "Único",
    precios: [
      { qty: 1, px: 3500 },
      { qty: 2, px: 6000 }
    ],
    colores: [
      { c: "Blanco", s: 0 }
    ]
  },
  {
    id: "colaless-corte-v-morley",
    sku: "Colaless Corte V Morley",
    cat: "bombachas",
    subcat: "colaless",
    name: "Colaless Corte V Morley",
    img: ["images/colaless-corte-v-morley1.jpeg", "images/colaless-corte-v-morley2.jpeg"], // Ajustar nombres de fotos si tenés
    tipo: "multi",
    talle: "Único",
    precios: [
      { qty: 1, px: 4000 },
      { qty: 2, px: 7500 },
      { qty: 3, px: 10000 }
    ],
    colores: [
      { c: "Rosa", s: 0 }
    ]
  },
  {
    id: "colaless-de-algodon-con-puntos-l",
    sku: "Colaless de Algodon con Puntos L",
    cat: "bombachas",
    subcat: "colaless",
    name: "Colaless de Algodón con Puntos L",
    img: ["images/colalesspuntos1.jpeg", "images/colalesspuntos2.jpeg"],
    tipo: "multi",
    talle: "L",
    precios: [
      { qty: 1, px: 3000 },
      { qty: 2, px: 5500 },
      { qty: 3, px: 7000 }
    ],
    colores: [
      { c: "Blanca", s: 0 }
    ]
  },
  {
    id: "lessfrufru",
    sku: "Colaless Fru Fru",
    cat: "bombachas",
    subcat: "colaless",
    name: "Colaless Fru Fru",
    img: ["images/frufruestampada1.jpeg", "images/frufruestampada2.jpeg", "images/frufruestampada3.jpeg"],
    desc: "Tela sintética y brillosa. Talle 34-42",
    tipo: "multi",
    talle: "Único",
    precios: [
      { qty: 1, px: 3000 },
      { qty: 2, px: 5500 },
      { qty: 3, px: 7000 }
    ],
    colores: [
      { c: "Surtido", s: 0 }
    ]
  },

  // (Los que ya tenías sin stock en el archivo original)
  {
    id: "lessanchasmorley",
    sku: "Less anchas morley",
    cat: "bombachas",
    name: "Less Anchas de Morley",
    img: ["images/lessanchamorley1.jpeg", "images/lessanchamorley2.jpeg", "images/lessanchamorley3.jpeg", "images/lessanchamorley4.jpeg"],
    desc: "Tela de Morley y elastico ancho. Talle 36-44",
    tipo: "multi",
    talle: "Regular",
    precios: [{ qty: 1, px: 3000 }, { qty: 2, px: 5500 }, { qty: 3, px: 7000 }],
    colores: [
      { c: "Beige", s: 0 }
    ]
  },
  {
    id: "clavel",
    sku: "Clavel",
    cat: "conjuntos",
    name: "Clavel",
    img: ["images/clavel1.jpeg", "images/clavel2.jpeg", "images/clavel3.jpeg", "images/clavel4.jpeg"],
    desc: "...",
    tipo: "var",
    px: 11490,
    var: []
  },
  {
    id: "girasol",
    sku: "Girasol",
    cat: "conjuntos",
    name: "Girasol",
    img: ["images/girasol1.jpeg", "images/girasol2.jpeg", "images/girasol3.jpeg"],
    desc: "...",
    tipo: "var",
    px: 11990,
    var: [
      { id: "girasol85n", l: "T.85 • Negro", s: 0 }
    ]
  },
  {
    id: "calzastermicas",
    sku: "Calzas termicas",
    cat: "prendas",
    name: "Calzas Térmicas",
    img: ["images/termica1.jpeg", "images/termica2.jpeg", "images/termica3.jpeg"],
    desc: "...",
    tipo: "simple",
    px: 7490,
    s: 0
  },
  {
    id: "boxertommy",
    sku: "Boxer Tommy",
    cat: "boxers",
    name: "Bóxer Tommy",
    img: ["images/boxertommy.jpeg"],
    desc: "...",
    tipo: "var",
    px: 6990,
    var: []
  },
  {
    id: "vedetinasdealgodon",
    sku: "Vedetinas de Algodon",
    cat: "bombachas",
    subcat: "vedetina",
    name: "Vedetinas de Algodón",
    img: ["images/vedetinasalgodon1.jpeg", "images/vedetinasalgodon2.jpeg", "images/vedetinasalgodon3.jpeg", "images/vedetinasalgodon4.jpeg", "images/vedetinasalgodon5.jpeg", "images/vedetinasalgodon6.jpeg", "images/vedetinasalgodon7.jpeg"],
    desc: "Tela de algodón. Talles M y L.",
    tipo: "multi",
    talle: "Regular",
    precios: [
      { qty: 1, px: 3000 },
      { qty: 2, px: 5500 },
      { qty: 3, px: 7000 }
    ],
    colores: [
      { c: "Blanca", s: 0 }
    ]
  },
  {
    id: "vedetinas-morley-estampadas",
    sku: "Vedetinas Morley Estampadas",
    cat: "bombachas",
    subcat: "vedetina",
    name: "Vedetinas Morley Estampadas",
    img: ["images/vedetinasestampadasmorley1.jpeg", "images/vedetinasestampadasmorley2.jpeg", "images/vedetinasestampadasmorley3.jpeg", "images/vedetinasestampadasmorley4.jpeg"],
    tipo: "multi",
    talle: "Regular",
    precios: [
      { qty: 1, px: 3000 },
      { qty: 2, px: 5500 },
      { qty: 3, px: 7000 }
    ],
    colores: []
  },
  {
    id: "mimosa",
    sku: "Mimosa Beatriz",
    cat: "conjuntos",
    subcat: "armados",
    name: "Mimosa",
    img: ["images/mimosa1.jpeg", "images/mimosa2.jpeg"],
    desc: "...",
    tipo: "var",
    px: 12490,
    var: [
      { id: "mm95r", l: "T.95 · Rosa", s: 0 }
    ]
  },
  {
    id: "camelia",
    sku: "Camelia Theodora",
    cat: "conjuntos",
    subcat: "armados",
    name: "Camelia",
    img: ["images/camelia1.jpeg", "images/camelia2.jpeg", "images/camelia3.jpeg", "images/camelia4.jpeg"],
    desc: "...",
    tipo: "var",
    px: 12490,
    var: [
      { id: "cm95be", l: "T.95 · Beige", s: 0 }
    ]
  },
  {
    id: "mediascapibaraceleste",
    sku: "Medias Capibara Celeste",
    cat: "medias",
    name: "Medias Capibara Celeste",
    img: ["images/mediascapibara1.jpeg", "images/mediascapibara2.jpeg", "images/mediascapibara3.jpeg"],
    desc: "Medias estampadas diseño Capibara Celeste.",
    tipo: "simple",
    px: 3500,
    s: 0
  },
  {
    id: "colaless-de-algodon-con-puntos",
    sku: "Colaless con Puntos",
    cat: "bombachas",
    subcat: "colaless",
    name: "Colaless de algodon con Puntos",
    img: ["images/colalesspuntos1.jpeg", "images/colalesspuntos2.jpeg"],
    tipo: "multi",
    talle: "Regular",
    precios: [
      { qty: 1, px: 3000 },
      { qty: 2, px: 5500 },
      { qty: 3, px: 7000 }
    ],
    colores: [
      { c: "Blanca", s: 0 }
    ]
  },
 // --- Sin Stock ---
  // (Nuevos sin stock de las planillas actualizadas)
  {
    id: "less-regulable-clasicas-art30",
    sku: "Less Regulables Algodon Clasica",
    cat: "bombachas",
    subcat: "regulable",
    name: "Less Regulables Algodón Clásica",
    img: ["images/regulableclasica1.jpeg", "images/regulableclasica2.jpeg"],
    tipo: "multi",
    talle: "Único",
    precios: [
      { qty: 1, px: 3000 },
      { qty: 2, px: 5500 },
      { qty: 3, px: 7000 }
    ],
    colores: [
      { c: "Blanca", s: 0 }
    ]
  },
  {
    id: "less-de-algodon-elastico-ancho",
    sku: "Less de Algodon Elastico Ancho",
    cat: "bombachas",
    subcat: "regulable",
    name: "Less de Algodón Elástico Ancho",
    img: ["images/less-de-algodon-elastico-ancho1.jpeg", "images/less-de-algodon-elastico-ancho2.jpeg", "images/less-de-algodon-elastico-ancho3.jpeg"],
    tipo: "multi",
    talle: "Único",
    precios: [
      { qty: 1, px: 3000 },
      { qty: 2, px: 5500 },
      { qty: 3, px: 7000 }
    ],
    colores: [
      { c: "Blanco", s: 0 }
    ]
  },
  {
    id: "less-tiras-brillosas",
    sku: "Less Tiras Brillosas",
    cat: "bombachas",
    subcat: "regulable",
    name: "Less Tiras Brillosas",
    img: ["images/less-tiras-brillosas1.jpeg", "images/less-tiras-brillosas2.jpeg", "images/less-tiras-brillosas3.jpeg"],
    tipo: "multi",
    talle: "Único",
    precios: [
      { qty: 1, px: 3500 },
      { qty: 2, px: 6000 }
    ],
    colores: [
      { c: "Blanco", s: 0 }
    ]
  },
  {
    id: "colaless-corte-v-morley",
    sku: "Colaless Corte V Morley",
    cat: "bombachas",
    subcat: "colaless",
    name: "Colaless Corte V Morley",
    img: ["images/colaless-corte-v-morley1.jpeg", "images/colaless-corte-v-morley2.jpeg"], // Ajustar nombres de fotos si tenés
    tipo: "multi",
    talle: "Único",
    precios: [
      { qty: 1, px: 4000 },
      { qty: 2, px: 7500 },
      { qty: 3, px: 10000 }
    ],
    colores: [
      { c: "Rosa", s: 0 }
    ]
  },
  {
    id: "colaless-de-algodon-con-puntos-l",
    sku: "Colaless de Algodon con Puntos L",
    cat: "bombachas",
    subcat: "colaless",
    name: "Colaless de Algodón con Puntos L",
    img: ["images/colalesspuntos1.jpeg", "images/colalesspuntos2.jpeg"],
    tipo: "multi",
    talle: "L",
    precios: [
      { qty: 1, px: 3000 },
      { qty: 2, px: 5500 },
      { qty: 3, px: 7000 }
    ],
    colores: [
      { c: "Blanca", s: 0 }
    ]
  },
  {
    id: "lessfrufru",
    sku: "Colaless Fru Fru",
    cat: "bombachas",
    subcat: "colaless",
    name: "Colaless Fru Fru",
    img: ["images/frufruestampada1.jpeg", "images/frufruestampada2.jpeg", "images/frufruestampada3.jpeg"],
    desc: "Tela sintética y brillosa. Talle 34-42",
    tipo: "multi",
    talle: "Único",
    precios: [
      { qty: 1, px: 3000 },
      { qty: 2, px: 5500 },
      { qty: 3, px: 7000 }
    ],
    colores: [
      { c: "Surtido", s: 0 }
    ]
  },

  // (Los que ya tenías sin stock en el archivo original)
  {
    id: "lessanchasmorley",
    sku: "Less anchas morley",
    cat: "bombachas",
    name: "Less Anchas de Morley",
    img: ["images/lessanchamorley1.jpeg", "images/lessanchamorley2.jpeg", "images/lessanchamorley3.jpeg", "images/lessanchamorley4.jpeg"],
    desc: "Tela de Morley y elastico ancho. Talle 36-44",
    tipo: "multi",
    talle: "Regular",
    precios: [{ qty: 1, px: 3000 }, { qty: 2, px: 5500 }, { qty: 3, px: 7000 }],
    colores: [
      { c: "Beige", s: 0 }
    ]
  },
  {
    id: "clavel",
    sku: "Clavel",
    cat: "conjuntos",
    name: "Clavel",
    img: ["images/clavel1.jpeg", "images/clavel2.jpeg", "images/clavel3.jpeg", "images/clavel4.jpeg"],
    desc: "...",
    tipo: "var",
    px: 11490,
    var: []
  },
  {
    id: "girasol",
    sku: "Girasol",
    cat: "conjuntos",
    name: "Girasol",
    img: ["images/girasol1.jpeg", "images/girasol2.jpeg", "images/girasol3.jpeg"],
    desc: "...",
    tipo: "var",
    px: 11990,
    var: [
      { id: "girasol85n", l: "T.85 • Negro", s: 0 }
    ]
  },
  {
    id: "calzastermicas",
    sku: "Calzas termicas",
    cat: "prendas",
    name: "Calzas Térmicas",
    img: ["images/termica1.jpeg", "images/termica2.jpeg", "images/termica3.jpeg"],
    desc: "...",
    tipo: "simple",
    px: 7490,
    s: 0
  },
  {
    id: "boxertommy",
    sku: "Boxer Tommy",
    cat: "boxers",
    name: "Bóxer Tommy",
    img: ["images/boxertommy.jpeg"],
    desc: "...",
    tipo: "var",
    px: 6990,
    var: []
  },
  {
    id: "vedetinasdealgodon",
    sku: "Vedetinas de Algodon",
    cat: "bombachas",
    subcat: "vedetina",
    name: "Vedetinas de Algodón",
    img: ["images/vedetinasalgodon1.jpeg", "images/vedetinasalgodon2.jpeg", "images/vedetinasalgodon3.jpeg", "images/vedetinasalgodon4.jpeg", "images/vedetinasalgodon5.jpeg", "images/vedetinasalgodon6.jpeg", "images/vedetinasalgodon7.jpeg"],
    desc: "Tela de algodón. Talles M y L.",
    tipo: "multi",
    talle: "Regular",
    precios: [
      { qty: 1, px: 3000 },
      { qty: 2, px: 5500 },
      { qty: 3, px: 7000 }
    ],
    colores: [
      { c: "Blanca", s: 0 }
    ]
  },
  {
    id: "vedetinas-morley-estampadas",
    sku: "Vedetinas Morley Estampadas",
    cat: "bombachas",
    subcat: "vedetina",
    name: "Vedetinas Morley Estampadas",
    img: ["images/vedetinasestampadasmorley1.jpeg", "images/vedetinasestampadasmorley2.jpeg", "images/vedetinasestampadasmorley3.jpeg", "images/vedetinasestampadasmorley4.jpeg"],
    tipo: "multi",
    talle: "Regular",
    precios: [
      { qty: 1, px: 3000 },
      { qty: 2, px: 5500 },
      { qty: 3, px: 7000 }
    ],
    colores: []
  },
  {
    id: "mimosa",
    sku: "Mimosa Beatriz",
    cat: "conjuntos",
    subcat: "armados",
    name: "Mimosa",
    img: ["images/mimosa1.jpeg", "images/mimosa2.jpeg"],
    desc: "...",
    tipo: "var",
    px: 12490,
    var: [
      { id: "mm95r", l: "T.95 · Rosa", s: 0 }
    ]
  },
  {
    id: "camelia",
    sku: "Camelia Theodora",
    cat: "conjuntos",
    subcat: "armados",
    name: "Camelia",
    img: ["images/camelia1.jpeg", "images/camelia2.jpeg", "images/camelia3.jpeg", "images/camelia4.jpeg"],
    desc: "...",
    tipo: "var",
    px: 12490,
    var: [
      { id: "cm95be", l: "T.95 · Beige", s: 0 }
    ]
  },
  {
    id: "mediascapibaraceleste",
    sku: "Medias Capibara Celeste",
    cat: "medias",
    name: "Medias Capibara Celeste",
    img: ["images/mediascapibara1.jpeg", "images/mediascapibara2.jpeg", "images/mediascapibara3.jpeg"],
    desc: "Medias estampadas diseño Capibara Celeste.",
    tipo: "simple",
    px: 3500,
    s: 0
  },
  {
    id: "colaless-de-algodon-con-puntos",
    sku: "Colaless con Puntos",
    cat: "bombachas",
    subcat: "colaless",
    name: "Colaless de algodon con Puntos",
    img: ["images/colalesspuntos1.jpeg", "images/colalesspuntos2.jpeg"],
    tipo: "multi",
    talle: "Regular",
    precios: [
      { qty: 1, px: 3000 },
      { qty: 2, px: 5500 },
      { qty: 3, px: 7000 }
    ],
    colores: [
      { c: "Blanca", s: 0 }
    ]
  },
  {
    id: "jacinto",
    sku: "Jacinto Ximena",
    cat: "conjuntos",
    subcat: "triangulo-soft",
    name: "Jacinto",
    img: ["images/jacinto1.jpeg", "images/jacinto2.jpeg", "images/jacinto3.jpeg"],
    desc: "...",
    tipo: "var",
    px: 10990,
    var: [
      { id: "jc90b", l: "T.90 · Blanco", s: 0 }
    ]
  }
