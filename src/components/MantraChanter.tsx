import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, Play, Pause, RotateCcw, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { CHAKRAS } from '@/constants';

export function MantraChanter() {
  const [activeChakra, setActiveChakra] = useState(CHAKRAS[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(50);
  const [progress, setProgress] = useState(0);
  
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress((prev) => (prev >= 100 ? 0 : prev + 1));
      }, 50);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {CHAKRAS.map((chakra) => (
          <Card 
            key={chakra.id} 
            className={`bg-white/5 border-white/10 hover:bg-white/10 transition-all cursor-pointer group relative overflow-hidden ${
              activeChakra.id === chakra.id ? 'ring-2 ring-white/20 bg-white/10' : ''
            }`}
            onClick={() => {
              setActiveChakra(chakra);
              setProgress(0);
            }}
          >
            <CardContent className="p-6 flex items-center justify-between relative z-10">
              <div className="space-y-1">
                <h4 className="text-[10px] text-white/40 uppercase tracking-[0.2em] font-bold">{chakra.name}</h4>
                <p className="text-2xl font-bold tracking-tighter" style={{ color: chakra.color }}>{chakra.mantra}</p>
              </div>
              <div 
                className="w-10 h-10 rounded-full flex items-center justify-center border border-white/10 group-hover:bg-white/10 transition-colors"
                style={{ backgroundColor: activeChakra.id === chakra.id ? `${chakra.color}20` : 'transparent' }}
              >
                <Volume2 className="w-5 h-5 text-white/60" />
              </div>
            </CardContent>
            {activeChakra.id === chakra.id && isPlaying && (
              <motion.div 
                className="absolute bottom-0 left-0 h-1 bg-white/20"
                style={{ width: `${progress}%`, backgroundColor: chakra.color }}
              />
            )}
          </Card>
        ))}
      </div>

      <Card className="bg-white/5 border-white/10 backdrop-blur-xl p-8">
        <div className="flex flex-col items-center text-center space-y-8">
          <div className="relative">
            <motion.div 
              animate={isPlaying ? { scale: [1, 1.1, 1], opacity: [0.3, 0.6, 0.3] } : {}}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 rounded-full blur-3xl"
              style={{ backgroundColor: activeChakra.color }}
            />
            <div 
              className="w-32 h-32 rounded-full border-4 flex items-center justify-center relative z-10 bg-black/40 backdrop-blur-md"
              style={{ borderColor: activeChakra.color }}
            >
              <span className="text-4xl font-bold" style={{ color: activeChakra.color }}>{activeChakra.mantra.split(' ')[0]}</span>
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="text-2xl font-light italic serif">{activeChakra.hindiName} Meditation</h3>
            <p className="text-sm text-white/50 max-w-md">Focus on the vibration of the mantra at the {activeChakra.location.toLowerCase()}.</p>
          </div>

          <div className="flex items-center gap-6">
            <Button 
              variant="outline" 
              size="icon" 
              className="rounded-full border-white/10 hover:bg-white/10"
              onClick={() => setProgress(0)}
            >
              <RotateCcw className="w-5 h-5" />
            </Button>
            <Button 
              size="lg" 
              className="w-20 h-20 rounded-full bg-white text-black hover:bg-white/90 shadow-xl shadow-white/10"
              onClick={() => setIsPlaying(!isPlaying)}
            >
              {isPlaying ? <Pause className="w-8 h-8 fill-current" /> : <Play className="w-8 h-8 fill-current ml-1" />}
            </Button>
            <Button 
              variant="outline" 
              size="icon" 
              className="rounded-full border-white/10 hover:bg-white/10"
            >
              <Sparkles className="w-5 h-5" />
            </Button>
          </div>

          <div className="w-full max-w-xs space-y-4">
            <div className="flex items-center justify-between text-[10px] uppercase tracking-widest text-white/40">
              <span>Volume</span>
              <span>{volume}%</span>
            </div>
            <Slider 
              value={[volume]} 
              onValueChange={(v) => setVolume(v[0])} 
              max={100} 
              step={1} 
              className="cursor-pointer"
            />
          </div>
        </div>
      </Card>
    </div>
  );
}
