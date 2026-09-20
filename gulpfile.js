const gulp = require('gulp');
const fileInclude = require('gulp-file-include');
const sass = require('gulp-sass')(require('sass'));
const cssnano = require('gulp-cssnano');
const uglify = require('gulp-uglify');
const browserSync = require('browser-sync').create();

function html() {
    return gulp.src('src/app/*.html')
        .pipe(fileInclude({
            prefix: '@@',
            basepath: '@file'
        }))
        .pipe(gulp.dest('dist'))
        .pipe(browserSync.stream());
}

function styles() {
    return gulp.src('src/app/scss/**/*.scss')
        .pipe(sass().on('error', sass.logError))
        .pipe(cssnano())
        .pipe(gulp.dest('dist/css'))
        .pipe(browserSync.stream());
}

function scripts() {
    return gulp.src('src/app/js/**/*.js')
        .pipe(uglify())
        .pipe(gulp.dest('dist/js'))
        .pipe(browserSync.stream());
}

async function images() {
    const imagemin = (await import('gulp-imagemin')).default;
    return gulp.src('src/app/imgs/**/*')
        .pipe(imagemin())
        .pipe(gulp.dest('dist/imgs'))
        .pipe(browserSync.stream());
}

function watch() {
    browserSync.init({
        server: {
            baseDir: 'dist'
        }
    });
    gulp.watch('src/*.html', html);
    gulp.watch('src/app/scss/**/*.scss', styles);
    gulp.watch('src/app/js/**/*.js', scripts);
    gulp.watch('src/app/imgs/**/*', images);
}

exports.html = html;
exports.styles = styles;
exports.scripts = scripts;
exports.images = images;
exports.watch = watch;

exports.default = gulp.series(
    gulp.parallel(html, styles, scripts, images),
    watch
);