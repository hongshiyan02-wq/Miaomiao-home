/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Coffee, Sparkles } from 'lucide-react';
import { Cat } from './components/Cat';
import { getCatAdvice } from './services/gemini';

type CatAction = 'idle' | 'move' | 'meow' | 'sleep' | 'lookUp';

export default function App() {
  const [action, setAction] = useState<CatAction>('idle');
  const [advice, setAdvice] = useState<string | null>(null);
  const [weather, setWeather] = useState<{ temp: number; condition: '晴天' | '雨天' | '多云' | '未知' }>({ temp: 0, condition: '未知' });
  const [currentTime, setCurrentTime] = useState(new Date());
  const [lastInteraction, setLastInteraction] = useState(Date.now());

  // Meow sound effect
  const playMeow = () => {
    const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();

    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(880, audioCtx.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(1320, audioCtx.currentTime + 0.1);
    
    gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);

    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    oscillator.start();
    oscillator.stop(audioCtx.currentTime + 0.3);
  };

  const fetchWeather = useCallback(async () => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(async (position) => {
        try {
          const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${position.coords.latitude}&longitude=${position.coords.longitude}&current_weather=true`);
          const data = await res.json();
          const code = data.current_weather.weathercode;
          let condition: '晴天' | '雨天' | '多云' | '未知' = '未知';
          
          if (code <= 1) condition = '晴天';
          else if (code <= 3) condition = '多云';
          else if (code >= 51) condition = '雨天';
          else condition = '多云';

          setWeather({
            temp: data.current_weather.temperature,
            condition
          });
        } catch (e) {
          console.error("Weather fetch failed", e);
        }
      });
    }
  }, []);

  const triggerAdvice = async (context: string) => {
    const newAdvice = await getCatAdvice(context);
    setAdvice(newAdvice);
    setTimeout(() => setAdvice(null), 5000);
  };

  const handleCatClick = () => {
    setLastInteraction(Date.now());
    playMeow();
    
    const actions: CatAction[] = ['move', 'meow'];
    const randomAction = actions[Math.floor(Math.random() * actions.length)];
    setAction(randomAction);

    // Weather based advice
    let weatherAdvice = "主人点击了我，想要一些休息建议";
    if (weather.condition === '晴天') {
      weatherAdvice = "现在是晴天，建议：看看窗外的风景，晒晒太阳吧！";
    } else if (weather.condition === '雨天') {
      weatherAdvice = "现在在下雨，建议：听听音乐，放松一下吧！";
    } else if (weather.condition === '多云') {
      weatherAdvice = "现在是阴天/多云，建议：站起来活动一下，舒展筋骨！";
    }

    triggerAdvice(weatherAdvice);
    setTimeout(() => setAction('idle'), 2000);
  };

  // Hourly announcement and Clock
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setCurrentTime(now);
      
      // Hourly check
      if (now.getMinutes() === 0 && now.getSeconds() === 0) {
        setAction('lookUp');
        const hourStr = now.getHours() > 12 ? `下午${now.getHours() - 12}` : `上午${now.getHours()}`;
        triggerAdvice(`现在是${hourStr}点整，喵~`);
        playMeow();
        setTimeout(() => setAction('idle'), 5000);
      }

      // Idle check (30 seconds)
      if (Date.now() - lastInteraction > 30000 && action !== 'sleep') {
        setAction('sleep');
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [lastInteraction, action]);

  // Weather check
  useEffect(() => {
    fetchWeather();
    const weatherTimer = setInterval(fetchWeather, 1800000);
    return () => clearInterval(weatherTimer);
  }, [fetchWeather]);

  // Initial greeting
  useEffect(() => {
    setTimeout(() => triggerAdvice("主人刚打开电脑，打个招呼吧"), 1000);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center p-8 font-sans">
      <div className="relative w-80 h-96 flex flex-col items-center justify-end pb-12">
        
        {/* Nest Background */}
        <div className="absolute bottom-4 w-64 h-32 cat-nest rounded-[100px] -z-10" />

        {/* Speech Bubble */}
        <AnimatePresence>
          {advice && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="absolute top-0 left-1/2 -translate-x-1/2 w-64 glass-card p-4 rounded-2xl shadow-xl z-20"
            >
              <div className="text-sm text-gray-800 leading-relaxed font-medium">
                {advice}
              </div>
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 glass-card rotate-45 border-t-0 border-l-0" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Cat Component */}
        <Cat action={action} onClick={handleCatClick} />

        {/* Decorative elements */}
        <div className="absolute -left-8 top-1/2 opacity-20">
          <Sparkles className="w-8 h-8 text-amber-400 animate-pulse" />
        </div>
        <div className="absolute -right-8 bottom-1/4 opacity-20">
          <Coffee className="w-8 h-8 text-stone-400 animate-bounce" />
        </div>
      </div>
    </div>
  );
}
