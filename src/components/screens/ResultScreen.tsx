import { useEffect } from 'react';
import { Share2, Lightbulb, Quote } from 'lucide-react';
import { api } from '../../services/api';

export default function ResultScreen({ mbti, zodiac, onRestart }: { mbti: string, zodiac: string, onRestart: () => void }) {
  const title = (mbti === "INTJ" && zodiac === "天蝎座") ? "冷面卧龙" : "星辰行者";
  
  useEffect(() => {
    const saveResult = async () => {
      try {
        await api.saveResult({
          mbti,
          zodiac,
          title,
          description: `Your ${mbti} personality combined with ${zodiac} creates a unique character profile.`,
        });
      } catch (error) {
        console.error('Failed to save result:', error);
      }
    };
    
    if (mbti && zodiac) {
      saveResult();
    }
  }, [mbti, zodiac, title]);
  
  return (
    <div className="w-full flex-grow flex flex-col items-center gap-12 relative overflow-hidden px-margin-mobile md:px-margin-desktop pt-8">
      <div className="absolute inset-0 ink-wash-bg -z-10 opacity-40"></div>
      
      <section className="text-center space-y-4 animate-fade-in w-full max-w-4xl pt-8">
        <p className="font-sans text-xs text-secondary tracking-[0.3em] uppercase">你的专属性格图腾</p>
        <div className="relative py-8">
          <h2 className="font-serif text-4xl md:text-5xl text-[#faf9f6] relative z-10">{title}</h2>
          <div className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none">
            <span className="text-5xl md:text-6xl font-serif blur-sm text-secondary tracking-widest">{mbti} × {zodiac}</span>
          </div>
        </div>
        <div className="flex justify-center gap-4 text-on-surface-variant font-sans text-sm">
          <span className="border-x border-secondary/30 px-4">博弈者</span>
          <span className="border-x border-secondary/30 px-4">洞察之眼</span>
          <span className="border-x border-secondary/30 px-4">静谧深渊</span>
        </div>
      </section>

      <section className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="relative aspect-square flex items-center justify-center bg-surface-container-low rounded-full border border-secondary/5 p-8 max-w-sm mx-auto w-full">
          <svg className="w-full drop-shadow-2xl" viewBox="0 0 200 200">
            <polygon fill="none" opacity="0.2" points="100,20 176,75 147,165 53,165 24,75" stroke="#d4af37" strokeWidth="0.5"></polygon>
            <polygon fill="none" opacity="0.2" points="100,50 145,85 128,139 72,139 55,85" stroke="#d4af37" strokeWidth="0.5"></polygon>
            <polygon fill="rgba(212, 175, 55, 0.15)" points="100,30 160,80 130,150 80,140 40,75" stroke="#ecc246" strokeWidth="1.5"></polygon>
            <text className="fill-secondary font-sans text-[8px]" textAnchor="middle" x="100" y="15">RATIONALITY</text>
            <text className="fill-on-surface-variant font-sans text-[8px]" textAnchor="start" x="185" y="75">ACTION</text>
            <text className="fill-on-surface-variant font-sans text-[8px]" textAnchor="middle" x="150" y="180">SOCIAL</text>
            <text className="fill-on-surface-variant font-sans text-[8px]" textAnchor="middle" x="50" y="180">EMOTION</text>
            <text className="fill-secondary font-sans text-[8px]" textAnchor="end" x="15" y="75">MYSTERY</text>
          </svg>
        </div>

        <div className="relative bg-surface-container-lowest border border-secondary/10 p-8 rounded-xl overflow-hidden shadow-xl">
          <div className="space-y-6 font-sans leading-relaxed text-on-surface/80">
            <div className="flex items-center gap-4">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent to-secondary/30"></div>
              <h3 className="font-serif text-xl text-secondary">墨色解析</h3>
              <div className="h-px flex-1 bg-gradient-to-l from-transparent to-secondary/30"></div>
            </div>
            <p className="text-sm">
                你如同一方被深埋于幽壑中的古砚，外表冰冷坚硬，内心却承载着极高的精神纯度。作为“冷面卧龙”，你具备极强的全局掌控力，在喧嚣的社交场中，你习惯于退至阴影处，以旁观者的视角拆解命运的经纬。
            </p>
            <p className="text-sm">
                天蝎的深邃赋予了你直觉的利刃，而INTJ的理性则为你打造了坚固的逻辑堡垒。你的行动往往是在漫长的静默观察后，发出的致命一击。
            </p>
          </div>
        </div>
      </section>

      <section className="w-full max-w-4xl mt-8">
        <div className="flex items-center gap-4 mb-10">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-secondary/30 to-transparent"></div>
          <h3 className="font-serif text-2xl text-secondary">相似之人</h3>
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-secondary/30 to-transparent"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="group relative overflow-hidden bg-surface-container-low border border-on-surface/10 rounded-xl transition-all duration-500 hover:border-cinnabar/40">
            <div className="aspect-[16/9] overflow-hidden">
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBcvTNNPQiFoxpAEnAS5W-eVL8k_-wjnz7f5SOyAF1ix33oNLCrk9_ZTpFHPRsWwb7nToPYqCL46imFxmrxzl6x0kUf1B4mcdgvlbV3BLM2dbLuKCaNg-FEvghy1kkXoX9mjPraMpwrx87qdXsJv9KXa2ZMx6FDi8r0bhUA4GTVOiencC_qeQkHvmexTzM9FtSRgv9UmKz3sEKFYZfXKJazAFWehOWIr7rOqHtaVRzOdNvchUN7A56e0iw8uExlwEfV-PTsTBap1w" alt="Jay" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100" />
            </div>
            <div className="p-8 relative">
              <div className="absolute -top-6 right-8 bg-cinnabar px-4 py-2 text-white font-sans text-sm rounded-sm shadow-xl">JAY CHOU</div>
              <h4 className="font-serif text-xl text-secondary mb-4">周杰伦</h4>
              <div className="relative">
                <Quote className="absolute -left-6 -top-2 opacity-20 text-cinnabar w-5 h-5 fill-cinnabar" />
                <p className="font-sans text-sm italic text-on-surface leading-relaxed z-10 relative">
                    "不走寻常路的人，往往最清楚终点在哪里。在这个世界上，除了音乐，我最相信的是自己的直觉。"
                </p>
              </div>
            </div>
          </div>
          <div className="group relative overflow-hidden bg-surface-container-low border border-on-surface/10 rounded-xl transition-all duration-500 hover:border-cinnabar/40">
            <div className="aspect-[16/9] overflow-hidden">
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCl1_cGY4oHEIxzF9vKk4ZrVk6mf7261QvFw7wvjd1LTUM6owC25uobJADmJRgbZIj98eelq08dfmQlXDoyPX_8l7FBeymkRuXNL9ELI5WWiHFVdpzGFO8FTozGxErdoPbkTh1g1cIEuSVRxLTUnsl24K4RdqxC9KmTH4C0-ckH3Sadgi9SXT4Prr4S5agAfGxLpAoWG9Wej4IlJvL2L22hHDgLWre1f2MRqYK--1mj0rhlOROqrg0ZqJEhUsLRrHi4EWCbPfRATg" alt="Jobs" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100" />
            </div>
            <div className="p-8 relative">
              <div className="absolute -top-6 right-8 bg-cinnabar px-4 py-2 text-white font-sans text-sm rounded-sm shadow-xl">S. JOBS</div>
              <h4 className="font-serif text-xl text-secondary mb-4">史蒂夫·乔布斯</h4>
              <div className="relative">
                <Quote className="absolute -left-6 -top-2 opacity-20 text-cinnabar w-5 h-5 fill-cinnabar" />
                <p className="font-sans text-sm italic text-on-surface leading-relaxed z-10 relative">
                    "保持饥饿，保持愚蠢。你的时间有限，所以不要为别人而活，去追随你的心和直觉。"
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full max-w-4xl mt-8 mb-12">
        <div className="bg-[#1a1a2e]/60 backdrop-blur-xl border border-secondary/20 rounded-3xl p-8 ink-bleed relative">
          <h3 className="font-serif text-2xl text-cinnabar mb-8 flex items-center gap-3">
            <Lightbulb className="w-6 h-6" /> 幽默建议
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-background/40 border-l-2 border-cinnabar rounded-r-xl">
              <p className="font-sans text-sm text-on-surface leading-relaxed">
                  当别人问你在想什么时，不要总是回答“在统治世界”，试着说“在想晚上吃什么”，虽然我们都知道你在撒谎。
              </p>
            </div>
            <div className="p-6 bg-background/40 border-l-2 border-cinnabar rounded-r-xl">
              <p className="font-sans text-sm text-on-surface leading-relaxed">
                  天蝎座的神秘感和INTJ的冷漠脸结合，会让邻居觉得你是在秘密执行某种跨国任务。其实你只是在发呆。
              </p>
            </div>
            <div className="p-6 bg-background/40 border-l-2 border-cinnabar rounded-r-xl">
              <p className="font-sans text-sm text-on-surface leading-relaxed">
                  建议偶尔露个笑脸，否则你的猫可能会觉得它欠了你五百万，并且已经开始策划潜逃路线了。
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="flex flex-col sm:flex-row justify-center items-center gap-6 mt-8 w-full max-w-2xl px-6">
        <button onClick={onRestart} className="flex-1 w-full py-4 bg-secondary text-primary-container font-sans text-sm uppercase tracking-widest rounded-sm hover:bg-secondary/90 transition-all duration-500 active:scale-95 shadow-lg flex items-center justify-center gap-2">
           核心重组 (再测一次)
        </button>
        <button className="flex-1 w-full py-4 border border-secondary text-secondary font-sans text-sm uppercase tracking-widest rounded-sm hover:bg-secondary/10 transition-all duration-500 active:scale-95 flex items-center justify-center gap-2">
            <Share2 className="w-4 h-4" /> 分享我的命运
        </button>
      </div>

    </div>
  );
}
