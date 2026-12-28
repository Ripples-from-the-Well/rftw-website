/* Outlines. Rings of color spread from Uganda's border, the border becomes a person, and then one person at a time. */
(()=>{let G,pr,cv,P=[],U,mt,d;
/* ground, then the ring colors from the outline outwards */
const C=[0,['#2C2337','#F2F2F2','#68A9B9','#1D7A8D','#4a3c5c'],['#68A9B9','#F7F7F7','#2C2337','#1D7A8D','#8cc3d0'],['#4f642b','#FFC591','#FC7A1E','#778E4E','#3f5122'],['#AF4429','#1D2022','#FC7A1E','#FFC591','#8f331c']].map(a=>a&&a.map(H.rgb));
const Z=[0,1,1,1,.86];
O({hint:'Our mission has a face. Lots of them.',labels:['Meet them','Who’s next?','Who’s next?','Who’s next?','Everyone',''],dur:(a,b)=>a===0||b===0?2.6:1.5,ease:t=>H.prev===0||H.i===0?t:1-Math.pow(1-t,2.4),live:true,
css:`#op[data-step="2"] #wd{color:#1D2022}#op #tx .end,#op[data-step="5"] #nv{display:none}
#en{position:absolute;left:0;right:0;bottom:0;background:#1D2022fb;padding:clamp(22px,3.6vh,38px) var(--pad);display:flex;gap:clamp(24px,4vw,64px);align-items:center;justify-content:space-between;transform:translateY(20px)}#en.on{transform:none!important}#op #en h2{font-size:clamp(24px,2.55vw,42px);line-height:1.16;max-width:24em}#en .rowb{flex:none}
#op.narrow #wd{top:0;bottom:0;padding:26px 20px 24px;align-content:space-between}#op.narrow #tx{align-items:start}#op.narrow #tx h2{font-size:clamp(34px,10.2vw,48px)}#op.narrow #nv{color:#F7F7F7}#op.narrow #en{flex-direction:column;align-items:flex-start;gap:16px;padding:22px 20px 24px}#op.narrow #en h2{font-size:clamp(21px,6vw,25px)}#op.narrow #en .rowb{gap:9px;flex-wrap:nowrap}#op.narrow #en .cta{padding:0 14px}
#op.narrow[data-step="2"] #wd{color:#F7F7F7}#op.narrow #tx [data-on="1"]{--w:1.2s}
#op.narrow.short #tx h2{font-size:32px}`,
async build(H){const im=await Promise.all([1,2,3,4].map(i=>H.img(`cut-${i}.webp`)));H.stage.innerHTML=`<canvas aria-hidden="true"></canvas>${H.words({cta:[]})}<div id="en" data-on="5"><h2>${H.FULL}</h2><div class="rowb">${H.cta('Sponsor a child','/sponsor')}${H.cta('Get involved','/get-involved','b')}${H.back()}</div></div>`;
 cv=H.q('canvas');G=H.gl(cv);mt=G.tex(H.map);const f=H.ugField();U=G.flt(f.w,f.h,f.s);
 /* distance from each outline, in units of the person's height, over a field 4 wide and 2.2 tall */
 const w=512,h=282,u=128;for(const m of im){await H.rest();P.push((()=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.imageSmoothingQuality='high';const mw=m.width/m.height*u;x.drawImage(m,w/2-mw/2,h-u,mw,u);const a=x.getImageData(0,0,w,h).data,f=new Uint8Array(w*h);for(let i=0;i<w*h;i++)f[i]=a[i*4+3]>110;const s=H.sdf(f,w,h,2);for(let i=0;i<s.length;i++)s[i]/=u;return{t:G.tex(m,{pre:true}),s:G.flt(w,h,s),r:m.width/m.height}})())}
 pr=G.prog(`uniform sampler2D m,s,us,mp;uniform vec4 B;uniform float cx,ph,Rr,ar,dk,mo,pw,ug;uniform vec3 c0,c1,c2,c3,c4;
 vec3 pal(float n){float k=mod(n,4.);return k<.5?c1:k<1.5?c2:k<2.5?c3:c4;}
 void main(){vec2 p=PX();vec2 l=p-B.xy;if(l.x<0.||l.y<0.||l.x>B.z||l.y>B.w){o=vec4(0.);return;}
 vec2 q=vec2(l.x-cx,B.w-l.y)/ph;float D=texture(s,vec2(q.x/4.+.5,1.-q.y/2.2)).r;
 if(ug>.5){vec2 uv=muv(p),cu=clamp(uv,.004,.996);float Du=(texture(us,cu).r+length(uv-cu))*M.z/ph;D=mix(Du,D,mo);}
 D+=.006*sin(q.x*9.+T*.5)*smoothstep(0.,.3,D);float aa=1.4/ph;float a=smoothstep(Rr+aa,Rr-aa,D);
 float g=pow(max(D-.012,0.)/.075,.8)-T*.05;float n=floor(g),f=fract(g),w=fwidth(g),fa=clamp(1.-D/1.35,0.,1.);fa*=fa*.92;
 vec3 c=mix(mix(c0,pal(n+400.),fa),mix(c0,pal(n+401.),fa),smoothstep(1.-w*1.2,1.,f));c=mix(c1,c,smoothstep(.012,.012+aa,D));
 if(ug>.5){float in_=smoothstep(aa,-aa,D);
 /* where the new outline is bigger than the country, the land stretches to fill it */
 vec2 uv=clamp(muv(p),.004,.996),e=vec2(.006,0.);float S=texture(us,uv).r;vec2 gr=vec2(texture(us,uv+e).r-texture(us,uv-e).r,texture(us,uv+e.yx).r-texture(us,uv-e.yx).r)/.012;vec2 at=uv-gr*max(S+.012,0.);
 c=mix(c,mix(land(mp,M.xy+at*M.zw),c1,smoothstep(.45,1.,mo)),in_*(1.-smoothstep(.97,1.,mo)));}
 vec2 t=vec2(q.x/ar+.5,1.-q.y);vec4 k=(t.x<0.||t.x>1.||t.y<0.)?vec4(0.):texture(m,t);k*=pw;c=c*(1.-k.a)+k.rgb;c*=1.-dk*(1.-smoothstep(0.,.42,l.y/B.w));
 o=vec4(c,1.)*a;}`);G.g.enable(G.g.BLEND);G.g.blendFunc(G.g.ONE,G.g.ONE_MINUS_SRC_ALPHA)},
size(H){d=H.cv(cv,1.75)},
draw(i,b,cx,ph,R,t,H,o={}){const p=P[i-1],c=C[i];pr.use(t).t('m',p.t,0).t('s',p.s,1).t('us',U,2).t('mp',mt,3).u('B',...b).u('cx',cx).u('ph',ph).u('Rr',R).u('ar',p.r).u('dk',o.dk||0).u('ug',o.ug?1:0).u('mo',o.mo||0).u('pw',o.pw??Math.min(1,R/.3));for(let k=0;k<5;k++)pr.u('c'+k,c[k]);G.quad()},
frame(t,dt,H){const g=G.g,p=H.p,mv=Math.abs(p-H.i)>1e-4,q=mv?Math.abs(p-H.prev)/Math.abs(H.i-H.prev):1,n=H.narrow;t%=2000;const cx=n?H.w*.5:H.w*.72,ph=n?Math.min(H.h*.56,H.w*1.15):Math.min(H.h*.93,H.w*.56),all=[0,0,H.w,H.h];
 const one=(i,R)=>this.draw(i,all,cx,ph*Z[i],R,t,H,{dk:n?.5:0});
 /* the map to the first person: rings leave the border, then the border itself turns into them */
 const born=(i,e)=>{const m=H.sm(.34,.8,e);this.draw(i,all,cx,ph*Z[i],e<.001?-9:Math.pow(H.clamp(e/.8),1.7)*3,t,H,{ug:1,mo:m,pw:H.sm(.6,.92,e),dk:n?.5*m:0})};
 const four=e=>{const b=H.q('#en').offsetHeight-2,w=H.w/4,h=H.h-b;for(let j=0;j<4;j++){const u=H.sm(j*.14,.55+j*.14,e);if(u<=0)continue;const r=P[j].r;this.draw(j+1,[j*w,(1-u)*H.h,w,h],w*.5,Math.min(h*(n?.62:.88),w*(n?1.55:.98)/Math.max(.62,r)),3,t,H)}};
 G.view();g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);
 if(!mv){H.i===5?four(1):H.i&&one(H.i,4);return}
 if(H.prev===0)H.i===5?four(q):born(H.i,q);else if(H.i===0)born(H.prev>4?4:H.prev,1-q);else if(H.i===5){one(H.prev,4);four(q)}else if(H.prev===5){four(1);one(H.i,q*q*2.4)}else{one(H.prev,4);one(H.i,q*q*2.4+.001)}
}})})();
