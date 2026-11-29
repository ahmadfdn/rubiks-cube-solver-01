import fs from'node:fs';
let U=Uint8Array,W=Uint16Array,I=Int8Array,L=Int32Array,{min,max}=Math,F='URFDLB',Z=2187,H=2048,
CF=[8,9,20,6,18,38,0,36,47,2,45,11,29,26,15,27,44,24,33,53,42,35,17,51],
EF=[5,10,7,19,3,37,1,46,32,16,28,25,30,43,34,52,23,12,21,41,50,39,48,14],
ar=(n,f)=>I.from({length:n},(_,i)=>f(i)),E=[0,1,2,3,4,5,6,7,8,9,10,11],M=[],
K=(p=E.slice(0,8),o=0,e=E,f=0,d=1)=>({p:I.from(p),o:o?I.from(o):new I(8),e:I.from(e),f:f?I.from(f):new I(12),d}),
X=(a,b,r=K())=>{for(let i=0,k,s=a.d>0?1:2;i<12;i++){if(i<8)k=b.p[i],r.p[i]=a.p[k],r.o[i]=(a.o[k]+s*b.o[i])%3;k=b.e[i],r.e[i]=a.e[k],r.f[i]=a.f[k]^b.f[i]}r.d=a.d*b.d;return r},
iv=c=>{let r=K(),i=0;for(;i<12;i++){if(i<8)r.p[c.p[i]]=i,r.o[c.p[i]]=(3-c.o[i])%3;r.e[c.e[i]]=i,r.f[c.e[i]]=c.f[i]}return r},
fc=k=>F[k/9|0],
ps=s=>{let c=K(),i=0,j,o,b;for(;i<8;i++){for(o=0,b=i*3;!'UD'.includes(s[CF[b+o]]);o++);for(j=0;j<8;j++)if(s[CF[b+o]]==fc(CF[j*3])&&s[CF[b+(o+1)%3]]==fc(CF[j*3+1]))c.p[i]=j;c.o[i]=o}for(i=0;i<12;i++)for(j=0;j<12;j++){let x=s[EF[i*2]]+s[EF[i*2+1]],y=fc(EF[j*2])+fc(EF[j*2+1]);if(x==y)c.e[i]=j,c.f[i]=0;if(x==y[1]+y[0])c.e[i]=j,c.f[i]=1}return c};
for(let a of[[0,1,2,3,0,1,2,3,0,0],[0,3,7,4,0,11,4,8,2,0],[0,4,5,1,1,8,5,9,1,1],[4,7,6,5,4,7,6,5,0,0],[1,5,6,2,2,9,6,10,1,0],[2,6,7,3,3,10,7,11,1,1]]){let b=K(),c=b,i=0;for(;i<4;i++){b.p[a[i]]=a[i+3&3];if(a[8])b.o[a[i]]=i&1?3-a[8]:a[8];b.e[a[i+4]]=a[4+(i+3&3)];b.f[a[i+4]]=a[9]}for(i=0;i<3;i++)M.push(c),c=X(c,b)}
let ID=K(),U3=K([0,3,7,4,1,2,6,5],[2,1,2,1,1,2,1,2],[8,0,11,4,9,2,10,6,1,3,7,5],ar(12,i=>i<8)),
u4=[1,2,3,0,5,6,7,4],U4=K(u4,0,[...u4,9,10,11,8],ar(12,i=>i>>3)),
AX=[ID,U3,X(U3,U3)],J=(c,a)=>a?X(X(AX[a],c),AX[3-a]):c,
AU=[0,2,1].map(a=>ar(18,m=>((m/3|0)%3+a)%3*3+(m>8?9:0)+m%3)),A1=AU[2],A2=AU[1],G=[ID];
for(let g of[K([5,4,7,6,1,0,3,2],0,[6,5,4,7,2,1,0,3,9,8,11,10]),U4,X(U4,U4),K([1,0,3,2,5,4,7,6],0,[2,1,0,3,6,5,4,7,9,8,11,10],0,-1)])G=[...G,...G.map(x=>X(x,g))];
let SI=G.map(a=>G.findIndex(b=>X(a,b).e.every((v,i)=>v==i))),
C=(n,k)=>{let r=1,i=0;for(;i<k;)r=r*(n-i)/++i;return n<k?0:r},
gf=e=>e.reduce((v,x,i)=>i<11?v*2+x:v,0),gt=c=>c.reduce((v,x,i)=>i<7?v*3+x:v,0),
gs=e=>{let s=0,k=0,j=12;while(j--)if(e[j]>7)s+=C(11-j,++k);return s},
co=c=>[gf(c.f),gt(c.o),gs(c.e)],
gp=(a,o,n)=>{let r=0,i=0,j,c;for(;i<n-1;i++){for(c=0,j=i+1;j<n;j++)if(a[o+j]<a[o+i])c++;r=(r+c)*(n-1-i)}return r},
A=new W(36864),T=new W(39366),V=new W(8910),Y=new W(34992),SF=new W(32768),
a0=new I(12),b0=new I(12),c0=new I(12),O=new L(1013760).fill(-1),RP=new L(64430),SY=new W(64430),nC=0,i,j,k,m,s,v,p;
for(i=0;i<H;i++){for(v=i,p=0,k=11;k--;)a0[k]=v&1,p^=v&1,v>>=1;a0[11]=p;for(m=0;m<18;m++){let q=M[m];for(k=0;k<12;k++)b0[k]=a0[q.e[k]]^q.f[k];A[i*18+m]=gf(b0)}for(s=0;s<16;s++){let g=G[s];for(k=0;k<12;k++)b0[g.e[k]]=a0[k];SF[i*16+s]=gf(b0)}}
for(i=0;i<Z;i++){for(v=i,p=0,k=7;k--;)a0[k]=v%3,v=v/3|0,p+=a0[k];a0[7]=(3-p%3)%3;for(m=0;m<18;m++){let q=M[m];for(k=0;k<8;k++)b0[k]=(a0[q.p[k]]+q.o[k])%3;T[i*18+m]=gt(b0)}for(s=0;s<16;s++){let g=G[s];for(k=0;k<8;k++)b0[g.p[k]]=g.d>0?a0[k]:(3-a0[k])%3;Y[i*16+s]=gt(b0)}}
for(i=0;i<495;i++){let ss=[],sx=[];for(v=i,k=4,j=0;j<12;j++){let c=C(11-j,k);if(v>=c)v-=c,k--,a0[j]=8;else a0[j]=0}for(m=0;m<18;m++){for(j=0;j<12;j++)b0[j]=a0[M[m].e[j]];V[i*18+m]=gs(b0)}for(s=0;s<16;s++){let g=G[s],q=g.f[8];for(j=0;j<12;j++)b0[g.e[j]]=a0[j],c0[g.e[j]]=g.f[j]^(a0[j]?q:0);ss[s]=gs(b0)*H;sx[s]=gf(c0)}for(j=0;j<H;j++){let w=i*H+j;if(O[w]!=-1)continue;let c=nC++,o=0;RP[c]=w;for(s=0;s<16;s++){let r=ss[s]+(SF[j*16+s]^sx[s]);if(r==w)o|=1<<s;if(O[r]==-1)O[r]=c<<4|SI[s]}SY[c]=o}}
let CM=new L(nC*18),D=new U(nC*Z).fill(11);
for(i=0;i<nC;i++)for(m=0;m<18;m++)CM[i*18+m]=O[V[(RP[i]>>11)*18+m]*H+A[(RP[i]&2047)*18+m]];
{let q=new L(86e4),r=new L(86e4),a=1,b=0,d,x,c,t,N=D.length,ex=(c,t,G,u)=>{for(m=0;m<18;m++){let p=CM[c*18+m],C=p>>>4,w=Y[T[t*18+m]*16+(p&15)];if(D[C*Z+w]>10)for(s=0;s<16;s++)if(SY[C]>>s&1){let y=C*Z+Y[w*16+s];if(D[y]>10){D[y]=G;if(u)r[b++]=y}}}};D[0]=0;for(d=0;d<8;d++){b=0;for(i=0;i<a;i++)x=q[i],c=x/Z|0,ex(c,x-c*Z,d+1,d<7);if(d<7)[q,r,a]=[r,q,b]}for(x=0;x<N;x++)if(D[x]==8)c=x/Z|0,ex(c,x-c*Z,9,0);for(x=0;x<N;x++)if(D[x]>10){c=x/Z|0;t=x-c*Z;for(m=0;m<18;m++){let p=CM[c*18+m];if(D[(p>>>4)*Z+Y[T[t*18+m]*16+(p&15)]]==9){D[x]=10;break}}}}
let M2=[0,1,2,4,7,9,10,11,13,16],IM=new U(18),kn=(n,f)=>[0,1,2,3,4,5,6].map(l=>ar(n,x=>x).filter(x=>l>5||f(x)!=l&&f(x)!=l-3)),N1=kn(18,m=>m/3|0),N2=kn(10,i=>M2[i]/3|0);
for(m of M2)IM[m]=1;
let NM=N1[6].filter(m=>!IM[m]),
pm=(N,o,n,y)=>{let r=new W(N*10);for(i=0;i<N;i++){let u=E.slice(o,o+n),f=n>4?5040:6,x=i;for(k=0;k<n;k++)a0[o+k]=u.splice(x/f|0,1)[0],x%=f,f/=n-1-k||1;for(m=0;m<10;m++){let c=M[M2[m]][y];for(k=o;k<o+n;k++)b0[k]=a0[c[k]];r[i*10+m]=gp(b0,o,n)}}return r},
C2=pm(40320,0,8,'p'),E2=pm(40320,0,8,'e'),S2=pm(24,8,4,'e'),
pb=P=>{let N=967680,t=new U(N).fill(99),q=new L(N),h=0,w=1;t[0]=0;while(h<w){let x=q[h++],d=t[x]+1,p=x/24|0,s=x-p*24;for(m=0;m<10;m++){let y=P[p*10+m]*24+S2[s*10+m];if(t[y]>98)t[y]=d,q[w++]=y}}return t},
PC=pb(C2),PE=pb(E2),im=m=>(m/3|0)*3+2-m%3,mn=m=>F[m/3|0]+['','2',"'"][m%3],
h=(f,t,s)=>{let q=O[s*H+f];return D[(q>>>4)*Z+Y[t*16+(q&15)]]},
hm=(f,t,s,m)=>h(A[f*18+m],T[t*18+m],V[s*18+m]),
tb=[0,1,2,3].map(()=>K()),w0=K(),w1=K(),P=new I(32),TL=new I(8),
e=process.env,DI=e.MAKEFUN_INPUT_DIR??'/input',DO=e.MAKEFUN_OUTPUT_DIR??'/output',
S=fs.readdirSync(DI).sort().map(id=>{let c=ps(fs.readFileSync(`${DI}/${id}/cube.txt`,'utf8').trim()),ic=iv(c);return{id,rt:[0,1,2,3,4,5].map(i=>({c:J(i>2?ic:c,i%3),q:i>2,ax:i%3})),b:0,l:22,r:new Set()}}),
B=23e7,N=0,
R=(z,K,t0,D,q,C,g=0,w=-1)=>{
let D1=K-t0;if(D1<0||K>=z.l||C<=0||(g>0&&z.l<=g))return;
if(g>=0){let y=K*64+t0*8+w+1;if(z.r.has(y))return;z.r.add(y)}
let n=0,sp=()=>K>=z.l||(g>0&&z.l<=g)||n>=C,
go=(o,r,f,u)=>{
if(sp())return;
if(r){for(let m of r<2?NM:N1[6]){let a=m/3|0;if(f<6&&(a==f||f==a-3))continue;TL[r-1]=m;go(o,r-1,a,X(M[m],u,tb[r-1]));if(sp())return}return}
let [f0,u0,s0]=co(u),L0=min(z.l-1-K,z.b?D:99);
if(L0<0||h(f0,u0,s0)>D1)return;
let [a1,b1,c1]=co(J(u,1)),[x1,y1,z1]=co(J(u,2)),U0=AU[o.ax],p=0,
f2=(d,t,c,e,s,l)=>{n++;if(++p>q||PC[c*24+s]>t||PE[e*24+s]>t)return 0;if(!t)return 1;for(let j of N2[l]){let a=M2[j];P[d]=a;if(f2(d+1,t-1,C2[c*10+j],E2[e*10+j],S2[s*10+j],a/3|0))return 1;if(p>q)return 0}return 0},
p2=()=>{let a=u,k=0;if(L0<0)return;for(;k<D1;k++)a=X(a,M[P[k]],k&1?w1:w0);let c=gp(a.p,0,8),e=gp(a.e,0,8),s=gp(a.e,8,4),v=max(PC[c*24+s],PE[e*24+s]);if(v>L0)return;for(let d2=v,l=D1?P[D1-1]/3|0:6;d2<=L0&&K+d2<z.l;d2++){p=0;if(f2(D1,d2,c,e,s,l)){let b=[...P.slice(0,D1+d2),...TL.slice(0,t0)].map(x=>U0[x]);z.b=o.q?b.reverse().map(im):b;z.l=b.length;L0=min(z.l-1-K,D);return}if(p>q)return}},
f1=(d,t,f,u,s,a,b,c,x,y,q,l)=>{if(++n>C)return;if(!t){if(!f&&!u&&!s&&(!d||!IM[P[d-1]]))p2();return}let G=N1[l],L=t+L0,k=0,m,p,w;if(t>1&&(h(f,u,s)>t||(L<11&&(h(a,b,c)>L||h(x,y,q)>L))))return;f*=18,u*=18,s*=18;if(t<2){for(;k<G.length;k++)if(m=G[k],!IM[m]&&!V[s+m]&&!A[f+m]&&!T[u+m]){if(L<12&&(hm(a,b,c,A1[m])>L-1||hm(x,y,q,A2[m])>L-1))continue;P[d]=m;p2();if(sp())return}return}a*=18,b*=18,c*=18,x*=18,y*=18,q*=18;for(;k<G.length;k++){m=G[k],p=A1[m],w=A2[m],P[d]=m;f1(d+1,t-1,A[f+m],T[u+m],V[s+m],A[a+p],T[b+p],V[c+p],A[x+w],T[y+w],V[q+w],m/3|0);if(sp())return}};
f1(0,D1,f0,u0,s0,a1,b1,c1,x1,y1,z1,6)
};
for(let v=w<0?0:w;v<(w<0?6:w+1);v++){go(z.rt[v],t0,6,z.rt[v].c);if(sp())break}
N+=n
};
for(let s of S){for(let d=0;d<12&&!s.b;d++)R(s,d,0,12,2e4,1e5,-1);for(let k=0;k<12;k++)for(let t=0;t<=(k>10?4:min(3,k));t++)R(s,k,t,19-k,k<10?4e3:800,25e5)}
let T3=[4,3,2],T5=[4,3,2,1,0],wv=f=>{for(let v=0;v<6;v++)f(v)},Q=(k,t,D,c,m,v=-1,g=1)=>{for(let s of[...S].sort((a,b)=>b.l-a.l))if(N<B&&s.l>=m)R(s,k,t,min(s.l-1-k,D),300,min(c,B-N),g?s.l-1:0,v)};
for(let t of T5)Q(12,t,6,3e6,t==1?17:0,-1,0);
for(let m of[19,18])wv(v=>{for(let t of m>18?T5:T3)Q(13,t,m-14,25e5,m,v)});
wv(v=>{for(let[k,t,c]of[[14,4,15e6],[14,3,15e6],[15,4,36e6]])Q(k,t,k>14?2:4,c,18,v)});
wv(v=>{for(let t of T3)Q(13,t,3,3e6,17,v);for(let t of[4,3])Q(14,t,2,14e6,17,v)});
for(let k of[12,13])for(let t of T3)Q(k,t,15-k,15e6,16);
for(let s of S){let p=`${DO}/${s.id}`;fs.mkdirSync(p,{recursive:true});fs.writeFileSync(p+'/solution.txt',(s.b||[]).map(mn).join(' ')+'\n')}
