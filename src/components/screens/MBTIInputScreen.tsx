import { Sparkles, Leaf, Eye, Brain, Calendar } from 'lucide-react';

interface MBTIInputScreenProps {
  mbti: string[];
  setMbti: (val: string[]) => void;
  onNext: () => void;
}

export default function MBTIInputScreen({ mbti, setMbti, onNext }: MBTIInputScreenProps) {
  const handleChange = (index: number, value: string) => {
    const v = value.toUpperCase().replace(/[^EINTFSJP]/g, '');
    const newMbti = [...mbti];
    newMbti[index] = v.substring(0, 1);
    setMbti(newMbti);
    
    if (v && index < 3) {
      document.getElementById(`mbti-input-${index + 1}`)?.focus();
    }
  };

  const isComplete = mbti.every(c => c.length === 1);

  return (
    <div className="w-full max-w-container-max px-margin-mobile md:px-margin-desktop py-12 flex flex-col items-center flex-grow">
      <div className="text-center space-y-4 mb-12">
        <div className="flex justify-center mb-6">
          <div className="w-12 h-[1px] bg-secondary/30 self-center"></div>
          <Sparkles className="mx-4 text-secondary w-5 h-5" />
          <div className="w-12 h-[1px] bg-secondary/30 self-center"></div>
        </div>
        <h1 className="font-serif text-2xl md:text-3xl text-on-surface tracking-widest text-glow">
          你是谁？（人格类型）
        </h1>
        <p className="font-sans text-sm text-on-surface-variant max-w-md mx-auto opacity-70">
          探索星尘映射下的人格共鸣，输入您的四位人格代码。
        </p>
      </div>

      <div className="grid grid-cols-4 gap-4 w-full max-w-md mb-12">
        {[
          { label: 'E/I', placeholder: 'I' },
          { label: 'N/S', placeholder: 'N' },
          { label: 'T/F', placeholder: 'F' },
          { label: 'J/P', placeholder: 'J' },
        ].map((segment, i) => (
          <div key={i} className="group relative">
            <input 
              id={`mbti-input-${i}`}
              className="w-full aspect-square bg-surface-container text-center font-serif text-3xl md:text-5xl text-secondary border-b-2 border-secondary/20 focus:border-secondary focus:ring-0 transition-all outline-none uppercase placeholder:opacity-20 placeholder:text-secondary rounded-t-sm" 
              maxLength={1} 
              placeholder={segment.placeholder} 
              type="text"
              value={mbti[i]}
              onChange={(e) => handleChange(i, e.target.value)}
            />
            <div className="absolute -bottom-8 left-0 right-0 text-center opacity-40 group-focus-within:opacity-100 transition-opacity">
              <span className="font-sans text-xs font-bold tracking-widest text-secondary">{segment.label}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="w-full max-w-xl grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded-xl bg-surface-container-low border border-on-surface/5 backdrop-blur-sm">
          <div className="flex items-center space-x-3 mb-2">
            <Leaf className="text-secondary w-4 h-4" />
            <h3 className="font-sans text-sm font-medium text-on-surface">动力来源</h3>
          </div>
          <p className="text-xs text-on-surface-variant leading-relaxed">
            <span className="text-secondary font-bold">E</span> 外向 (Extroversion) — <span className="text-secondary font-bold">I</span> 内向 (Introversion)
          </p>
        </div>
        <div className="p-4 rounded-xl bg-surface-container-low border border-on-surface/5 backdrop-blur-sm">
          <div className="flex items-center space-x-3 mb-2">
            <Eye className="text-secondary w-4 h-4" />
            <h3 className="font-sans text-sm font-medium text-on-surface">感知信息</h3>
          </div>
          <p className="text-xs text-on-surface-variant leading-relaxed">
            <span className="text-secondary font-bold">S</span> 实感 (Sensing) — <span className="text-secondary font-bold">N</span> 直觉 (Intuition)
          </p>
        </div>
        <div className="p-4 rounded-xl bg-surface-container-low border border-on-surface/5 backdrop-blur-sm">
          <div className="flex items-center space-x-3 mb-2">
            <Brain className="text-secondary w-4 h-4" />
            <h3 className="font-sans text-sm font-medium text-on-surface">决策方式</h3>
          </div>
          <p className="text-xs text-on-surface-variant leading-relaxed">
            <span className="text-secondary font-bold">T</span> 思考 (Thinking) — <span className="text-secondary font-bold">F</span> 情感 (Feeling)
          </p>
        </div>
        <div className="p-4 rounded-xl bg-surface-container-low border border-on-surface/5 backdrop-blur-sm">
          <div className="flex items-center space-x-3 mb-2">
            <Calendar className="text-secondary w-4 h-4" />
            <h3 className="font-sans text-sm font-medium text-on-surface">生活态度</h3>
          </div>
          <p className="text-xs text-on-surface-variant leading-relaxed">
            <span className="text-secondary font-bold">J</span> 判断 (Judging) — <span className="text-secondary font-bold">P</span> 知觉 (Perceiving)
          </p>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 w-full p-8 flex justify-center bg-gradient-to-t from-background via-background/90 to-transparent">
        <button 
          onClick={onNext}
          disabled={!isComplete}
          className="w-full max-w-md bg-secondary text-primary-container disabled:opacity-50 disabled:cursor-not-allowed py-4 font-sans font-medium text-sm lg:text-base uppercase tracking-[0.2em] rounded-sm transition-all hover:bg-secondary/90 active:scale-95 shadow-[0_10px_30px_rgba(236,194,70,0.2)]"
        >
          下一步
        </button>
      </div>

      {/* Decorative Assets */}
      <div className="fixed top-20 right-[-100px] w-[400px] h-[400px] opacity-10 pointer-events-none">
        <img alt="Golden celestial map" className="w-full h-full object-contain mix-blend-screen" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBq96IqHyawhbI4A-gK_mE1tqw2F_m1NWrQH9VoYOTMeBtgoI2qe0jB5eMsGWFcaDLP52axei2d1KrDWShKfQQdNJBKFmcwL37M3yT3ts3SKIRtRyx1xgq5-QN3JQahz663hzE9r8sMscFN3kHMVK3VQ-u8_c5EIcw0Hxbq754bqCvGEJgVhVkotHRsc2ABTgcegsf_HYdguF5ytKmDpbVVKc3Jh7BGNm-VmCOnXCIOC8WQykyZEdBAakTsgFzIBKKWyRwmb1N1jA" />
      </div>
    </div>
  );
}
