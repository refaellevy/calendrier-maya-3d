// node --expose-internals langues/construire.js  →  en/index.html et es/index.html, à partir de index.html (source française)
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'..'),extraire=require('./extraire.js');
const src=fs.readFileSync(R+'/index.html','utf8'),unites=extraire(src),lis=f=>JSON.parse(fs.readFileSync(__dirname+'/'+f,'utf8'));
const neutre=new Set(lis('neutre.json')),B='https://refaellevy.github.io/calendrier-maya-3d/';let faute=0;
const expr=s=>(s.match(/\$\{/g)||[]).length,bal=s=>(s.match(/<\/?[a-z][a-z0-9]*/gi)||[]).sort().join();
for(const l of ['en','es']){if(!fs.existsSync(__dirname+'/'+l+'.json')){console.log(l,': pas encore de traduction');continue}
 const d=lis(l+'.json'),T=d.textes,manque=[],alerte=[],vus={};let o='',p=0;
 for(const u of unites){vus[u.s]=(vus[u.s]||0)+1;const v=T[u.s+'@@'+vus[u.s]]??T[u.s];
  if(v===undefined){if(!neutre.has(u.s))manque.push(u.s);continue}
  if(expr(v)!==expr(u.s)||bal(v)!==bal(u.s))alerte.push([u.s.slice(0,90),v.slice(0,90)]);
  o+=src.slice(p,u.a)+v;p=u.b}
 o+=src.slice(p);
 const un=(a,b)=>{const n=o.split(a).length-1;if(n!==1){console.log(l,'RETOUCHE',n,a.slice(0,90));faute=1}o=o.replace(a,()=>b)};
 un('<html lang="fr">',`<html lang="${l}">`);un('hreflang="fr" aria-current="true"','hreflang="fr"');un(`lang="${l}" hreflang="${l}">`,`lang="${l}" hreflang="${l}" aria-current="true">`);
 for(const [a,b] of d.retouches||[])un(a,b);
 o=o.replace(/(["' ,(`])photos\//g,'$1../photos/');
 o=o.split('deed.fr').join('deed.'+l);
 let m;const re=/<script>([\s\S]*?)<\/script>/g;while(m=re.exec(o))try{new (require('vm').Script)(m[1])}catch(e){console.log(l,'JS',e.message,(e.stack||'').split('\n').slice(0,3).join(' ').slice(0,400));faute=1}
 if(manque.length){faute=1;console.log(l,'MANQUE',manque.length,manque.slice(0,15).map(s=>s.slice(0,100)))}
 if(alerte.length)console.log(l,'à relire (balises ou ${} différents)',alerte.length,JSON.stringify(alerte.slice(0,40),null,1));
 if(!faute){fs.mkdirSync(R+'/'+l,{recursive:true});fs.writeFileSync(`${R}/${l}/index.html`,o);console.log(l,'écrit',o.length)}}
process.exit(faute);
