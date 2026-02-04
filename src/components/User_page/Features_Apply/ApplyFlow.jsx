import React from 'react'
import Step1ConfirmPet from './Steps/Step1ConfirmPet';
import Step2Lifestyle from './Steps/Step2Lifestyle';
import Step3Household from './Steps/Step3Household';
import Step4ReviewSubmit from './Steps/Step4ReviewSubmit';

const TOTAL = 4;
export default function ApplyFlow() {
    const [step, setStep] = useState(1);
    const [draft, setDraft] = useState({
        petId: pet.id,
        lifestyle: {},
        household: {},
        // add fields you need…
    });

  const next = () => setStep((s) => Math.min(TOTAL, s + 1));
  const back = () => setStep((s) => Math.max(1, s - 1));

  const common = { pet, draft, setDraft, step, total: TOTAL, next, back }
    switch (step) {
    case 1: return <Step1ConfirmPet {...common}/>;
    case 2: return <Step2Lifestyle {...common}/>;
    case 3: return <Step3Household {...common}/>;
    case 4: return <Step4ReviewSubmit {...common}/>;
    default: return null;
  }
}
