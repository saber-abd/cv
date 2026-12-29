// node rendre.cjs <dossier> <images par etape> <etapes…>
const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');
const [,,out,nb,...et]=process.argv;const R=process.env.R,V=__dirname;const N=+nb;
const T={'.js':'text/javascript','.html':'text/html','.webp':'image/webp','.glb':'model/gltf-binary'};
const srv=http.createServer((q,r)=>{const u=q.url.split('?')[0];const f=u==='/'?null:u.startsWith('/public/')?path.join(R,u):path.join(V,u);if(!f){r.setHeader('content-type','text/html');return r.end('<canvas></canvas><script type=module src=/scene.js></script>')}
 if(!fs.existsSync(f)){r.statusCode=404;return r.end()}r.setHeader('content-type',T[path.extname(f)]||'application/octet-stream');fs.createReadStream(f).pipe(r)}).listen(0,async()=>{
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 const p=await b.newPage();p.on('console',m=>m.type()==='error'&&console.log(m.text()));p.on('pageerror',e=>console.log(String(e)));
 await p.goto(`http://localhost:${srv.address().port}/`);await p.waitForFunction('window.pret',null,{timeout:60000});
 console.log(JSON.stringify(await p.evaluate('info')));
 for(const e of et){const t0=Date.now();fs.mkdirSync(`${out}/e${e}`,{recursive:true});await p.evaluate(e=>etape(e),+e);
  for(let i=0;i<N;i++){const d=await p.evaluate(t=>image(t),i/N);fs.writeFileSync(`${out}/e${e}/${String(i).padStart(3,'0')}.jpg`,Buffer.from(d.split(',')[1],'base64'))}
  console.log(e,((Date.now()-t0)/N/1000).toFixed(2),'s/image')}
 await b.close();srv.close()});
