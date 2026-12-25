import React, { useState } from 'react';
import { VASOPRESSOR_CONFIG } from '../data/CalculatorData';

const Picker: React.FC<{label:string; options:string[]; index:number; change:(i:number)=>void}> = ({label,options,index,change}) => {
 const start=React.useRef<number|null>(null);
 return <div className="min-w-0">
 <p className="text-[10px] font-black text-slate-400 uppercase mb-1">{label}</p>
 <div className="flex items-center bg-blue-950/30 border border-blue-900/40 rounded-xl min-h-[44px]" onTouchStart={e=>{start.current=e.touches[0].clientX}} onTouchEnd={e=>{if(start.current===null)return;const dx=e.changedTouches[0].clientX-start.current;start.current=null;if(Math.abs(dx)>30)change(Math.max(0,Math.min(options.length-1,index+(dx<0?1:-1))))}}>
 <button type="button" aria-label={'Previous '+label} disabled={index===0} onClick={()=>change(index-1)} className="p-3 text-blue-400 disabled:opacity-25">‹</button>
 <span aria-live="polite" className="flex-1 text-center text-sm font-black text-white break-words">{options[index]}</span>
 <button type="button" aria-label={'Next '+label} disabled={index===options.length-1} onClick={()=>change(index+1)} className="p-3 text-blue-400 disabled:opacity-25">›</button>
 </div></div>
};

