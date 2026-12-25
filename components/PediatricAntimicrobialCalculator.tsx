import React, {useState} from 'react';

type Ref={name:string;url:string};
type Prep={label:string;mg:number;ml:number;second?:number};
type Regimen={name:string;route:'PO'|'IV';min:number;max:number;hours:number;cap:number;ageMin:number;ageMax?:number;maxWeightExclusive?:number;refs:Ref[];note:string;preps?:Prep[];ratio?:number};
type Drug={name:string;regimens:Regimen[];preps:Prep[];basis?:string;second?:string};

// Reviewed non-neonatal, normal-organ-function regimens. Rates are mg of the
// named active component per kg per DAY; caps are mg of that component per DOSE.
export const ANTIBIOTIC_REGIMENS:Drug[]=[
  {
    "name": "Amoxicillin",
    "regimens": [
      {
        "name": "Clinician-selected · q8h",
        "route": "PO",
        "min": 25,
        "max": 50,
        "hours": 8,
        "cap": 500,
        "ageMin": 3,
        "refs": [
          {
            "name": "Amoxicillin product label",
            "url": "https://www.dailymed.nlm.nih.gov/dailymed/getFile.cfm?setid=c0e333d9-164d-4196-b5f5-929993d1c3c2&type=pdf"
          },
          {
            "name": "UCSF pediatric dosing (2025)",
            "url": "https://idmp.ucsf.edu/pediatric-antimicrobial-dosing-benioff-childrens-hospitals"
          }
        ],
        "note": "Retained 25–50 slider, not the product-label range. Label: 20–40 mg/kg/day q8h by severity. For ≥40 kg use the adult schedule.",
        "maxWeightExclusive": 40
      },
      {
        "name": "Clinician-selected · q12h",
        "route": "PO",
        "min": 25,
        "max": 50,
        "hours": 12,
        "cap": 875,
        "ageMin": 3,
        "refs": [
          {
            "name": "Amoxicillin product label",
            "url": "https://www.dailymed.nlm.nih.gov/dailymed/getFile.cfm?setid=c0e333d9-164d-4196-b5f5-929993d1c3c2&type=pdf"
          },
          {
            "name": "UCSF pediatric dosing (2025)",
            "url": "https://idmp.ucsf.edu/pediatric-antimicrobial-dosing-benioff-childrens-hospitals"
          }
        ],
        "note": "Retained 25–50 slider; label: 25–45 mg/kg/day q12h by severity. For ≥40 kg use adult dosing.",
        "maxWeightExclusive": 40
      },
      {
        "name": "Young infant · q12h",
        "route": "PO",
        "min": 30,
        "max": 30,
        "hours": 12,
        "cap": 875,
        "ageMin": 1,
        "refs": [
          {
            "name": "Amoxicillin product label",
            "url": "https://www.dailymed.nlm.nih.gov/dailymed/getFile.cfm?setid=c0e333d9-164d-4196-b5f5-929993d1c3c2&type=pdf"
          }
        ],
        "note": "Upper labeled daily dose for infants under 3 months. Neonates excluded.",
        "ageMax": 3,
        "maxWeightExclusive": 40
      }
    ],
    "preps": [
      {
        "label": "125 mg/5 mL",
        "mg": 125,
        "ml": 5
      },
      {
        "label": "250 mg/5 mL",
        "mg": 250,
        "ml": 5
      },
      {
        "label": "400 mg/5 mL",
        "mg": 400,
        "ml": 5
      }
    ]
  },
  {
    "name": "Co-Amoxiclav",
    "regimens": [
      {
        "name": "4:1 suspension · q8h",
        "route": "PO",
        "min": 25,
        "max": 40,
        "hours": 8,
        "cap": 500,
        "ageMin": 3,
        "refs": [
          {
            "name": "Co-amoxiclav product label",
            "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=2c7a4de8-002a-472c-90d8-4c39a1f188c3"
          },
          {
            "name": "UCSF pediatric dosing (2025)",
            "url": "https://idmp.ucsf.edu/pediatric-antimicrobial-dosing-benioff-childrens-hospitals"
          }
        ],
        "note": "Label: 20–40 mg/kg/day q8h; clinician-selected 25–40 subset. ≥40 kg: use adult regimen. Clavulanate exposure: at most 10 mg/kg/day before adult cap.",
        "preps": [
          {
            "label": "125/31.25 mg per 5 mL",
            "mg": 125,
            "ml": 5,
            "second": 31.25
          },
          {
            "label": "250/62.5 mg per 5 mL",
            "mg": 250,
            "ml": 5,
            "second": 62.5
          }
        ],
        "maxWeightExclusive": 40
      },
      {
        "name": "7:1 suspension · q12h",
        "route": "PO",
        "min": 25,
        "max": 45,
        "hours": 12,
        "cap": 875,
        "ageMin": 3,
        "refs": [
          {
            "name": "Co-amoxiclav product label",
            "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=2c7a4de8-002a-472c-90d8-4c39a1f188c3"
          },
          {
            "name": "UCSF pediatric dosing (2025)",
            "url": "https://idmp.ucsf.edu/pediatric-antimicrobial-dosing-benioff-childrens-hospitals"
          }
        ],
        "note": "Label: 25–45 mg/kg/day q12h. ≥40 kg: use adult regimen.",
        "preps": [
          {
            "label": "200/28.5 mg per 5 mL",
            "mg": 200,
            "ml": 5,
            "second": 28.5
          },
          {
            "label": "400/57 mg per 5 mL",
            "mg": 400,
            "ml": 5,
            "second": 57
          }
        ],
        "maxWeightExclusive": 40
      },
      {
        "name": "Young infant · q12h",
        "route": "PO",
        "min": 30,
        "max": 30,
        "hours": 12,
        "cap": 875,
        "ageMin": 1,
        "refs": [
          {
            "name": "Co-amoxiclav product label",
            "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=2c7a4de8-002a-472c-90d8-4c39a1f188c3"
          }
        ],
        "note": "Label recommends 125/31.25 mg per 5 mL; neonates excluded.",
        "ageMax": 3,
        "preps": [
          {
            "label": "125/31.25 mg per 5 mL",
            "mg": 125,
            "ml": 5,
            "second": 31.25
          }
        ],
        "maxWeightExclusive": 40
      }
    ],
    "preps": [],
    "basis": "amoxicillin",
    "second": "clavulanate"
  },
  {
    "name": "Azithromycin",
    "regimens": [
      {
        "name": "CAP / AOM · day 1",
        "route": "PO",
        "min": 10,
        "max": 10,
        "hours": 24,
        "cap": 500,
        "ageMin": 6,
        "refs": [
          {
            "name": "Azithromycin label",
            "url": "https://dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=33d4ac05-b564-440c-971d-b78590dd2c32&type=display"
          }
        ],
        "note": "5-day regimen; select days 2–5 next."
      },
      {
        "name": "CAP / AOM · days 2–5",
        "route": "PO",
        "min": 5,
        "max": 5,
        "hours": 24,
        "cap": 250,
        "ageMin": 6,
        "refs": [
          {
            "name": "Azithromycin label",
            "url": "https://dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=33d4ac05-b564-440c-971d-b78590dd2c32&type=display"
          }
        ],
        "note": "Continuation after day 1."
      },
      {
        "name": "AOM / acute bacterial sinusitis · 3 days",
        "route": "PO",
        "min": 10,
        "max": 10,
        "hours": 24,
        "cap": 500,
        "ageMin": 6,
        "refs": [
          {
            "name": "Azithromycin label",
            "url": "https://dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=33d4ac05-b564-440c-971d-b78590dd2c32&type=display"
          }
        ],
        "note": "Only for indicated susceptible infection; check local guidance."
      }
    ],
    "preps": [
      {
        "label": "100 mg/5 mL",
        "mg": 100,
        "ml": 5
      },
      {
        "label": "200 mg/5 mL",
        "mg": 200,
        "ml": 5
      }
    ]
  },
  {
    "name": "Cefixime",
    "regimens": [
      {
        "name": "Once daily",
        "route": "PO",
        "min": 8,
        "max": 8,
        "hours": 24,
        "cap": 400,
        "ageMin": 6,
        "refs": [
          {
            "name": "Cefixime product label",
            "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=6d68dbd9-7d75-4ff1-91db-79ff8ae879ec"
          }
        ],
        "note": "For susceptible infections; renal adjustment when indicated."
      },
      {
        "name": "Twice daily",
        "route": "PO",
        "min": 8,
        "max": 8,
        "hours": 12,
        "cap": 200,
        "ageMin": 6,
        "refs": [
          {
            "name": "Cefixime product label",
            "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=6d68dbd9-7d75-4ff1-91db-79ff8ae879ec"
          }
        ],
        "note": "Maximum 400 mg/day."
      }
    ],
    "preps": [
      {
        "label": "100 mg/5 mL",
        "mg": 100,
        "ml": 5
      },
      {
        "label": "200 mg/5 mL",
        "mg": 200,
        "ml": 5
      }
    ]
  },
  {
    "name": "Cefuroxime",
    "regimens": [
      {
        "name": "Pharyngitis / tonsillitis",
        "route": "PO",
        "min": 20,
        "max": 20,
        "hours": 12,
        "cap": 250,
        "ageMin": 3,
        "refs": [
          {
            "name": "Cefuroxime oral product label",
            "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=135e2dfc-eb47-4d04-a903-a081d36c267e"
          }
        ],
        "note": "Oral suspension with food; do not substitute tablets mg-for-mg.",
        "ageMax": 156
      },
      {
        "name": "AOM / sinusitis / impetigo",
        "route": "PO",
        "min": 30,
        "max": 30,
        "hours": 12,
        "cap": 500,
        "ageMin": 3,
        "refs": [
          {
            "name": "Cefuroxime oral product label",
            "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=135e2dfc-eb47-4d04-a903-a081d36c267e"
          }
        ],
        "note": "Oral suspension with food.",
        "ageMax": 156
      },
      {
        "name": "Serious susceptible infection",
        "route": "IV",
        "min": 100,
        "max": 100,
        "hours": 8,
        "cap": 1500,
        "ageMin": 3,
        "refs": [
          {
            "name": "Cefuroxime IV product label",
            "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=65daa2aa-cc4a-4eba-b7dc-7a151806865a"
          }
        ],
        "note": "Label: 50–100 mg/kg/day q6–8h; selected serious infection dose."
      },
      {
        "name": "Bone / joint infection",
        "route": "IV",
        "min": 150,
        "max": 150,
        "hours": 8,
        "cap": 1500,
        "ageMin": 3,
        "refs": [
          {
            "name": "Cefuroxime IV product label",
            "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=65daa2aa-cc4a-4eba-b7dc-7a151806865a"
          }
        ],
        "note": "Higher indication-specific dose, not routine oral dosing."
      }
    ],
    "preps": [
      {
        "label": "125 mg/5 mL",
        "mg": 125,
        "ml": 5
      },
      {
        "label": "250 mg/5 mL",
        "mg": 250,
        "ml": 5
      }
    ]
  },
  {
    "name": "Cephalexin",
    "regimens": [
      {
        "name": "Usual · q6h",
        "route": "PO",
        "min": 25,
        "max": 50,
        "hours": 6,
        "cap": 500,
        "ageMin": 12,
        "refs": [
          {
            "name": "Cephalexin product label",
            "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5858b90a-a80d-40b4-9275-b89e9121ea42"
          }
        ],
        "note": "Usual susceptible infection; adjust for renal impairment."
      },
      {
        "name": "Usual · q8h",
        "route": "PO",
        "min": 25,
        "max": 50,
        "hours": 8,
        "cap": 500,
        "ageMin": 12,
        "refs": [
          {
            "name": "Cephalexin product label",
            "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5858b90a-a80d-40b4-9275-b89e9121ea42"
          },
          {
            "name": "UCSF pediatric dosing (2025)",
            "url": "https://idmp.ucsf.edu/pediatric-antimicrobial-dosing-benioff-childrens-hospitals"
          }
        ],
        "note": "Usual susceptible infection."
      },
      {
        "name": "Severe · q6h",
        "route": "PO",
        "min": 50,
        "max": 100,
        "hours": 6,
        "cap": 1000,
        "ageMin": 12,
        "refs": [
          {
            "name": "Cephalexin product label",
            "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5858b90a-a80d-40b4-9275-b89e9121ea42"
          }
        ],
        "note": "Maximum 4 g/day."
      },
      {
        "name": "Severe · q8h",
        "route": "PO",
        "min": 50,
        "max": 100,
        "hours": 8,
        "cap": 1000,
        "ageMin": 12,
        "refs": [
          {
            "name": "Cephalexin product label",
            "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5858b90a-a80d-40b4-9275-b89e9121ea42"
          },
          {
            "name": "UCSF pediatric dosing (2025)",
            "url": "https://idmp.ucsf.edu/pediatric-antimicrobial-dosing-benioff-childrens-hospitals"
          }
        ],
        "note": "Choose by infection site and severity."
      },
      {
        "name": "GAS pharyngitis · q12h",
        "route": "PO",
        "min": 40,
        "max": 40,
        "hours": 12,
        "cap": 500,
        "ageMin": 12,
        "refs": [
          {
            "name": "CDC GAS pharyngitis",
            "url": "https://www.cdc.gov/group-a-strep/hcp/clinical-guidance/strep-throat.html"
          }
        ],
        "note": "10 days. Avoid in immediate penicillin hypersensitivity."
      },
      {
        "name": "UCSF mild/moderate · q8h",
        "route": "PO",
        "min": 75,
        "max": 75,
        "hours": 8,
        "cap": 500,
        "ageMin": 1,
        "refs": [
          {
            "name": "UCSF pediatric dosing (2025)",
            "url": "https://idmp.ucsf.edu/pediatric-antimicrobial-dosing-benioff-childrens-hospitals"
          }
        ],
        "note": "Institution-specific regimen."
      },
      {
        "name": "UCSF bone/joint or pyelonephritis",
        "route": "PO",
        "min": 150,
        "max": 150,
        "hours": 8,
        "cap": 1000,
        "ageMin": 1,
        "refs": [
          {
            "name": "UCSF pediatric dosing (2025)",
            "url": "https://idmp.ucsf.edu/pediatric-antimicrobial-dosing-benioff-childrens-hospitals"
          }
        ],
        "note": "Severe indication-specific regimen."
      }
    ],
    "preps": [
      {
        "label": "100 mg/5 mL",
        "mg": 100,
        "ml": 5
      },
      {
        "label": "125 mg/5 mL",
        "mg": 125,
        "ml": 5
      },
      {
        "label": "250 mg/5 mL",
        "mg": 250,
        "ml": 5
      }
    ]
  },
  {
    "name": "Clarithromycin",
    "regimens": [
      {
        "name": "Susceptible infection",
        "route": "PO",
        "min": 15,
        "max": 15,
        "hours": 12,
        "cap": 500,
        "ageMin": 6,
        "refs": [
          {
            "name": "Clarithromycin product label",
            "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=fad1e5a3-59f9-4868-9937-d3b061ab8f00"
          }
        ],
        "note": "Adult maximum depends on indication; review QT and CYP3A interactions."
      },
      {
        "name": "GAS pharyngitis",
        "route": "PO",
        "min": 15,
        "max": 15,
        "hours": 12,
        "cap": 250,
        "ageMin": 6,
        "refs": [
          {
            "name": "CDC GAS pharyngitis",
            "url": "https://www.cdc.gov/group-a-strep/hcp/clinical-guidance/strep-throat.html"
          }
        ],
        "note": "10 days, alternative when appropriate."
      }
    ],
    "preps": [
      {
        "label": "125 mg/5 mL",
        "mg": 125,
        "ml": 5
      },
      {
        "label": "250 mg/5 mL",
        "mg": 250,
        "ml": 5
      }
    ]
  },
  {
    "name": "Clindamycin",
    "regimens": [
      {
        "name": "Usual / serious infection · q8h",
        "route": "PO",
        "min": 20,
        "max": 40,
        "hours": 8,
        "cap": 600,
        "ageMin": 1,
        "refs": [
          {
            "name": "WHO pediatric dosing review",
            "url": "https://cdn.who.int/media/docs/default-source/essential-medicines/2019-eml-expert-committee/late-papers/abwg_paediatric_dosing_ab.pdf"
          },
          {
            "name": "UCSF pediatric dosing (2025)",
            "url": "https://idmp.ucsf.edu/pediatric-antimicrobial-dosing-benioff-childrens-hospitals"
          }
        ],
        "note": "Choose by severity and site; higher range is guideline-based, not the oral product-label range. C. difficile risk."
      },
      {
        "name": "Usual / serious infection · q6h",
        "route": "PO",
        "min": 20,
        "max": 40,
        "hours": 6,
        "cap": 600,
        "ageMin": 1,
        "refs": [
          {
            "name": "WHO pediatric dosing review",
            "url": "https://cdn.who.int/media/docs/default-source/essential-medicines/2019-eml-expert-committee/late-papers/abwg_paediatric_dosing_ab.pdf"
          },
          {
            "name": "UCSF pediatric dosing (2025)",
            "url": "https://idmp.ucsf.edu/pediatric-antimicrobial-dosing-benioff-childrens-hospitals"
          }
        ],
        "note": "Choose by severity and site; C. difficile risk."
      },
      {
        "name": "Serious infection · q8h",
        "route": "IV",
        "min": 20,
        "max": 40,
        "hours": 8,
        "cap": 600,
        "ageMin": 1,
        "refs": [
          {
            "name": "Clindamycin IV product label",
            "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=05a75685-0af5-407c-ac57-e380c882b49d"
          },
          {
            "name": "IDSA intra-abdominal infection dosing table",
            "url": "https://www.idsociety.org/globalassets/idsa/practice-guidelines/iai-2024/50-2-133.pdf"
          },
          {
            "name": "UCSF pediatric dosing (2025)",
            "url": "https://idmp.ucsf.edu/pediatric-antimicrobial-dosing-benioff-childrens-hospitals"
          }
        ],
        "note": "Dilute and infuse; never IV push."
      },
      {
        "name": "Serious infection · q6h",
        "route": "IV",
        "min": 20,
        "max": 40,
        "hours": 6,
        "cap": 600,
        "ageMin": 1,
        "refs": [
          {
            "name": "Clindamycin IV product label",
            "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=05a75685-0af5-407c-ac57-e380c882b49d"
          },
          {
            "name": "IDSA intra-abdominal infection dosing table",
            "url": "https://www.idsociety.org/globalassets/idsa/practice-guidelines/iai-2024/50-2-133.pdf"
          },
          {
            "name": "UCSF pediatric dosing (2025)",
            "url": "https://idmp.ucsf.edu/pediatric-antimicrobial-dosing-benioff-childrens-hospitals"
          }
        ],
        "note": "Dilute and infuse; never IV push."
      },
      {
        "name": "Necrotizing fasciitis adjunct",
        "route": "IV",
        "min": 30,
        "max": 40,
        "hours": 8,
        "cap": 900,
        "ageMin": 1,
        "refs": [
          {
            "name": "UCSF pediatric dosing (2025)",
            "url": "https://idmp.ucsf.edu/pediatric-antimicrobial-dosing-benioff-childrens-hospitals"
          },
          {
            "name": "IDSA intra-abdominal infection dosing table",
            "url": "https://www.idsociety.org/globalassets/idsa/practice-guidelines/iai-2024/50-2-133.pdf"
          }
        ],
        "note": "Adjunct with appropriate primary antibiotics and urgent source control."
      }
    ],
    "preps": [
      {
        "label": "75 mg/5 mL",
        "mg": 75,
        "ml": 5
      }
    ]
  },
  {
    "name": "Metronidazole",
    "regimens": [
      {
        "name": "Anaerobic infection",
        "route": "PO",
        "min": 22.5,
        "max": 30,
        "hours": 8,
        "cap": 500,
        "ageMin": 1,
        "refs": [
          {
            "name": "WHO pediatric dosing review",
            "url": "https://cdn.who.int/media/docs/default-source/essential-medicines/2019-eml-expert-committee/late-papers/abwg_paediatric_dosing_ab.pdf"
          },
          {
            "name": "UCSF pediatric dosing (2025)",
            "url": "https://idmp.ucsf.edu/pediatric-antimicrobial-dosing-benioff-childrens-hospitals"
          },
          {
            "name": "Children’s Health Queensland Antibiocard",
            "url": "https://www.childrens.health.qld.gov.au/__data/assets/pdf_file/0037/176878/Antibiocard.pdf"
          }
        ],
        "note": "Select according to indication; hepatic adjustment if needed. Verify compounded suspension."
      },
      {
        "name": "Anaerobic infection",
        "route": "IV",
        "min": 22.5,
        "max": 30,
        "hours": 8,
        "cap": 500,
        "ageMin": 1,
        "refs": [
          {
            "name": "WHO pediatric dosing review",
            "url": "https://cdn.who.int/media/docs/default-source/essential-medicines/2019-eml-expert-committee/late-papers/abwg_paediatric_dosing_ab.pdf"
          },
          {
            "name": "UCSF pediatric dosing (2025)",
            "url": "https://idmp.ucsf.edu/pediatric-antimicrobial-dosing-benioff-childrens-hospitals"
          },
          {
            "name": "Children’s Health Queensland Antibiocard",
            "url": "https://www.childrens.health.qld.gov.au/__data/assets/pdf_file/0037/176878/Antibiocard.pdf"
          }
        ],
        "note": "Select according to indication; hepatic adjustment if needed."
      },
      {
        "name": "Appendicitis · once daily",
        "route": "IV",
        "min": 30,
        "max": 30,
        "hours": 24,
        "cap": 1500,
        "ageMin": 1,
        "refs": [
          {
            "name": "UCSF pediatric dosing (2025)",
            "url": "https://idmp.ucsf.edu/pediatric-antimicrobial-dosing-benioff-childrens-hospitals"
          }
        ],
        "note": "Indication-specific regimen, with other antimicrobial coverage."
      }
    ],
    "preps": [
      {
        "label": "125 mg/5 mL",
        "mg": 125,
        "ml": 5
      }
    ]
  },
  {
    "name": "Ampicillin-Sulbactam",
    "regimens": [
      {
        "name": "Usual susceptible infection",
        "route": "IV",
        "min": 200,
        "max": 200,
        "hours": 6,
        "cap": 2000,
        "ageMin": 1,
        "refs": [
          {
            "name": "UCSF pediatric dosing (2025)",
            "url": "https://idmp.ucsf.edu/pediatric-antimicrobial-dosing-benioff-childrens-hospitals"
          },
          {
            "name": "IDSA intra-abdominal infection dosing table",
            "url": "https://www.idsociety.org/globalassets/idsa/practice-guidelines/iai-2024/50-2-133.pdf"
          }
        ],
        "note": "Ampicillin component; 2:1 combination. Renal adjustment when indicated.",
        "ratio": 0.5
      }
    ],
    "preps": [],
    "basis": "ampicillin",
    "second": "sulbactam"
  },
  {
    "name": "Ceftriaxone",
    "regimens": [
      {
        "name": "Susceptible infection · q24h",
        "route": "IV",
        "min": 50,
        "max": 75,
        "hours": 24,
        "cap": 2000,
        "ageMin": 1,
        "refs": [
          {
            "name": "Ceftriaxone product label",
            "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=8351aa37-552d-471d-b293-c564dcb6ec29"
          },
          {
            "name": "UCSF pediatric dosing (2025)",
            "url": "https://idmp.ucsf.edu/pediatric-antimicrobial-dosing-benioff-childrens-hospitals"
          }
        ],
        "note": "Label once-daily schedule for skin/soft tissue; 50 mg/kg/day UCSF routine. Neonates excluded; do not mix with calcium IV solutions."
      },
      {
        "name": "Serious non-meningitic infection · q12h",
        "route": "IV",
        "min": 50,
        "max": 75,
        "hours": 12,
        "cap": 1000,
        "ageMin": 1,
        "refs": [
          {
            "name": "Ceftriaxone product label",
            "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=8351aa37-552d-471d-b293-c564dcb6ec29"
          }
        ],
        "note": "Maximum 2 g/day; neonates excluded. Avoid simultaneous calcium-containing IV infusions."
      },
      {
        "name": "Meningitis · maintenance",
        "route": "IV",
        "min": 100,
        "max": 100,
        "hours": 12,
        "cap": 2000,
        "ageMin": 1,
        "refs": [
          {
            "name": "Ceftriaxone product label",
            "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=8351aa37-552d-471d-b293-c564dcb6ec29"
          },
          {
            "name": "UCSF pediatric dosing (2025)",
            "url": "https://idmp.ucsf.edu/pediatric-antimicrobial-dosing-benioff-childrens-hospitals"
          }
        ],
        "note": "Maximum 4 g/day. Initial dose and empiric regimen per meningitis protocol. Neonates excluded; calcium compatibility precautions."
      }
    ],
    "preps": []
  },
  {
    "name": "Ampicillin",
    "regimens": [
      {
        "name": "Usual susceptible infection",
        "route": "IV",
        "min": 200,
        "max": 200,
        "hours": 6,
        "cap": 2000,
        "ageMin": 1,
        "refs": [
          {
            "name": "UCSF pediatric dosing (2025)",
            "url": "https://idmp.ucsf.edu/pediatric-antimicrobial-dosing-benioff-childrens-hospitals"
          },
          {
            "name": "IDSA intra-abdominal infection dosing table",
            "url": "https://www.idsociety.org/globalassets/idsa/practice-guidelines/iai-2024/50-2-133.pdf"
          }
        ],
        "note": "Not meningitis/endocarditis regimen. Renal adjustment when indicated."
      }
    ],
    "preps": []
  },
  {
    "name": "Cefazolin",
    "regimens": [
      {
        "name": "Mild/moderate infection",
        "route": "IV",
        "min": 75,
        "max": 75,
        "hours": 8,
        "cap": 1000,
        "ageMin": 1,
        "refs": [
          {
            "name": "UCSF pediatric dosing (2025)",
            "url": "https://idmp.ucsf.edu/pediatric-antimicrobial-dosing-benioff-childrens-hospitals"
          }
        ],
        "note": "25 mg/kg/dose q8h."
      },
      {
        "name": "Severe infection",
        "route": "IV",
        "min": 150,
        "max": 150,
        "hours": 8,
        "cap": 2000,
        "ageMin": 1,
        "refs": [
          {
            "name": "UCSF pediatric dosing (2025)",
            "url": "https://idmp.ucsf.edu/pediatric-antimicrobial-dosing-benioff-childrens-hospitals"
          }
        ],
        "note": "50 mg/kg/dose q8h."
      }
    ],
    "preps": []
  },
  {
    "name": "Cefotaxime",
    "regimens": [
      {
        "name": "Serious infection · q8h",
        "route": "IV",
        "min": 150,
        "max": 150,
        "hours": 8,
        "cap": 2000,
        "ageMin": 1,
        "refs": [
          {
            "name": "IDSA intra-abdominal infection dosing table",
            "url": "https://www.idsociety.org/globalassets/idsa/practice-guidelines/iai-2024/50-2-133.pdf"
          },
          {
            "name": "Cefotaxime SmPC",
            "url": "https://www.medicines.org.uk/emc/product/100184/smpc"
          },
          {
            "name": "Children’s Health Queensland Antibiocard",
            "url": "https://www.childrens.health.qld.gov.au/__data/assets/pdf_file/0037/176878/Antibiocard.pdf"
          }
        ],
        "note": "Selected 150 mg/kg/day regimen."
      },
      {
        "name": "Severe infection / meningitis · q6h",
        "route": "IV",
        "min": 150,
        "max": 200,
        "hours": 6,
        "cap": 2000,
        "ageMin": 1,
        "refs": [
          {
            "name": "IDSA intra-abdominal infection dosing table",
            "url": "https://www.idsociety.org/globalassets/idsa/practice-guidelines/iai-2024/50-2-133.pdf"
          },
          {
            "name": "Cefotaxime SmPC",
            "url": "https://www.medicines.org.uk/emc/product/100184/smpc"
          },
          {
            "name": "Children’s Health Queensland Antibiocard",
            "url": "https://www.childrens.health.qld.gov.au/__data/assets/pdf_file/0037/176878/Antibiocard.pdf"
          }
        ],
        "note": "Selected severe regimen; consult meningitis/local guidance and renal function."
      }
    ],
    "preps": []
  },
  {
    "name": "Ceftazidime",
    "regimens": [
      {
        "name": "Serious susceptible infection",
        "route": "IV",
        "min": 150,
        "max": 150,
        "hours": 8,
        "cap": 2000,
        "ageMin": 1,
        "refs": [
          {
            "name": "UCSF pediatric dosing (2025)",
            "url": "https://idmp.ucsf.edu/pediatric-antimicrobial-dosing-benioff-childrens-hospitals"
          },
          {
            "name": "IDSA intra-abdominal infection dosing table",
            "url": "https://www.idsociety.org/globalassets/idsa/practice-guidelines/iai-2024/50-2-133.pdf"
          }
        ],
        "note": "Renal adjustment when indicated."
      }
    ],
    "preps": []
  },
  {
    "name": "Cefepime",
    "regimens": [
      {
        "name": "Serious susceptible infection",
        "route": "IV",
        "min": 150,
        "max": 150,
        "hours": 8,
        "cap": 2000,
        "ageMin": 2,
        "refs": [
          {
            "name": "UCSF pediatric dosing (2025)",
            "url": "https://idmp.ucsf.edu/pediatric-antimicrobial-dosing-benioff-childrens-hospitals"
          }
        ],
        "note": "Selected q8h institutional regimen; not all indications require q8h. Renal adjustment essential."
      }
    ],
    "preps": []
  },
  {
    "name": "Piperacillin-Tazobactam",
    "regimens": [
      {
        "name": "Serious infection / nosocomial pneumonia",
        "route": "IV",
        "min": 400,
        "max": 400,
        "hours": 6,
        "cap": 4000,
        "ageMin": 10,
        "refs": [
          {
            "name": "UCSF pediatric dosing (2025)",
            "url": "https://idmp.ucsf.edu/pediatric-antimicrobial-dosing-benioff-childrens-hospitals"
          },
          {
            "name": "Piperacillin/tazobactam product label",
            "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=9b682c66-61c6-4ade-baf4-9d68911a16b8"
          }
        ],
        "note": "100 mg piperacillin/kg/dose; age ≥10 completed months. 8:1 combination. For >40 kg follow adult dosing.",
        "ratio": 0.125,
        "maxWeightExclusive": 40.000001
      },
      {
        "name": "Appendicitis / peritonitis",
        "route": "IV",
        "min": 300,
        "max": 300,
        "hours": 8,
        "cap": 4000,
        "ageMin": 10,
        "refs": [
          {
            "name": "Piperacillin/tazobactam product label",
            "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=9b682c66-61c6-4ade-baf4-9d68911a16b8"
          }
        ],
        "note": "100 mg piperacillin/kg/dose; age ≥10 completed months.",
        "ratio": 0.125,
        "maxWeightExclusive": 40.000001
      },
      {
        "name": "Young infant · nosocomial pneumonia",
        "route": "IV",
        "min": 320,
        "max": 320,
        "hours": 6,
        "cap": 4000,
        "ageMin": 2,
        "refs": [
          {
            "name": "Piperacillin/tazobactam product label",
            "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=9b682c66-61c6-4ade-baf4-9d68911a16b8"
          }
        ],
        "note": "2–9 months: 80 mg piperacillin/kg/dose.",
        "ageMax": 10,
        "ratio": 0.125,
        "maxWeightExclusive": 40.000001
      },
      {
        "name": "Young infant · appendicitis/peritonitis",
        "route": "IV",
        "min": 240,
        "max": 240,
        "hours": 8,
        "cap": 4000,
        "ageMin": 2,
        "refs": [
          {
            "name": "Piperacillin/tazobactam product label",
            "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=9b682c66-61c6-4ade-baf4-9d68911a16b8"
          }
        ],
        "note": "2–9 months: 80 mg piperacillin/kg/dose.",
        "ageMax": 10,
        "ratio": 0.125,
        "maxWeightExclusive": 40.000001
      }
    ],
    "preps": [],
    "basis": "piperacillin",
    "second": "tazobactam"
  },
  {
    "name": "Meropenem",
    "regimens": [
      {
        "name": "Serious susceptible infection",
        "route": "IV",
        "min": 60,
        "max": 60,
        "hours": 8,
        "cap": 1000,
        "ageMin": 3,
        "refs": [
          {
            "name": "Meropenem product label",
            "url": "https://www.dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=a456013b-b20e-4b29-b2f9-06f18f1ea6bd&type=display"
          },
          {
            "name": "UCSF pediatric dosing (2025)",
            "url": "https://idmp.ucsf.edu/pediatric-antimicrobial-dosing-benioff-childrens-hospitals"
          }
        ],
        "note": "20 mg/kg/dose; 1 g cap follows labeled intra-abdominal infection dosing."
      },
      {
        "name": "Meningitis",
        "route": "IV",
        "min": 120,
        "max": 120,
        "hours": 8,
        "cap": 2000,
        "ageMin": 3,
        "refs": [
          {
            "name": "Meropenem product label",
            "url": "https://www.dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=a456013b-b20e-4b29-b2f9-06f18f1ea6bd&type=display"
          },
          {
            "name": "UCSF pediatric dosing (2025)",
            "url": "https://idmp.ucsf.edu/pediatric-antimicrobial-dosing-benioff-childrens-hospitals"
          }
        ],
        "note": "40 mg/kg/dose; 2 g cap. Renal function review."
      }
    ],
    "preps": []
  },
  {
    "name": "Trimethoprim-Sulfamethoxazole",
    "regimens": [
      {
        "name": "Susceptible UTI / AOM",
        "route": "PO",
        "min": 8,
        "max": 8,
        "hours": 12,
        "cap": 160,
        "ageMin": 2,
        "refs": [
          {
            "name": "TMP/SMX oral product label",
            "url": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=80f7f00b-add4-4d6b-9e9c-bea29768c239"
          }
        ],
        "note": "Dose in trimethoprim component; 1:5 TMP:SMX. Not for PJP treatment."
      },
      {
        "name": "Other susceptible infection",
        "route": "PO",
        "min": 8,
        "max": 10,
        "hours": 12,
        "cap": 160,
        "ageMin": 2,
        "refs": [
          {
            "name": "McMaster pediatric drug dosing",
            "url": "https://app.hhsc.ca/dose/pedsView.aspx?ID=211"
          },
          {
            "name": "UCSF pediatric dosing (2025)",
            "url": "https://idmp.ucsf.edu/pediatric-antimicrobial-dosing-benioff-childrens-hospitals"
          }
        ],
        "note": "McMaster general bacterial dose; not PJP. Check renal function, interactions and monitoring."
      },
      {
        "name": "Susceptible MRSA infection",
        "route": "PO",
        "min": 8,
        "max": 12,
        "hours": 12,
        "cap": 160,
        "ageMin": 2,
        "refs": [
          {
            "name": "McMaster pediatric drug dosing",
            "url": "https://app.hhsc.ca/dose/pedsView.aspx?ID=211"
          },
          {
            "name": "UCSF pediatric dosing (2025)",
            "url": "https://idmp.ucsf.edu/pediatric-antimicrobial-dosing-benioff-childrens-hospitals"
          }
        ],
        "note": "McMaster MRSA regimen; source control and susceptibility guidance. Not PJP."
      },
      {
        "name": "Susceptible infection",
        "route": "IV",
        "min": 8,
        "max": 10,
        "hours": 12,
        "cap": 160,
        "ageMin": 2,
        "refs": [
          {
            "name": "McMaster pediatric drug dosing",
            "url": "https://app.hhsc.ca/dose/pedsView.aspx?ID=211"
          },
          {
            "name": "UCSF pediatric dosing (2025)",
            "url": "https://idmp.ucsf.edu/pediatric-antimicrobial-dosing-benioff-childrens-hospitals"
          }
        ],
        "note": "Prefer oral if tolerated; infusion per product instructions. Not PJP.",
        "ratio": 5
      },
      {
        "name": "Susceptible MRSA infection",
        "route": "IV",
        "min": 8,
        "max": 12,
        "hours": 12,
        "cap": 160,
        "ageMin": 2,
        "refs": [
          {
            "name": "McMaster pediatric drug dosing",
            "url": "https://app.hhsc.ca/dose/pedsView.aspx?ID=211"
          },
          {
            "name": "UCSF pediatric dosing (2025)",
            "url": "https://idmp.ucsf.edu/pediatric-antimicrobial-dosing-benioff-childrens-hospitals"
          }
        ],
        "note": "Prefer oral if tolerated; susceptibility and source control guidance. Not PJP.",
        "ratio": 5
      }
    ],
    "preps": [
      {
        "label": "40/200 mg per 5 mL",
        "mg": 40,
        "ml": 5,
        "second": 200
      }
    ],
    "basis": "trimethoprim",
    "second": "sulfamethoxazole"
  }
];

