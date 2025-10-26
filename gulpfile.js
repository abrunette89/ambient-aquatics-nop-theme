const gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const postcss = require('gulp-postcss');
const autoprefixer = require('autoprefixer');
const cssnano = require('cssnano');
const tailwindcss = require('tailwindcss');
const rename = require('gulp-rename');
const uglify = require('gulp-uglify');
const concat = require('gulp-concat');
const { deleteAsync } = require('del');
const sourcemaps = require('gulp-sourcemaps');
const browserSync = require('browser-sync').create();
const replace = require('gulp-replace');
const fs = require('fs');
const path = require('path');

// Modern Sass configuration with deprecation warnings suppressed
const sassOptions = {
  silenceDeprecations: ['legacy-js-api', 'import'],
  api: 'modern'
};

// PostCSS plugin sets for dev and deploy
const postcssPluginsDev = [
  tailwindcss(),
  autoprefixer()
];

const postcssPluginsProd = [
  tailwindcss(),
  autoprefixer(),
  cssnano()
];

// Theme Configuration - Edit these variables for your project
const themeConfig = {
  // Source theme name (current directory name - where you develop)
  sourceName: 'BlankCustom',
  
  // Compiled theme name (what the deployed theme will be called in nopCommerce)
  compiledName: 'AmbientAquatics',
  
  // Theme display information
  displayName: 'Ambient Aquatics',
  description: 'Custom theme for Ambient Aquatics store with aquatic design elements',
  
  // Deploy directly to nopCommerce themes folder (true) or compile locally (false)
  deployToNopCommerce: true, // Always deploy to nopCommerce by default
  
  // Path to nopCommerce themes folder (current directory is already in themes folder)
  nopCommerceThemesPath: '..'
};

// Determine output paths based on deployment target
const getOutputPaths = () => {
  let basePath;
  
  if (themeConfig.deployToNopCommerce) {
    basePath = themeConfig.nopCommerceThemesPath;
  } else {
    basePath = '..'; // Same themes directory
  }
  
  const themePath = path.join(basePath, themeConfig.compiledName);
  
  return {
    scss: {
      src: 'src/scss/**/*.scss',
      dest: path.join(themePath, 'Content/css/')
    },
    js: {
      src: 'src/js/**/*.js',
      dest: path.join(themePath, 'Content/js/')
    },
    images: {
      src: 'src/images/**/*',
      dest: path.join(themePath, 'Content/images/')
    },
    fonts: {
      src: 'src/fonts/**/*',
      dest: path.join(themePath, 'Content/fonts/')
    },
    views: {
      src: 'Views/**/*',
      dest: path.join(themePath, 'Views/')
    },
    theme: {
      dest: themePath
    }
  };
};

// Paths for development (local build in current directory)
const devPaths = {
  scss: {
    src: 'src/scss/**/*.scss',
    dest: 'Content/css/'
  },
  js: {
    src: 'src/js/**/*.js',
    dest: 'Content/js/'
  },
  images: {
    src: 'src/images/**/*',
    dest: 'Content/images/'
  },
  fonts: {
    src: 'src/fonts/**/*',
    dest: 'Content/fonts/'
  }
};

// Clean task for development
function cleanDev() {
  return deleteAsync(['Content/css/*', 'Content/js/*', 'Content/fonts/*']);
}

// Clean task for deployment
function cleanDeploy() {
  const paths = getOutputPaths();
  return deleteAsync([
    path.join(paths.theme.dest, 'Content/css/*'),
    path.join(paths.theme.dest, 'Content/js/*'),
    path.join(paths.theme.dest, 'Content/fonts/*')
  ], { force: true });
}

// SCSS compilation for development
function stylesDev() {
  return gulp.src(devPaths.scss.src)
    .pipe(sourcemaps.init())
    .pipe(sass(sassOptions).on('error', sass.logError))
    .pipe(postcss(postcssPluginsDev))
    .pipe(rename({ suffix: '.min' }))
    .pipe(sourcemaps.write('.'))
    .pipe(gulp.dest(devPaths.scss.dest))
    .pipe(browserSync.stream());
}

// SCSS compilation for deployment
function stylesDeploy() {
  const paths = getOutputPaths();
  
  return gulp.src(devPaths.scss.src)
    .pipe(sourcemaps.init())
    .pipe(sass(sassOptions).on('error', sass.logError))
    .pipe(postcss(postcssPluginsProd))
    .pipe(rename({ suffix: '.min' }))
    .pipe(sourcemaps.write('.'))
    .pipe(gulp.dest(paths.scss.dest));
}

// JavaScript compilation for development
function scriptsDev() {
  return gulp.src(devPaths.js.src)
    .pipe(sourcemaps.init())
    .pipe(concat('main.js'))
    .pipe(gulp.dest(devPaths.js.dest))
    .pipe(uglify())
    .pipe(rename({ suffix: '.min' }))
    .pipe(sourcemaps.write('.'))
    .pipe(gulp.dest(devPaths.js.dest))
    .pipe(browserSync.stream());
}

