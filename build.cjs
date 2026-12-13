// Rebuild the three WebGL scenes after editing their source.
require('esbuild').buildSync({
  entryPoints: ['js/campsite.js','js/vault.js','js/achievements.js'],
  bundle: true, minify: true, legalComments: 'inline',
  outdir: 'js', entryNames: '[name].bundle'
});
