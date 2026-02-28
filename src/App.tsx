import React, { useState, useEffect } from 'react';
import { TireSelector } from './components/TireSelector';
import { RaceControl } from './components/RaceControl';
import { RaceStrategy, Task } from './components/RaceStrategy';
import { ReactionTest } from './components/ReactionTest';
import { About } from './components/About';
import { IntroSplash } from './components/IntroSplash';
import { Button } from './components/ui/button';
import { Card, CardContent } from './components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { Flag, Target, Zap, Settings, Trophy, BarChart3 } from 'lucide-react';

import { toast } from 'sonner';

export default function App() {
  // Intro splash state
  const [showIntro, setShowIntro] = useState(true);
  const [fadeIn, setFadeIn] = useState(false);

  // Tire and session state
  const [selectedTire, setSelectedTire] = useState('soft');

  // Task management
  const [tasks, setTasks] = useState<Task[]>([]);
  const [currentTask, setCurrentTask] = useState<string | null>(null);

  // Statistics
  const [totalLaps, setTotalLaps] = useState(0);
  const [totalRaceTime, setTotalRaceTime] = useState(0);
  const [currentStreak, setCurrentStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [lastSessionDate, setLastSessionDate] = useState<string | null>(null);

  // Active tab
  const [activeTab, setActiveTab] = useState('control');

  // Handle intro completion
  const handleIntroComplete = () => {
    setShowIntro(false);
    setTimeout(() => {
      setFadeIn(true);
    }, 50);
  };

  // Load data from localStorage on mount
  useEffect(() => {
    const savedData = localStorage.getItem('f1-pomodoro-data');
    if (savedData) {
      try {
        const data = JSON.parse(savedData);
        setSelectedTire(data.selectedTire || 'soft');
        setTasks(data.tasks || []);
        setCurrentTask(data.currentTask || null);
        setTotalLaps(data.totalLaps || 0);
        setTotalRaceTime(data.totalRaceTime || 0);
        setCurrentStreak(data.currentStreak || 0);
        setBestStreak(data.bestStreak || 0);
        setLastSessionDate(data.lastSessionDate || null);
      } catch (error) {
        console.error('Failed to parse saved data:', error);
        // Reset to defaults if data is corrupted
        localStorage.removeItem('f1-pomodoro-data');
      }
    }
  }, []);

  // Save data to localStorage whenever state changes
  useEffect(() => {
    try {
      const dataToSave = {
        selectedTire,
        tasks,
        currentTask,
        totalLaps,
        totalRaceTime,
        currentStreak,
        bestStreak,
        lastSessionDate
      };
      localStorage.setItem('f1-pomodoro-data', JSON.stringify(dataToSave));
    } catch (error) {
      console.error('Failed to save data to localStorage:', error);
    }
  }, [selectedTire, tasks, currentTask, totalLaps, totalRaceTime, currentStreak, bestStreak, lastSessionDate]);

  const handleSessionComplete = (type: 'race' | 'pitStop') => {
    const today = new Date().toDateString();

    if (type === 'race') {
      // Update general stats
      const newTotalLaps = totalLaps + 1;
      const selectedCompound = selectedTire;
      const lapTime = selectedCompound === 'soft' ? 15 :
        selectedCompound === 'medium' ? 30 :
          selectedCompound === 'hard' ? 60 :
            selectedCompound === 'inter' ? 90 : 120;

      const newTotalRaceTime = totalRaceTime + lapTime;

      // Update streak
      let newCurrentStreak = currentStreak;
      if (lastSessionDate === today) {
        // Same day, continue streak
        newCurrentStreak = currentStreak + 1;
      } else {
        // New day, check if consecutive
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        if (lastSessionDate === yesterday.toDateString()) {
          newCurrentStreak = currentStreak + 1;
        } else {
          newCurrentStreak = 1; // Reset streak
        }
      }

      const newBestStreak = Math.max(bestStreak, newCurrentStreak);

      // Update task progress if racing on a specific task
      if (currentTask) {
        setTasks(prevTasks =>
          prevTasks.map(task => {
            if (task.id === currentTask) {
              const newLapsCompleted = task.lapsCompleted + 1;
              return {
                ...task,
                lapsCompleted: newLapsCompleted,
                completed: newLapsCompleted >= task.lapsRequired
              };
            }
            return task;
          })
        );
      }

      setTotalLaps(newTotalLaps);
      setTotalRaceTime(newTotalRaceTime);
      setCurrentStreak(newCurrentStreak);
      setBestStreak(newBestStreak);
      setLastSessionDate(today);

      toast.success("🏁 Race Session Complete!", {
        description: `Lap ${newTotalLaps} finished! Time for a pit stop.`,
        duration: 3000,
      });
    } else {
      toast.success("⚡ Pit Stop Complete!", {
        description: "Refueled and ready for the next stint!",
        duration: 3000,
      });
    }
  };

  const completedTasks = tasks.filter(t => t.completed).length;
  const totalTasks = tasks.length;

  // Chequered Flag Pattern Component
  const ChequeredPattern = ({ className = "" }: { className?: string }) => (
    <div className={`flex flex-col ${className}`}>
      {[...Array(2)].map((_, row) => (
        <div key={row} className="flex">
          {[...Array(3)].map((_, col) => (
            <div
              key={col}
              className="w-3 h-3"
              style={{
                backgroundColor: (row + col) % 2 === 0 ? '#dc2626' : '#000000'
              }}
            />
          ))}
        </div>
      ))}
    </div>
  );

  if (showIntro) {
    return <IntroSplash onComplete={handleIntroComplete} />;
  }

  return (
    <div
      className={`min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-800 transition-opacity duration-700 ${fadeIn ? 'opacity-100' : 'opacity-0'}`}
    >
      {/* F1 Header */}
      <div className="bg-gradient-to-r from-red-600 via-red-700 to-black text-white shadow-2xl relative overflow-hidden">
        {/* Left edge chequered pattern - subtle fade */}
        <div className="absolute left-0 top-0 bottom-0 w-32 opacity-20 pointer-events-none">
          <div className="w-full h-full" style={{
            backgroundImage: `repeating-conic-gradient(#7f1d1d 0% 25%, #1a1a1a 0% 50%)`,
            backgroundPosition: '0 0',
            backgroundSize: '20px 20px',
            maskImage: 'linear-gradient(to right, rgba(0,0,0,0.6), transparent)',
            WebkitMaskImage: 'linear-gradient(to right, rgba(0,0,0,0.6), transparent)'
          }} />
        </div>

        {/* Right edge chequered pattern - subtle fade */}
        <div className="absolute right-0 top-0 bottom-0 w-32 opacity-20 pointer-events-none">
          <div className="w-full h-full" style={{
            backgroundImage: `repeating-conic-gradient(#7f1d1d 0% 25%, #1a1a1a 0% 50%)`,
            backgroundPosition: '0 0',
            backgroundSize: '20px 20px',
            maskImage: 'linear-gradient(to left, rgba(0,0,0,0.6), transparent)',
            WebkitMaskImage: 'linear-gradient(to left, rgba(0,0,0,0.6), transparent)'
          }} />
        </div>

        <div className="max-w-7xl mx-auto px-6 py-8 relative">
          {/* About Button - Top Left */}
          <div className="absolute top-4 left-6">
            <About />
          </div>

          <div className="flex items-center justify-center space-x-4 mb-4">
            <div className="w-12 h-2 bg-red-500 rounded-full animate-pulse" />
            <Flag className="w-10 h-10" />
            <ChequeredPattern />
            <h1 className="text-4xl font-black tracking-[0.2em]">RACEPACE</h1>
            <ChequeredPattern />
            <Flag className="w-10 h-10 scale-x-[-1]" />
            <div className="w-12 h-2 bg-red-500 rounded-full animate-pulse" />
          </div>
          <p className="text-center text-red-100 text-lg tracking-wide">
            RACE THROUGH YOUR TASKS • DOMINATE YOUR DAY • CHAMPIONSHIP MINDSET
          </p>

          {/* Live Stats Bar - REMOVED */}
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto p-6">
        <Card className="border-0 shadow-2xl bg-gray-900/95 backdrop-blur-sm">
          <CardContent className="p-0">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              {/* Standalone Horizontal Navigation Row */}
              <div className="flex flex-wrap justify-center gap-4 p-6 bg-black/40 backdrop-blur-md border-b border-white/10">
                <Button
                  onClick={() => setActiveTab('control')}
                  variant={activeTab === 'control' ? 'default' : 'outline'}
                  className={`flex items-center space-x-2 px-8 py-6 text-lg rounded-xl transition-all duration-300 ${activeTab === 'control'
                    ? 'bg-red-600 hover:bg-red-700 text-white shadow-[0_0_20px_rgba(220,30,46,0.4)]'
                    : 'bg-transparent text-white/70 border-white/20 hover:bg-white/10'
                    }`}
                >
                  <Flag className="w-6 h-6" />
                  <span className="tracking-wider font-bold">RACE CONTROL</span>
                </Button>

                <Button
                  onClick={() => setActiveTab('strategy')}
                  variant={activeTab === 'strategy' ? 'default' : 'outline'}
                  className={`flex items-center space-x-2 px-8 py-6 text-lg rounded-xl transition-all duration-300 ${activeTab === 'strategy'
                    ? 'bg-red-600 hover:bg-red-700 text-white shadow-[0_0_20px_rgba(220,30,46,0.4)]'
                    : 'bg-transparent text-white/70 border-white/20 hover:bg-white/10'
                    }`}
                >
                  <Target className="w-6 h-6" />
                  <span className="tracking-wider font-bold">STRATEGY</span>
                </Button>

                <Button
                  onClick={() => setActiveTab('reaction')}
                  variant={activeTab === 'reaction' ? 'default' : 'outline'}
                  className={`flex items-center space-x-2 px-8 py-6 text-lg rounded-xl transition-all duration-300 ${activeTab === 'reaction'
                    ? 'bg-red-600 hover:bg-red-700 text-white shadow-[0_0_20px_rgba(220,30,46,0.4)]'
                    : 'bg-transparent text-white/70 border-white/20 hover:bg-white/10'
                    }`}
                >
                  <Zap className="w-6 h-6" />
                  <span className="tracking-wider font-bold">REACTION</span>
                </Button>

                <Button
                  onClick={() => setActiveTab('setup')}
                  variant={activeTab === 'setup' ? 'default' : 'outline'}
                  className={`flex items-center space-x-2 px-8 py-6 text-lg rounded-xl transition-all duration-300 ${activeTab === 'setup'
                    ? 'bg-red-600 hover:bg-red-700 text-white shadow-[0_0_20px_rgba(220,30,46,0.4)]'
                    : 'bg-transparent text-white/70 border-white/20 hover:bg-white/10'
                    }`}
                >
                  <Settings className="w-6 h-6" />
                  <span className="tracking-wider font-bold">SETUP</span>
                </Button>
              </div>


              <TabsContent value="control" className="p-8">
                <RaceControl
                  selectedTire={selectedTire}
                  currentTask={tasks.find(t => t.id === currentTask)?.title || null}
                  onSessionComplete={handleSessionComplete}
                  onTabChange={setActiveTab}
                />
              </TabsContent>

              <TabsContent value="strategy" className="p-8">
                <RaceStrategy
                  tasks={tasks}
                  currentTask={currentTask}
                  onTasksChange={setTasks}
                  onCurrentTaskChange={setCurrentTask}
                />
              </TabsContent>



              <TabsContent value="reaction" className="p-8">
                <ReactionTest />
              </TabsContent>

              <TabsContent value="setup" className="p-8">
                <TireSelector
                  selectedTire={selectedTire}
                  onTireSelect={setSelectedTire}
                />
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Championship Footer */}
        <div className="text-center mt-8 p-6 bg-gradient-to-r from-black to-gray-800 rounded-xl text-white">
          <div className="flex items-center justify-center space-x-4 mb-2">
            <Trophy className="w-6 h-6 text-yellow-500" />
            <span className="text-lg font-bold tracking-widest">RACEPACE CHAMPIONSHIP</span>
            <Trophy className="w-6 h-6 text-yellow-500" />
          </div>
          <div className="text-sm text-gray-300 tracking-wide">
            "IF YOU NO LONGER GO FOR A GAP THAT EXISTS, YOU ARE NO LONGER A RACING DRIVER" - AYRTON SENNA
          </div>
        </div>
      </div>
    </div>
  );
}