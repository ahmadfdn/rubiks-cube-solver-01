import fs from'node:fs';
const U8=Uint8Array,U16=Uint16Array,I8=Int8Array,I32=Int32Array,{min,max}=Math,F='URFDLB',
CF=[8,9,20,6,18,38,0,36,47,2,45,11,29,26,15,27,44,24,33,53,42,35,17,51],
EF=[5,10,7,19,3,37,1,46,32,16,28,25,30,43,34,52,23,12,21,41,50,39,48,14],
CC='URF UFL ULB UBR DFR DLF DBL DRB'.split(' '),EC='UR UF UL UB DR DF DL DB FR FL BL BR'.split(' '),
e12=[0,1,2,3,4,5,6,7,8,9,10,11],p8=e12.slice(0,8),M=[],
mk=(p=p8,o?,e=e12,f?,d=1)=>({p:I8.from(p),o:o?I8.from(o):new I8(8),e:I8.from(e),f:f?I8.from(f):new I8(12),d}),
cp=(a,b,r=mk())=>{
let s=a.d>0?1:2,i=0;
for(;i<8;i++){let k=b.p[i];r.p[i]=a.p[k];r.o[i]=(a.o[k]+s*b.o[i])%3}
for(i=0;i<12;i++){let k=b.e[i];r.e[i]=a.e[k];r.f[i]=a.f[k]^b.f[i]}
r.d=a.d*b.d;return r
},
iv=c=>{
let r=mk(),i=0;
for(;i<8;i++){r.p[c.p[i]]=i;r.o[c.p[i]]=(3-c.o[i])%3}
for(i=0;i<12;i++){r.e[c.e[i]]=i;r.f[c.e[i]]=c.f[i]}
return r
},
cj=(c,g)=>{
let r=mk(),i=0;
for(;i<8;i++){let q=c.p[i];r.p[g.p[i]]=g.p[q];r.o[g.p[i]]=(g.o[i]+c.o[i]+3-g.o[q])%3}
for(i=0;i<12;i++){let q=c.e[i];r.e[g.e[i]]=g.e[q];r.f[g.e[i]]=c.f[i]^g.f[i]^g.f[q]}
return r
};
for(let a of[[0,1,2,3,0,1,2,3,0,0],[0,3,7,4,0,11,4,8,2,0],[0,4,5,1,1,8,5,9,1,1],[4,7,6,5,4,7,6,5,0,0],[1,5,6,2,2,9,6,10,1,0],[2,6,7,3,3,10,7,11,1,1]]){
let b=mk(),c=b,i=0;
for(;i<4;i++){b.p[a[i]]=a[i+3&3];if(a[8])b.o[a[i]]=i&1?3-a[8]:a[8];b.e[a[i+4]]=a[4+(i+3&3)];if(a[9])b.f[a[i+4]]=1}
for(i=0;i<3;i++){M.push(c);c=cp(c,b)}
}
const ps=s=>{
let c=mk(),i=0;
for(;i<8;i++){let o=0,b=i*3;while(s[CF[b+o]]!='U'&&s[CF[b+o]]!='D')o++;c.p[i]=CC.indexOf(s[CF[b+o]]+s[CF[b+(o+1)%3]]+s[CF[b+(o+2)%3]]);c.o[i]=o}
for(i=0;i<12;i++){let a=s[EF[i*2]],b=s[EF[i*2+1]],j=EC.indexOf(a+b),o=0;if(j<0){j=EC.indexOf(b+a);o=1}c.e[i]=j;c.f[i]=o}
return c
},
ID=mk(),U3=mk([0,3,7,4,1,2,6,5],[1,2,1,2,2,1,2,1],[8,0,11,4,9,2,10,6,1,3,7,5],e12.map(i=>i<8?1:0)),
F2=mk([5,4,7,6,1,0,3,2],0,[6,5,4,7,2,1,0,3,9,8,11,10]),
U4=mk([1,2,3,0,5,6,7,4],0,[1,2,3,0,5,6,7,4,9,10,11,8],e12.map(i=>i>>3)),
LR=mk([1,0,3,2,5,4,7,6],0,[2,1,0,3,6,5,4,7,9,8,11,10],0,-1),
AX=[ID,U3,cp(U3,U3)],AU=[[0,1,2,3,4,5],[2,0,1,5,3,4],[1,2,0,4,5,3]].map(q=>I8.from({length:18},(_,m)=>q[m/3|0]*3+m%3)),
SI=new I8(16);
let G=[ID];
for(let g of[F2,U4,cp(U4,U4),LR])G=[...G,...G.map(x=>cp(x,g))];
for(let s=0;s<16;s++)for(let t=0;t<16;t++){let q=cp(G[s],G[t]);if(q.d==1&&q.p.every((v,i)=>v==i)&&q.e.every((v,i)=>v==i)){SI[s]=t;break}}
const C=(n,k)=>{let r=1,i=0;for(;i<k;i++)r=r*(n-i)/(i+1);return n<k?0:r},
gF=e=>{let v=0,i=0;for(;i<11;i++)v=v<<1|e[i];return v},
gT=c=>{let v=0,i=0;for(;i<7;i++)v=v*3+c[i];return v},
gS=e=>{let s=0,k=0,j=11;for(;j>=0;j--)if(e[j]>=8)s+=C(11-j,++k);return s},
gP=(a,o,n)=>{let r=0,i=0,j;for(;i<n-1;i++){let c=0;for(j=i+1;j<n;j++)if(a[o+j]<a[o+i])c++;r=(r+c)*(n-1-i)}return r},
sP=(a,o,n,x)=>{let av=[],f=1,i=0;for(;i<n;i++)av.push(o+i);for(i=2;i<n;i++)f*=i;for(i=0;i<n;i++){let q=x/f|0;x%=f;if(i<n-1)f/=n-1-i;a[o+i]=av.splice(q,1)[0]}},
FM=new U16(36864),TM=new U16(39366),SM=new U16(8910),ST=new U16(34992),SF=new U16(32768),SS=new U16(7920),SX=new U16(7920),LM=new U16(495),MS=new Int16Array(4096).fill(-1);
{
let a=new I8(12),b=new I8(12),i,j,k,m,s,v,p;
for(i=0;i<2048;i++){
for(v=i,p=0,k=10;k>=0;k--){a[k]=v&1;p^=v&1;v>>=1}a[11]=p;
for(m=0;m<18;m++){for(k=0;k<12;k++)b[k]=a[M[m].e[k]]^M[m].f[k];FM[i*18+m]=gF(b)}
for(s=0;s<16;s++){for(v=0,k=0;k<12;k++)if(G[s].e[k]<11&&a[k])v|=1<<10-G[s].e[k];SF[i*16+s]=v}
}
for(i=0;i<2187;i++){
for(v=i,p=0,k=6;k>=0;k--){a[k]=v%3;v=v/3|0;p+=a[k]}a[7]=(3-p%3)%3;
for(m=0;m<18;m++){for(k=0;k<8;k++)b[k]=(a[M[m].p[k]]+M[m].o[k])%3;TM[i*18+m]=gT(b)}
for(s=0;s<16;s++){let g=G[s];for(k=0;k<8;k++)b[g.p[k]]=g.d>0?a[k]:(3-a[k])%3;ST[i*16+s]=gT(b)}
}
for(i=0;i<495;i++){
let u=0,sl=8,m0=0;
for(v=i,k=4,j=0;j<12;j++){let c=C(11-j,k);if(v>=c){v-=c;k--;a[j]=sl++;m0|=1<<j}else a[j]=u++}
LM[i]=m0;MS[m0]=i;
for(m=0;m<18;m++){for(j=0;j<12;j++)b[j]=a[M[m].e[j]];SM[i*18+m]=gS(b)}
}
for(i=0;i<495;i++)for(s=0;s<16;s++){
let g=G[s],eq=g.f[8],nm=0,x=0;
for(k=0;k<12;k++){let q=LM[i]>>k&1;if(q)nm|=1<<g.e[k];if(g.e[k]<11&&(g.f[k]^(q?eq:0)))x|=1<<10-g.e[k]}
SS[i*16+s]=MS[nm];SX[i*16+s]=x
}
}
const RS=new I32(1013760).fill(-1),RP=new I32(64430),SY=new U16(64430);
let nC=0;
for(let sl=0;sl<495;sl++)for(let fl=0;fl<2048;fl++){
let raw=sl*2048+fl;if(RS[raw]!=-1)continue;
let c=nC++,msk=0;RP[c]=raw;
for(let s=0;s<16;s++){let r2=SS[sl*16+s]*2048+(SF[fl*16+s]^SX[sl*16+s]);if(r2==raw)msk|=1<<s;if(RS[r2]==-1)RS[r2]=c<<4|SI[s]}
SY[c]=msk
}
const CM=new I32(nC*18),PR=new U8(nC*2187).fill(10);
for(let c=0;c<nC;c++)for(let m=0;m<18;m++)CM[c*18+m]=RS[SM[(RP[c]>>11)*18+m]*2048+FM[(RP[c]&2047)*18+m]];
{
let cur=new I32(86e4),nxt=new I32(86e4),cL=1,nL=0,d,i,c,t;PR[0]=0;
const exp=(c,t,nd,pu)=>{
const set=x=>{if(PR[x]==10){PR[x]=nd;if(pu)nxt[nL++]=x}};
for(let m=0;m<18;m++){
let pk=CM[c*18+m],nc=pk>>>4,nt=ST[TM[t*18+m]*16+(pk&15)],ni=nc*2187+nt;
if(PR[ni]==10){set(ni);let ss=SY[nc];if(ss>1)for(let s=1;s<16;s++)if(ss>>s&1)set(nc*2187+ST[nt*16+s])}
}
};
for(d=0;d<8;d++){nL=0;for(i=0;i<cL;i++){let x=cur[i];c=x/2187|0;exp(c,x-c*2187,d+1,d<7)}if(d<7)[cur,nxt,cL]=[nxt,cur,nL]}
for(c=0;c<nC;c++)for(t=0;t<2187;t++)if(PR[c*2187+t]==8)exp(c,t,9,0)
}
const M2=[0,1,2,4,7,9,10,11,13,16],NM=[3,5,6,8,12,14,15,17],IM=new U8(18);
for(let m of M2)IM[m]=1;
const p2m=(N,o,n,ky,out)=>{
let a=new I8(12),b=new I8(12),i,mi,k;
for(i=0;i<N;i++){sP(a,o,n,i);for(mi=0;mi<10;mi++){let src=M[M2[mi]][ky];for(k=o;k<o+n;k++)b[k]=a[src[k]];out[i*10+mi]=gP(b,o,n)}}
return out
},
C2=p2m(40320,0,8,'p',new U16(403200)),E2=p2m(40320,0,8,'e',new U16(403200)),S2=p2m(24,8,4,'e',new U8(240)),
p2b=pm=>{
let N=967680,t=new U8(N).fill(255),q=new I32(N),h=0,tl=1;t[0]=0;
while(h<tl){let x=q[h++],d=t[x]+1,p=x/24|0,s=x-p*24;for(let mi=0;mi<10;mi++){let ni=pm[p*10+mi]*24+S2[s*10+mi];if(t[ni]==255){t[ni]=d;q[tl++]=ni}}}
return t
},
PC=p2b(C2),PE=p2b(E2),
mkN=(n,f)=>[0,1,2,3,4,5,6].map(l=>I8.from([...Array(n).keys()].filter(x=>l==6||f(x)!=l&&f(x)!=l-3))),
N1=mkN(18,m=>m/3|0),N2=mkN(10,i=>M2[i]/3|0),im=m=>(m/3|0)*3+2-m%3,mn=m=>F[m/3|0]+['','2',"'"][m%3],
h1=(f,t,s)=>{let q=RS[s*2048+f];return PR[(q>>>4)*2187+ST[t*16+(q&15)]]},
tb=[0,1,2,3].map(()=>mk()),w0=mk(),w1=mk(),P=new I8(32),TL=new I8(8),
I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',
S=fs.readdirSync(I).sort().map(id=>{
let cube=ps(fs.readFileSync(`${I}/${id}/cube.txt`,'utf8').trim()),ic=iv(cube),rt=[];
for(let q=0;q<2;q++)for(let ax=0;ax<3;ax++)rt.push({c:cj(q?ic:cube,AX[ax]),q,ax});
return{id,rt,b:null,l:22,r:new Set()}
}),B=24e7;
let gN=0;
function run(st,K,T,d2L,p2C,cap,once=1){
const d1=K-T;if(d1<0||K>=st.l||cap<=0)return;
if(once){let ky=K*8+T;if(st.r.has(ky))return;st.r.add(ky)}
let sN=0;const stop=()=>K>=st.l||sN>=cap,
go=(r,rem,nf,cur)=>{
if(stop())return;
if(rem){
for(let m of rem==1?NM:N1[6]){
let f=m/3|0;if(nf!=6&&(f==nf||nf==f-3))continue;
TL[rem-1]=m;let d=tb[rem-1];cp(M[m],cur,d);go(r,rem-1,f,d);if(stop())return
}
return
}
let fl0=gF(cur.f),tw0=gT(cur.o),sl0=gS(cur.e);if(h1(fl0,tw0,sl0)>d1)return;
let un=AU[r.ax],p2n=0,
f2=(d,tg,c,e,s,l)=>{
sN++;if(++p2n>p2C||PC[c*24+s]>tg||PE[e*24+s]>tg)return 0;
if(!tg)return 1;
for(let k=0,nx=N2[l];k<nx.length;k++){let mi=nx[k];P[d]=M2[mi];if(f2(d+1,tg-1,C2[c*10+mi],E2[e*10+mi],S2[s*10+mi],M2[mi]/3|0))return 1;if(p2n>p2C)return 0}
return 0
},
p2=()=>{
let rem=st.l-1-K;if(rem<0)return;
let u=cur,v=w0;for(let k=0;k<d1;k++){cp(u,M[P[k]],v);u=v;v=v==w0?w1:w0}
let c=gP(u.p,0,8),e=gP(u.e,0,8),s=gP(u.e,8,4),h=max(PC[c*24+s],PE[e*24+s]),d2C=st.b?min(rem,d2L):rem;
if(h>d2C)return;
let l=d1?P[d1-1]/3|0:6;p2n=0;
for(let d2=h;d2<=d2C&&K+d2<st.l;d2++){
if(f2(d1,d2,c,e,s,l)){
let sol=[...P.subarray(0,d1+d2),...TL.subarray(0,T)].map(x=>un[x]);
if(r.q)sol=sol.reverse().map(im);
st.b=sol;st.l=sol.length;return
}
if(p2n>p2C)return
}
},
f1=(d,tg,fl,tw,sl,l)=>{
if(++sN>cap)return;
if(!tg){if(!fl&&!tw&&!sl&&(!d||!IM[P[d-1]]))p2();return}
let nx=N1[l],fb=fl*18,t0=tw*18,sb=sl*18;
if(tg==1){for(let k=0;k<nx.length;k++){let m=nx[k];if(!IM[m]&&!SM[sb+m]&&!FM[fb+m]&&!TM[t0+m]){P[d]=m;p2();if(K>=st.l)return}}return}
if(h1(fl,tw,sl)>tg)return;
for(let k=0;k<nx.length;k++){let m=nx[k];P[d]=m;f1(d+1,tg-1,FM[fb+m],TM[t0+m],SM[sb+m],m/3|0);if(stop())return}
};
f1(0,d1,fl0,tw0,sl0,6)
};
for(let r of st.rt){go(r,T,6,r.c);if(stop())break}
gN+=sN
}
for(let s of S){
for(let d=0;d<12&&!s.b;d++)run(s,d,0,12,2e4,1e5,0);
for(let K=0;K<12;K++)for(let T=0;T<=(K==11?4:min(3,K));T++)run(s,K,T,K<9?11:19-K,K<10?8e3:K==10?2500:800,25e5)
}
for(let T=0;T<5;T++)for(let s of[...S].sort((a,b)=>b.l-a.l))if(gN<B&&(T<2||s.l>16))run(s,12,T,7,400,min(45e5,B-gN));
for(let mL of[19,18,17])for(let K=13;K<(mL>17?15:14);K++)for(let T=0;T<5;T++)for(let s of S)if(gN<B&&s.l>=mL)run(s,K,T,min(s.l-1-K,K==14?mL-15:mL-13),300,min(K==14?8e6:45e5,B-gN));
for(let[K,T]of[[12,2],[12,3],[12,4],[13,0],[13,1],[13,2]])for(let s of S)if(gN<B&&s.l==16)run(s,K,T,min(s.l-1-K,3),300,min(1e7,B-gN));
for(let s of S){fs.mkdirSync(`${O}/${s.id}`,{recursive:true});fs.writeFileSync(`${O}/${s.id}/solution.txt`,(s.b??[]).map(mn).join(' ')+'\n')}
