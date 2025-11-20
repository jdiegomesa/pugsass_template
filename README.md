# Proyecto de Maquetación PUG + SASS

Proyecto de maquetación frontend utilizando PUG como motor de plantillas y SASS como preprocesador CSS, con servidor de desarrollo y hot reloading.

## Requisitos

- Node.js (v16 o superior)
- npm

## Instalación

```bash
npm install
```

## Comandos

### Desarrollo

```bash
npm run dev
```

Inicia el servidor de desarrollo en `http://localhost:3000` con:
- Compilación automática de PUG y SASS
- Hot reloading (recarga automática al guardar cambios)
- Sourcemaps para debugging

### Producción

```bash
npm run build
```

Genera los archivos optimizados en la carpeta `dist/`:
- HTML minificado
- CSS minificado con autoprefixer
- Sin sourcemaps

### Limpiar

```bash
npm run clean
```

Elimina la carpeta `dist/`.

## Estructura del proyecto

```
src/
├── pug/
│   ├── layouts/        # Plantillas base
│   ├── partials/       # Componentes reutilizables (header, footer)
│   └── pages/          # Páginas del sitio (se compilan a HTML)
├── sass/
│   ├── abstracts/      # Variables y mixins
│   ├── base/           # Reset y tipografía
│   ├── components/     # Botones, formularios, etc.
│   ├── layouts/        # Header, footer, grid
│   ├── pages/          # Estilos específicos por página
│   └── main.scss       # Archivo principal (importa todo)
└── assets/
    ├── images/         # Imágenes
    ├── fonts/          # Fuentes personalizadas
    └── js/             # JavaScript
```

## Uso

### Crear nueva página

1. Crear archivo en `src/pug/pages/mi-pagina.pug`:

```pug
extends ../layouts/base.pug

block content
  section.mi-seccion
    h1 Mi Nueva Página
    p Contenido de la página
```

2. Crear estilos en `src/sass/pages/_mi-pagina.scss`

3. Importar en `src/sass/main.scss`:

```scss
@import 'pages/mi-pagina';
```

### Crear nuevo componente

1. Crear partial en `src/pug/partials/mi-componente.pug`

2. Incluirlo donde se necesite:

```pug
include ../partials/mi-componente.pug
```

3. Crear estilos en `src/sass/components/_mi-componente.scss`

4. Importar en `src/sass/main.scss`

## Características

- **PUG**: Layouts, partials, includes, mixins
- **SASS**: Variables, mixins, arquitectura modular
- **Autoprefixer**: Añade prefijos CSS automáticamente
- **Browser-sync**: Sincronización entre navegadores
- **Sourcemaps**: Debug fácil en desarrollo

## Salida

Los archivos compilados se generan en `dist/`:

```
dist/
├── index.html
├── css/
│   └── main.css
├── js/
│   └── main.js
├── images/
└── fonts/
```