export const doseFor=(r:Regimen,weight:number,rate:number,age:number|null)=>{
  if(!Number.isFinite(weight)||weight<=0||weight>200||!Number.isFinite(rate)||rate<r.min||rate>r.max||
     (age!==null&&(!Number.isFinite(age)||age<r.ageMin||age>=(r.ageMax??216)))||
     (r.maxWeightExclusive!==undefined&&weight>=r.maxWeightExclusive))return null;
  const doses=24/r.hours;
  const uncapped=weight*rate/doses;
  const mg=Math.min(uncapped,r.cap);
  return {mg,daily:mg*doses,uncapped,limited:uncapped>r.cap};
};
const fmt=(n:number)=>Number(n.toFixed(3)).toLocaleString('en-US',{maximumFractionDigits:3});
const cls='block w-full min-w-0 bg-blue-950/30 border border-blue-900/40 rounded-lg px-2 py-1.5 text-sm text-white';
const Pick:React.FC<{label:string;value:string;change:(v:string)=>void;options:{value:string;label:string}[]}>=({label,value,change,options})=>
<label className="block min-w-0 text-[10px] font-bold text-slate-400">{label}<select aria-label={label} className={cls} value={value} onChange={e=>change(e.target.value)}>{options.map(o=><option key={o.value} value={o.value} className="bg-slate-900">{o.label}</option>)}</select></label>;
const ageLabel=(r:Regimen)=>r.ageMax!==undefined?`${r.ageMin}–${r.ageMax-1} mo`:`≥${r.ageMin} mo, <18 yr`;

