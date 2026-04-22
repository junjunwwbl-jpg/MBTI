import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import WelcomeScreen from './components/screens/WelcomeScreen';
import MBTIInputScreen from './components/screens/MBTIInputScreen';
import ZodiacScreen from './components/screens/ZodiacScreen';
import LoadingScreen from './components/screens/LoadingScreen';
import ResultScreen from './components/screens/ResultScreen';

export type Step = 'welcome' | 'mbti' | 'zodiac' | 'loading' | 'result';

export default function App() {
  const [step, setStep] = useState<Step>('welcome');
  const [mbti, setMbti] = useState(['', '', '', '']);
  const [zodiac, setZodiac] = useState('');

  return (
    <div className="min-h-screen bg-background text-on-background font-sans overflow-x-hidden flex flex-col">
      <Header />
      
      <main className="flex-grow relative flex flex-col pt-16">
        <AnimatePresence mode="wait">
          {step === 'welcome' && (
            <motion.div key="welcome" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex-grow flex flex-col items-center justify-center">
              <WelcomeScreen onNext={() => setStep('mbti')} />
            </motion.div>
          )}
          {step === 'mbti' && (
            <motion.div key="mbti" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="flex-grow flex flex-col items-center justify-center w-full">
              <MBTIInputScreen mbti={mbti} setMbti={setMbti} onNext={() => setStep('zodiac')} />
            </motion.div>
          )}
          {step === 'zodiac' && (
            <motion.div key="zodiac" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="flex-grow flex flex-col items-center justify-center w-full">
              <ZodiacScreen zodiac={zodiac} setZodiac={setZodiac} onNext={() => setStep('loading')} />
            </motion.div>
          )}
          {step === 'loading' && (
            <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex-grow flex flex-col">
              <LoadingScreen onComplete={() => setStep('result')} mbti={mbti.join('')} zodiac={zodiac} />
            </motion.div>
          )}
          {step === 'result' && (
            <motion.div key="result" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex-grow flex flex-col pb-24">
              <ResultScreen mbti={mbti.join('')} zodiac={zodiac} onRestart={() => {
                setMbti(['', '', '', '']);
                setZodiac('');
                setStep('welcome');
              }} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {(step === 'welcome' || step === 'result') && <BottomNav />}
    </div>
  );
}
