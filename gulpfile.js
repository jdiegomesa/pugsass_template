const gulp = require('gulp');
const pug = require('gulp-pug');
const sass = require('gulp-sass')(require('sass'));
const autoprefixer = require('gulp-autoprefixer').default;
const cleanCSS = require('gulp-clean-css');
const sourcemaps = require('gulp-sourcemaps');
const plumber = require('gulp-plumber');
const rename = require('gulp-rename');
const gulpIf = require('gulp-if');
const browserSync = require('browser-sync').create();
const { deleteAsync } = require('del');

// Rutas
const paths = {
  pug: {
    src: 'src/pug/pages/**/*.pug',
    watch: 'src/pug/**/*.pug',
    dest: 'dist'
  },
  sass: {
    src: 'src/sass/main.scss',
    watch: 'src/sass/**/*.scss',
    dest: 'dist/css'
  },
  assets: {
    images: {
      src: 'src/assets/images/**/*',
      dest: 'dist/images'
    },
    fonts: {
      src: 'src/assets/fonts/**/*',
      dest: 'dist/fonts'
    },
    js: {
      src: 'src/assets/js/**/*.js',
      dest: 'dist/js'
    }
  }
};

// Variable para modo producción
let isProduction = false;

// Limpiar carpeta dist
function clean() {
  return deleteAsync(['dist']);
}

// Compilar PUG
function compilePug() {
  return gulp.src(paths.pug.src)
    .pipe(plumber())
    .pipe(pug({
      pretty: !isProduction,
      basedir: 'src/pug'
    }))
    .pipe(gulp.dest(paths.pug.dest))
    .pipe(browserSync.stream());
}

// Compilar SASS
function compileSass() {
  return gulp.src(paths.sass.src)
    .pipe(plumber())
    .pipe(gulpIf(!isProduction, sourcemaps.init()))
    .pipe(sass({
      outputStyle: isProduction ? 'compressed' : 'expanded'
    }).on('error', sass.logError))
    .pipe(autoprefixer())
    .pipe(gulpIf(isProduction, cleanCSS()))
    .pipe(gulpIf(!isProduction, sourcemaps.write('.')))
    .pipe(gulp.dest(paths.sass.dest))
    .pipe(browserSync.stream());
}

// Copiar imágenes
function copyImages() {
  return gulp.src(paths.assets.images.src, { encoding: false })
    .pipe(gulp.dest(paths.assets.images.dest));
}

// Copiar fuentes
function copyFonts() {
  return gulp.src(paths.assets.fonts.src, { encoding: false })
    .pipe(gulp.dest(paths.assets.fonts.dest));
}

// Copiar JavaScript
function copyJs() {
  return gulp.src(paths.assets.js.src)
    .pipe(gulp.dest(paths.assets.js.dest))
    .pipe(browserSync.stream());
}

// Servidor de desarrollo con hot reload
function serve() {
  browserSync.init({
    server: {
      baseDir: 'dist'
    },
    port: 3000,
    open: true,
    notify: false
  });

  // Watchers
  gulp.watch(paths.pug.watch, compilePug);
  gulp.watch(paths.sass.watch, compileSass);
  gulp.watch(paths.assets.images.src, copyImages);
  gulp.watch(paths.assets.fonts.src, copyFonts);
  gulp.watch(paths.assets.js.src, copyJs);
}

// Establecer modo producción
function setProduction(done) {
  isProduction = true;
  done();
}

// Tareas
const assets = gulp.parallel(copyImages, copyFonts, copyJs);
const compile = gulp.parallel(compilePug, compileSass);

// Desarrollo
const dev = gulp.series(clean, assets, compile, serve);

// Producción
const build = gulp.series(setProduction, clean, assets, compile);

// Exportar tareas
exports.clean = clean;
exports.dev = dev;
exports.build = build;
exports.default = dev;
