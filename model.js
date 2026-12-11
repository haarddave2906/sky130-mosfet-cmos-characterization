/* Deliberately transparent educational models. SI currents, voltages in V, lengths in µm. */
(function(root){
function teaching(g,d,L=1,p=false,depletion=false,lambda=.08){
 const vt=depletion?-.4:.55, ov=g-vt, beta=(p?90e-6:200e-6)*7/L;
 // Strong inversion only: cutoff is idealized, with no subthreshold current.
 let i=ov<=0?0:beta*(ov*Math.min(d,ov)-.5*Math.min(d,ov)**2)*(1+lambda*d);
 return {i,vt,sat:Math.max(0,ov),region:ov<=0?'Cutoff':d<ov?'Linear':'Saturation'};
}
function interpolate(table,g,d){
 const step=.02,n=91;g=Math.max(0,Math.min(1.8,g));d=Math.max(0,Math.min(1.8,d));
 const gx=g/step,dx=d/step,a=Math.min(89,Math.floor(gx)),b=Math.min(89,Math.floor(dx)),u=gx-a,v=dx-b;
 const val=(k)=>{const at=(y,x)=>table[(y*n+x)*3+k];return at(a,b)*(1-u)*(1-v)+at(a+1,b)*u*(1-v)+at(a,b+1)*(1-u)*v+at(a+1,b+1)*u*v};
 const i=Math.max(0,val(0)),vt=Math.abs(val(1)),sat=Math.abs(val(2));
 return {i,vt,sat,region:g<=vt?'Subthreshold':d<sat?'Linear':'Saturation'};
}
const q=1.602176634e-19,eps=11.7*8.8541878128e-14,kT=.025852,ni=1e10,Na=1e16,phi=kT*Math.log(Na/ni),cox=3.9*8.8541878128e-14/(8e-7),vfb=-.3;
const gamma=Math.sqrt(2*q*eps*Na)/cox,threshold=vfb+2*phi+gamma*Math.sqrt(2*phi),wdmax=Math.sqrt(4*eps*phi/(q*Na)),cmin=1/(1+cox*wdmax/eps);
// Exact equilibrium charge of an ideal, nondegenerate p-type MOS capacitor (Boltzmann statistics).
function mosCharge(psi){const u=psi/kT;const a=Math.expm1(-u)+u+(ni/Na)**2*(Math.expm1(u)-u);return Math.sign(psi)*Math.sqrt(Math.max(0,2*eps*q*Na*kT*a));}
function mos(v){
 let lo=-.6,hi=1.3;for(let n=0;n<70;n++){const mid=(lo+hi)/2; if(vfb+mid+mosCharge(mid)/cox>v)hi=mid;else lo=mid;}
 const psi=(lo+hi)/2,h=1e-5,cs=(mosCharge(psi+h)-mosCharge(psi-h))/(2*h),lf=cs/(cs+cox);
 const wd=Math.sqrt(2*eps*Math.max(0,Math.min(psi,2*phi))/(q*Na));
 // Smooth majority-carrier Debye response in accumulation/near-flatband; freeze minority AC response in inversion.
 const u=psi/kT,ama=Math.expm1(-u)+u;
 let csmaj;if(Math.abs(psi)<1e-6)csmaj=Math.sqrt(eps*q*Na/kT);else csmaj=Math.abs(eps*q*Na*(1-Math.exp(-u))/Math.sqrt(Math.max(1e-60,2*eps*q*Na*kT*ama)));
 const hf=psi>2*phi?cmin:csmaj/(csmaj+cox);
 return {psi,lf:Math.min(1,lf),hf:Math.min(1,hf),wd:wd*1e4,state:v<vfb?'Accumulation':psi<phi?'Depletion':psi<2*phi?'Weak inversion':'Strong inversion'};
}
root.Physics={teaching,interpolate,mos,mosParams:{phi,cox,vfb,threshold,cmin,wdmax:wdmax*1e4}};
if(typeof module!=='undefined')module.exports=root.Physics;
})(typeof window!=='undefined'?window:globalThis);
