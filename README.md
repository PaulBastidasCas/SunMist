# SunMist · Prototipo de tienda web

Prototipo de tienda en línea para **SunMist Outdoor** (Quito, Ecuador): catálogo con tallas y fichas técnicas, kits por actividad, carrito agrupado por kit, pedido con envío a todo el país, seguimiento del envío y Club Cumbre (puntos).

## Ejecutar en local

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # genera /dist
npm run preview    # sirve /dist
```

Requiere Node 18 o superior.

## Publicar en Vercel

1. Sube esta carpeta a un repositorio de GitHub.
2. En vercel.com → **Add New → Project** → importa el repositorio.
3. Vercel detecta **Vite** automáticamente (build `npm run build`, salida `dist`). Pulsa **Deploy**.

Alternativa por terminal: `npm i -g vercel && vercel --prod`.

`vercel.json` redirige todas las rutas a `index.html`, así que los enlaces directos (por ejemplo `/kits/trekking`) funcionan al recargar.

## Estructura

```
src/
  data/products.js     catálogo, categorías, guías de tallas
  data/kits.js         kits por actividad y escalas de descuento
  data/store.js        negocio, envíos por provincia, niveles y canjes, pedidos demo
  context/StoreContext.jsx  carrito, pedidos, puntos (persistencia en localStorage)
  components/          cabecera, carrito, ilustraciones, tarjetas, selectores
  pages/               Inicio, Catálogo, Producto, Kits, Checkout, Seguimiento, Club, Envíos
  styles.css           sistema visual completo (variables CSS)
public/                logo y favicon
```

## Personalizar

- **Productos y precios:** `src/data/products.js`. Para fotos reales añade `images: ['/productos/archivo.jpg']` al producto y coloca la imagen en `public/productos/`.
- **Costos de envío:** `PROVINCES` en `src/data/store.js`.
- **Número de WhatsApp:** `BUSINESS.whatsapp` en `src/data/store.js`.
- **Colores y tipografía:** variables al inicio de `src/styles.css`.

## Datos de prueba

- Códigos de seguimiento: `SM-24817` (en tránsito), `SM-24790` (entregado), `SM-24833` (pago verificado).
- La cuenta demo empieza con 320 puntos. El botón **Reiniciar demostración** (pie de página) vuelve al estado inicial.

> Prototipo: no procesa pagos reales; precios y existencias son referenciales.
