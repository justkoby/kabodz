import {build} from 'esbuild';
import fs from 'node:fs';
const result = await build({entryPoints:['src/main.jsx'],bundle:true,write:false,format:'iife',minify:true,define:{'process.env.NODE_ENV':'"production"'},outdir:'preview-bundle',loader:{'.css':'css'},external:['/fonts/*']});
let js=result.outputFiles.find(f=>f.path.endsWith('.js')).text;
let css=result.outputFiles.find(f=>f.path.endsWith('.css')).text;
const assets={};
const types={jpeg:'image/jpeg',jpg:'image/jpeg',webp:'image/webp',mp4:'video/mp4',woff:'font/woff'};
for(const folder of ['images','portfolio','fonts']){
 for(const name of fs.readdirSync('public/'+folder)){
  const ext=name.split('.').at(-1);if(!types[ext])continue;
  const url='data:'+types[ext]+';base64,'+fs.readFileSync('public/'+folder+'/'+name).toString('base64');
  const key=folder+'/'+name;
  if(folder==='portfolio'){assets[key]=url;}
  else if(folder==='images'){js=js.replaceAll(key,url);}
  else {css=css.replaceAll('/'+key,url);}
 }
}
const html=fs.readFileSync('index.html','utf8').replace('</head>',()=>'<style>'+css+'</style></head>').replace('<script type="module" src="/src/main.jsx"></script>',()=>'<script>globalThis.__KABOD_ASSETS__='+JSON.stringify(assets)+';'+js.replaceAll('</script','<\\/script')+'</script>');
fs.writeFileSync('preview.html',html);
