/* Device-limit calculations. PDK extraction and generic teaching models stay separate. */
(function(root){
'use strict';
const P=root.Physics||(typeof require==='function'?require('./model.js'):null);
function threshold(table,L,d){
  const target=1e-7*7/L; // Constant-current convention: 100 nA × W/L, W=7 µm.
  let a={g:0,i:P.interpolate(table,0,d).i};
  for(let k=1;k<=90;k++){
    const b={g:k*.02,i:P.interpolate(table,k*.02,d).i};
    if(a.i<=target&&b.i>=target&&b.i>a.i){
      const lo=Math.log(Math.max(a.i,1e-30)),hi=Math.log(Math.max(b.i,1e-30));
      return {v:a.g+(b.g-a.g)*(Math.log(target)-lo)/(hi-lo),target};
    }
    a=b;
  }
  return {v:null,target};
}
function dibl(table,L,high=1.8){
  const low=.1,a=threshold(table,L,low),b=threshold(table,L,high);
  return {low,high,vtLow:a.v,vtHigh:b.v,target:a.target,mvPerV:a.v!==null&&b.v!==null&&high>low?(a.v-b.v)/(high-low)*1e3:null};
}
function early(table,{g=1.2,d=1.5,L=.15,teaching=false,lambda=.08}={}){
  const at=v=>teaching?P.teaching(g,v,L,false,false,lambda):P.interpolate(table,g,v);
  const a=at(d),lo=Math.max(0,d-.02),hi=Math.min(1.8,d+.02),gd=(at(hi).i-at(lo).i)/(hi-lo);
  const valid=a.region==='Saturation'&&a.i>1e-12;
  if(!valid)return {valid:false,i:a.i,sat:a.sat,region:a.region,gd:null,ro:null,va:null,xIntercept:null};
  if(gd<=1e-15)return {valid:true,i:a.i,sat:a.sat,region:a.region,gd:0,ro:Infinity,va:Infinity,xIntercept:-Infinity};
  const ro=1/gd,va=a.i/gd-d;
  return {valid:true,i:a.i,sat:a.sat,region:a.region,gd,ro,va,xIntercept:-va};
}
function breakdown(d,bv=8,resistanceK=1){
  const leak=1e-9*(1-Math.exp(-Math.max(0,d)/.05));
  const load=Math.max(0,d-bv)/(resistanceK*1e3);
  return {i:leak+load,leak,load,onset:d>=bv,overdrive:Math.max(0,d-bv)};
}
function punch(L=.4,logNa=17,d=2){
  const eps=11.7*8.8541878128e-14,q=1.602176634e-19,na=10**logNa,vbi=.8;
  const w=v=>Math.sqrt(2*eps*(vbi+Math.max(0,v))/(q*na))*1e4;
  const source=w(0),drain=w(d),sum=source+drain;
  const remaining=L-source;
  const reachV=L<=2*source?0:Math.max(0,(remaining/1e4)**2*q*na/(2*eps)-vbi);
  return {source,drain,sum,gap:Math.max(0,L-sum),overlap:Math.max(0,sum-L),reached:sum>=L,reachV,na,vbi};
}
root.EffectsPhysics={threshold,dibl,early,breakdown,punch};
if(typeof module!=='undefined')module.exports=root.EffectsPhysics;
})(typeof window!=='undefined'?window:globalThis);
