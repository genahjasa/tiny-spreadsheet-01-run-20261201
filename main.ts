import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const e=v=>v&&typeof v.e=='string';
const F=i=>({e:'#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ')[i]}),N=x=>isFinite(x)?x:F(5);
function T(s){s=s.replaceAll('$','').trim();const R=/\s*(?:(\d*\.?\d+)|("(?:[^"]|"")*")|([A-Z][1-9]\d?\d?(?::[A-Z][1-9]\d?\d?)?)|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;const o=[];let a=0;while(a<s.length){R.lastIndex=a;const m=R.exec(s);if(!m)throw 0;a=R.lastIndex;let k=1;while(m[k]===undefined)k++;o.push([k,m[k]])}return o}
const C=s=>({c:s.charCodeAt()-64,r:+s.slice(1)});
const K=Math,PR={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
let RL;
function P(s){RL=[];const t=T(s);let i=0;
const o=v=>t[i]?.[1]==v;
const ex=p=>{let a=un(),z;while((z=PR[t[i]?.[1]])>=p){a=['b',t[i++][1],a,ex(z+1)]}return a};
const un=()=>{if(o('-')||o('+'))return['u',t[i++][1],un()];let a=pr();while(o('%')){i++;a=['p',a]}return a};
const pr=()=>{const v=t[i++];
if(v[0]<3)return['l',v[0]==1?+v[1]:v[1].slice(1,-1).replace(/""/g,'"')];
if(v[0]==3){const p=v[1].split(':'),a=C(p[0]);let z;if(p[1]){const c=C(p[1]);z=['g',K.min(a.c,c.c),K.min(a.r,c.r),K.max(a.c,c.c),K.max(a.r,c.r)]}else z=['r',a.c,a.r];RL.push(z);return z}
if(v[0]==4){const w=v[1].toUpperCase();if(o('(')){i++;const A=[];while(!o(')')){A.push(ex(1));if(!o(','))break;i++}i++;return['f',w,A]}if(w=='TRUE'||w=='FALSE')return['l',w=='TRUE'];return['m',w]}
if(v[1]=='('){const z=ex(1);i++;return z}throw 0};
return ex(1)}
const $=/^\s*[+-]?\d*\.?\d+(?:[eE][+-]?\d+)?%?\s*$/;
const M=v=>typeof v=='number'?v:v==null?0:e(v)?v:typeof v=='boolean'?+v:$.test(v)?(v=v.trim(),v.at(-1)=='%'?+v.slice(0,-1)/100:+v):F(1);
const S=v=>typeof v=='string'?v:v==null?'':e(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15);
const B=v=>typeof v=='boolean'?v:e(v)?v:v==null?false:typeof v=='number'?v!=0:(v=v.toUpperCase())=='TRUE'?true:v=='FALSE'?false:F(1);
const R=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const z=v=>[0,'',false][R(v)];
const D=(a,b)=>{if(a==null)a=z(b);if(b==null)b=z(a);const r=R(a),q=R(b);if(r!=q)return r<q?-1:1;if(r==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const DT=new Date(0);
let G;
const U=c=>c[0]=="'"?c.slice(1):c=='TRUE'?true:c=='FALSE'?false:String(+c)===c?+c:c;
function L(cells){G=[];for(const cl of cells){const a=cl.content[0]=='='?P(cl.content.slice(1)):null;G[cl.r*32+cl.c]={c:cl.c,r:cl.r,a,l:RL,v:a?null:U(cl.content)}}
const fs=G.filter(x=>x&&x.a);
const dp=x=>{const s=[];for(const n of x.l){if(n[0]=='r'){const g=G[n[2]*32+n[1]];if(g&&g.a)s.push(g)}else for(const g of fs)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])s.push(g)}return s};
for(const x of fs){const sn=new Set([x]),st=dp(x);while(st.length){const v=st.pop();if(v===x){x.h=1;break}if(!sn.has(v)){sn.add(v);st.push(...dp(v))}}}}
function V(c,r){const x=G[r*32+c];if(!x)return null;if(x.a==null)return x.v;if(x.h)return F(6);return x.v??(x.v=J(x.a)??0)}
function Z(op,a,b){if(op=='&'){const s=S(a),t=S(b);return e(s)?s:e(t)?t:s+t}const c=op[0];if(PR[op]==1){if(e(a))return a;if(e(b))return b;const o=D(a,b);return o==0?(op=='='||op[1]=='='):o<0?c<'=':op=='<>'||c=='>'}const x=M(a),y=M(b);if(e(x))return x;if(e(y))return y;if(op=='/')return y==0?F(0):N(x/y);if(op!='^')return N(op=='+'?x+y:op=='-'?x-y:x*y);if(x==0&&y<=0)return y==0?F(5):F(0);const p=x**y;return p!=p?F(5):N(p)}
function J(n){switch(n[0]){case'l':return n[1];case'r':return V(n[1],n[2]);case'g':return F(1);case'm':return F(3);case'u':{const v=J(n[2]),x=M(v);return n[1]=='+'?v:e(x)?x:-x}case'p':{const x=M(J(n[1]));return e(x)?x:x/100}case'f':return Q[n[1]]?Q[n[1]](n[2]):F(3);case'b':return Z(n[1],J(n[2]),J(n[3]))}}
const q=n=>n[0]=='g'?n:n[0]=='r'?['g',n[1],n[2],n[1],n[2]]:null;
function j(y){const o=[];for(let r=y[2],c;r<=y[4];r++)for(c=y[1];c<=y[3];c++)o.push(V(c,r));return o}
function h(A){const o=[];for(const a of A){const y=q(a);if(y)for(const v of j(y)){if(e(v))return v;v===+v&&o.push(v)}else{const v=M(J(a));if(e(v))return v;o.push(v)}}return o}
const lk=(v,L,t)=>{let f=-1,k=-1;for(const x of L){k++;if(x==null||e(x)||R(x)!=R(v))continue;const o=D(x,v);if(!t){if(!o)return k}else if(t<0?o>=0:o<=0)f=k;else break}return f};
const w=v=>e(v)?v:K.trunc(v);
function s(A,l){if((A.length-1)>>>1)return F(1);const t=S(J(A[0]));if(e(t))return t;const n=A.length==2?w(M(J(A[1]))):1;if(e(n))return n;if(n<0)return F(1);return l?t.slice(0,n):t.slice(t.length-n)}
function p(A,k){if(A.length-1)return F(1);let n=M(J(A[0]));if(e(n))return n;n=K.floor(n);if(n<61||n>2958465)return F(5);DT.setTime((n-25569)*864e5);return[DT.getUTCFullYear(),DT.getUTCMonth()+1,DT.getUTCDate()][k]}
const g2=(A,d)=>{const x=h(A);if(e(x))return x;if(d&&!x.length)return F(0);let s=0;for(const v of x)s+=v;return N(s/(d?x.length:1))};
const g3=(A,d)=>{const x=h(A);if(e(x))return x;return x.length?(d?K.max(...x):K.min(...x)):0};
const g4=A=>{const v=J(A[0]);if(e(v)||v==null)return[e(v)?v:F(4)];const y=q(A[1]);return[v,y||F(1)]};
const Q={
SUM:A=>g2(A,0),AVERAGE:A=>g2(A,1),MIN:A=>g3(A,0),MAX:A=>g3(A,1),
COUNT:A=>{let n=0;for(const a of A){const y=q(a);if(y){for(const v of j(y))n+=v===+v;continue}const v=J(a);n+=v===+v||v===!!v||typeof v=='string'&&!e(M(v))}return n},
IF:A=>{if((A.length-2)>>>1)return F(1);const c=B(J(A[0]));if(e(c))return c;return c?J(A[1]):A.length==3?J(A[2]):false},
VLOOKUP:A=>{if((A.length-3)>>>1)return F(1);const[v,y]=g4(A);if(y===undefined)return v;if(e(y))return y;const o=w(M(J(A[2])));if(e(o))return o;const t=A.length==4?B(J(A[3])):true;if(e(t))return t;if(o<1)return F(1);if(o>y[3]-y[1]+1)return F(2);const k=lk(v,j(['g',y[1],y[2],y[1],y[4]]),t?1:0);return k<0?F(4):V(y[1]+o-1,y[2]+k)},
INDEX:A=>{if((A.length-2)>>>1)return F(1);const y=q(A[0]);if(!y)return F(1);let r=w(M(J(A[1])));if(e(r))return r;let o=1;if(A.length==3){o=w(M(J(A[2])));if(e(o))return o}else if(y[2]==y[4]&&y[3]>y[1]){o=r;r=1}if(r<1||o<1)return F(1);if(r>y[4]-y[2]+1||o>y[3]-y[1]+1)return F(2);return V(y[1]+o-1,y[2]+r-1)},
MATCH:A=>{if((A.length-2)>>>1)return F(1);const[v,y]=g4(A);if(y===undefined)return v;if(e(y))return y;let t=1;if(A.length==3){t=w(M(J(A[2])));if(e(t))return t;t=K.sign(t)}if(y[2]!=y[4]&&y[1]!=y[3])return F(4);const k=lk(v,j(y),t);return k<0?F(4):k+1},
CONCAT:A=>{let s='',t;for(const a of A){const y=q(a);for(const v of y?j(y):[J(a)]){if(e(t=S(v)))return t;s+=t}}return s},
LEFT:A=>s(A,1),RIGHT:A=>s(A,0),
LEN:A=>{if(A.length-1)return F(1);const t=S(J(A[0]));return e(t)?t:t.length},
DATE:A=>{if(A.length-3)return F(1);const g=A.map(a=>w(M(J(a))));for(const x of g)if(e(x))return x;if(g[0]<1900||g[0]>9999)return F(5);DT.setUTCFullYear(g[0],g[1]-1,1);const s2=DT/864e5+g[2]+25568;return!Number.isFinite(s2)||s2<61||s2>2958465?F(5):s2},
YEAR:A=>p(A,0),MONTH:A=>p(A,1),DAY:A=>p(A,2)};
const Y=v=>e(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?'"'+v+'"':''+ +v;
for(const id of fs.readdirSync(I)){const d=O+'/'+id;fs.mkdirSync(d,{recursive:true});const t=fs.readFileSync(I+'/'+id+'/workbook.txt','utf8'),c=[];for(const l of t.split('\n')){if(!l)continue;const p=l.split('\t'),r=p[0];c.push({ref:r,...C(r),content:p[1]})}L(c);let o='';for(const cl of c)if(cl.content[0]=='=')o+=cl.ref+'\t'+Y(V(cl.c,cl.r))+'\n';fs.writeFileSync(d+'/values.txt',o)}
