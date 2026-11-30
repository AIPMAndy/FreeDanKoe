/* Original MIT-licensed calculation module; browser and Node compatible. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.FreeDanKoe=api})(typeof globalThis==='object'?globalThis:this,function(){
'use strict';
const limits={leads:[0,1e8],qualified:[0,100],close:[0,100],price:[0,1e8],hours:[0.1,1e5],capacity:[0,1e5],direct:[0,1e8],acquisition:[0,1e8],visitors:[0,1e8],rate:[0,100],product:[0,1e8],productCost:[0,1e8],other:[0,1e8],target:[0,1e12]};
const defaults={leads:100,qualified:40,close:25,price:4000,hours:6,capacity:60,direct:500,acquisition:2000,visitors:1000,rate:2,product:99,productCost:5,other:0,target:1000000};
function bounded(value,min,max,fallback=min){const x=value===''||value==null?NaN:Number(value);return Math.min(max,Math.max(min,Number.isFinite(x)?x:fallback))}
function whole(x){return Math.floor(x+1e-9)}
function scenario(input={}){const p=Object.fromEntries(Object.entries(limits).map(([k,[min,max]])=>[k,bounded(input[k]??defaults[k],min,max,defaults[k])])); const demand=whole(p.leads*p.qualified/100*p.close/100),capacity=whole(p.capacity/p.hours),orders=Math.min(demand,capacity),selfOrders=whole(p.visitors*p.rate/100),serviceRevenue=orders*p.price,selfRevenue=selfOrders*p.product,revenue=serviceRevenue+selfRevenue,contribution=revenue-orders*p.direct-selfOrders*p.productCost-p.acquisition-p.other;return{p,demand,capacity,orders,selfOrders,serviceRevenue,selfRevenue,revenue,contribution,utilization:p.capacity?Math.min(100,orders*p.hours/p.capacity*100):0,shortfall:Math.max(0,p.target-revenue),targetServiceOrders:p.price>0?Math.ceil(p.target/p.price):null,targetSelfOrders:p.product>0?Math.ceil(p.target/p.product):null,capacityLimited:orders<demand}}
function positioning(scores=[]){const clean=Array.from({length:5},(_,i)=>Math.round(bounded(scores[i],0,5,0)));return{scores:clean,total:clean.reduce((a,b)=>a+b,0),weakest:clean.indexOf(Math.min(...clean))}}
function csvCell(value){let s=String(value??'');if(/^[\s\uFEFF]*[=+\-@\t\r]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"'}
function exportCsv(rows){const keys=['date','hypothesis','metric','result','decision'];return [keys.join(','),...rows.map(row=>keys.map(k=>csvCell(row[k])).join(','))].join('\r\n')}
return{defaults,limits,bounded,scenario,positioning,exportCsv};});
