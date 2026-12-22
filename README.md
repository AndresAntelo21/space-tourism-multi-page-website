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
