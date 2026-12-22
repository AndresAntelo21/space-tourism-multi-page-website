# Space Tourism

Solución al reto de Frontend Mentor. Explora cuatro destinos, conoce a la tripulación y descubre la tecnología de lanzamiento. Cada selección tiene una URL que puedes guardar o compartir.

[Ver el sitio en vivo](https://space-tourism-multi-page-website-bay-ten.vercel.app/) · [Consultar el reto en Frontend Mentor](https://www.frontendmentor.io/challenges/space-tourism-multipage-website-gRWj1URZ3)

![Página de inicio en escritorio con la Tierra vista desde el espacio y el enlace Explore](docs/home.jpg)

## Tecnologías utilizadas (Built with)

- **React y TypeScript** para los componentes y los distintos tipos de contenido.
- **React Router** para las rutas y el historial de navegación.
- **CSS con media queries** para adaptar la distribución a móvil, tableta y escritorio.
- **Motion** para las transiciones de imágenes y texto, respetando la preferencia de movimiento reducido.
- **Vite** para el servidor de desarrollo y la compilación de producción.

## Cómo probar el proyecto

Con Node.js y npm instalados, ejecuta desde la raíz del repositorio:

```sh
npm ci
npm run dev
```

Abre la dirección local que muestra Vite. Usa `npm run lint` para revisar el código y `npm run build` para comprobar los tipos y generar la carpeta `dist`. Después puedes ejecutar `npm run preview` para probar esa compilación.

## Rutas y contenido

La página de inicio está en `/`. Las tres secciones abren su primer elemento por defecto y admiten enlaces directos.

| Sección | Ejemplo de selección |
| --- | --- |
| `/destination` | [Marte](https://space-tourism-multi-page-website-bay-ten.vercel.app/destination/mars) |
| `/crew` | [Victor Glover](https://space-tourism-multi-page-website-bay-ten.vercel.app/crew/victor-glover) |
| `/technology` | [Cápsula espacial](https://space-tourism-multi-page-website-bay-ten.vercel.app/technology/space-capsule) |

Los textos y las referencias a las imágenes están en [src/data.json](src/data.json). Los recursos gráficos se encuentran en [public/assets](public/assets). Frontend Mentor proporcionó el diseño y los recursos del reto.

## Lo que aprendí (What I learned)

Al construir el selector de destinos aprendí a usar la URL como fuente de la selección. Por ejemplo, al abrir `/destination/mars`, el componente busca en los datos el nombre que corresponde a `mars`. Así puedo recargar la página, compartir el enlace o volver atrás sin mantener otra copia de la selección en el estado de React.

También aprendí a controlar qué partes de la pantalla se animan. Al cambiar de tripulante, React conserva los controles y vuelve a crear la imagen y el artículo mediante sus claves. Así Motion puede animar el contenido nuevo sin repetir la transición de toda la página.

## Retos y soluciones

- **Imágenes en distintas pantallas.** En Tecnología, la fotografía horizontal funciona sobre el texto en móvil, pero ocupa demasiado ancho junto a él en escritorio. Usé `<picture>` para elegir la variante vertical a partir de 1024 px y mantener una sola descripción alternativa.
- **Enlaces directos en producción.** Al abrir una ruta compartida, el navegador pide esa ruta al servidor antes de que se ejecute React. Configuré [vercel.json](vercel.json) para servir `index.html` y dejar que la aplicación resuelva la selección o muestre la página 404.
- **Navegación con teclado.** El reporte de Frontend Mentor señaló que se podía llegar al contenido detrás del menú móvil. Al abrirlo, ahora muevo el foco al primer enlace y marco el contenido de fondo como `inert`. Al pulsar Escape, el foco vuelve al botón que abrió el menú.

## Próximos pasos (Continued development)

Quiero automatizar dos recorridos como pruebas de regresión en el repositorio:

1. Abrir el menú móvil, recorrerlo con Tab y Mayús+Tab y comprobar que Escape devuelve el foco al botón.
2. Abrir Marte desde su URL, seleccionar otro destino y volver atrás. Comprobar que el encabezado, la imagen y el enlace marcado con `aria-current` vuelven a corresponder a Marte.
