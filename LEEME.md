# FrozenCor · página web

Congelados en Córdoba Capital: pizzas, empanadas, tartas, bastoncitos de pollo y croquetas de muzzarella. Pedidos por WhatsApp.

Es una página estática (HTML, CSS y JavaScript), sin servidor ni base de datos. Para verla en la compu, abrí `index.html` con doble clic.

## Qué archivo tocar

| Quiero cambiar... | Archivo |
|---|---|
| WhatsApp, Instagram, días de pedido, envíos y zonas | `js/config.js` |
| Productos y fotos del catálogo | `js/productos.js` y `img/prod/` |
| Textos de la página | `index.html` |
| Colores y estilos | `css/styles.css` |

## Publicar

- **GitHub Pages:** en el repositorio, *Settings → Pages → Deploy from a branch → main / (root)*.
- **Netlify:** *Add new site → Import from GitHub* y elegir este repositorio (sin comando de build, carpeta de publicación `/`).

Con dominio propio: reemplazá `https://www.frozencor.com.ar` en `index.html` (2 lugares) por tu dirección real.

El mapa usa [Leaflet](https://leafletjs.com) (en `vendor/`) y calles de © OpenStreetMap.
