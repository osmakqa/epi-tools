
import React, { useState, useMemo, useEffect } from 'react';
import { Medication, DrugPreparation } from '../types';
import PediatricAntimicrobialCalculator from './PediatricAntimicrobialCalculator';

const Dropdown: React.FC<{label:string;options:string[];index:number;change:(i:number)=>void}> = ({label,options,index,change})=><label className="block text-[10px] font-bold text-slate-400">{label}<select aria-label={label} value={index} onChange={e=>change(Number(e.target.value))} className="block w-full min-w-0 bg-blue-950/30 border border-blue-900/40 rounded-lg px-2 py-2 text-sm text-white">{options.map((v,i)=><option key={i} value={i} className="bg-slate-900">{v}</option>)}</select></label>;
interface Props {
  weight: number;
  ageYears?: number;
  medsList: Medication[];
}

const ParacetamolDose: React.FC<{weight:number;age:number}>=({weight,age})=>{
 const [route,setRoute]=useState('oral');
 const [dose,setDose]=useState(15);
 const [prep,setPrep]=useState(2);
 const [ivDose,setIvDose]=useState(15);
 const oral=route==='oral';
 const target=oral?dose:ivDose;
 const cap=oral?1000:weight<50?750:1000;
 const daily=Math.min(weight*(oral?75:60),oral||weight>=50?4000:3750);
 const valid=Number.isFinite(weight)&&weight>0;
 const mg=Math.min(weight*target,cap);
 const concentration=[100,25,50][prep];
 return <div className="space-y-2 border border-slate-800 rounded-xl p-2">
 <Dropdown label="Route" options={['Oral','IV infusion']} index={oral?0:1} change={i=>setRoute(i===0?'oral':'iv')}/>
 {oral?<Dropdown label="Preparation" options={['100 mg/mL drops','125 mg/5 mL','250 mg/5 mL']} index={prep} change={setPrep}/>:<p className="text-xs text-slate-300">IV infusion over 15 minutes · order in mg</p>}
 {oral?<><p className="text-xs text-blue-300">{dose} mg/kg/dose · q4–6h PRN</p><input aria-label="Paracetamol dose" type="range" min={10} max={15} step={0.5} value={dose} onChange={e=>setDose(Number(e.target.value))} className="w-full accent-blue-500"/></>:<><p className="text-xs text-blue-300">{ivDose} mg/kg/dose · clinician-selected</p><input aria-label="IV paracetamol dose" type="range" min={10} max={15} step={0.5} value={ivDose} onChange={e=>setIvDose(Number(e.target.value))} className="w-full accent-blue-500"/></>}
 <div className="bg-blue-600 rounded-xl p-2 text-center text-white"><p className="text-2xl font-black">{valid?Number(mg.toFixed(2)):'—'} mg</p>{oral&&<p className="text-lg">{valid?Number((mg/concentration).toFixed(2)):'—'} mL/dose</p>}<p className="text-xs">Daily limit: {valid?Number(daily.toFixed(1)):'—'} mg from all routes</p></div>
 <p className="text-xs text-slate-300">{oral?'Reference: 10–15 mg/kg/dose; maximum 5 doses/24 h.':'Label schedules: 12.5 mg/kg q4h or 15 mg/kg q6h; age ≥2 years. Slider is clinician-selected, not a labeled range. Use q6h for the displayed conservative daily limit (60 mg/kg/day); do not exceed applicable product limits.'}</p>
 <p className="text-xs text-amber-200">{oral?"Not for neonates; use neonatal protocol.":"For age ≥2 years only; younger children require age-specific IV protocol."}</p>
 <p className="text-xs text-slate-400">Reduce limits for hepatic risk or malnutrition; check all paracetamol-containing products. Verify actual concentration.</p>
 <a className="text-xs text-blue-400 underline" href={oral?'https://www.dir.iwk.nshealth.ca/Home/DDGDetails/91a6c239-fe7b-e911-80f2-005056b200d2?PatientPopulation=Ped':'https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=acetaminophen+injection'} target="_blank" rel="noopener noreferrer">{oral?'IWK pediatric dosing':'DailyMed acetaminophen injection'}</a>
 </div>;
};
const RefractoryEpi: React.FC<{weight:number}>=({weight})=>{
 const [rate,setRate]=useState(0.5);
 const valid=Number.isFinite(weight)&&weight>0;
 // ASCIA hospital protocol: 1 mg in final 100 mL = 10 micrograms/mL.
 const concentration=10;
 const pump=weight*rate;
 return <div className="space-y-2">
 <p className="text-xs text-amber-200">Persistent respiratory or cardiovascular compromise despite 2 appropriate IM doses: urgent expert help, continuous monitoring and dedicated infusion pump. Continue IM treatment as indicated until infusion established.</p>
 <p className="text-xs text-slate-300">Hospital protocol: 1 mg epinephrine in final 100 mL sodium chloride 0.9% (10 mcg/mL). Verify stock strength and final volume. Never administer this as an IV bolus.</p>
 <p className="text-xs text-blue-300">Starting rate: {rate.toFixed(2)} mL/kg/hr · {(rate*concentration/60).toFixed(3)} mcg/kg/min</p>
 <input aria-label="Starting infusion rate" type="range" min={0.5} max={1} step={0.05} value={rate} onChange={e=>setRate(Number(e.target.value))} className="w-full accent-blue-500"/>
 <div className="bg-blue-600 rounded-xl p-2 text-center text-white"><p className="text-3xl font-black">{valid?Number(pump.toFixed(2)):'—'} mL/hr</p><p className="text-xs">{valid?Number((pump*concentration/60).toFixed(3)):'—'} mcg/min</p></div>
 <p className="text-xs text-slate-300">ASCIA starting range 0.5–1 mL/kg/hr (approximately 0.08–0.17 mcg/kg/min). Titrate to clinical response under expert supervision; monitor ECG, BP and SpO2. Use a dedicated line and anti-reflux precautions.</p>
 </div>;
};
const AnaphylaxisDose: React.FC<{weight:number}>=({weight})=>{
 const [index,setIndex]=useState(0);
 const [chosen,setChosen]=useState(1);
 const items=[
 {name:'Epinephrine IM — first line',min:0.01,max:0.01,cap:0.5,unit:'mg',note:'IM anterolateral thigh; repeat after 5 minutes if needed. Use 1 mg/mL stock.',ref:'RCH anaphylaxis',url:'https://www.rch.org.au/clinicalguide/guideline_index/Anaphylaxis/'},
 {name:'Diphenhydramine IV — adjunct',min:1,max:1,cap:50,unit:'mg',note:'Persistent skin symptoms only after stabilization. Slow IV; sedation and hypotension risk.',ref:"Children’s Colorado pathway",url:'https://www.childrenscolorado.org/globalassets/healthcare-professionals/clinical-pathways/anaphylaxis_external.pdf'},
 {name:'Hydrocortisone IV — adjunct',min:5,max:5,cap:200,unit:'mg',note:'Not routine initial treatment; consider concomitant asthma or persistent bronchospasm.',ref:'ASCIA anaphylaxis',url:'https://allergy.org.au/hp/anaphylaxis/acute-management-guidelines/'},
 {name:'Methylprednisolone IV — adjunct',min:1,max:2,cap:125,unit:'mg',note:'Not routine; alternative to hydrocortisone, not in combination.',ref:'Anaphylaxis management review',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC11250555/'},
 {name:'Salbutamol nebulization — adjunct',min:2.5,max:5,cap:5,unit:'mg',fixed:true,note:'Persistent bronchospasm after IM epinephrine; select dose per age and local asthma protocol.',ref:'RCH anaphylaxis',url:'https://www.rch.org.au/clinicalguide/guideline_index/Anaphylaxis/'},
 {name:'Epinephrine nebulization — adjunct',min:5,max:5,cap:5,unit:'mg',fixed:true,note:'Upper airway obstruction; does not replace IM epinephrine.',ref:'ASCIA anaphylaxis',url:'https://allergy.org.au/hp/anaphylaxis/acute-management-guidelines/'},
 {name:'Isotonic crystalloid bolus',min:10,max:10,cap:Infinity,unit:'mL',note:'Circulatory compromise; reassess after each bolus.',ref:'RCUK anaphylaxis',url:'https://www.resus.org.uk/library/additional-guidance/guidance-anaphylaxis/emergency-treatment'},
 {name:'Epinephrine IV infusion — refractory',min:0,max:0,cap:0,unit:'',note:'Dedicated monitored infusion protocol; titrate to response.',ref:'ASCIA refractory anaphylaxis',url:'https://allergy.org.au/hp/anaphylaxis/acute-management-guidelines/'}
 ];
 const item=items[index];const d=item.min===item.max?item.min:Math.max(item.min,Math.min(item.max,chosen));const valid=Number.isFinite(weight)&&weight>0&&index!==7;const result=Math.min(item.cap,item.fixed?d:weight*d);
 return <div className="bg-slate-900 p-2 rounded-xl border border-slate-800 space-y-2">
 <Dropdown label="Treatment" options={items.map(i=>i.name)} index={index} change={i=>{setIndex(i);setChosen(items[i].min)}}/>
 {index===7&&<RefractoryEpi weight={weight}/>}
 {index!==7&&<><p className="text-xs text-blue-300">{d} {item.unit}{item.fixed?'':'/kg'}/dose · Reference: {item.min}{item.max!==item.min?'–'+item.max:''} {item.unit}{item.fixed?'':'/kg'}/dose</p>{item.max>item.min&&<input aria-label="Dose" type="range" min={item.min} max={item.max} step={index===4?0.5:0.1} value={d} onChange={e=>setChosen(Number(e.target.value))} className="w-full accent-blue-500"/>}<div className="bg-blue-600 rounded-xl p-2 text-center text-white"><p className="text-3xl font-black">{valid?Number(result.toFixed(3)):'—'} {item.unit}</p>{index===0&&<p>{valid?Number(result.toFixed(3)):'—'} mL (1 mg/mL)</p>}{Number.isFinite(item.cap)&&<p className="text-xs">Maximum {item.cap} {item.unit}/dose</p>}</div></>}
 <p className="text-xs text-slate-300">{item.note}</p><a href={item.url} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-400 underline">{item.ref}</a>
 </div>;
};
const ResusDose: React.FC<{weight:number}>=({weight})=>{
 const [index,setIndex]=useState(0);const [dose,setDose]=useState(0.5);const [adult,setAdult]=useState('');
 const items=[
 ['Epinephrine IV/IO',0.01,0.01,1,'Repeat every 3–5 min; 0.1 mg/mL stock.'],
 ['Atropine IV/IO',0.02,0.02,0.5,'Minimum 0.1 mg; may repeat once. Increased vagal tone or primary AV block.'],
 ['Amiodarone — initial',5,5,300,'Shock-refractory VF/pVT.'],
 ['Amiodarone — subsequent',5,5,150,'Maximum three total doses including initial dose.'],
 ['Adenosine — first',0.1,0.1,6,'Rapid push followed immediately by saline flush.'],
 ['Adenosine — second',0.2,0.2,12,'Rapid push followed immediately by saline flush.'],
 ['Lidocaine IV/IO',1,1,Infinity,'Alternative to amiodarone for shock-refractory VF/pVT; verify local maximum.'],
 ['Synchronized cardioversion — first',0.5,1,Infinity,'Synchronize; sedate if feasible without delaying treatment.'],
 ['Synchronized cardioversion — second',2,2,Infinity,'Synchronize.'],
 ['Defibrillation — first',2,2,Infinity,'Algorithm initial shock; guideline permits 2–4 J/kg.'],
 ['Defibrillation — second',4,4,Infinity,'Unsynchronized shock.'],
 ['Defibrillation — subsequent',4,10,Infinity,'Do not exceed 10 J/kg or applicable adult maximum.']
 ] as const;
 const [name,min,max,cap,note]=items[index];const energy=index>=7;const defib=index>=9;const d=min===max?min:Math.max(min,Math.min(max,dose));const valid=Number.isFinite(weight)&&weight>0&&(!defib||(Number.isFinite(Number(adult))&&Number(adult)>0));const result=Math.min(cap,defib?Number(adult):Infinity,Math.max(index===1?0.1:0,weight*d));
 return <div className="bg-slate-900 p-2 rounded-xl border border-slate-800 space-y-2"><Dropdown label="Treatment" options={items.map(i=>i[0])} index={index} change={i=>{setIndex(i);setDose(items[i][1])}}/><p className="text-xs text-blue-300">Reference: {min}{max!==min?'–'+max:''} {energy?'J':'mg'}/kg · Selected: {d}</p>{min!==max&&<input aria-label="Dose" type="range" min={min} max={max} step={index===7?0.1:1} value={d} onChange={e=>setDose(Number(e.target.value))} className="w-full accent-blue-500"/>}{defib&&<label className="block text-xs text-slate-300">Applicable adult maximum (J)<input type="number" min="1" value={adult} onChange={e=>setAdult(e.target.value)} className="block w-full bg-slate-950 rounded p-2" placeholder="Device-specific maximum"/></label>}<div className="bg-blue-600 rounded-xl p-2 text-center text-white"><p className="text-3xl font-black">{valid?Number(result.toFixed(3)):'—'} {energy?'J':'mg'}</p>{Number.isFinite(cap)&&<p className="text-xs">Maximum {cap} mg</p>}</div><p className="text-xs text-slate-300">{note}</p><a className="text-xs text-blue-400 underline" href="https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/algorithms" target="_blank" rel="noopener noreferrer">AHA/AAP PALS 2025 algorithms</a></div>;
};
const IbuprofenDose: React.FC<{weight:number}>=({weight})=>{
 const [dose,setDose]=useState(10);const [prep,setPrep]=useState(0);const valid=Number.isFinite(weight)&&weight>0;const mg=Math.min(weight*dose,400);
 return <div className="space-y-2"><Dropdown label="Preparation" options={['100 mg/5 mL','200 mg/5 mL']} index={prep} change={setPrep}/><p className="text-xs text-blue-300">Reference: 5–10 mg/kg/dose · {dose} mg/kg · q6–8h PRN</p><input aria-label="Ibuprofen dose" type="range" min={5} max={10} step={0.5} value={dose} onChange={e=>setDose(Number(e.target.value))} className="w-full accent-blue-500"/><div className="bg-blue-600 rounded-xl p-2 text-center text-white"><p className="text-2xl font-black">{valid?Number(mg.toFixed(2)):'—'} mg</p><p>{valid?Number((mg/[20,40][prep]).toFixed(2)):'—'} mL</p><p className="text-xs">Daily limit: {valid?Math.min(weight*40,1200):'—'} mg (conservative OTC cap)</p></div><p className="text-xs text-slate-300">Routine use from 6 months; avoid significant dehydration, renal impairment or NSAID contraindications.</p><a className="text-xs text-blue-400 underline" href="https://www.rch.org.au/clinicalguide/guideline_index/Acute_pain_management/">RCH acute pain</a></div>;
};
type SeizureItem={name:string;min:number;max:number;step:number;initial:number;cap?:number;unit?:string;note:string;ref:number;age?:boolean;nasal?:boolean};
const seizureGroups:SeizureItem[][]=[
[
{name:'Midazolam IV/IO',min:0.1,max:0.2,step:0.05,initial:0.15,cap:10,note:'Monitor ventilation; prepare assisted ventilation.',ref:0},
{name:'Midazolam IN',min:0.2,max:0.3,step:0.05,initial:0.2,cap:10,nasal:true,note:'Verify concentration; divide between nostrils.',ref:1},
{name:'Midazolam IM',min:0.2,max:0.2,step:0.05,initial:0.2,cap:10,note:'Alternative when IV access unavailable.',ref:0},
{name:'Midazolam buccal',min:0.3,max:0.3,step:0.05,initial:0.3,cap:10,note:'Verify product and local protocol.',ref:1},
{name:'Diazepam IV/IO',min:0.3,max:0.3,step:0.1,initial:0.3,cap:10,note:'Slow IV; monitor respiration.',ref:1},
{name:'Diazepam PR',min:0.5,max:0.5,step:0.1,initial:0.5,cap:20,note:'Emergency protocol dose; licensed rectal products may require age-specific dosing.',ref:0},
{name:'Lorazepam IV/IO',min:0.1,max:0.1,step:0.05,initial:0.1,cap:4,note:'Monitor respiration.',ref:0}
],[
{name:'Levetiracetam IV',min:40,max:60,step:5,initial:60,cap:4500,note:'Infuse over 5–15 minutes per protocol.',ref:1},
{name:'Phenytoin IV',min:20,max:20,step:1,initial:20,cap:1500,note:'ECG/BP monitoring; maximum 1 mg/kg/min or 50 mg/min, whichever lower. Avoid in Dravet syndrome.',ref:0},
{name:'Phenobarbital IV',min:20,max:20,step:1,initial:20,cap:1000,note:'Infuse over at least 20–30 min; maximum 1 mg/kg/min; respiratory monitoring.',ref:1},
{name:'Sodium valproate IV',min:20,max:40,step:5,initial:40,cap:3000,age:true,note:'Age ≥3 years for this protocol. Avoid hepatic disease, POLG disorders and urea cycle disorders. Infuse over 10–15 min per protocol.',ref:1},
{name:'Fosphenytoin IV',min:20,max:20,step:1,initial:20,cap:1500,unit:'mg PE',note:'ECG/BP monitoring; dose in phenytoin equivalents.',ref:2}
],[
{name:'Midazolam infusion',min:0.05,max:2,step:0.05,initial:0.1,unit:'mg/hr',note:'Specialist-directed titration after loading.',ref:3},
{name:'Midazolam loading',min:0.2,max:0.2,step:0.05,initial:0.2,cap:10,note:'Monitor ventilation and BP.',ref:3},
{name:'Ketamine loading',min:2,max:2,step:0.5,initial:2,note:'Specialist-directed loading.',ref:3},
{name:'Ketamine infusion',min:0.5,max:6,step:0.5,initial:1,unit:'mg/hr',note:'Specialist-directed titration.',ref:3},
{name:'Pentobarbital loading',min:5,max:5,step:1,initial:5,note:'Hemodynamic support may be required.',ref:3},
{name:'Pentobarbital infusion',min:0.5,max:5,step:0.5,initial:1,unit:'mg/hr',note:'Hemodynamic support may be required.',ref:3},
{name:'Propofol loading',min:1,max:2,step:0.5,initial:1,note:'Specialist only; risk of hypotension and respiratory depression. Routine continuous infusion excluded due to PRIS risk.',ref:4}
]];
const SeizureDose:React.FC<{weight:number}>=({weight})=>{
 const [stage,setStage]=useState(0);const [index,setIndex]=useState(0);const [dose,setDose]=useState(0.15);const [age,setAge]=useState('');const [stock,setStock]=useState('');
 const item=seizureGroups[stage][index];const d=Math.max(item.min,Math.min(item.max,dose));const valid=Number.isFinite(weight)&&weight>0&&(!item.age||(age.trim()!==''&&Number(age)>=3&&Number(age)<18));const result=Math.min(item.cap??Infinity,weight*d);const unit=item.unit??'mg';const doseUnit=unit==='mg/hr'?'mg/kg/hr':unit==='mg PE'?'mg PE/kg':'mg/kg/dose';
 const refs=[['RCUK pediatric emergency algorithms','https://www.resus.org.uk/library/2025-resuscitation-guidelines/paediatric-life-support-guidelines'],['RCH acute seizures','https://www.rch.org.au/clinicalguide/guideline_index/Seizures_-_acute_management/'],['CHOP status epilepticus','https://www.chop.edu/clinical-pathway/status-epilepticus-clinical-pathway'],['Vanderbilt status epilepticus protocol','https://www.vumc.org/childrens-quality-safety/sites/default/files/public_files/CPG_Status%20Epilepticus_04102025.pdf'],['ENLS status epilepticus','https://www.neurocriticalcare.org/education/enls']];
 return <div className="bg-slate-900 p-2 rounded-xl border border-slate-800 space-y-2"><div className="grid grid-cols-3 gap-1">{['First-line','Second-line','Refractory'].map((s,i)=><button key={s} onClick={()=>{setStage(i);setIndex(0);setDose(seizureGroups[i][0].initial)}} className={stage===i?'bg-blue-600 rounded p-2 text-xs':'bg-slate-800 rounded p-2 text-xs'}>{s}</button>)}</div><Dropdown label="Medication" options={seizureGroups[stage].map(m=>m.name)} index={index} change={i=>{setIndex(i);setDose(seizureGroups[stage][i].initial)}}/><p className="text-xs text-blue-300">Reference: {item.min}{item.max!==item.min?'–'+item.max:''} {doseUnit} · Selected: {Number(d.toFixed(2))}</p>{item.min!==item.max&&<input aria-label="Dose" type="range" min={item.min} max={item.max} step={item.step} value={d} onChange={e=>setDose(Number(e.target.value))} className="w-full accent-blue-500"/>}{stage===0&&index===0&&<div className="flex justify-between text-xs text-slate-400"><span>0.10</span><span>0.15</span><span>0.20</span></div>}{item.age&&<label className="block text-xs">Age (years)<input type="number" value={age} onChange={e=>setAge(e.target.value)} className="block w-full bg-slate-950 rounded p-2"/></label>}{item.nasal&&<label className="block text-xs">Actual stock concentration (mg/mL)<input type="number" value={stock} onChange={e=>setStock(e.target.value)} className="block w-full bg-slate-950 rounded p-2"/></label>}<div className="bg-blue-600 rounded-xl p-2 text-center text-white"><p className="text-3xl font-black">{valid?Number(result.toFixed(3)):'—'} {unit}</p>{item.nasal&&<p>{valid&&Number.isFinite(Number(stock))&&Number(stock)>0?Number((result/Number(stock)).toFixed(3)):'—'} mL</p>}{item.cap!==undefined&&<p className="text-xs">Maximum {item.cap} {unit}</p>}</div><p className="text-xs text-slate-300">{item.note}</p><p className="text-xs text-amber-200">{stage===0?'Ongoing convulsive seizure ≥5 min. Repeat benzodiazepine once after 5 min if indicated; count prehospital doses.':stage===2?'PICU / advanced airway management, continuous EEG, ECG, BP and oxygen monitoring; specialist-directed titration.':'Escalate after two appropriate benzodiazepine doses; monitor cardiorespiratory status.'} Not for neonatal seizures.</p><a className="text-xs text-blue-400 underline" href={refs[item.ref][1]} target="_blank" rel="noopener noreferrer">{refs[item.ref][0]}</a></div>;
};
const MedicationCalculator: React.FC<Props> = ({ weight, medsList, ageYears=NaN }) => {
  const [selectedMed, setSelectedMed] = useState<Medication>(medsList[0]);
  const [selectedPrep, setSelectedPrep] = useState<DrugPreparation>(medsList[0]?.preparations[0]);
  const [doseType, setDoseType] = useState<'standard'|'q6'|'q8'|'q12'|'q24'|'single'>('standard');
  const [doseRangeVal, setDoseRangeVal] = useState<number>(0);

  // Reset state when medication list changes (e.g. switching categories)
  useEffect(() => {
    if (medsList.length > 0) {
      const med = medsList[0];
      setSelectedMed(med);
      // Reset logic below will handle prep and dose type
    }
  }, [medsList]);

  // Reset prep and dose type when selected medication changes
  useEffect(() => {
    if (selectedMed) {
      setSelectedPrep(selectedMed.preparations[0]);
      
      // Pick first available dose type
      let type: any = 'standard';
      if (selectedMed.dosing?.standard) type = 'standard';
      else if (selectedMed.dosing?.q6) type = 'q6';
      else if (selectedMed.dosing?.q8) type = 'q8';
      else if (selectedMed.dosing?.q12) type = 'q12';
      else if (selectedMed.dosing?.q24) type = 'q24';
      else if (selectedMed.dosing?.single !== undefined) type = 'single';
      
      setDoseType(type);
    }
  }, [selectedMed]);

  // Update slider bounds and value whenever med or doseType changes
  const sliderConfig = useMemo(() => {
    const dosing = selectedMed?.dosing as any;
    if (!dosing) return { min: 0, max: 100, step: 1 };
    
    let range: [number, number] | undefined;
    if (doseType === 'standard') range = dosing.standard;
    else if (doseType === 'q6') range = dosing.q6;
    else if (doseType === 'q8') range = dosing.q8;
    else if (doseType === 'q12') range = dosing.q12;
    else if (doseType === 'q24') range = dosing.q24;
    else if (doseType === 'single') return { min: dosing.single || 0, max: dosing.single || 0, step: 0.01 };

    if (range) {
      const step = selectedMed.customStep ?? ((range[1] - range[0]) > 5 ? 1 : 0.01);
      return { min: range[0], max: range[1], step };
    }
    return { min: 0, max: 100, step: 1 };
  }, [selectedMed, doseType]);

  // Initialize doseRangeVal when bounds change
  useEffect(() => {
    setDoseRangeVal(sliderConfig.min);
  }, [selectedMed, doseType, sliderConfig.min, sliderConfig.max]);

  const reviewed: Record<string,{min:number;max:number;cap:number;note:string}> = {
    'Epinephrine (IV/IO)':{min:0.01,max:0.01,cap:1,note:'Cardiac arrest IV/IO; repeat every 3–5 min. AHA 2025.'},
    'Epinephrine (IM)':{min:0.01,max:0.01,cap:0.5,note:'Anaphylaxis IM lateral thigh; repeat after 5 min if needed. RCH.'},
    'Amiodarone (Arrest)':{min:5,max:5,cap:300,note:'Initial shock-refractory VF/pVT dose only. Subsequent doses max 150 mg. AHA 2025.'},
  };
  const verified=reviewed[selectedMed.name];
  const calcDose = useMemo(() => {
    if (!verified || !Number.isFinite(weight) || weight <= 0 || !selectedPrep || doseRangeVal!==verified.min || !selectedMed.preparations.includes(selectedPrep)) return NaN;
    
    const totalDailyMg = weight * doseRangeVal;
    
    // Divide total daily Mg by frequency if applicable
    let divisor = 1;
    if (doseType === 'q6') divisor = 4;
    if (doseType === 'q8') divisor = 3;
    if (doseType === 'q12') divisor = 2;
    if (doseType === 'q24') divisor = 1;
    
    let singleDoseMg = totalDailyMg / divisor;

    // Apply max dose capping
    singleDoseMg=Math.min(singleDoseMg,verified.cap);
    if (selectedMed.maxDose && singleDoseMg > selectedMed.maxDose) {
      singleDoseMg = selectedMed.maxDose;
    }

    if (selectedPrep?.isIV) return singleDoseMg;
    return singleDoseMg / selectedPrep.value;
  }, [weight, doseRangeVal, selectedPrep, doseType, selectedMed, verified]);

  const doseOptions = useMemo(() => {
    if (!selectedMed) return [];
    const opts: Array<'standard'|'q6'|'q8'|'q12'|'q24'|'single'> = [];
    if (selectedMed.dosing?.standard) opts.push('standard');
    if (selectedMed.dosing?.q6) opts.push('q6');
    if (selectedMed.dosing?.q8) opts.push('q8');
    if (selectedMed.dosing?.q12) opts.push('q12');
    if (selectedMed.dosing?.q24) opts.push('q24');
    if (selectedMed.dosing?.single !== undefined) opts.push('single');
    return opts;
  }, [selectedMed]);

  const unitDisplay = useMemo(() => {
    if (selectedMed?.unitType) return selectedMed.unitType;
    return 'mg';
  }, [selectedMed]);

  const doseUnitDisplay = useMemo(() => {
    if (selectedMed?.unitType) return `${selectedMed.unitType}/kg`;
    return 'mg/kg';
  }, [selectedMed]);

  if (medsList[0]?.category==="ANTIMICROBIALS") return <PediatricAntimicrobialCalculator weight={weight}/>;
  if (medsList[0]?.name==="Midazolam (IV)") return <SeizureDose weight={weight}/>;
  if (medsList[0]?.name==="Epinephrine (IV/IO)") return <ResusDose weight={weight}/>;
  if (medsList[0]?.name==="Epinephrine (IM)" || medsList[0]?.category==="ANAPHYLAXIS") return <AnaphylaxisDose weight={weight}/>;
  if (!selectedMed || !selectedPrep) return null;

  const name=selectedMed.name.toLowerCase();
  const common=/paracetamol|ibuprofen/.test(name);
  const antibiotic=doseOptions.some(o=>o.startsWith('q'));
  const resus=/epinephrine|atropine|amiodarone|adenosine|cardioversion|defibrillation/.test(name)&&!name.includes('(im)');
  const anaphylaxis=/epinephrine.*im|diphenhydramine|ranitidine|hydrocortisone|methylprednisolone/.test(name);
  const reference=common?['RCH acute pain','https://www.rch.org.au/clinicalguide/guideline_index/Acute_pain_management/']:antibiotic?['UCSF pediatric antimicrobial dosing','https://idmp.ucsf.edu/pediatric-antimicrobial-dosing-benioff-childrens-hospitals']:resus?['AHA PALS algorithms','https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/algorithms']:anaphylaxis?['RCH anaphylaxis','https://www.rch.org.au/clinicalguide/guideline_index/Anaphylaxis/']:['RCH acute seizures','https://www.rch.org.au/clinicalguide/guideline_index/Seizures_-_acute_management/'];
  return (
    <div className="bg-slate-900 p-2 rounded-xl border border-slate-800 space-y-2 shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-500">
       <Dropdown label="Medication" options={medsList.map(m=>m.name)} index={Math.max(0,medsList.indexOf(selectedMed))} change={i=>setSelectedMed(medsList[i])}/>
       {selectedMed.name==="Paracetamol"?<ParacetamolDose weight={weight} age={ageYears}/>:selectedMed.name==="Ibuprofen"?<IbuprofenDose weight={weight}/>:<>
       <Dropdown label="Preparation" options={selectedMed.preparations.map(p=>p.label)} index={Math.max(0,selectedMed.preparations.indexOf(selectedPrep))} change={i=>setSelectedPrep(selectedMed.preparations[i])}/>
       {doseOptions.length > 1 && (
         <div className="flex gap-2 p-1.5 bg-slate-950 rounded-2xl border border-slate-800">
            {doseOptions.map(opt => (
              <button key={opt} onClick={() => setDoseType(opt)} className={`flex-1 py-2 text-[10px] font-black uppercase rounded-xl transition-all ${doseType === opt ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'bg-slate-800 text-slate-500 hover:text-slate-300'}`}>
                {opt}
              </button>
            ))}
         </div>
       )}

       <div className="space-y-1 bg-slate-950 p-2 rounded-2xl border border-slate-800">
         <div className="flex justify-between items-center">
           <span className="text-xs font-black text-slate-200 uppercase tracking-tight">
             {doseType.startsWith('q') ? 'DAILY DOSE' : 'DOSE'}: <span className="text-blue-400 font-black">{doseRangeVal}</span> <span className="text-[10px] text-slate-500">{doseUnitDisplay}{doseType.startsWith("q")?"/day":""}</span>
           </span>
         </div>
         {sliderConfig.min!==sliderConfig.max&&<input 
            type="range" 
            min={sliderConfig.min} 
            max={sliderConfig.max} 
            step={sliderConfig.step} 
            value={doseRangeVal} 
            onChange={e => setDoseRangeVal(Number(e.target.value))} 
            className="w-full h-2 bg-blue-950/40 rounded-lg appearance-none cursor-pointer accent-blue-600 active:accent-blue-500" 
            disabled={sliderConfig.min === sliderConfig.max} 
          />}
       </div>

       <p className="text-[10px] text-slate-400">{verified?`Reference dose: ${verified.min} mg/kg/dose · max ${verified.cap} mg/dose`:`Configured range: ${sliderConfig.min}${sliderConfig.max!==sliderConfig.min?'–'+sliderConfig.max:''} ${doseUnitDisplay}${doseType.startsWith('q')?'/day':''} (review pending)`}</p>
       <div className="bg-blue-600 p-2 rounded-xl text-center shadow-2xl shadow-blue-600/30 relative overflow-hidden">
          <p className="text-[10px] font-black text-blue-100 uppercase tracking-widest mb-1 opacity-80">
            {doseType.startsWith('q') ? `Give every ${doseType.substring(1)} hours (${doseType.toUpperCase()})` : 'Administer Dose'}
          </p>
          <div className="flex items-baseline justify-center gap-2">
            <span className="text-3xl font-black text-white tracking-tighter">{Number.isFinite(calcDose)?calcDose.toFixed(2):"—"}</span>
            <span className="text-2xl font-black text-blue-200">{selectedPrep.isIV ? unitDisplay : 'mL'}</span>
          </div>
          <div className="mt-2 pt-2 border-t border-blue-500/50 flex flex-col justify-center gap-1 text-[10px] font-black text-blue-100/70">
              {verified && Number.isFinite(calcDose) && doseType.startsWith('q') && <span>Total Daily: {(weight * doseRangeVal).toFixed(1)}{unitDisplay}</span>}
              {verified && <span>Max Cap: {verified.cap} mg</span>}{verified && Number.isFinite(calcDose) && <span>{(calcDose/selectedPrep.value).toFixed(2)} mL of selected stock</span>}
          </div>
       </div>
       <p className="text-xs text-slate-300">{verified?verified.note:"Calculation unavailable: regimen-specific review pending."}</p>
       <a href={reference[1]} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-400 underline">{reference[0]}</a>
       </>}
    </div>
  );
};

export default MedicationCalculator;
