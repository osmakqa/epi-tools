import React, { useState, useEffect } from 'react';
import { AntimicrobialGuideEntry } from '../types';
import { ANTIMICROBIAL_DATA } from '../data/AntimicrobialData';

interface Props {
  initialSearch?: string;
  onDeepLinkUsed?: () => void;
}

const AntimicrobialGuide: React.FC<Props> = ({ initialSearch, onDeepLinkUsed }) => {
  const data = ANTIMICROBIAL_DATA;
  const [search, setSearch] = useState('');
  const [weight,setWeight]=useState('');
  const [age,setAge]=useState('');
  const [ageUnit,setAgeUnit]=useState<'months'|'years'>('years');
  const ageMonths=age.trim() === '' ? NaN : Number(age)*(ageUnit==='years'?12:1);
  const weightKg=weight.trim() === '' ? NaN : Number(weight);
  const [population,setPopulation]=useState<'pediatric'|'adult'>('pediatric');
  const [selectedSystem, setSelectedSystem] = useState<string | null>(null);

  useEffect(() => {
    if (initialSearch) {
      setSearch(initialSearch);
      const target=data.find(i=>i.disease.toLowerCase()===initialSearch.toLowerCase());
      if(target?.adult&&!target.pediatric)setPopulation('adult');
      if(target?.pediatric&&!target.adult)setPopulation('pediatric');
      onDeepLinkUsed?.();
    }
  }, [initialSearch]);

  const scopedItems = data.filter(item => population==='pediatric' ? !!item.pediatric : !!item.adult);
  const query=search.trim().toLowerCase();
  const filteredItems = scopedItems.filter(item =>
    item.disease.toLowerCase().includes(query) || item.system.toLowerCase().includes(query) ||
    (population==='pediatric' && (REVIEWED[item.disease] || []).some(r=>r.name.toLowerCase().includes(query)))
  );

  const systems = Array.from(new Set(scopedItems.map(i => i.system)));
  const isSearching = search.trim().length > 0;

  return (
    <div className="flex flex-col h-full min-h-0 overflow-hidden bg-slate-950 font-sans">
      <div className="shrink-0 px-3 py-2 bg-slate-900 border-b border-slate-800 sticky top-0 z-30 shadow-lg">
        <div className="relative">
          <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"></i>
          <input 
            type="text" 
            aria-label="Search antimicrobial guidelines"
            placeholder="Search condition or reviewed drug…"
            className="w-full pl-10 pr-10 py-2.5 bg-slate-950 border border-slate-800 rounded-2xl text-white text-sm focus:border-blue-500 outline-none transition-all placeholder:text-slate-600"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {isSearching && (
            <button onClick={() => setSearch('')} aria-label="Clear search" className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500">
              <i className="fas fa-times-circle"></i>
            </button>
          )}
        </div>
        <div className="flex gap-2 mt-2 items-center">
          <label className="flex-1 min-w-0 flex items-center gap-1.5 bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-1.5">
            <span className="text-xs text-slate-400 whitespace-nowrap">Weight (kg)</span>
            <input aria-label="Patient weight in kilograms" type="number" min="0.01" step="any" inputMode="decimal" value={weight} onChange={e=>setWeight(e.target.value)} className="w-full min-w-0 bg-transparent text-base text-white font-bold outline-none" placeholder="—"/>
          </label>
          <div className="flex rounded-xl bg-slate-950 border border-slate-800 p-0.5 shrink-0">
            {(['pediatric','adult'] as const).map(p=><button key={p} aria-pressed={population===p} onClick={()=>{setPopulation(p);setSelectedSystem(null);}} className={'rounded-lg px-3 py-2 text-xs font-black '+(population===p?'bg-blue-600 text-white':'text-slate-400')}>{p==='pediatric'?'Pedia':'Adult'}</button>)}
          </div>
        </div>
        {population==='pediatric' && <div className="flex items-center gap-2 mt-2">
          <label className="flex flex-1 min-w-0 items-center gap-2 text-xs text-slate-400">Age (optional)
            <input aria-label={'Age in '+ageUnit} type="number" min="0" step="any" inputMode="decimal" value={age} onChange={e=>setAge(e.target.value)} placeholder="—" className="w-full min-w-0 bg-slate-950 border border-slate-800 rounded-lg px-2 py-1.5 text-base text-white font-bold outline-none"/>
          </label>
          <div className="flex shrink-0 rounded-lg p-0.5 bg-slate-950 border border-slate-800">{(['years','months'] as const).map(u=><button key={u} aria-pressed={ageUnit===u} onClick={()=>{if(u!==ageUnit){setAge(age.trim()===''?'':String(Number((Number(age)*(u==='months'?12:1/12)).toPrecision(12))));setAgeUnit(u);}}} className={'rounded-md px-2 py-1.5 text-xs '+(ageUnit===u?'bg-blue-600 text-white':'text-slate-400')}>{u==='years'?'yr':'mo'}</button>)}</div>
          <button type="button" aria-label="Clear patient age and weight" onClick={()=>{setWeight('');setAge('');}} className="px-2 py-2 text-xs font-bold text-slate-400">Clear</button>
        </div>}
        <p className="mt-1.5 text-[10px] text-slate-400">{population==='pediatric'?'Selected regimens only • assumes normal renal/hepatic function':'Adult reference only • review current protocol'}</p>
      </div>

      <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain no-scrollbar pb-4">
        {isSearching ? (
          <div className="p-4 space-y-6">
            <h3 className="text-[10px] font-black text-blue-500 uppercase tracking-widest px-2">
              Found {filteredItems.length} matching guidelines
            </h3>
            <div className="grid gap-2">
              {filteredItems.map(item => <DiseaseCard key={population+"|"+item.system+"|"+item.disease} item={item} weight={weightKg} ageMonths={ageMonths} population={population} />)}
            </div>
          </div>
        ) : (
          <>
            {!selectedSystem ? (
              <div className="p-6 space-y-6">
                <div>
                  <h2 className="text-2xl font-black text-white leading-none">Antimicrobials</h2>
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mt-2">Clinical reference • verify local protocol</p>
                </div>
                <div className="grid grid-cols-1 gap-3">
                  {systems.map((system) => (
                    <button key={system} onClick={() => setSelectedSystem(system)} className="w-full bg-slate-900 border border-slate-800 p-5 rounded-3xl flex items-center justify-between group active:bg-slate-800 transition-all text-left">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-500"><i className="fas fa-folder-open text-sm"></i></div>
                        <span className="text-sm font-black text-slate-200 uppercase tracking-tight group-hover:text-blue-400 transition-colors">{system}</span>
                      </div>
                      <i className="fas fa-chevron-right text-slate-700 group-hover:text-blue-500"></i>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="p-4 space-y-6 animate-in slide-in-from-right duration-300">
                <div className="flex items-center gap-3 px-2">
                  <button onClick={() => setSelectedSystem(null)} className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-900 border border-slate-800 text-slate-400"><i className="fas fa-chevron-left text-xs"></i></button>
                  <div>
                    <h3 className="text-xs font-black text-blue-500 uppercase tracking-widest">{selectedSystem}</h3>
                    <p className="text-[10px] font-bold text-slate-500">Guidelines list</p>
                  </div>
                </div>
                <div className="grid gap-2">
                  {scopedItems.filter(i => i.system === selectedSystem).map(item => <DiseaseCard key={population+"|"+item.system+"|"+item.disease} item={item} weight={weightKg} ageMonths={ageMonths} population={population} />)}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};


type Prep = {label:string; mg:number; ml:number; clav?:number};
type Phase = {label:string; times:number; mgKg?:number; max?:number; bands?:readonly [number,number][]; range?:readonly [number,number]};
type Regimen = {id:string;name:string;condition:string;ageMin:number;ageMax?:number;weightMax?:number;weightMaxExclusive?:number;phases:Phase[];preps:Prep[];ref:string;source:string;note:string;extra?:string};
const AMOX:Prep[]=[{label:'125 mg/5 mL',mg:125,ml:5},{label:'250 mg/5 mL',mg:250,ml:5},{label:'400 mg/5 mL',mg:400,ml:5}];
const CLAV_HIGH:Prep[]=[{label:'600/42.9 mg per 5 mL (14:1)',mg:600,ml:5,clav:42.9}];
const CLAV_STANDARD:Prep[]=[{label:'200/28.5 mg per 5 mL (7:1)',mg:200,ml:5,clav:28.5},{label:'400/57 mg per 5 mL (7:1)',mg:400,ml:5,clav:57}];
const CEPHALEXIN:Prep[]=[{label:'125 mg/5 mL',mg:125,ml:5},{label:'250 mg/5 mL',mg:250,ml:5}];
const AZITH:Prep[]=[{label:'100 mg/5 mL',mg:100,ml:5},{label:'200 mg/5 mL',mg:200,ml:5}];
const OSELT:Prep[]=[{label:'6 mg/mL (30 mg/5 mL)',mg:30,ml:5}];
const UCSF='https://idmp.ucsf.edu/content/';
const CDC_STREP='https://www.cdc.gov/group-a-strep/hcp/clinical-guidance/strep-throat.html';
const AAP_AOM='https://eqipp.aap.org/File%20Library/Courses/Antibiotics/FlowchartAOM.pdf';
const AHA_PROPH='https://www.heart.org/-/media/files/health-topics/infective-endocarditis/infective-endocarditis-wallet-card.pdf';
const ES_LABEL='https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=59979859-8c9b-4173-a5e3-2e6312fd9d79';
const STANDARD_LABEL='https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=240bcdcb-31d9-40a0-87e1-bd16264a2e20';
const phase=(mgKg:number,max:number,times:number,label='Treatment'):Phase=>({label,mgKg,max,times});
const AZ_PHASES=[phase(10,500,1,'Day 1'),phase(5,250,1,'Days 2–5')];

// Reviewed indication-specific regimens only. All age bounds are months; ageMax is exclusive.
// Do not parse prose or extrapolate an unreviewed regimen. Source-specific caps intentionally differ.
const REVIEWED:Record<string,Regimen[]>={
  'Acute Otitis Media (AOM)':[
    {id:'aom-amox',name:'Amoxicillin',condition:'First choice when antibiotic treatment indicated',ageMin:6,ageMax:156,phases:[{...phase(45,2000,2),range:[40,45]}],preps:AMOX,source:'AAP EQIPP — AOM',ref:AAP_AOM,note:'Uncomplicated AOM. Observation may be appropriate. Duration depends on age and severity. AAP cap 2 g/dose; UCSF uses a lower usual cap (1 g/dose). Follow the approved local maximum.'},
    {id:'aom-clav',name:'Amoxicillin–clavulanate',condition:'Recent amoxicillin, purulent conjunctivitis or failure of amoxicillin',ageMin:6,ageMax:156,weightMax:40,phases:[phase(45,2000,2)],preps:CLAV_HIGH,source:'AAP EQIPP — AOM',ref:AAP_AOM,extra:ES_LABEL,note:'Use only 14:1 suspension; 90 mg/kg/day amoxicillin + approximately 6.4 mg/kg/day clavulanate. Do not substitute 4:1 or 7:1. Reassess clinical failure.'}
  ],
  'Pharyngitis or Tonsillitis':[
    {id:'gas-bid',name:'Amoxicillin — twice daily',condition:'Confirmed group A streptococcal pharyngitis',ageMin:36,phases:[phase(25,500,2)],preps:AMOX,source:'CDC — GAS pharyngitis',ref:CDC_STREP,note:'10 days. Do not treat viral pharyngitis. Under age 3 requires individualized evaluation.'},
    {id:'gas-daily',name:'Amoxicillin — once daily',condition:'Confirmed group A streptococcal pharyngitis',ageMin:36,phases:[phase(50,1000,1)],preps:AMOX,source:'CDC — GAS pharyngitis',ref:CDC_STREP,note:'10 days. This is an alternative schedule; do not combine with twice-daily dosing.'},
    {id:'gas-cephalexin',name:'Cephalexin',condition:'Alternative for selected non-immediate penicillin allergy',ageMin:36,phases:[phase(20,500,2)],preps:CEPHALEXIN,source:'CDC — GAS pharyngitis',ref:CDC_STREP,note:'10 days. Avoid in immediate-type penicillin hypersensitivity.'}
  ],
  'Acute Bacterial Rhinosinusitis (ABRS)':[
    {id:'sinus-amox',name:'Amoxicillin',condition:'Non-severe bacterial sinusitis when antibiotics indicated',ageMin:12,phases:[phase(45,1000,2)],preps:AMOX,source:'UCSF — acute bacterial sinusitis',ref:UCSF+'acute-bacterial-sinusitis-0',note:'Typical course 10 days. Observation may be appropriate for persistent symptoms alone.'},
    {id:'sinus-clav',name:'Amoxicillin–clavulanate',condition:'Severe bacterial sinusitis; 14:1 suspension',ageMin:12,ageMax:156,weightMax:40,phases:[phase(45,2000,2)],preps:CLAV_HIGH,source:'UCSF — acute bacterial sinusitis',ref:UCSF+'acute-bacterial-sinusitis-0',extra:ES_LABEL,note:'High-dose amoxicillin component. Severe disease or suspected orbital/intracranial complication requires clinical assessment. Typical course 10 days; verify local maximum.'}
  ],
  'CAP - Infants and Children (PCAP A/B - Non-severe)':[
    {id:'cap-amox',name:'Amoxicillin',condition:'Outpatient suspected typical bacterial CAP',ageMin:3,phases:[phase(45,1000,2)],preps:AMOX,source:'UCSF — pediatric CAP',ref:UCSF+'community-acquired-pneumonia',note:'5 days for uncomplicated outpatient CAP. Antibiotics are not routinely indicated for viral illness.'},
    {id:'cap-azith',name:'Azithromycin',condition:'Suspected atypical bacterial CAP in school-aged children',ageMin:72,phases:AZ_PHASES,preps:AZITH,source:'UCSF — pediatric CAP',ref:UCSF+'community-acquired-pneumonia',note:'5-day course with distinct loading and subsequent daily doses. Consider QT risk, interactions and local resistance.'}
  ],
  'Pertussis (Whooping Cough)':[
    {id:'pert-infant',name:'Azithromycin — infant',condition:'Pertussis treatment, age 1 to under 6 months',ageMin:1,ageMax:6,phases:[{label:'Days 1–5',times:1,mgKg:10}],preps:AZITH,source:'UCSF — pertussis',ref:UCSF+'pertussis',note:'Young infants are high risk. Neonates require individualized management. Review hepatic function, QT risk and contacts.'},
    {id:'pert-child',name:'Azithromycin — age ≥6 months',condition:'Pertussis treatment',ageMin:6,phases:AZ_PHASES,preps:AZITH,source:'UCSF — pertussis',ref:UCSF+'pertussis',note:'5-day course. Review QT risk, interactions, exposure management and local public health guidance.'}
  ],
  'Influenza':[
    {id:'flu-oselt',name:'Oseltamivir',condition:'Treatment (not prophylaxis), age 1 year or older',ageMin:12,phases:[{label:'5 days',times:2,bands:[[15,30],[23,45],[40,60],[Infinity,75]]}],preps:OSELT,source:'CDC — influenza antivirals, table 2',ref:'https://www.cdc.gov/flu/hcp/antivirals/summary-clinicians.html',note:'Infants under 1 year, preterm infants, renal impairment and severe hospitalized influenza need separate dose/duration review.'}
  ],
  'Cellulitis (Non-Purulent)':[
    {id:'cell-ceph',name:'Cephalexin',condition:'Non-severe non-purulent cellulitis, outpatient',ageMin:3,phases:[phase(25,500,3)],preps:CEPHALEXIN,source:'UCSF — cellulitis',ref:UCSF+'cellulitis-0',note:'Typically 5 days. Not an abscess or severe/systemic infection; consider MRSA risk, allergy and local susceptibility.'}
  ],
  'Cat, Dog, or Human Bites':[
    {id:'bite-clav',name:'Amoxicillin–clavulanate',condition:'High-risk bite prophylaxis or treatment of uncomplicated infection',ageMin:3,weightMaxExclusive:40,phases:[phase(22.5,875,2)],preps:CLAV_STANDARD,source:'UCSF — bite wound',ref:UCSF+'bite-wound',extra:STANDARD_LABEL,note:'Prophylaxis 3–5 days; established infection usually 7–10 days. Use 7:1 suspension. Assess wound care, rabies and tetanus prophylaxis.'}
  ],
  'Pediatric Urinary Tract Infections':[
    {id:'uti-ceph',name:'Cephalexin',condition:'Community-onset UTI, 2 months through 12 years, suitable for oral treatment',ageMin:2,ageMax:156,phases:[phase(25,500,3)],preps:CEPHALEXIN,source:'UCSF — community-onset UTI',ref:UCSF+'urinary-tract-infections-community-onset',note:'Typically 7 days; collect urine and adjust for culture/local antibiogram. Not a neonatal, septic, complicated or hospital-onset regimen.'},
    {id:'uti-cystitis',name:'Cephalexin',condition:'Uncomplicated cystitis in adolescents older than 12 years',ageMin:156,phases:[phase(25,500,2)],preps:CEPHALEXIN,source:'UCSF — community-onset UTI',ref:UCSF+'urinary-tract-infections-community-onset',note:'3–5 days. Not febrile UTI or pyelonephritis. Confirm susceptibilities.'}
  ],
  'Infective Endocarditis Prophylaxis (Dental Procedures)':[
    {id:'ie-amox',name:'Amoxicillin',condition:'Eligible high-risk cardiac condition and invasive dental procedure',ageMin:3,phases:[phase(50,2000,0,'Single dose 30–60 min before procedure')],preps:AMOX,source:'AHA — endocarditis prophylaxis',ref:AHA_PROPH,note:'Only for specified high-risk cardiac conditions and eligible dental procedures. Not routine prophylaxis.'},
    {id:'ie-ceph',name:'Cephalexin',condition:'Eligible prophylaxis, selected penicillin allergy',ageMin:3,phases:[phase(50,2000,0,'Single dose 30–60 min before procedure')],preps:CEPHALEXIN,source:'AHA — endocarditis prophylaxis',ref:AHA_PROPH,note:'Avoid if history of penicillin/ampicillin anaphylaxis, angioedema or urticaria.'}
  ]
};

const eligible=(r:Regimen,weight:number,age:number)=>Number.isFinite(weight)&&weight>0&&weight<=200&&(Number.isNaN(age)||(Number.isFinite(age)&&age>=r.ageMin&&age<(r.ageMax??216)))&&(r.weightMax===undefined||weight<=r.weightMax)&&(r.weightMaxExclusive===undefined||weight<r.weightMaxExclusive);
const calculate=(phase:Phase,weight:number,rate?:number):number=>{
  if(!Number.isFinite(weight)||weight<=0||weight>200)return NaN;
  if(phase.bands)return phase.bands.find(([maxWeight])=>weight<=maxWeight)?.[1]??NaN;
  const mgKg=rate??phase.mgKg;
  if(mgKg===undefined||!Number.isFinite(mgKg)||mgKg<=0)return NaN;
  if(phase.range && (mgKg<phase.range[0]||mgKg>phase.range[1]))return NaN;
  if(!phase.range && mgKg!==phase.mgKg)return NaN;
  return Math.min(weight*mgKg,phase.max??Infinity);
};
const volume=(dose:number,prep:Prep|undefined):number=>{
  if(!prep||!Number.isFinite(dose)||dose<=0||!Number.isFinite(prep.mg)||prep.mg<=0||!Number.isFinite(prep.ml)||prep.ml<=0)return NaN;
  const ml=dose*prep.ml/prep.mg;
  return Number.isFinite(ml)&&ml>0?ml:NaN;
};
const format=(value:number)=>!Number.isFinite(value)?'—':value>0&&value<0.01?'<0.01':String(Number(value.toFixed(2)));
const interval=(times:number)=>times===0?'Once':times===1?'q24h':times===2?'q12h':'q8h';

function SwipeChoice({items,index,onChange,label}:{items:string[];index:number;onChange:(i:number)=>void;label:string}){
  const start=React.useRef<{x:number;y:number}|null>(null);
  const move=(delta:number)=>onChange(Math.max(0,Math.min(items.length-1,index+delta)));
  return <div role="group" aria-label={label} className="flex items-center rounded-xl bg-slate-800/80 border border-slate-700/50"
    onTouchStart={e=>{start.current={x:e.touches[0].clientX,y:e.touches[0].clientY}}}
    onTouchCancel={()=>{start.current=null}}
    onTouchEnd={e=>{const origin=start.current; start.current=null;if(!origin)return;const dx=e.changedTouches[0].clientX-origin.x,dy=e.changedTouches[0].clientY-origin.y;if(Math.abs(dx)>35&&Math.abs(dx)>Math.abs(dy))move(dx<0?1:-1)}}
  >
    <button type="button" aria-label={'Previous '+label} disabled={index===0} onClick={()=>move(-1)} className="shrink-0 w-10 h-10 text-xl text-blue-400 disabled:opacity-25">‹</button>
    <div aria-live="polite" className="flex-1 min-w-0 px-1 text-center text-xs font-bold text-slate-100 break-words">{items[index]} {items.length>1&&<span className="block text-[9px] font-normal text-slate-400">{index+1}/{items.length}</span>}</div>
    <button type="button" aria-label={'Next '+label} disabled={index===items.length-1} onClick={()=>move(1)} className="shrink-0 w-10 h-10 text-xl text-blue-400 disabled:opacity-25">›</button>
  </div>;
}

const RegimenDose:React.FC<{regimen:Regimen;weight:number;ageMonths:number}>=({regimen:r,weight,ageMonths})=>{
  const [rate,setRate]=useState(r.phases[0].mgKg??0);
  const [prepIndex,setPrepIndex]=useState(0);
  const [customMg,setCustomMg]=useState('');
  const [customMl,setCustomMl]=useState('5');
  const combination=r.preps.some(p=>p.clav!==undefined);
  const hasCustom=!combination;
  const choices=['Select actual preparation',...r.preps.map(p=>p.label),...(hasCustom?['Custom liquid strength']:[])];
  const custom=hasCustom&&prepIndex===choices.length-1;
  const prep:Prep|undefined=prepIndex===0?undefined:custom?{label:'Custom',mg:Number(customMg),ml:Number(customMl)}:r.preps[prepIndex-1];
  const valid=eligible(r,weight,ageMonths);
  const showClav=combination&&r.name.includes('clavulanate');
  const basis=showClav?' amoxicillin':'';
  const ranged=r.phases[0].range;
  const ageLabel=(r.ageMin%12===0?r.ageMin/12+' yr':r.ageMin+' mo')+' to '+((r.ageMax??216)%12===0?'under '+(r.ageMax??216)/12+' yr':'under '+(r.ageMax??216)+' mo');
  return <div className="space-y-2">
    <p className="text-xs leading-snug font-semibold text-slate-200">{r.condition}</p>
    <p className="text-[10px] text-slate-400">Age: {ageLabel}{r.weightMax!==undefined?' • weight ≤'+r.weightMax+' kg':r.weightMaxExclusive!==undefined?' • weight under '+r.weightMaxExclusive+' kg':''}</p>
    {ranged&&<div className="space-y-1">
      <div className="flex justify-between text-xs"><span className="text-slate-400">Daily dose target</span><span className="font-bold text-blue-300">{format(rate*r.phases[0].times)} mg/kg/day</span></div>
      <input aria-label="Amoxicillin daily dose target" type="range" min={ranged[0]*r.phases[0].times} max={ranged[1]*r.phases[0].times} step={1} value={rate*r.phases[0].times} onChange={e=>setRate(Number(e.target.value)/r.phases[0].times)} className="w-full accent-blue-500"/>
    </div>}
    <SwipeChoice items={choices} index={prepIndex} onChange={setPrepIndex} label="preparation"/>
    {custom&&<div className="grid grid-cols-2 gap-2 text-xs text-slate-300">
      <label>Drug mg<input type="number" min="0.01" step="any" inputMode="decimal" aria-label="Custom drug milligrams" className="block w-full bg-slate-800 rounded-lg p-2 text-base text-white" value={customMg} onChange={e=>setCustomMg(e.target.value)}/></label>
      <label>In mL<input type="number" min="0.01" step="any" inputMode="decimal" aria-label="Custom preparation milliliters" className="block w-full bg-slate-800 rounded-lg p-2 text-base text-white" value={customMl} onChange={e=>setCustomMl(e.target.value)}/></label>
    </div>}
    {Number.isNaN(ageMonths)&&<p className="text-xs text-amber-300">Age not entered: calculation assumes clinician-selected regimen is appropriate for the displayed age range. Not a neonatal regimen.</p>}
    {!valid&&<p className="text-xs text-amber-300" role="status">{!Number.isFinite(weight)?'Enter weight above to calculate.':'Age or weight outside this reviewed regimen. Do not extrapolate.'}</p>}
    <div className="space-y-1.5">
      {r.phases.map((p,i)=>{
        const target=p.range?rate:p.mgKg;
        const mg=valid?calculate(p,weight,target):NaN;
        const ml=volume(mg,prep);
        const clav=showClav&&prep?.clav!==undefined&&Number.isFinite(ml)?ml*prep.clav/prep.ml:NaN;
        const capped=valid&&target!==undefined&&p.max!==undefined&&weight*target>p.max;
        return <div key={i} className="rounded-xl bg-blue-600/15 border border-blue-500/30 px-3 py-2">
          <div className="flex justify-between gap-2 items-baseline"><span className="text-[10px] font-black uppercase text-blue-300">{p.label}</span><span className="text-xs text-slate-300">PO • {interval(p.times)}</span></div>
          <div className="flex items-baseline justify-between gap-2">
            <div className="min-w-0"><span className="text-2xl font-black text-white">{format(mg)}</span><span className="text-xs text-slate-300"> mg{basis}/dose</span></div>
            {prepIndex>0&&<div className="text-right"><span className="text-xl font-black text-blue-200">{format(ml)}</span><span className="text-xs text-slate-300"> mL/dose</span></div>}
          </div>
          {Number.isFinite(clav)&&<p className="text-xs text-slate-300">+ {format(clav)} mg clavulanate/dose</p>}
          <p className="text-[10px] text-slate-400">{p.bands?'Weight band':format(target??NaN)+' mg/kg/dose'}{p.max!==undefined?' • max '+p.max+' mg/dose':''}{capped?' • cap applied':''}{p.times>0&&valid?' • '+format(mg*p.times)+' mg'+basis+'/day':''}</p>
        </div>
      })}
    </div>
    {custom&&(!prep||!Number.isFinite(prep.mg)||prep.mg<=0||!Number.isFinite(prep.ml)||prep.ml<=0)&&<p className="text-xs text-amber-300">Enter a positive, actual labeled concentration to calculate mL.</p>}
    <p className="text-[11px] text-slate-400 leading-snug">{r.note}</p>
    <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs"><a className="text-blue-400 underline" href={r.ref} target="_blank" rel="noopener noreferrer">{r.source}</a>{r.extra&&<a className="text-blue-400 underline" href={r.extra} target="_blank" rel="noopener noreferrer">Product label</a>}</div>
    <p className="text-[10px] text-amber-200">Verify indication, allergy, renal/hepatic function, actual liquid strength and local policy; round to a measurable volume with pharmacy guidance.</p>
  </div>;
};

const ReviewedDose:React.FC<{regimens:Regimen[];weight:number;ageMonths:number}>=({regimens,weight,ageMonths})=>{
  const [selected,setSelected]=useState(0);
  const r=regimens[selected];
  return <div className="rounded-xl border border-blue-500/20 bg-slate-950 p-2.5 space-y-2">
    <div className="flex items-center justify-between gap-1"><span className="text-[10px] uppercase font-black text-blue-400">Referenced dose calculator</span><span className="text-[10px] text-slate-500">Pedia</span></div>
    <SwipeChoice label="regimen" items={regimens.map(r=>r.name+" · "+r.condition)} index={selected} onChange={setSelected}/>
    <RegimenDose key={r.id} regimen={r} weight={weight} ageMonths={ageMonths}/>
  </div>;
};

const LegacyRegimen:React.FC<{entry:NonNullable<AntimicrobialGuideEntry['pediatric']>;remarks?:string}>=({entry,remarks})=>(
  <div className="space-y-1.5">
    <p className="text-[11px] text-amber-300">Original imported text may contain outdated or ambiguous regimens. Do not use as an automated prescription; check current guidelines and local antibiogram.</p>
    <p className="text-[10px] text-slate-500 uppercase font-bold">Original first-line</p>
    <p className="text-xs text-slate-300 leading-relaxed">{entry.firstLine}</p>
    {entry.secondLine&&<><p className="text-[10px] text-slate-500 uppercase font-bold">Original alternatives</p><p className="text-xs text-slate-300 leading-relaxed">{entry.secondLine}</p></>}
    {remarks&&<p className="text-[11px] italic text-slate-400">{remarks}</p>}
  </div>
);

const DiseaseCard:React.FC<{item:AntimicrobialGuideEntry;weight:number;ageMonths:number;population:'pediatric'|'adult'}>=({item,weight,ageMonths,population})=>{
  const regimens=population==='pediatric'?REVIEWED[item.disease]:undefined;
  const legacy=population==='pediatric'?item.pediatric:item.adult;
  const needsAge=!!regimens&&(!Number.isFinite(ageMonths)||ageMonths<0||ageMonths>=216);
  const needsWeight=!!regimens&&(!Number.isFinite(weight)||weight<=0);
  return <details className="group/disease bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden shadow-sm">
    <summary className="list-none [&::-webkit-details-marker]:hidden cursor-pointer select-none flex items-center gap-3 px-3 py-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-400">
      <div className="flex-1 min-w-0 space-y-1">
        <h4 className="text-sm font-black text-white leading-tight uppercase tracking-tight">{item.disease}</h4>
        <div className="flex flex-wrap gap-x-2 gap-y-0.5 items-center">
          <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">{item.system}</span>
          {regimens?<span className="text-[10px] font-semibold text-blue-300">Dose calculator · <span className={needsAge||needsWeight?'text-amber-300':'text-slate-400'}>{needsAge?'Age optional':'Age entered'}{needsWeight?' • Weight required':''}</span></span>:<span className="text-[10px] font-semibold text-slate-400">Reference only</span>}
        </div>
      </div>
      <i aria-hidden="true" className="fas fa-chevron-down shrink-0 text-xs text-slate-400 transition-transform group-open/disease:rotate-180"></i>
    </summary>
    <div className="px-3 pb-3 pt-2 border-t border-slate-800 space-y-2">
      {regimens&&<ReviewedDose regimens={regimens} weight={weight} ageMonths={ageMonths}/>}
      {legacy&&(regimens?<details className="rounded-xl border border-slate-800 p-2 space-y-2">
        <summary className="cursor-pointer text-xs font-bold text-slate-400">Original guide (not fully reviewed)</summary>
        <LegacyRegimen entry={legacy} remarks={item.remarks}/>
      </details>:<div className="rounded-xl border border-slate-800 p-2"><LegacyRegimen entry={legacy} remarks={item.remarks}/></div>)}
    </div>
  </details>;
};
export default AntimicrobialGuide;