const DosePanel:React.FC<{drug:Drug;r:Regimen;weight:number;age:number|null}>=({drug,r,weight,age})=>{
 const [rate,setRate]=useState(r.min);
 const [prepIndex,setPrepIndex]=useState('0');
 const preps=r.preps??drug.preps;
 const preparation=preps[Number(prepIndex)];
 const result=doseFor(r,weight,rate,age);
 const isPO=r.route==='PO';
 const millilitres=result&&isPO&&preparation?result.mg*preparation.ml/preparation.mg:null;
 const ratio=isPO&&preparation?.second!==undefined?preparation.second/preparation.mg:r.ratio;
 const companion=result&&ratio!==undefined?result.mg*ratio:null;
 const basis=drug.basis?' '+drug.basis:'';
 return <>
 {isPO&&<Pick label="Preparation" value={prepIndex} change={setPrepIndex} options={preps.map((p,i)=>({value:String(i),label:p.label}))}/>}
 <div className="bg-slate-950 border border-slate-800 rounded-lg px-2 py-1.5 space-y-1">
 <div className="flex flex-wrap items-center justify-between gap-1"><span className="text-xs text-blue-300 font-bold">{fmt(rate)} mg{basis}/kg/day</span><span className="text-[10px] text-slate-400">{r.min===r.max?fmt(r.min):fmt(r.min)+'–'+fmt(r.max)} · q{r.hours}h</span></div>
 {r.min!==r.max&&<input aria-label="Daily dose (mg/kg/day)" type="range" min={r.min} max={r.max} step={0.5} value={rate} onChange={e=>setRate(Number(e.target.value))} className="w-full h-4 accent-blue-500"/>}
 </div>
 <div className="bg-blue-600 rounded-xl p-2 text-center text-white" aria-live="polite">
 <p className="text-[10px] font-bold text-blue-100 uppercase">{r.route} · Every {r.hours} hours</p>
 <div className="flex justify-center items-baseline gap-x-3 flex-wrap"><p className="text-2xl font-black">{result?fmt(result.mg):'—'} mg<span className="text-xs font-semibold">/dose{basis}</span></p>{isPO&&<p className="text-xl font-black">{millilitres!==null?fmt(millilitres):'—'} mL<span className="text-xs font-semibold">/dose</span></p>}</div>
 {companion!==null&&<p className="text-xs">+ {fmt(companion)} mg {drug.second} = {fmt(result!.mg+companion)} mg combined</p>}
 <p className="text-xs text-blue-100">{result?fmt(result.daily):'—'} mg{basis}/day · max {fmt(r.cap)} mg{basis}/dose</p>
 {result?.limited&&<p className="text-xs font-bold text-yellow-100">Maximum applied; effective {fmt(result.daily/weight)} mg{basis}/kg/day</p>}
 </div>
 {result===null&&weight>0&&<p className="text-xs text-amber-300">Age or weight outside selected regimen. Use the appropriate protocol.</p>}
 <p className="text-xs text-slate-300"><strong>{ageLabel(r)}.</strong> {r.note}</p>
 {age===null&&<p className="text-[10px] text-amber-200">Age not entered — assumes selected age band applies; not for neonates.</p>}
 <p className="text-[10px] text-slate-400">Normal renal/hepatic function; adjust for organ dysfunction, indication and local susceptibility. {isPO?'Verify labeled concentration.':'Order in mg; pharmacy/label determines dilution and administration.'}</p>
 <div className="flex gap-x-3 gap-y-1 flex-wrap">{r.refs.map(ref=><a key={ref.url} href={ref.url} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-400 underline">{ref.name}</a>)}</div>
 </>;
};

export default function PediatricAntimicrobialCalculator({weight}:{weight:number}){
 const [name,setName]=useState(ANTIBIOTIC_REGIMENS[0].name);
 const [selection,setSelection]=useState('');
 const [ageText,setAgeText]=useState('');
 const [ageUnit,setAgeUnit]=useState('years');
 const age=ageText.trim()===''?null:Number(ageText)*(ageUnit==='years'?12:1);
 const drug=ANTIBIOTIC_REGIMENS.find(d=>d.name===name)??ANTIBIOTIC_REGIMENS[0];
 const available=drug.regimens.filter(r=>age===null||(Number.isFinite(age)&&age>=r.ageMin&&age<(r.ageMax??216)));
 const regimenKey=(r:Regimen)=>r.route+'|'+r.name;
 const selected=available.find(r=>regimenKey(r)===selection)??available[0];
 return <div className="bg-slate-900 border border-slate-800 rounded-xl p-2 space-y-2">
 <Pick label="Medication" value={drug.name} change={v=>{setName(v);setSelection('')}} options={ANTIBIOTIC_REGIMENS.map(d=>({value:d.name,label:d.name}))}/>
 <div className="flex items-end gap-2">
 <label className="flex-1 min-w-0 text-[10px] font-bold text-slate-400">Age (optional)<input aria-label="Age (optional)" type="number" min="0" step="any" inputMode="decimal" value={ageText} onChange={e=>{setAgeText(e.target.value);setSelection('')}} placeholder="—" className={cls}/></label>
 <div className="w-24"><Pick label="Age unit" value={ageUnit} change={v=>{if(age!==null&&Number.isFinite(age))setAgeText(String(Number((v==='years'?age/12:age).toPrecision(10))));setAgeUnit(v);}} options={[{value:'years',label:'Years'},{value:'months',label:'Months'}]}/></div>
 </div>
 {selected?<><Pick label="Route / regimen" value={regimenKey(selected)} change={setSelection} options={available.map(r=>({value:regimenKey(r),label:r.route+' · '+r.name+' · '+ageLabel(r)}))}/><DosePanel key={drug.name+'-'+regimenKey(selected)} drug={drug} r={selected} weight={weight} age={age}/></>:<p role="status" className="text-sm text-amber-300">No reviewed regimen for entered age. Use a separate neonatal, infant or adult protocol; do not extrapolate.</p>}
 </div>;
}
