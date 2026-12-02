import{mkdirSync as M,readdirSync as D,readFileSync as R,writeFileSync as X}from'fs'
let P=process.env,I=P.MAKEFUN_INPUT_DIR||'/input',O=P.MAKEFUN_OUTPUT_DIR||'/output',m=Math,V='#VALUE!',Y='#NUM!',A='#N/A',H,S,k,i,s,
Z=e=>{throw{e}},
C=v=>v?.e?Z(v.e):v,
t=v=>typeof v,
N=v=>v===null?0:v+''===v?/^\s*[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?\s*%?\s*$/i.test(v)?(s=v.replace('%',''))/(s==v||100):Z(V):+C(v),
T=v=>v===null?'':v+''===v?v:v===!!v?(v+'').toUpperCase():''+ +C(v).toPrecision(15),
B=v=>v===null?!1:v+''===v?(v=v.toUpperCase())=='TRUE'||(v=='FALSE'?!1:Z(V)):C(v)===!!v?v:v!=0,
K=v=>v+''===v?1:v===!!v?2:0,
Q=(a,b,x,y)=>(a??=[0,'',!1][K(b)],b??=[0,'',!1][K(a)],x=K(a),y=K(b),x-y||(x==1&&(a=a.toLowerCase(),b=b.toLowerCase()),(a>b)-(a<b))),
W=f=>m.trunc(N(f())),
U=v=>isFinite(v)?v:Z(Y),
cv=(c,r,x=H[r*32+c])=>x?x.z?{e:'#CIRC!'}:x.v??=(()=>{try{return x.f()??0}catch(e){return e}})():null,
G=q=>{let o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(cv(c,r));return o},
L=a=>a.flatMap(f=>f.q?G(f.q).filter(v=>t(C(v))=='number'):[N(f())]),
E=x=>x.reduce((s,v)=>s+v,0),
J=(v,l,y,f=-1)=>(l.some((x,k)=>{if(x!==null&&!x.e&&K(x)==K(v)){let o=Q(x,v);if(!y)return!o&&(f=k,1);if(y>0?o>0:o<0)return 1;f=k}}),f),
pt=(a,k,n=m.floor(N(a[0]())))=>n>=61&&n<=2958465?+new Date((n-25569)*864e5).toISOString().split(/-|T/)[k]:Z(Y),
sd=(a,l,x=T(a[0]()),n=a[1]?W(a[1]):1)=>n<0?Z(V):l?x.slice(0,n):n?x.slice(-n):'',
F={SUM:a=>U(E(L(a))),
AVERAGE:a=>(x=>x.length?U(E(x)/x.length):Z('#DIV/0!'))(L(a)),
MIN:a=>(x=>x.length?m.min(...x):0)(L(a)),
MAX:a=>(x=>x.length?m.max(...x):0)(L(a)),
COUNT:a=>{let n=0;for(let f of a)if(f.q)for(let v of G(f.q))n+=t(v)=='number';else try{let v=f();v+''===v&&N(v);n+=/^[bns]/.test(t(v))}catch{}return n},
IF:a=>B(a[0]())?a[1]():a[2]?a[2]():!1,
VLOOKUP:a=>{let v=C(a[0]()),q=v===null?Z(A):a[1].q||Z(V),c=W(a[2]),p=a[3]?B(a[3]()):1;c<1&&Z(V);c>q[2]-q[0]+1&&Z('#REF!');let k=J(v,G([q[0],q[1],q[0],q[3]]),p);return k<0?Z(A):cv(q[0]+c-1,q[1]+k)},
INDEX:a=>{let q=a[0].q||Z(V),r=W(a[1]),c=1;a[2]?c=W(a[2]):q[1]==q[3]&&q[2]>q[0]&&(c=r,r=1);(r<1||c<1)&&Z(V);r+=q[1]-1;c+=q[0]-1;return r>q[3]||c>q[2]?Z('#REF!'):cv(c,r)},
MATCH:a=>{let v=C(a[0]()),q=v===null?Z(A):a[1].q||Z(V),y=a[2]?m.sign(W(a[2])):1;q[1]!=q[3]&&q[0]!=q[2]&&Z(A);return J(v,G(q),y)+1||Z(A)},
CONCAT:a=>a.map(f=>(f.q?G(f.q):[f()]).map(T).join('')).join(''),
LEFT:a=>sd(a,1),RIGHT:a=>sd(a),
LEN:a=>T(a[0]()).length,
DATE:a=>{let[y,o,d]=a.map(W),M=y*12+o-1,k=m.floor(M/4800),s=Date.UTC(2e3,M-k*4800,1)/864e5+25569+(k-5)*146097+d-1;return y<1900||y>9999||s<61||s>2958465?Z(Y):s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)},
bn=(o,a,b,x,y)=>o=='&'?T(a())+T(b()):'=<>'.includes(o[0])?(x=Q(C(a()),C(b())),{'=':!x,'<>':!!x,'<':x<0,'>':x>0,'<=':x<1,'>=':x>-1}[o]):(x=N(a()),y=N(b()),o=='/'?y==0?Z('#DIV/0!'):U(x/y):o=='^'?x!=0||y>0?U(x**y):Z(y<0?'#DIV/0!':Y):U(o=='+'?x+y:o=='-'?x-y:x*y)),
OP=['= <> < > <= >=','&','+ -','* /','^'].map(x=>x.split(' ')),
p=l=>{let a;if(l>4){a=u();while(k[i]=='%'){i++;let b=a;a=()=>N(b())/100}return a}a=p(l+1);while(OP[l].includes(k[i])){let o=k[i++],x=a,y=p(l+1);a=()=>bn(o,x,y)}return a},
u=(g=k[i++],a,w,h,n)=>{if(g=='-')return a=u(),()=>0-N(a());if(g=='+')return a=u(),()=>a();if(g=='(')return a=p(0),i++,a;if(g[1])return a=+g[1],()=>a;if(g[2])return a=g[2].slice(1,-1).replaceAll('""','"'),()=>a
if(g[3]){let[a,b=a]=g[3].replaceAll('$','').split(':').map(z=>[z.charCodeAt()-64,+z.slice(1)]),q=[m.min(a[0],b[0]),m.min(a[1],b[1]),m.max(a[0],b[0]),m.max(a[1],b[1])],f=g[3].includes(':')?()=>Z(V):()=>cv(...a);S.push(f.q=q);return f}
w=g[4].toUpperCase();if(k[i]=='('){i++;a=[];if(k[i]==')')i++;else do a.push(p(0));while(k[i++]==',');h=F[w];n='IF23VLOOKUP34INDEX23MATCH23LEFT12RIGHT12LEN11DATE33YEAR11MONTH11DAY11'.match(w+'(.)(.)');return h?()=>(n&&(a.length<n[1]||a.length>n[2])&&Z(V),h(a)):()=>Z('#NAME?')}
return w=='TRUE'?()=>!0:w=='FALSE'?()=>!1:()=>Z('#NAME?')}
for(let id of D(I)){H={};let Fs=[],o='';
for(let[,ref,c,r,v]of R(I+'/'+id+'/workbook.txt','utf8').matchAll(/((.)(\d+))\t(.*)/g)){let x=H[r*32+(c=c.charCodeAt()-64)]={c,r:+r,ref};
if(v[0]=='='){S=x.q=[];k=[...v.slice(1).matchAll(/\s*(?:(\d+(?:\.\d+)?)|((?:"[^"]*")+)|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/gy)].map(g=>g[5]||g);i=0;x.f=p(0);Fs.push(x)}
else x.v=v[0]=="'"?v.slice(1):v=='TRUE'||(v=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(v)?+v:v)}
for(let x of Fs)x.d=Fs.filter(y=>x.q.some(q=>y.c>=q[0]&&y.c<=q[2]&&y.r>=q[1]&&y.r<=q[3]));
for(let x of Fs){let s=new Set,h=y=>y==x||!s.has(y)&&s.add(y)&&y.d.some(h);x.z=x.d.some(h)}
for(let x of Fs){let v=cv(x.c,x.r);o+=x.ref+'\t'+(v.e||(v===!!v?(v+'').toUpperCase():v+''===v?JSON.stringify(v):v))+'\n'}
M(O+'/'+id,{recursive:!0});X(O+'/'+id+'/values.txt',o)}
