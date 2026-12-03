# Portafolio Personal — Derek Morales

Portafolio estático publicado con GitHub Pages.

## Estructura

```
index.html         Inicio ("Click to open" muestra la presentación)
habilidades.html   Lista de habilidades
proyectos.html     Carrusel de proyectos (generado con JavaScript)
contacto.html      Formulario de contacto + redes
404.html           Página de error; redirige los enlaces antiguos a las páginas nuevas
css/styles.css     Todos los estilos (un solo archivo)
js/main.js         Todo el comportamiento (un solo archivo)
img/bg/            Fondos en WebP (versión normal y -sm para móviles)
img/ui/            Títulos, iconos, planetas y flechas
```

## Cómo editar

Todo lo que cambia seguido está al inicio de `js/main.js`:

- **`CONFIG.email`**: tu correo. Mientras esté vacío, la página de contacto muestra solo tus redes.
- **`CONFIG.socials`**: enlaces de GitHub, Instagram, LinkedIn y Behance (aparecen en todas las páginas).
- **`PROJECTS`**: para agregar un proyecto, copia un bloque `{ ... }` y cambia sus datos.
  `demo` es opcional y agrega un botón "Ver demo".

Las habilidades están en `habilidades.html`, dentro de `<ul class="skills">`.

## Atajos

- `Enter`: abre el panel "Click to open".
- `Esc`: lo cierra.
- `←` / `→`: cambian de proyecto. En celular también se puede deslizar el dedo.
- Cada proyecto tiene su propio enlace, por ejemplo `proyectos.html#lista-de-compras`.
