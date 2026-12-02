import{mkdirSync as M,readdirSync as D,readFileSync as R,writeFileSync as X}from'fs'
let P=process.env,I=P.MAKEFUN_INPUT_DIR||'/input',O=P.MAKEFUN_OUTPUT_DIR||'/output',
E={},e=v=>v?.e,m=Math,
F=c=>E[c]||={e:c},V='#VALUE!',
// to number / text / boolean
N=v=>v===null?0:typeof v=='string'?/^\s*[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?\s*%?\s*$/i.test(v)?+v.replace('%','')/(v.includes('%')?100:1):F(V):e(v)?v:+v,
T=v=>v===null?'':typeof v=='number'?''+ +v.toPrecision(15):typeof v=='boolean'?v?'TRUE':'FALSE':v,
B=v=>v===null?!1:typeof v=='number'?v!=0:typeof v=='string'?(v=v.toUpperCase())=='TRUE'||(v=='FALSE'?!1:F(V)):v,
W=v=>e(v)?v:m.trunc(v),
U=v=>isFinite(v)?v:F('#NUM!'),
K=v=>typeof v=='number'?0:typeof v=='string'?1:2,
Q=(a,b)=>{if(a===null)a=b===null?0:[0,'',!1][K(b)];if(b===null)b=[0,'',!1][K(a)];let x=K(a),y=K(b);if(x-y)return x-y;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0},
S=(a,l,h)=>a.length<l||a.length>h
for(let id of D(I).sort()){
let L=R(I+'/'+id+'/workbook.txt','utf8').split('\n').filter(x=>x),C={},Fs=[],
cv=(c,r)=>{let x=C[r*32+c];return x?x.f?x.z?F('#CIRC!'):x.v===undefined?x.v=(v=>v===null?0:v)(x.f()):x.v:x.v:null},
G=q=>{let o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(cv(c,r));return o},
nums=a=>{let o=[];for(let f of a)if(f.q){for(let v of G(f.q)){if(e(v))return v;typeof v=='number'&&o.push(v)}}else{let v=N(f());if(e(v))return v;o.push(v)}return o},
lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(x===null||e(x)||K(x)!=K(v))continue;let o=Q(x,v);if(!t){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f},
pt=(a,k)=>{if(S(a,1,1))return F(V);let n=N(a[0]());if(e(n))return n;n=m.floor(n);if(n<61||n>2958465)return F('#NUM!');let d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]},
sd=(a,l)=>{if(S(a,1,2))return F(V);let t=T(a[0]());if(e(t))return t;let n=a[1]?W(N(a[1]())):1;if(e(n))return n;if(n<0)return F(V);return l?t.slice(0,n):n?t.slice(-n):''},
Fn={
SUM:a=>{let x=nums(a);if(e(x))return x;let s=0;for(let v of x)s+=v;return U(s)},
AVERAGE:a=>{let x=nums(a);if(e(x))return x;if(!x.length)return F('#DIV/0!');let s=0;for(let v of x)s+=v;return U(s/x.length)},
MIN:a=>{let x=nums(a);return e(x)?x:x.length?m.min(...x):0},
MAX:a=>{let x=nums(a);return e(x)?x:x.length?m.max(...x):0},
COUNT:a=>{let n=0;for(let f of a)if(f.q){for(let v of G(f.q))typeof v=='number'&&n++}else{let v=f();(typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&!e(N(v)))&&n++}return n},
IF:a=>{if(S(a,2,3))return F(V);let c=B(a[0]());return e(c)?c:c?a[1]():a[2]?a[2]():!1},
VLOOKUP:a=>{if(S(a,3,4))return F(V);let v=a[0]();if(e(v))return v;if(v===null)return F('#N/A');let q=a[1].q;if(!q)return F(V);let c=W(N(a[2]()));if(e(c))return c;let p=a[3]?B(a[3]()):!0;if(e(p))return p;if(c<1)return F(V);if(c>q[2]-q[0]+1)return F('#REF!');let k=lk(v,G([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?F('#N/A'):cv(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(S(a,2,3))return F(V);let q=a[0].q;if(!q)return F(V);let r=W(N(a[1]()));if(e(r))return r;let c=1;if(a[2]){c=W(N(a[2]()));if(e(c))return c}else if(q[1]==q[3]&&q[2]>q[0])c=r,r=1;if(r<1||c<1)return F(V);if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return F('#REF!');return cv(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(S(a,2,3))return F(V);let v=a[0]();if(e(v))return v;if(v===null)return F('#N/A');let q=a[1].q;if(!q)return F(V);let t=1;if(a[2]){t=W(N(a[2]()));if(e(t))return t;t=m.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return F('#N/A');let k=lk(v,G(q),t);return k<0?F('#N/A'):k+1},
CONCAT:a=>{let s='';for(let f of a)for(let v of f.q?G(f.q):[f()]){let t=T(v);if(e(t))return t;s+=t}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(S(a,1,1))return F(V);let t=T(a[0]());return e(t)?t:t.length},
DATE:a=>{if(S(a,3,3))return F(V);let p=[];for(let f of a){let x=W(N(f()));if(e(x))return x;p.push(x)}let[y,mo,d]=p;if(y<1900||y>9999)return F('#NUM!');let M=y*12+mo-1,k=m.floor(M/4800),s=Date.UTC(2e3,M-k*4800,1)/864e5+25569+(k-5)*146097+d-1;return s<61||s>2958465?F('#NUM!'):s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)},
bin=(o,a,b)=>{if(o=='&'){let s=T(a);if(e(s))return s;let t=T(b);return e(t)?t:s+t}
if('=<>'.includes(o[0])){if(e(a))return a;if(e(b))return b;let r=Q(a,b);return o=='='?!r:o=='<>'?!!r:o=='<'?r<0:o=='>'?r>0:o=='<='?r<=0:r>=0}
let x=N(a);if(e(x))return x;let y=N(b);if(e(y))return y;
if(o=='/')return y?U(x/y):F('#DIV/0!');if(o=='^'){if(!x&&!y)return F('#NUM!');if(!x&&y<0)return F('#DIV/0!');let p=x**y;return p!=p?F('#NUM!'):U(p)}
return U(o=='+'?x+y:o=='-'?x-y:x*y)};
for(let l of L){let t=l.indexOf('\t'),ref=l.slice(0,t),s=l.slice(t+1),c=ref.charCodeAt(0)-64,r=+ref.slice(1),x={c,r,ref};C[r*32+c]=x;
if(s[0]=='='){x.f=1;x.s=s.slice(1);Fs.push(x)}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?!0:s=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s}
for(let x of Fs){
// tokenize
let re=/\s*(?:(\d+(?:\.\d+)?)|((?:"[^"]*")+)|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y,tk=[],g,s=x.s;
while(re.lastIndex<s.length&&/\S/.test(s.slice(re.lastIndex))&&(g=re.exec(s)))tk.push(g[5]||g);
let i=0,qs=x.qs=[],
Lv=[['=','<>','<','>','<=','>='],['&'],['+','-'],['*','/'],['^']],
p=l=>{if(l>4){let a=u();while(tk[i]=='%'){i++;let b=a;a=()=>{let v=N(b());return e(v)?v:v/100}}return a}
let a=p(l+1);while(Lv[l].includes(tk[i])){let o=tk[i++],A=a,b=p(l+1);a=()=>bin(o,A(),b())}return a},
u=()=>{if(tk[i]=='-'||tk[i]=='+'){let o=tk[i++],a=u();return o=='+'?()=>a():()=>{let v=N(a());return e(v)?v:v?-v:0}}
let t=tk[i++];if(t=='('){let a=p(0);i++;return a}
if(t[1]){let v=+t[1];return()=>v}
if(t[2]){let v=t[2].slice(1,-1).replaceAll('""','"');return()=>v}
if(t[3]){let[a,b=a]=t[3].replaceAll('$','').split(':').map(z=>[z.charCodeAt(0)-64,+z.slice(1)]),q=[m.min(a[0],b[0]),m.min(a[1],b[1]),m.max(a[0],b[0]),m.max(a[1],b[1])];qs.push(q);
let f=t[3].includes(':')?()=>F(V):()=>cv(a[0],a[1]);f.q=q;return f}
let w=t[4].toUpperCase();if(tk[i]=='('){i++;let as=[];if(tk[i]!=')'){as.push(p(0));while(tk[i]==','){i++;as.push(p(0))}}i++;let h=Fn[w];return h?()=>h(as):()=>F('#NAME?')}
return w=='TRUE'?()=>!0:w=='FALSE'?()=>!1:()=>F('#NAME?')};
x.f=p(0)}
// circularity
for(let x of Fs)x.d=Fs.filter(y=>x.qs.some(q=>y.c>=q[0]&&y.c<=q[2]&&y.r>=q[1]&&y.r<=q[3]));
for(let x of Fs){let s=new Set,st=[...x.d];while(st.length){let y=st.pop();if(y==x){x.z=1;break}if(!s.has(y)){s.add(y);st.push(...y.d)}}}
let out='';for(let x of Fs){let v=cv(x.c,x.r);out+=x.ref+'\t'+(e(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):String(v))+'\n'}
M(O+'/'+id,{recursive:!0});X(O+'/'+id+'/values.txt',out)}
