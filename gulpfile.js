const gulp = require('gulp');
const sass = require('gulp-sass');
const cleanCSS = require('gulp-clean-css');
const rename = require('gulp-rename');

// Tarea para compilar SCSS
gulp.task('scss', () => {
  return gulp.src('scss/styles.scss')
    .pipe(sass().on('error', sass.logError))
    .pipe(gulp.dest('css'))
    .pipe(cleanCSS())
    .pipe(rename({ suffix: '.min' }))
    .pipe(gulp.dest('distri/css'));
});

// Tarea por defecto (watch)
gulp.task('default', () => {
  gulp.watch('scss/**/*.scss', gulp.series('scss'));
});

// Tarea build (preparar para producción)
gulp.task('build', gulp.series('scss', (done) => {
  console.log('✅ Proyecto compilado para producción en /distri');
  done();
}));
