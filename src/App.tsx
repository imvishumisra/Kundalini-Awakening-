import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Sparkles, 
  Info, 
  Video, 
  Heart,
  Eye,
  Crown,
  Droplets,
  Flame,
  Wind,
  Zap,
  Volume2
} from 'lucide-react';
import { CHAKRAS } from './constants';
import { Chakra } from './types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { getChakraInsights } from './services/geminiService';

import { VideoGenerator } from './components/VideoGenerator';
import { MantraChanter } from './components/MantraChanter';

export default function App() {
  const [selectedChakra, setSelectedChakra] = useState<Chakra | null>(null);
  const [insights, setInsights] = useState<string | null>(null);
  const [loadingInsights, setLoadingInsights] = useState(false);

  const handleChakraClick = async (chakra: Chakra) => {
    setSelectedChakra(chakra);
    setLoadingInsights(true);
    setInsights(null);
    try {
      const text = await getChakraInsights(chakra.name);
      setInsights(text || null);
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingInsights(false);
    }
  };

  const getChakraIcon = (id: string) => {
    switch (id) {
      case 'muladhara': return <Zap className="w-6 h-6" />;
      case 'svadhisthana': return <Droplets className="w-6 h-6" />;
      case 'manipura': return <Flame className="w-6 h-6" />;
      case 'anahata': return <Heart className="w-6 h-6" />;
      case 'vishuddha': return <Wind className="w-6 h-6" />;
      case 'ajna': return <Eye className="w-6 h-6" />;
      case 'sahasrara': return <Crown className="w-6 h-6" />;
      default: return <Sparkles className="w-6 h-6" />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0502] text-white font-sans selection:bg-orange-500/30">
      {/* Atmospheric Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-orange-900/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-900/20 blur-[120px] rounded-full" />
        <div className="absolute top-[30%] right-[10%] w-[30%] h-[30%] bg-red-900/10 blur-[100px] rounded-full" />
      </div>

      <header className="relative z-10 border-b border-white/10 backdrop-blur-md bg-black/20 sticky top-0">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-purple-600 flex items-center justify-center shadow-lg shadow-orange-500/20">
              <Sparkles className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-semibold tracking-tight">Kundalini Mantra Science</h1>
              <p className="text-xs text-white/50 uppercase tracking-widest">Ancient Wisdom • Modern AI</p>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-white/70">
            <a href="#" className="hover:text-white transition-colors">Chakras</a>
            <a href="#" className="hover:text-white transition-colors">Mantras</a>
            <a href="#" className="hover:text-white transition-colors">Meditation</a>
          </nav>
        </div>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Column: Chakra Map */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-4">
            <h2 className="text-3xl font-light italic serif">The Seven Energy Centers</h2>
            <p className="text-white/60 leading-relaxed">
              Explore the subtle energy system of the human body. Each chakra represents a different aspect of our physical, emotional, and spiritual existence.
            </p>
          </div>

          <div className="relative py-12 flex flex-col items-center gap-4">
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent -translate-x-1/2" />
            
            {CHAKRAS.slice().reverse().map((chakra) => (
              <motion.button
                key={chakra.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleChakraClick(chakra)}
                className="relative group flex items-center gap-6 w-full max-w-xs"
              >
                <div 
                  className="w-14 h-14 rounded-full flex items-center justify-center border-2 transition-all duration-500 group-hover:shadow-[0_0_30px_rgba(255,255,255,0.2)]"
                  style={{ 
                    borderColor: chakra.color,
                    backgroundColor: `${chakra.color}10`,
                    boxShadow: `0 0 15px ${chakra.color}30`
                  }}
                >
                  <div className="text-white/80 group-hover:text-white transition-colors">
                    {getChakraIcon(chakra.id)}
                  </div>
                </div>
                <div className="text-left">
                  <h3 className="font-medium text-lg leading-tight">{chakra.hindiName}</h3>
                  <p className="text-sm text-white/50 uppercase tracking-wider">{chakra.name}</p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Right Column: Content Area */}
        <div className="lg:col-span-7 space-y-8">
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="bg-white/5 border border-white/10 p-1 rounded-xl">
              <TabsTrigger value="overview" className="rounded-lg data-[state=active]:bg-white/10">Overview</TabsTrigger>
              <TabsTrigger value="mantras" className="rounded-lg data-[state=active]:bg-white/10">Mantra Science</TabsTrigger>
              <TabsTrigger value="meditation" className="rounded-lg data-[state=active]:bg-white/10">AI Meditation</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="mt-8 space-y-6">
              <Card className="bg-white/5 border-white/10 backdrop-blur-xl overflow-hidden">
                <CardHeader className="border-b border-white/5">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-2xl font-light italic serif">Ancient Wisdom</CardTitle>
                    <Info className="text-white/30 w-5 h-5" />
                  </div>
                  <CardDescription className="text-white/50">
                    Understanding the nature of consciousness and energy.
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-6 space-y-6">
                  <div className="prose prose-invert max-w-none">
                    <p className="text-white/70 leading-relaxed">
                      मानव शरीर विज्ञान और सूक्ष्म ऊर्जा प्रणालियों के प्राचीन भारतीय ज्ञान में कुंडलिनी शक्ति को चेतना की सर्वोच्च अभिव्यक्ति माना गया है। यह शक्ति, जो रीढ़ की हड्डी के आधार पर सुषुप्त अवस्था में स्थित होती है, जब जागृत होती है, तो यह साधक को आत्म-साक्षात्कार और ब्रह्मांडीय चेतना की ओर ले जाती है।
                    </p>
                    <p className="text-white/70 leading-relaxed">
                      इस जागरण की प्रक्रिया में मंत्रों की भूमिका अत्यंत महत्वपूर्ण है, क्योंकि वे केवल ध्वनि मात्र नहीं हैं, बल्कि विशिष्ट आवृत्ति वाले 'ऊर्जा उपकरण' (instruments of energy) हैं जो मस्तिष्क की रसायन शास्त्र और सूक्ष्म शरीर के ऊर्जा केंद्रों को पुनर्गठित करने की क्षमता रखते हैं।
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-2">
                      <h4 className="font-medium text-orange-400">नाद योग (Nada Yoga)</h4>
                      <p className="text-xs text-white/50">The science of sound vibration and its effect on consciousness.</p>
                    </div>
                    <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-2">
                      <h4 className="font-medium text-purple-400">प्राण शक्ति (Prana Shakti)</h4>
                      <p className="text-xs text-white/50">The vital life force that flows through the nadis (energy channels).</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="mantras" className="mt-8">
              <MantraChanter />
            </TabsContent>

            <TabsContent value="meditation" className="mt-8">
              <VideoGenerator />
            </TabsContent>
          </Tabs>
        </div>
      </main>

      {/* Chakra Detail Dialog */}
      <Dialog open={!!selectedChakra} onOpenChange={() => setSelectedChakra(null)}>
        <DialogContent className="bg-[#0f0a08] border-white/10 text-white max-w-3xl max-h-[90vh] overflow-hidden flex flex-col p-0">
          {selectedChakra && (
            <>
              <div 
                className="h-32 w-full relative overflow-hidden flex items-center justify-center"
                style={{ backgroundColor: `${selectedChakra.color}20` }}
              >
                <div className="absolute inset-0 opacity-30">
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0f0a08] to-transparent" />
                </div>
                <motion.div 
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="relative z-10 flex flex-col items-center"
                >
                  <h2 className="text-4xl font-bold tracking-tighter" style={{ color: selectedChakra.color }}>{selectedChakra.mantra}</h2>
                  <p className="text-xs uppercase tracking-[0.3em] text-white/50 mt-2">Bija Mantra</p>
                </motion.div>
              </div>

              <ScrollArea className="flex-1 p-8">
                <div className="space-y-8">
                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h2 className="text-3xl font-bold">{selectedChakra.hindiName}</h2>
                        <Badge variant="outline" className="border-white/10 text-white/50">{selectedChakra.name}</Badge>
                      </div>
                      <p className="text-white/60 flex items-center gap-2">
                        <Info className="w-4 h-4" />
                        {selectedChakra.location}
                      </p>
                    </div>
                    <div className="flex gap-4">
                      <div className="text-right">
                        <p className="text-[10px] uppercase tracking-widest text-white/40">Element</p>
                        <p className="font-medium">{selectedChakra.element}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] uppercase tracking-widest text-white/40">Petals</p>
                        <p className="font-medium">{selectedChakra.petals}</p>
                      </div>
                    </div>
                  </div>

                  <Separator className="bg-white/5" />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <h3 className="text-lg font-medium flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-orange-400" />
                        Nature & Purpose
                      </h3>
                      <p className="text-white/70 leading-relaxed italic serif">
                        {selectedChakra.description}
                      </p>
                    </div>
                    <div className="space-y-4">
                      <h3 className="text-lg font-medium flex items-center gap-2">
                        <Zap className="w-5 h-5 text-purple-400" />
                        Spiritual Effects
                      </h3>
                      <ul className="space-y-2">
                        {selectedChakra.effects.map((effect, i) => (
                          <li key={i} className="flex items-start gap-3 text-sm text-white/60">
                            <div className="w-1.5 h-1.5 rounded-full bg-white/20 mt-1.5" />
                            {effect}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="space-y-4 pt-4">
                    <h3 className="text-lg font-medium flex items-center gap-2">
                      <Crown className="w-5 h-5 text-yellow-400" />
                      AI Spiritual Insights
                    </h3>
                    <div className="p-6 rounded-2xl bg-white/5 border border-white/5 min-h-[100px] relative">
                      {loadingInsights ? (
                        <div className="flex flex-col items-center justify-center py-8 gap-4">
                          <div className="w-8 h-8 border-2 border-white/20 border-t-white/80 rounded-full animate-spin" />
                          <p className="text-sm text-white/40 italic">Consulting the ancient records...</p>
                        </div>
                      ) : insights ? (
                        <div className="prose prose-invert max-w-none text-sm text-white/70 leading-relaxed whitespace-pre-wrap">
                          {insights}
                        </div>
                      ) : (
                        <p className="text-sm text-white/30 italic">Click to generate deep insights about this energy center.</p>
                      )}
                    </div>
                  </div>
                </div>
              </ScrollArea>

              <div className="p-6 border-t border-white/5 bg-black/40 flex justify-end gap-3">
                <Button variant="ghost" onClick={() => setSelectedChakra(null)}>Close</Button>
                <Button className="bg-gradient-to-r from-orange-500 to-purple-600 hover:opacity-90 transition-opacity">
                  Begin Meditation
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      <footer className="relative z-10 border-t border-white/5 mt-24 py-12 bg-black/40">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-3 opacity-50">
            <Sparkles className="w-5 h-5" />
            <p className="text-sm tracking-widest uppercase">Kundalini Mantra Science © 2026</p>
          </div>
          <div className="flex gap-8 text-xs uppercase tracking-widest text-white/40">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
