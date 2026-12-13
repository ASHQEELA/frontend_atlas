/* Pure motion mathematics, usable in Node tests and in the browser. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.AtlasMotionEngine=api})(globalThis,()=>{'use strict';
const clamp=(x,min=0,max=1)=>Math.min(max,Math.max(min,x));
const cubic=(t,a,b)=>3*(1-t)**2*t*a+3*(1-t)*t*t*b+t**3;
function bezier(x,curve){x=clamp(x);if(x===0||x===1)return x;let l=0,r=1;for(let i=0;i<28;i++){const m=(l+r)/2;if(cubic(m,curve[0],curve[2])<x)l=m;else r=m}return cubic((l+r)/2,curve[1],curve[3])}
function spring({mass,stiffness,damping,velocity=0},seconds=3,dt=1/240){if(!(mass>0&&stiffness>0&&damping>=0&&dt>0&&seconds>=0))throw Error('Invalid spring parameters');let x=0,v=velocity;const points=[{t:0,x,v}];for(let i=1;i<=Math.round(seconds/dt);i++){v+=(-stiffness*(x-1)-damping*v)/mass*dt;x+=v*dt;points.push({t:i*dt,x,v})}return points}
function sample(points,t){let i=clamp(Math.round(t/(points[1]?.t||1)),0,points.length-1);return points[i].x}
function timeline(duration,stagger,count=3){return Array.from({length:count},(_,i)=>({start:i*stagger,end:i*stagger+duration,duration}))}
function progress(t,track){return clamp((t-track.start)/track.duration)}
function stats(samples){const s=samples.filter(n=>Number.isFinite(n)&&n>0);if(!s.length)return null;const avg=s.reduce((a,b)=>a+b,0)/s.length;return {count:s.length,avg,fps:1000/avg,max:Math.max(...s),over:s.filter(v=>v>20).length}}
return Object.freeze({clamp,cubic,bezier,spring,sample,timeline,progress,stats});});
