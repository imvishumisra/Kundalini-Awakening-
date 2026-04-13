import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Video, Sparkles, Loader2, Play, Download, AlertCircle, Key } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { generateMeditationVideo, pollVideoStatus } from '@/services/geminiService';
import { CHAKRAS } from '@/constants';

declare global {
  interface Window {
    aistudio: {
      hasSelectedApiKey: () => Promise<boolean>;
      openSelectKey: () => Promise<void>;
    };
  }
}

export function VideoGenerator() {
  const [status, setStatus] = useState<'idle' | 'generating' | 'polling' | 'completed' | 'error'>('idle');
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [selectedChakra, setSelectedChakra] = useState(CHAKRAS[0]);
  const [operationId, setOperationId] = useState<string | null>(null);
  const [hasApiKey, setHasApiKey] = useState<boolean | null>(null);

  useEffect(() => {
    const checkApiKey = async () => {
      try {
        const selected = await window.aistudio.hasSelectedApiKey();
        setHasApiKey(selected);
      } catch (err) {
        console.error('Error checking API key:', err);
        setHasApiKey(false);
      }
    };
    checkApiKey();
  }, []);

  const handleSelectKey = async () => {
    try {
      await window.aistudio.openSelectKey();
      setHasApiKey(true);
    } catch (err) {
      console.error('Error opening key selector:', err);
    }
  };

  const handleGenerate = async () => {
    if (!hasApiKey) {
      await handleSelectKey();
      return;
    }

    setStatus('generating');
    setError(null);
    setVideoUrl(null);
    
    try {
      const operation = await generateMeditationVideo(`${selectedChakra.name} chakra meditation, ${selectedChakra.color} energy, ${selectedChakra.element} element`);
      setOperationId(operation.name);
      setStatus('polling');
    } catch (err: any) {
      console.error(err);
      const errorMsg = err.message || '';
      if (errorMsg.includes('PERMISSION_DENIED') || errorMsg.includes('Requested entity was not found')) {
        setError('API Key permission error. Please re-select your paid API key.');
        setHasApiKey(false);
      } else {
        setError('Failed to start video generation. Please try again.');
      }
      setStatus('error');
    }
  };

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (status === 'polling' && operationId) {
      interval = setInterval(async () => {
        try {
          const operation = await pollVideoStatus(operationId);
          if (operation.done) {
            if (operation.response?.videos?.[0]?.uri) {
              setVideoUrl(operation.response.videos[0].uri);
              setStatus('completed');
            } else if (operation.error) {
              setError(operation.error.message || 'Video generation failed.');
              setStatus('error');
            }
            clearInterval(interval);
          }
        } catch (err) {
          console.error('Polling error:', err);
        }
      }, 5000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [status, operationId]);

  return (
    <Card className="bg-white/5 border-white/10 backdrop-blur-xl">
      <CardHeader>
        <CardTitle className="text-xl font-light flex items-center gap-2">
          <Video className="w-5 h-5 text-orange-400" />
          AI Visual Meditation
        </CardTitle>
        <CardDescription>Generate meditative visuals using Veo 3 technology.</CardDescription>
      </CardHeader>
      <CardContent className="p-6 space-y-6">
        <div className="aspect-video rounded-2xl bg-black/40 border border-white/5 flex items-center justify-center relative overflow-hidden group">
          <AnimatePresence mode="wait">
            {!hasApiKey && status === 'idle' && (
              <motion.div 
                key="no-key"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="relative z-10 text-center space-y-4 px-6"
              >
                <div className="w-16 h-16 rounded-full bg-orange-500/10 flex items-center justify-center mx-auto backdrop-blur-md border border-orange-500/20">
                  <Key className="w-8 h-8 text-orange-400" />
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-white/90">Paid API Key Required</p>
                  <p className="text-xs text-white/40 leading-relaxed">
                    Veo 3 video generation requires a paid Gemini API key. 
                    <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noopener noreferrer" className="text-orange-400 hover:underline ml-1">
                      Learn about billing
                    </a>
                  </p>
                </div>
                <Button onClick={handleSelectKey} className="bg-orange-500 hover:bg-orange-600 text-white">
                  Select API Key
                </Button>
              </motion.div>
            )}

            {hasApiKey && status === 'idle' && (
              <motion.div 
                key="idle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="relative z-10 text-center space-y-4"
              >
                <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mx-auto backdrop-blur-md border border-white/20 group-hover:scale-110 transition-transform">
                  <Video className="w-8 h-8 text-white/80" />
                </div>
                <p className="text-sm text-white/50">Select a chakra to generate its meditative visual</p>
              </motion.div>
            )}

            {(status === 'generating' || status === 'polling') && (
              <motion.div 
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="relative z-10 text-center space-y-6 px-8"
              >
                <div className="relative">
                  <Loader2 className="w-12 h-12 text-orange-500 animate-spin mx-auto" />
                  <div className="absolute inset-0 blur-xl bg-orange-500/20 animate-pulse" />
                </div>
                <div className="space-y-2">
                  <p className="text-lg font-medium text-white/90">Generating Sacred Visuals...</p>
                  <p className="text-xs text-white/40 italic">
                    {status === 'generating' ? 'Initializing Veo 3 engine...' : 'Weaving light and sound frequencies... This may take a few minutes.'}
                  </p>
                </div>
                <div className="w-full max-w-xs mx-auto h-1 bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-gradient-to-r from-orange-500 to-purple-600"
                    animate={{ x: ['-100%', '100%'] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  />
                </div>
              </motion.div>
            )}

            {status === 'completed' && videoUrl && (
              <motion.div 
                key="completed"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute inset-0"
              >
                <video 
                  src={videoUrl} 
                  controls 
                  autoPlay 
                  loop 
                  className="w-full h-full object-cover"
                />
              </motion.div>
            )}

            {status === 'error' && (
              <motion.div 
                key="error"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="relative z-10 text-center space-y-4 px-8"
              >
                <AlertCircle className="w-12 h-12 text-red-500 mx-auto" />
                <p className="text-sm text-red-400 font-medium">{error}</p>
                <Button variant="outline" size="sm" onClick={handleGenerate}>Try Again</Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        
        <div className="space-y-4">
          <p className="text-xs uppercase tracking-widest text-white/40 font-medium">Select Energy Center</p>
          <div className="flex flex-wrap gap-2">
            {CHAKRAS.map((chakra) => (
              <Button 
                key={chakra.id} 
                variant={selectedChakra.id === chakra.id ? "default" : "outline"} 
                size="sm" 
                className={`rounded-full border-white/10 transition-all ${
                  selectedChakra.id === chakra.id 
                    ? 'bg-white/20 text-white hover:bg-white/30' 
                    : 'hover:bg-white/10'
                }`}
                onClick={() => setSelectedChakra(chakra)}
                disabled={status === 'generating' || status === 'polling'}
              >
                <div className="w-2 h-2 rounded-full mr-2" style={{ backgroundColor: chakra.color }} />
                {chakra.name}
              </Button>
            ))}
          </div>
          
          <Button 
            className="w-full bg-gradient-to-r from-orange-500 to-purple-600 hover:opacity-90 transition-opacity h-12 text-lg font-light tracking-wide"
            onClick={handleGenerate}
            disabled={status === 'generating' || status === 'polling'}
          >
            {!hasApiKey ? (
              <>
                <Key className="w-5 h-5 mr-2" />
                Select API Key to Generate
              </>
            ) : status === 'generating' || status === 'polling' ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 mr-2" />
                Generate {selectedChakra.name} Visual
              </>
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
