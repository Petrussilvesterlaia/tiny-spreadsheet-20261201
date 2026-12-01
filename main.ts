import*as fs from"node:fs";
const I=process.env.MAKEFUN_INPUT_DIR||"/input",O=process.env.MAKEFUN_OUTPUT_DIR||"/output",U0=2209161600000;
const E=e=>({e}),R=v=>v!=null&&typeof v=="object",F=r=>isFinite(r)?r:E("#NUM!");
const NR=/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?%?$/;
const tn=v=>{if(typeof v=="number")return v;if(typeof v=="boolean")return v?1:0;if(v==null)return 0;if(R(v))return v;let s=v.trim();if(!NR.test(s))return E("#VALUE!");return s.endsWith("%")?Number(s.slice(0,-1))/100:Number(s)};
const tx=v=>{if(typeof v=="string")return v;if(v==null)return"";if(typeof v=="boolean")return v?"TRUE":"FALSE";if(R(v))return v;return""+Number(v.toPrecision(15))};
const tb=v=>{if(typeof v=="boolean")return v;if(typeof v=="number")return v!==0;if(v==null)return false;if(R(v))return v;return{TRUE:true,FALSE:false}[v.toUpperCase()]??E("#VALUE!")};
const X=v=>typeof v=="number"?0:typeof v=="string"?1:2;
const Z=(a,b)=>{if(a==null&&b==null)return 0;a=a??[0,"",false][X(b)];b=b??[0,"",false][X(a)];let x=X(a),y=X(b);if(x!==y)return x-y;if(x===2)return(a?1:0)-(b?1:0);if(x===1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const tok=s=>{let t=[],m,r=/\s+|(\d+\.?\d*)|"((?:""|[^"])*)"|(\$?[A-Za-z]\$?\d+)|([A-Za-z]+)|(<>|<=|>=|.)/g;while((m=r.exec(s))){if(m[1])t.push(["n",+m[1]]);else if(m[2]!=null)t.push(["s",m[2].replace(/""/g,'"')]);else if(m[3]){let q=m[3].replace(/\$/g,"").toUpperCase();t.push(["r",q.charCodeAt(0)-65,+q.slice(1)])}else if(m[4])t.push(["w",m[4].toUpperCase()]);else if(m[5])t.push(["o",m[5]])}return t};
let T=[],P=0;
const OP=["<>=<=","&","+-","*/","^",""];
const K=x=>{let t=T[P];return t&&t[0]==="o"&&t[1]===x?(P++,1):0};
const Q=l=>{let a=l<5?Q(l+1):U();for(;;){let t=T[P];if(!t||t[0]!=="o"||!OP[l].includes(t[1]))break;P++;a=["o",t[1],a,Q(l+1)]}return a};
const U=()=>{if(K("-"))return["u","-",U()];if(K("+"))return["u","+",U()];let a=V();while(K("%"))a=["p",a];return a};
const V=()=>{let t=T[P++];if(!t)return["e","#NAME?"];if(t[0]==="n"||t[0]==="s")return t;if(t[0]==="r"){if(K(":")){let u=T[P++];return["g",t[1],t[2],u[1],u[2]]}return t}if(t[0]==="o"&&t[1]==="("){let a=Q(0);P++;return a}if(t[0]==="w"){let w=t[1];if(w==="TRUE"||w==="FALSE")return["b",w==="TRUE"];if(K("(")){let a=[];while(T[P]&&!(T[P][0]==="o"&&T[P][1]===")")){a.push(Q(0));if(!K(","))break}P++;return["f",w,a]}return["e","#NAME?"]}return["e","#NAME?"]};
let B=new Map(),Y=new Set();
const C=id=>{let c=B.get(id);if(!c)return null;if(!c.f)return c.v;if(Y.has(id))return E("#CIRC!");if(!c.d){c.v=A(c.f);c.d=1}return c.v};
const G=n=>n[0]==="r"?[n[1],n[2],n[1],n[2]]:n[0]==="g"?[Math.min(n[1],n[3]),Math.min(n[2],n[4]),Math.max(n[1],n[3]),Math.max(n[2],n[4])]:null;
const D=n=>{let r=G(n);if(!r)return null;let o=[];for(let a=r[1];a<=r[3];a++)for(let b=r[0];b<=r[2];b++)o.push(b*1000+a);return o};
const N=n=>{let x=tn(A(n));return R(x)?x:Math.trunc(x)};
const A=n=>{switch(n[0]){case"n":case"s":case"b":return n[1];case"e":return E(n[1]);case"r":return C(n[1]*1000+n[2]);case"g":return E("#VALUE!");case"p":{let x=tn(A(n[1]));return R(x)?x:x/100}case"u":{if(n[1]==="+")return A(n[2]);let x=tn(A(n[2]));return R(x)?x:x===0?0:-x}case"o":return H(n);case"f":return J(n)}};
const H=n=>{let o=n[1],a=A(n[2]);if(R(a))return a;let b=A(n[3]);if(R(b))return b;if(o==="&")return tx(a)+tx(b);if("=<>".includes(o[0])){let c=Z(a,b);return{"=":c===0,"<>":c!==0,"<":c<0,">":c>0,"<=":c<=0,">=":c>=0}[o]}let x=tn(a),y=tn(b);if(R(x))return x;if(R(y))return y;if(o==="/"){if(y===0)return E("#DIV/0!");return F(x/y)}if(o==="^"){if(x===0&&y===0)return E("#NUM!");if(x===0&&y<0)return E("#DIV/0!");return F(Math.pow(x,y))}return F(o==="+"?x+y:o==="-"?x-y:x*y)};
const S=(n,f,s)=>{for(let a of n[2]){let d=D(a);if(d){for(let id of d){let r=f(C(id),1);if(r)return r}}else{let v=A(a);if(R(v)){if(s)continue;return v}let r=f(v,0);if(r)return r}}};
const agg=(n,mode)=>{let s=0,k=0,mn=0,mx=0,f=1;let r=S(n,(v,g)=>{if(g){if(R(v))return v;if(typeof v!=="number")return}else if(R(v=tn(v)))return v;if(f)mn=mx=v,f=0;else mn=v<mn?v:mn,mx=v>mx?v:mx;s+=v;k++});if(r)return r;return mode===0?F(s):mode===1?k?F(s/k):E("#DIV/0!"):mode===2?(k?mn:0):k?mx:0};
const cnt=n=>{let k=0;S(n,(v,g)=>{if(typeof v==="number"||!g&&(typeof v==="boolean"||typeof v==="string"&&!R(tn(v))))k++},1);return k};
const cat=n=>{let o="";let r=S(n,v=>{if(R(v))return v;o+=tx(v)});return r||o};
const L=(v,ids,ty)=>{let b=-1;for(let i=0;i<ids.length;i++){let c=C(ids[i]);if(c==null||R(c)||X(c)-X(v))continue;let d=Z(c,v);if(!ty){if(!d)return i}else if(d*ty<=0)b=i;else break}return b};
const AM={SUM:[1,999,0],AVERAGE:[1,999,1],MIN:[1,999,2],MAX:[1,999,3],COUNT:[1,999],CONCAT:[1,999],IF:[2,3],VLOOKUP:[3,4],INDEX:[2,3],MATCH:[2,3],LEFT:[1,2],RIGHT:[1,2],LEN:[1,1],DATE:[3,3],YEAR:[1,1],MONTH:[1,1],DAY:[1,1]};
const J=n=>{let a=n[2],w=n[1],m=AM[w];if(!m)return E("#NAME?");if(a.length<m[0]||a.length>m[1])return E("#VALUE!");if(m.length>2)return agg(n,m[2]);
if(w==="COUNT")return cnt(n);
if(w==="CONCAT")return cat(n);
if(w==="IF"){let b=tb(A(a[0]));if(R(b))return b;return b?A(a[1]):a.length>2?A(a[2]):false}
if(w==="VLOOKUP"||w==="MATCH"){let v=A(a[0]);if(R(v))return v;if(v==null)return E("#N/A");let r=G(a[1]);if(!r)return E("#VALUE!");
if(w==="VLOOKUP"){let c=N(a[2]);if(R(c))return c;let p=true;if(a[3]){p=tb(A(a[3]));if(R(p))return p}if(c<1)return E("#VALUE!");if(c>r[2]-r[0]+1)return E("#REF!");let i=L(v,D(["g",r[0],r[1],r[0],r[3]]),p?1:0);return i<0?E("#N/A"):C((r[0]+c-1)*1000+r[1]+i)}
let t=1;if(a[2]){t=N(a[2]);if(R(t))return t;t=t>0?1:t<0?-1:0}if(r[3]-r[1]>0&&r[2]-r[0]>0)return E("#N/A");let i=L(v,D(a[1]),t);return i<0?E("#N/A"):i+1}
if(w==="INDEX"){let r=G(a[0]);if(!r)return E("#VALUE!");let h=r[3]-r[1]+1,w2=r[2]-r[0]+1,row,col;if(a.length===2){let x=N(a[1]);if(R(x))return x;if(h===1&&w2>1){row=1;col=x}else{row=x;col=1}}else{row=N(a[1]);if(R(row))return row;col=N(a[2]);if(R(col))return col}if(row<1||col<1)return E("#VALUE!");if(row>h||col>w2)return E("#REF!");return C((r[0]+col-1)*1000+r[1]+row-1)}
if(w==="LEFT"||w==="RIGHT"){let v=A(a[0]);if(R(v))return v;let s=tx(v);if(R(s))return s;let k=1;if(a[1]){k=N(a[1]);if(R(k))return k}if(k<0)return E("#VALUE!");return w==="LEFT"?s.slice(0,k):k===0?"":k>=s.length?s:s.slice(-k)}
if(w==="LEN"){let v=A(a[0]);if(R(v))return v;let s=tx(v);return R(s)?s:s.length}
if(w==="DATE"){let y=N(a[0]);if(R(y))return y;let m=N(a[1]);if(R(m))return m;let d=N(a[2]);if(R(d))return d;if(y<1900||y>9999)return E("#NUM!");let s=(Date.UTC(y,m-1,d)+U0)/864e5;return s>=61&&s<=2958465?s:E("#NUM!")}
let v=A(a[0]);if(R(v))return v;let x=tn(v);if(R(x))return x;let f=Math.floor(x);if(f<61||f>2958465)return E("#NUM!");let t=new Date(f*864e5-U0);return w==="YEAR"?t.getUTCFullYear():w==="MONTH"?t.getUTCMonth()+1:t.getUTCDate()};
const rc=(n,t,s)=>{let k=n[0];if(k==="r"){let id=n[1]*1000+n[2],c=B.get(id);return id===t||!s.has(id)&&c?.f&&s.add(id)&&rc(c.f,t,s)}if(k==="g"){let r=G(n);for(let[id,c]of B)if(c.f&&id%1000>=r[1]&&id%1000<=r[3]&&(id/1000|0)>=r[0]&&(id/1000|0)<=r[2]){if(id===t)return true;if(!s.has(id)){s.add(id);if(rc(c.f,t,s))return true}}return false}if(k==="p")return rc(n[1],t,s);if(k==="u")return rc(n[2],t,s);if(k==="o")return rc(n[2],t,s)||rc(n[3],t,s);if(k==="f"){for(let a of n[2])if(rc(a,t,s))return true}return false};
const M=v=>v==null?"0":typeof v==="number"?""+v:typeof v==="string"?JSON.stringify(v):typeof v==="boolean"?v?"TRUE":"FALSE":v.e;
const run=id=>{let s=fs.readFileSync(I+"/"+id+"/workbook.txt","utf8");B=new Map();Y=new Set();let f=[];
for(let ln of s.split("\n")){if(!ln)continue;let[rf,ct]=ln.split("\t"),key=(rf.charCodeAt(0)-65)*1000+ +rf.slice(1),c;
if(ct[0]==="="){T=tok(ct.slice(1));P=0;c={f:Q(0)};f.push([rf,key])}else if(ct[0]==="'")c={v:ct.slice(1)};else if(ct==="TRUE"||ct==="FALSE")c={v:ct==="TRUE"};else if(/^-?\d+(\.\d+)?$/.test(ct))c={v:+ct};else c={v:ct};B.set(key,c)}
for(let[id,c]of B)if(c.f&&rc(c.f,id,new Set([id])))Y.add(id);
let o="";for(let[rf,key]of f)o+=rf+"\t"+M(C(key))+"\n";fs.mkdirSync(O+"/"+id,{recursive:true});fs.writeFileSync(O+"/"+id+"/values.txt",o)};
for(let id of fs.readdirSync(I))try{run(id)}catch{}