const VasopressorCalculator: React.FC = () => {
 const [weight,setWeight]=useState('');
 const [drug,setDrug]=useState(0);
 const [amountIndex,setAmountIndex]=useState(0);
 const [volumeIndex,setVolumeIndex]=useState(0);
 const [dose,setDose]=useState(0);
 const [confirmed,setConfirmed]=useState(false);
 const [stockIndex,setStockIndex]=useState(0);
 const [stockMg,setStockMg]=useState('');
 const [stockMl,setStockMl]=useState('');
 const [custom,setCustom]=useState(false);
 const [customAmount,setCustomAmount]=useState('');
 const [customVolume,setCustomVolume]=useState('');
 const [mode,setMode]=useState<'final'|'diluent'>('final');
 const config=VASOPRESSOR_CONFIG[drug];
 const amount=custom?Number(customAmount):config.amounts[amountIndex];
 const enteredVolume=custom?Number(customVolume):config.diluents[volumeIndex];
 const presets: [number,number][][]=[[[200,5],[400,10]],[[250,20]],[[4,4]]];
 const choices=presets[drug];
 const stock=Number(stockMg)/Number(stockMl);
 const withdrawal=amount/stock;
 const volume=enteredVolume+(mode==='diluent'?withdrawal:0);
 const w=Number(weight);
 const concentration=amount*1000/volume;
 const valid=Number.isFinite(w)&&w>0&&Number.isFinite(concentration)&&concentration>0&&confirmed&&Number(stockMg)>0&&Number(stockMl)>0&&Number.isFinite(stock)&&stock>0&&amount>0&&enteredVolume>0&&volume>=withdrawal;
 const rate=dose*w*60/concentration;
 const step=drug===2?0.01:0.5;
 const standard=drug===0?[800,1600,3200]:drug===1?[1000,2000,4000]:[];
 return <div className="flex-1 min-h-0 overflow-y-auto bg-slate-950 p-3 pb-16 font-sans">
 <div className="bg-slate-900 border border-slate-800 rounded-3xl p-3 space-y-3 shadow-xl">
 <div className="flex items-center gap-3"><label htmlFor="pressor-weight" className="text-[10px] font-black text-slate-400 uppercase">Weight (kg)</label><input id="pressor-weight" type="number" inputMode="decimal" min="0.01" step="any" value={weight} onChange={e=>{setWeight(e.target.value);setConfirmed(false)}} placeholder="0.0" className="min-w-0 flex-1 bg-blue-950/30 border border-blue-900/40 rounded-xl p-2 text-xl font-black text-white outline-none focus:border-blue-500"/></div>
 <Picker label="Vasoactive drug · swipe or tap" options={VASOPRESSOR_CONFIG.map(d=>d.name)} index={drug} change={i=>{setDrug(i);setAmountIndex(0);setVolumeIndex(0);setDose(0);setStockIndex(0);setStockMg('');setStockMl('');setCustomAmount('');setCustomVolume('');setConfirmed(false)}}/>
 <Picker label="Stock preparation · verify vial label" options={['Select actual strength',...choices.map(([mg,ml])=>mg+' mg / '+ml+' mL'),'Custom']} index={stockIndex} change={i=>{setStockIndex(i);const p=choices[i-1];setStockMg(p?String(p[0]):'');setStockMl(p?String(p[1]):'');setConfirmed(false)}}/>
 {stockIndex===choices.length+1&&<div className="grid grid-cols-2 gap-2">
 {([['Stock drug mg',stockMg,setStockMg],['Stock volume mL',stockMl,setStockMl]] as const).map(([label,value,setter])=><label key={label} className="text-xs text-slate-300">{label}<input type="number" min="0" step="any" inputMode="decimal" value={value} onChange={e=>{setter(e.target.value);setConfirmed(false)}} className="w-full bg-blue-950/30 rounded-xl p-2 text-white"/></label>)}
 </div>}
 {drug===2&&<p className="text-xs text-amber-200">Enter norepinephrine base equivalent, not salt mass.</p>}
 <div className="flex gap-2">{(['final','diluent'] as const).map(m=><button key={m} onClick={()=>{setMode(m);setConfirmed(false)}} className={'flex-1 rounded-lg p-2 text-xs '+(mode===m?'bg-blue-600 text-white':'bg-slate-800 text-slate-300')}>{m==='final'?'Final solution':'Diluent only'}</button>)}</div>
 <label className="text-xs text-slate-300"><input type="checkbox" checked={custom} onChange={e=>{setCustom(e.target.checked);setConfirmed(false)}}/> Custom amount and volume</label>
 {custom?<div className="grid grid-cols-2 gap-2">{([['Drug amount mg',customAmount,setCustomAmount],['Volume mL',customVolume,setCustomVolume]] as const).map(([label,value,setter])=><label key={label} className="text-xs text-slate-300">{label}<input type="number" min="0" step="any" value={value} onChange={e=>{setter(e.target.value);setConfirmed(false)}} className="w-full bg-blue-950/30 rounded-xl p-2 text-white"/></label>)}</div>:<div className="grid grid-cols-2 gap-2">
 <Picker label="Drug amount" options={config.amounts.map(v=>v+' mg')} index={amountIndex} change={i=>{setAmountIndex(i);setConfirmed(false)}}/>
 <Picker label={mode==='final'?'Final volume':'Diluent volume'} options={config.diluents.map(v=>v+' mL')} index={volumeIndex} change={i=>{setVolumeIndex(i);setConfirmed(false)}}/>
 </div>}
 <p className="text-xs text-slate-300">Withdraw {Number.isFinite(withdrawal)&&withdrawal>0?withdrawal.toFixed(3):'—'} mL drug · Diluent {Number.isFinite(volume-withdrawal)&&volume>=withdrawal?(volume-withdrawal).toFixed(3):'—'} mL · Final {Number.isFinite(volume)&&volume>=withdrawal?volume.toFixed(3):'—'} mL</p>
 <p className="text-xs text-slate-300">Final concentration: <strong className="text-blue-300">{Number.isFinite(concentration)&&concentration>0&&volume>=withdrawal?concentration.toFixed(2):'—'} mcg/mL</strong></p>
 {standard.length>0&&!standard.includes(concentration)&&<p className="text-xs text-amber-300">Nonstandard ASHP pediatric concentration. Verify local pharmacy protocol.</p>}
 <label className="flex gap-2 items-start text-xs text-slate-300"><input type="checkbox" checked={confirmed} onChange={e=>setConfirmed(e.target.checked)} className="accent-blue-600 mt-0.5"/>I verified the drug, weight and stock strength and actual final prepared volume.</label>
 <div className="bg-slate-950 rounded-2xl border border-slate-800 p-3 space-y-2">
 <div className="flex justify-between items-center"><label htmlFor="pressor-dose" className="text-xs font-black text-slate-300 uppercase">Target dose</label><span className="text-lg font-black text-blue-400">{dose} <span className="text-[10px]">{config.unit}</span></span></div>
 <input id="pressor-dose" type="range" min={0} max={config.max} step={step} value={dose} onChange={e=>setDose(Number(e.target.value))} className="w-full accent-blue-600"/>
 <div className="flex justify-between text-xs text-slate-400"><span>0</span><span>{config.max}</span></div>
 </div>
 <div className="bg-blue-600 rounded-3xl p-4 text-center text-white">
 <p className="text-xs font-black uppercase text-blue-100">Infusion rate</p>
 <p className="text-4xl font-black">{valid&&Number.isFinite(rate)?(rate===0?'0':rate<0.01?rate.toPrecision(3):rate.toFixed(2)):'—'} <span className="text-lg">mL/hr</span></p>
 {valid&&<p className="text-xs text-blue-100">{(dose*w).toFixed(3)} mcg/min</p>}
 </div>
 <p className="text-xs text-amber-200">High-alert infusion. Verify concentration, pump precision, access and local titration protocol; monitor BP, ECG and infusion site. Slider limits are not prescribing recommendations.</p>
 <a className="text-xs text-blue-400 underline" href="https://www.ashp.org/-/media/assets/pharmacy-practice/s4s/docs/Pediatric-Infusion-Standards.pdf" target="_blank" rel="noopener noreferrer">ASHP pediatric infusion standards</a>
 </div></div>;
};
export default VasopressorCalculator;
