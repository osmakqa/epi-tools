import React, { useState, useMemo, useEffect } from 'react';
import { PEDI_ANTIBIOTICS, RESUS_DRUGS, SEIZURE_DRUGS, ANAPHYLAXIS_DRUGS, COMMON_MEDS } from '../data/CalculatorData';
import { CalcCategory, PediaSubCategory } from '../types';
import MedicationCalculator from './MedicationCalculator';
import GeneralCalculator from './GeneralCalculator';
import VasopressorCalculator from './VasopressorCalculator';

interface Props {
  initialDeepLink?: string;
  onDeepLinkUsed?: () => void;
}

const PediatricCalculator: React.FC<Props> = ({ initialDeepLink, onDeepLinkUsed }) => {
  const [category, setCategory] = useState<string>('PEDIA');
  const [subCat, setSubCat] = useState<PediaSubCategory>('COMMON');
  const [weight, setWeight] = useState<number>(0);
  const [age, setAge] = useState<string>("");

  useEffect(() => {
    // If a deep link is active and it's a general calc (implied if initialDeepLink exists here)
    if (initialDeepLink && !initialDeepLink.includes('medication-')) {
       setCategory('OTHERS');
    }
  }, [initialDeepLink]);

  const medsList = useMemo(() => {
    switch(subCat) {
      case 'COMMON': return COMMON_MEDS;
      case 'ANTIMICROBIAL': return PEDI_ANTIBIOTICS;
      case 'RESUSCITATION': return RESUS_DRUGS;
      case 'ANAPHYLAXIS': return ANAPHYLAXIS_DRUGS;
      case 'SEIZURE': return SEIZURE_DRUGS;
      default: return COMMON_MEDS;
    }
  }, [subCat]);

  type DehydrationSeverity = 'mild' | 'moderate' | 'severe';
  const dehydrationRanges: Record<DehydrationSeverity, { min: number; max: number; initial: number }> = {
    mild: { min: 3, max: 5, initial: 4 },
    moderate: { min: 6, max: 9, initial: 7 },
    severe: { min: 10, max: 15, initial: 10 }
  };
  const [dehydrationSeverity, setDehydrationSeverity] = useState<DehydrationSeverity>('moderate');
  const [dehydrationPercent, setDehydrationPercent] = useState<number>(7);
  const [priorBolus, setPriorBolus] = useState<number>(0);

  const selectDehydrationSeverity = (severity: DehydrationSeverity) => {
    setDehydrationSeverity(severity);
    setDehydrationPercent(dehydrationRanges[severity].initial);
  };

  const ivfResults = useMemo(() => {
    if (!Number.isFinite(weight) || weight <= 0) return null;
    const maintVol = weight <= 10 ? weight * 100 : weight <= 20 ? 1000 + (weight - 10) * 50 : 1500 + (weight - 20) * 20;
    const maintRate = maintVol / 24;
    // % dehydration is a proportion of body weight: 1% = 10 mL/kg.
    const estimatedDeficit = weight * dehydrationPercent * 10;
    // Deduct only volumes confirmed by the treating clinician as contributing to deficit correction.
    const countedBolus = Math.min(estimatedDeficit, Math.max(0, Number.isFinite(priorBolus) ? priorBolus : 0));
    const remainingDeficit = Math.max(0, estimatedDeficit - countedBolus);
    // For a conservative first-day illustration, replace no more than 5% over 24 h.
    const firstDayDeficit = Math.min(remainingDeficit, weight * 50);
    return {
      maintenance: { vol: maintVol, rate: maintRate },
      estimatedDeficit, countedBolus, remainingDeficit, firstDayDeficit,
      // Traditional regimen: equal halves of residual deficit over first 8 and next 16 hours.
      traditional8: maintRate + remainingDeficit / 16,
      traditional16: maintRate + remainingDeficit / 32,
      mild24: maintRate + remainingDeficit / 24,
      staged24: maintRate + firstDayDeficit / 24
    };
  }, [weight, dehydrationPercent, priorBolus]);

  return (
    <div className="flex flex-col h-full bg-slate-950 font-sans">
      <div className="flex bg-slate-900 border-b border-slate-800 shrink-0 overflow-x-auto no-scrollbar">
        <button onClick={() => setCategory('PEDIA')} className={`flex-1 min-w-[80px] py-2 text-[10px] font-black uppercase tracking-widest ${category === 'PEDIA' ? 'text-blue-500 border-b-2 border-blue-500' : 'text-slate-500'}`}>Pediatric</button>
        <button onClick={() => setCategory('VASOPRESSORS')} className={`flex-1 min-w-[80px] py-2 text-[10px] font-black uppercase tracking-widest ${category === 'VASOPRESSORS' ? 'text-blue-500 border-b-2 border-blue-500' : 'text-slate-500'}`}>Vasopressors</button>
        <button onClick={() => setCategory('OTHERS')} className={`flex-1 min-w-[80px] py-2 text-[10px] font-black uppercase tracking-widest ${category === 'OTHERS' ? 'text-blue-500 border-b-2 border-blue-500' : 'text-slate-500'}`}>General</button>
      </div>

      {category === 'OTHERS' ? (
        <GeneralCalculator initialCalcId={initialDeepLink} onDeepLinkUsed={onDeepLinkUsed} />
      ) : category === 'VASOPRESSORS' ? (
        <VasopressorCalculator />
      ) : (
        <>
          <div className="p-2 grid grid-cols-3 gap-1 shrink-0 bg-slate-950">
            {(['IVF', 'COMMON', 'ANTIMICROBIAL', 'RESUSCITATION', 'ANAPHYLAXIS', 'SEIZURE'] as PediaSubCategory[]).map(s => (
              <button key={s} onClick={() => setSubCat(s)} className={`py-2 px-1 rounded-lg text-[9px] font-black border transition-all truncate ${subCat === s ? 'bg-blue-600 border-blue-400 text-white shadow-lg shadow-blue-600/20' : 'bg-slate-900 border-slate-800 text-slate-500'}`}>
                {s}
              </button>
            ))}
          </div>

          <div className="flex-1 min-h-0 overflow-y-auto p-2 space-y-2 pb-4">
            <div className="bg-slate-900 p-2.5 rounded-xl border border-slate-800 shadow-xl">
              <div className="grid grid-cols-2 gap-2">
                <div className="relative">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-1 px-1">Weight (kg)</label>
                  <input 
                    type="number" 
                    value={weight || ''} 
                    onChange={e => setWeight(Number(e.target.value))} 
                    className="w-full bg-blue-950/20 border-2 border-blue-900/30 rounded-lg px-2 py-1.5 text-xl font-black text-white focus:border-blue-500 outline-none transition-all shadow-inner" 
                    placeholder="0.0" 
                  />
                  <div className="absolute right-2 bottom-2 text-xs font-bold text-blue-500/50 pointer-events-none uppercase">KG</div>
                </div>
                <div className="relative">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-1 px-1">Age (yrs)</label>
                  <input 
                    type="number" 
                    value={age} 
                    onChange={e => setAge(e.target.value)} 
                    className="w-full bg-blue-950/20 border-2 border-blue-900/30 rounded-lg px-2 py-1.5 text-xl font-black text-white focus:border-blue-500 outline-none transition-all shadow-inner" 
                    placeholder="0" 
                  />
                  <div className="absolute right-2 bottom-2 text-xs font-bold text-blue-500/50 pointer-events-none uppercase">YRS</div>
                </div>
              </div>
            </div>

            {subCat === 'IVF' && ivfResults && (
              <div className="space-y-2 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <div className="bg-blue-900/10 p-2.5 rounded-xl border border-blue-500/20">
                  <div className="flex justify-between items-start gap-2">
                    <div>
                      <p className="text-[10px] text-blue-400 font-black uppercase tracking-widest">Maintenance</p>
                      <p className="text-[9px] text-slate-500 font-bold">Holliday–Segar (100–50–20)</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-black text-blue-400">{ivfResults.maintenance.rate.toFixed(1)} <span className="text-sm">mL/hr</span></p>
                      <p className="text-[10px] text-slate-400 font-bold">{ivfResults.maintenance.vol.toFixed(0)} mL/day</p>
                    </div>
                  </div>
                  <p className="mt-2 text-[10px] text-slate-400">Full maintenance is a calculation, not necessarily the appropriate prescription for an unwell child.</p>
                </div>

                <div className="bg-slate-900 p-2.5 rounded-xl border border-slate-800 space-y-2 shadow-xl">
                  <div>
                    <p className="text-[10px] text-slate-200 font-black uppercase tracking-widest">Dehydration severity</p>
                    <p className="text-[10px] text-slate-500">Select a category, then adjust the estimated percentage.</p>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {(['mild', 'moderate', 'severe'] as DehydrationSeverity[]).map(severity => (
                      <button
                        key={severity}
                        type="button"
                        onClick={() => selectDehydrationSeverity(severity)}
                        aria-pressed={dehydrationSeverity === severity}
                        className={`py-2 px-1 rounded-xl border text-center font-black text-[10px] uppercase transition-all ${dehydrationSeverity === severity
                          ? severity === 'mild' ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500'
                            : severity === 'moderate' ? 'bg-orange-500/20 text-orange-300 border-orange-500'
                            : 'bg-red-500/20 text-red-300 border-red-500'
                          : 'bg-slate-900 text-slate-500 border-slate-800 hover:text-slate-300'}`}
                      >
                        <span className="block">{severity}</span>
                        <span className="block text-[9px] mt-1 opacity-70">{severity === 'severe' ? '≥10%' : `${dehydrationRanges[severity].min}–${dehydrationRanges[severity].max}%`}</span>
                      </button>
                    ))}
                  </div>
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <label htmlFor="dehydration-pct" className="text-[10px] text-slate-400 font-bold uppercase">Estimated dehydration</label>
                      <span className={`font-black text-xl ${dehydrationSeverity === 'mild' ? 'text-emerald-400' : dehydrationSeverity === 'moderate' ? 'text-orange-400' : 'text-red-400'}`}>{dehydrationPercent}%</span>
                    </div>
                    <input
                      id="dehydration-pct"
                      type="range"
                      min={dehydrationRanges[dehydrationSeverity].min}
                      max={dehydrationRanges[dehydrationSeverity].max}
                      step="1"
                      value={dehydrationPercent}
                      onChange={e => setDehydrationPercent(Number(e.target.value))}
                      className="w-full h-2 bg-blue-950/40 rounded-lg appearance-none cursor-pointer accent-blue-600 active:accent-blue-500"
                      aria-label="Estimated dehydration percentage"
                    />
                    <div className="flex justify-between text-[10px] text-slate-500 font-bold">
                      <span>{dehydrationRanges[dehydrationSeverity].min}%</span>
                      <span>{dehydrationRanges[dehydrationSeverity].max}%</span>
                    </div>
                    <p className="mt-2 text-[10px] text-slate-500">Severity estimates vary by age and condition; confirm clinically and reassess.</p>
                  </div>
                  <div>
                    <label htmlFor="ivf-prior-bolus" className="block text-[10px] font-black text-slate-400 uppercase mb-1">Prior bolus counted toward deficit (mL)</label>
                    <input
                      id="ivf-prior-bolus"
                      type="number"
                      min="0"
                      step="10"
                      value={priorBolus || ''}
                      onChange={e => setPriorBolus(Math.max(0, Number(e.target.value) || 0))}
                      placeholder="0"
                      className="w-full bg-blue-950/30 border-2 border-blue-900/20 rounded-xl p-3 text-sm font-bold text-slate-200 outline-none focus:border-blue-500 transition-all shadow-inner"
                    />
                    <p className="mt-2 text-[10px] text-amber-300">Only deduct fluid the treating clinician determines should count toward deficit correction. Shock resuscitation and subsequent replacement must be reassessed separately.</p>
                  </div>
                  <div className="pt-3 border-t border-slate-800 space-y-2 text-sm">
                    <div className="flex justify-between gap-2"><span className="text-slate-400">Estimated deficit</span><span className="font-black text-white">{ivfResults.estimatedDeficit.toFixed(0)} mL</span></div>
                    <div className="flex justify-between gap-2"><span className="text-slate-400">Counted prior fluid</span><span className="font-black text-slate-300">−{ivfResults.countedBolus.toFixed(0)} mL</span></div>
                    <div className="flex justify-between gap-2"><span className="text-slate-300 font-bold">Remaining estimated deficit</span><span className="font-black text-blue-300">{ivfResults.remainingDeficit.toFixed(0)} mL</span></div>
                    {priorBolus > ivfResults.estimatedDeficit && (
                      <p className="text-[10px] text-amber-300">Entered fluid exceeds the estimated deficit; deduction is capped at the estimated deficit.</p>
                    )}
                  </div>
                </div>

                {dehydrationSeverity === 'mild' && (
                  <div className="bg-emerald-900/10 p-2.5 rounded-xl border border-emerald-500/20 space-y-2">
                    <p className="text-[10px] text-emerald-400 font-black uppercase">Mild dehydration · 24-hour illustration</p>
                    <p className="text-2xl font-black text-emerald-300">{ivfResults.mild24.toFixed(1)} <span className="text-sm">mL/hr</span></p>
                    <p className="text-[10px] text-slate-400">Full maintenance + remaining calculated deficit / 24 h. Prefer oral or NG rehydration when clinically appropriate.</p>
                  </div>
                )}

                {dehydrationSeverity === 'moderate' && (
                  <div className="bg-orange-900/10 p-2.5 rounded-xl border border-orange-500/20 space-y-3">
                    <p className="text-[10px] text-orange-400 font-black uppercase">Moderate dehydration · traditional 8/16-hour illustration</p>
                    <p className="text-[10px] text-amber-200">This is the traditional calculation, not an automatic IV prescription. Many pediatric guidelines recommend replacing no more than 5% deficit in the first 24 hours, then reassessing.</p>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-slate-950 p-3 rounded-2xl">
                        <p className="text-[9px] text-slate-500 font-bold uppercase mb-1">First 8 hours</p>
                        <p className="text-xl font-black text-orange-300">{ivfResults.traditional8.toFixed(1)} <span className="text-[10px]">mL/hr</span></p>
                      </div>
                      <div className="bg-slate-950 p-3 rounded-2xl">
                        <p className="text-[9px] text-slate-500 font-bold uppercase mb-1">Next 16 hours</p>
                        <p className="text-xl font-black text-orange-300">{ivfResults.traditional16.toFixed(1)} <span className="text-[10px]">mL/hr</span></p>
                      </div>
                    </div>
                    <div className="border-t border-orange-500/20 pt-3">
                      <p className="text-[10px] text-slate-400 font-bold">Staged first-day alternative (up to 5% deficit / 24 h)</p>
                      <p className="text-lg font-black text-blue-300">{ivfResults.staged24.toFixed(1)} <span className="text-xs">mL/hr</span></p>
                      <p className="text-[10px] text-slate-500">Uses full maintenance as a mathematical baseline; reassess before further deficit replacement.</p>
                    </div>
                    <p className="text-[10px] text-slate-400">Consider oral or NG rehydration when feasible.</p>
                  </div>
                )}

                {dehydrationSeverity === 'severe' && (
                  <div className="bg-red-900/10 p-2.5 rounded-xl border border-red-500/30 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[10px] text-red-400 font-black uppercase">Severe dehydration</p>
                      <span className="bg-red-600 text-white text-[9px] font-black px-2 py-1 rounded">URGENT ASSESSMENT</span>
                    </div>
                    <p className="text-sm text-white font-bold">Assess airway, perfusion and shock; resuscitate as clinically indicated and reassess frequently.</p>
                    <p className="text-[10px] text-slate-300">Estimated remaining deficit: {ivfResults.remainingDeficit.toFixed(0)} mL. A fixed bolus or maintenance-plus-deficit infusion rate is intentionally not prescribed here.</p>
                    <p className="text-[10px] text-amber-200">Use an appropriate severe dehydration protocol after evaluating shock, electrolytes and underlying cause. DKA, hypernatremia, renal/cardiac disease and severe malnutrition require condition-specific fluid management.</p>
                  </div>
                )}

                <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-4 space-y-2">
                  <p className="text-[10px] font-black uppercase text-slate-300">Fluid prescribing safeguards</p>
                  <p className="text-[10px] text-slate-400">Check perfusion, glucose, sodium, potassium and renal function as indicated; account for ongoing losses and use isotonic IV fluid when indicated. Adjust for age, comorbidity, ADH-related fluid retention, and reassessment.</p>
                  <p className="text-[10px] text-slate-500">References: <a className="text-blue-400 underline" href="https://www.rch.org.au/clinicalguide/guideline_index/Intravenous_Fluids/" target="_blank" rel="noopener noreferrer">RCH IV fluids</a> · <a className="text-blue-400 underline" href="https://www.rch.org.au/clinicalguide/guideline_index/Dehydration/" target="_blank" rel="noopener noreferrer">RCH dehydration</a> · <a className="text-blue-400 underline" href="https://www.nice.org.uk/guidance/cg84" target="_blank" rel="noopener noreferrer">NICE CG84</a>. Calculator is an aid, not a substitute for a treatment protocol.</p>
                </div>
              </div>
            )}

            {subCat !== 'IVF' && (
              <MedicationCalculator key={subCat} weight={weight} ageYears={age.trim()===""?NaN:Number(age)} medsList={medsList} />
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default PediatricCalculator;