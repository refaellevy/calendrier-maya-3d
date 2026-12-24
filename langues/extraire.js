// Repère tous les textes de index.html : chaînes et gabarits JS entiers (code ${…} compris), blocs HTML, attributs lisibles.
const acorn=require('internal/deps/acorn/acorn/dist/acorn');
const LET=/\p{L}{2}/u;
module.exports=t=>{const out=[],add=(k,a,b)=>{const s=t.slice(a,b);if(LET.test(s))out.push({k,a,b,s})};
 const prises=[];let m;const re=/<(script|style)\b[^>]*>([\s\S]*?)<\/\1>|<!--[\s\S]*?-->/g;
 while(m=re.exec(t)){prises.push([m.index,re.lastIndex]);if(m[1]!=='script'||!m[2].trim())continue;
  const base=m.index+m[0].indexOf('>')+1,ast=acorn.parse(m[2],{ecmaVersion:'latest',sourceType:'script'});
  (function v(n,p,c){if(!n||typeof n.type!=='string')return;
   if(n.type==='TemplateLiteral'||(n.type==='Literal'&&typeof n.value==='string')){if(!(p&&p.type==='Property'&&c==='key'))add(p&&p.type==='BinaryExpression'&&/^[!=]=/.test(p.operator)?'compare':'js',base+n.start,base+n.end);return}
   for(const q in n){const x=n[q];if(Array.isArray(x))x.forEach(y=>v(y,n,q));else if(x&&typeof x==='object')v(x,n,q)}})(ast)}
 const libre=(a,b)=>!prises.some(z=>a<z[1]&&b>z[0]);
 // HTML : on coupe aux balises de bloc, on garde les balises en ligne dans la phrase
 const EN=/^<\/?(a|b|i|em|strong|br|abbr|q|cite|sup|sub)\b/i,tag=/<[^>]+>/g;let deb=0;const blocs=[];
 const fin=(a,b)=>{const s=t.slice(a,b),g=s.length-s.trimStart().length,d=s.length-s.trimEnd().length;if(s.trim()&&LET.test(s.replace(/<[^>]+>/g,''))&&libre(a,b)){add('html',a+g,b-d);blocs.push([a+g,b-d])}};
 const src=t.replace(re,x=>x.replace(/[<>]/g,' ').replace(/[^\s]/g,' '));
 while(m=tag.exec(src)){if(EN.test(m[0]))continue;fin(deb,m.index);deb=tag.lastIndex}
 tag.lastIndex=0;
 while(m=tag.exec(src)){const a0=m.index;if(blocs.some(z=>a0>=z[0]&&a0<z[1]))continue;let q;const at=/\b(aria-label|title|alt|placeholder|content)="([^"]+)"/g;
  while(q=at.exec(m[0])){if(/^<meta/.test(m[0])&&!/claude:search|description|og:/.test(m[0]))continue;const a=a0+q.index+q[1].length+2;add('attr',a,a+q[2].length)}}
 return out.sort((x,y)=>x.a-y.a)};
