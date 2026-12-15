const fs = require('node:fs');
const path = require('node:path');
// Publish only browser assets. Keep the editor, secrets and server out of dist.
const root = path.join(__dirname, '..');
const files = ['index.html','assets/resume.pdf','assets/models/camp.js'];
for (const [dir, pattern] of Object.entries({
  'assets/images': /\.(png|svg)$/,
  'assets/fonts': /\.ttf$/,
  'css': /\.css$/,
  'data': /\.js$/,
  'js': /\.js$/
})) {
  for (const file of fs.readdirSync(path.join(root,dir))) {
    if (pattern.test(file)) files.push(dir+'/'+file);
  }
}
for (const file of files) {
  const target = path.join(root,'dist',file);
  fs.mkdirSync(path.dirname(target),{recursive:true});
  fs.copyFileSync(path.join(root,file),target);
}
console.log('Packaged',files.length,'static files');
