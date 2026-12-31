const { buildSync } = require('esbuild');

buildSync({
  entryPoints: ['web-release-source/account.js'],
  bundle: true,
  format: 'esm',
  minify: true,
  external: ['/assets/guide.js'],
  outfile: 'web-release/assets/vocabox-account.js',
});