// JavaScript compilation for deployment
function scriptsDeploy() {
  const paths = getOutputPaths();
  
  return gulp.src(devPaths.js.src)
    .pipe(sourcemaps.init())
    .pipe(concat('main.js'))
    .pipe(gulp.dest(paths.js.dest))
    .pipe(uglify())
    .pipe(rename({ suffix: '.min' }))
    .pipe(sourcemaps.write('.'))
    .pipe(gulp.dest(paths.js.dest));
}

// Copy images and videos for development
function imagesDev() {
  return gulp.src(devPaths.images.src, { encoding: false })
    .pipe(gulp.dest(devPaths.images.dest));
}

// Copy fonts for development
function fontsDev() {
  return gulp.src(devPaths.fonts.src, { encoding: false })
    .pipe(gulp.dest(devPaths.fonts.dest));
}

// Copy images and videos for deployment
function imagesDeploy() {
  const paths = getOutputPaths();
  return gulp.src(devPaths.images.src, { encoding: false })
    .pipe(gulp.dest(paths.images.dest));
}

// Copy fonts for deployment
function fontsDeploy() {
  const paths = getOutputPaths();
  return gulp.src(devPaths.fonts.src, { encoding: false })
    .pipe(gulp.dest(paths.fonts.dest));
}

// Copy and modify theme configuration
function deployThemeConfig() {
  const paths = getOutputPaths();
  const previewImageUrl = `~/Themes/${themeConfig.compiledName}/preview.jpg`;
  
  return gulp.src('theme.json')
    .pipe(replace(/"SystemName":\s*"[^"]*"/, `"SystemName": "${themeConfig.compiledName}"`))
    .pipe(replace(/"FriendlyName":\s*"[^"]*"/, `"FriendlyName": "${themeConfig.displayName}"`))
    .pipe(replace(/"PreviewImageUrl":\s*"[^"]*"/, `"PreviewImageUrl": "${previewImageUrl}"`))
    .pipe(replace(/"PreviewText":\s*"[^"]*"/, `"PreviewText": "${themeConfig.description}"`))
    .pipe(gulp.dest(paths.theme.dest));
}

// Copy Views for deployment
function deployViews() {
  const paths = getOutputPaths();
  return gulp.src('Views/**/*')
    .pipe(gulp.dest(paths.views.dest));
}

// Copy additional files for deployment
function deployFiles() {
  const paths = getOutputPaths();
  return gulp.src(['README.md', 'preview.jpg'], { allowEmpty: true, encoding: false })
    .pipe(gulp.dest(paths.theme.dest));
}

// Watch files
function watchFiles() {
  // If deploying directly to nopCommerce, run the deploy-style tasks so output
  // is written into the compiled theme folder (e.g. ../AmbientAquatics/Content/...)
  if (themeConfig.deployToNopCommerce) {
    gulp.watch(devPaths.scss.src, stylesDeploy);
    gulp.watch(devPaths.js.src, scriptsDeploy);
    gulp.watch(devPaths.images.src, imagesDeploy);
    gulp.watch(devPaths.fonts.src, fontsDeploy);
  } else {
    gulp.watch(devPaths.scss.src, stylesDev);
    gulp.watch(devPaths.js.src, scriptsDev);
    gulp.watch(devPaths.images.src, imagesDev);
    gulp.watch(devPaths.fonts.src, fontsDev);
  }
}

// BrowserSync
function browserSyncTask() {
  browserSync.init({
    proxy: 'localhost:59580',
    port: 3000,
    open: false
  });
}

// Development tasks
const dev = gulp.series(cleanDev, gulp.parallel(stylesDev, scriptsDev, imagesDev, fontsDev), gulp.parallel(watchFiles, browserSyncTask));
const buildDev = gulp.series(cleanDev, gulp.parallel(stylesDev, scriptsDev, imagesDev, fontsDev));

// Choose an appropriate initial build for watch: if we're deploying to nopCommerce
// write initial files into the compiled theme folder so changes are visible in
// the deployed theme. Otherwise use the local dev build.
const buildForWatch = themeConfig.deployToNopCommerce
  ? gulp.parallel(stylesDeploy, scriptsDeploy, imagesDeploy, fontsDeploy)
  : gulp.parallel(stylesDev, scriptsDev, imagesDev, fontsDev);

const watchDev = gulp.series(buildForWatch, watchFiles);

// Deployment tasks
const deploy = gulp.series(
  cleanDeploy,
  gulp.parallel(stylesDeploy, scriptsDeploy, imagesDeploy, fontsDeploy),
  deployThemeConfig,
  deployViews,
  deployFiles
);

// Export tasks
exports.clean = cleanDev;
exports.styles = stylesDev;
exports.scripts = scriptsDev;
exports.images = imagesDev;
exports.fonts = fontsDev;
exports.watch = watchDev;
exports.dev = dev;
exports.build = buildDev;
exports.deploy = deploy;
exports['clean:deploy'] = cleanDeploy;
exports['build:deploy'] = deploy;

// Default task
exports.default = buildDev;