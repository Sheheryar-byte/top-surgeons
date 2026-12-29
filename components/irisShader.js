export default `
precision highp float;
uniform vec2 res, look; uniform float t;
float h(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
float n(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
void main(){
  vec2 p=(gl_FragCoord.xy*2.-res)/res.y*1.12;
  float c=cos(.42),s=sin(.42); p=mat2(c,-s,s,c)*p; p.x*=1.18; p.y*=.98;
  float R=length(p);
  vec2 q=p-look*.07*(1.-smoothstep(0.,1.,R));
  float r=length(q), a=atan(q.y,q.x);
  vec2 d=vec2(cos(a),sin(a));
  float wob=n(vec3(d*5.,r*3.-t*.35))-.5;
  vec2 w=vec2(cos(a+wob*.12),sin(a+wob*.12));
  float fine=pow(n(vec3(w*46.,r*2.5-t*.6)),4.);
  float mid=pow(n(vec3(w*19.+7.,r*4.-t*.4)),3.);
  float pupil=.21+.018*sin(t*1.3)+.008*sin(t*3.7);
  float inner=smoothstep(pupil,pupil+.05,r);
  float warm=inner*(1.-smoothstep(.3,.62+.22*n(vec3(d*9.,t*.2)),r));
  float cool=smoothstep(.34,.56,r)*(1.-smoothstep(.72,1.02,r+.2*(n(vec3(d*14.,3.))-.5)));
  vec3 col=vec3(.01,.04,.08)*(1.-smoothstep(.9,1.,r));
  col+=warm*(fine*3.2+mid*1.3)*mix(vec3(1.,.86,.62),vec3(1.,.4,.08),smoothstep(pupil,.52,r));
  col+=cool*(fine*2.6+mid*1.1)*mix(vec3(.05,.45,.6),vec3(.25,.9,1.),mid);
  col+=vec3(1.,.8,.55)*exp(-pow((r-pupil-.035)*24.,2.))*(.35+mid);
  vec2 g=q*42.; vec3 cell=vec3(floor(g),1.);
  float spark=step(.9,h(cell))*smoothstep(.28,0.,length(fract(g)-.5))*(.5+.5*sin(t*3.+h(cell+1.)*30.));
  col+=spark*smoothstep(.45,.6,r)*(1.-smoothstep(.85,.98,r))*mix(vec3(.3,.9,1.),vec3(1.,.65,.3),h(cell+2.))*1.8;
  float rim=exp(-pow((R-.98)*22.,2.));
  col+=rim*mix(vec3(.04,.2,.35),vec3(.9,.45,.28),smoothstep(-.2,1.,dot(p/max(R,.01),vec2(-.7,.7))))*(.8+.2*sin(t+a*3.));
  col+=vec3(.35,.6,.8)*exp(-pow((R-.86)*9.,2.))*smoothstep(.2,1.,dot(p/max(R,.01),vec2(-.8,.6)))*.35;
  col+=vec3(.3,.85,1.)*cool*exp(-pow((r-fract(t*.18)*1.2)*14.,2.))*.25;
  col*=smoothstep(pupil-.008,pupil+.012,r);
  col+=vec3(.9,.95,1.)*smoothstep(.035,0.,length(q-vec2(-.08,.09)))*.8;
  col=1.-exp(-col*1.25);
  float alpha=max(1.-smoothstep(.96,1.05,R),max(col.r,max(col.g,col.b)));
  gl_FragColor=vec4(col,alpha);
}`;
