import React, { useState, useEffect, useRef } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Play, Pause, RotateCcw, Flag, Coffee } from 'lucide-react';
import { tireCompounds, TireCompound } from './TireSelector';
import alarmSound from '../assets/alarm.mp3';

interface RaceControlProps {
  selectedTire: string;
  currentTask: string | null;
  onSessionComplete: (type: 'race' | 'pitStop') => void;
  onTabChange: (tab: string) => void;
}

type SessionType = 'race' | 'pitStop';

export function RaceControl({ selectedTire, currentTask, onSessionComplete, onTabChange }: RaceControlProps) {
  const [timeLeft, setTimeLeft] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [sessionType, setSessionType] = useState<SessionType>('race');
  const [currentLap, setCurrentLap] = useState(1);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const alarmAudio = useRef<HTMLAudioElement | null>(null);
  const [isAlarmPlaying, setIsAlarmPlaying] = useState(false);

  useEffect(() => {
    // Local alarm sound asset
    alarmAudio.current = new Audio(alarmSound);
    alarmAudio.current.volume = 0.5;
    alarmAudio.current.loop = true; // Loop until stopped
  }, []);

  const [isStarting, setIsStarting] = useState(false);
  const [startingLights, setStartingLights] = useState(0);

  const selectedCompound = tireCompounds.find(t => t.id === selectedTire) || tireCompounds[0];
  const raceTime = selectedCompound.duration * 60;
  const pitStopTime = 1 * 60; // 1 minute pit stop

  useEffect(() => {
    if (sessionType === 'race') {
      setTimeLeft(raceTime);
    } else {
      setTimeLeft(pitStopTime);
    }
  }, [selectedTire, sessionType, raceTime]);

  // Starting Lights Sequence
  useEffect(() => {
    if (isStarting) {
      if (startingLights < 5) {
        const timer = setTimeout(() => {
          setStartingLights(prev => prev + 1);
        }, 800);
        return () => clearTimeout(timer);
      } else {
        // Turn green and start immediately
        setIsStarting(false);
        setStartingLights(6); // 6 means Green
        setIsRunning(true);

        // Show green for 2 seconds before switching to progress mode
        const timer = setTimeout(() => {
          setStartingLights(0);
        }, 2000);
        return () => clearTimeout(timer);
      }
    }
  }, [isStarting, startingLights]);

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            setIsRunning(false);
            onSessionComplete(sessionType);

            // Auto-switch sessions
            if (sessionType === 'race') {
              setSessionType('pitStop');
              setCurrentLap(prev => prev + 1);
              // Play alarm
              alarmAudio.current?.play().catch(e => console.error("Audio play failed:", e));
              setIsAlarmPlaying(true);
              return pitStopTime;
            } else {
              setSessionType('race');
              // Play alarm
              alarmAudio.current?.play().catch(e => console.error("Audio play failed:", e));
              setIsAlarmPlaying(true);
              return raceTime;
            }
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, timeLeft, sessionType, raceTime, pitStopTime, onSessionComplete]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStart = () => {
    setIsStarting(true);
    setStartingLights(0);
  };

  const handlePause = () => setIsRunning(false);

  const handleReset = () => {
    setIsRunning(false);
    setIsStarting(false);
    setStartingLights(0);
    handleStopAlarm();
    setTimeLeft(sessionType === 'race' ? raceTime : pitStopTime);
  };

  const handleStopAlarm = () => {
    if (alarmAudio.current) {
      alarmAudio.current.pause();
      alarmAudio.current.currentTime = 0;
    }
    setIsAlarmPlaying(false);
  };

  const handleSwitchToRace = () => {
    setIsRunning(false);
    setIsStarting(false);
    setStartingLights(0);
    setSessionType('race');
    setTimeLeft(raceTime);
  };

  const handleSwitchToPitStop = () => {
    setIsRunning(false);
    setIsStarting(false);
    setStartingLights(0);
    setSessionType('pitStop');
    setTimeLeft(pitStopTime);
  };

  const handleAddTime = () => {
    if (!isRunning) {
      setTimeLeft(prev => prev + 5 * 60); // Add 5 minutes
    }
  };

  const handleSubtractTime = () => {
    if (!isRunning) {
      setTimeLeft(prev => Math.max(0, prev - 5 * 60)); // Subtract 5 minutes, minimum 0
    }
  };

  const getCurrentDuration = () => sessionType === 'race' ? raceTime : pitStopTime;
  const progress = ((getCurrentDuration() - timeLeft) / getCurrentDuration()) * 100;

  // Render LEDs based on either starting sequence AND/OR race progress
  const renderLEDs = () => {
    if (isStarting) {
      // Red countdown
      return [...Array(5)].map((_, i) => (
        <div
          key={i}
          className={`w-6 h-8 rounded-sm transition-all duration-300 ${i < startingLights ? 'bg-red-600 shadow-lg shadow-red-600/50' : 'bg-gray-300 dark:bg-gray-600'
            }`}
        />
      ));
    } else if (startingLights === 6) {
      // Green start
      return [...Array(5)].map((_, i) => (
        <div
          key={i}
          className="w-6 h-8 rounded-sm bg-green-500 shadow-lg shadow-green-500/50 transition-all duration-300"
        />
      ));
    } else {
      // Race progress lights
      const progressQuarters = Math.floor(progress / 20);
      return [...Array(5)].map((_, i) => (
        <div
          key={i}
          className={`w-6 h-8 rounded-sm transition-all duration-500 ${i < progressQuarters ? (sessionType === 'race' ? 'bg-red-600 shadow-lg shadow-red-600/50' : 'bg-green-600 shadow-lg shadow-green-600/50') : 'bg-gray-300 dark:bg-gray-600'
            }`}
        />
      ));
    }
  };

  return (
    <div className="space-y-8">
      {/* Session Header */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-4">
          <Badge
            variant="secondary"
            className={`px-6 py-2 text-lg tracking-widest ${sessionType === 'race'
              ? 'bg-red-600 text-white'
              : 'bg-green-600 text-white'
              }`}
          >
            {sessionType === 'race' ? (
              <>
                <Flag className="w-5 h-5 mr-2" />
                RACE SESSION
              </>
            ) : (
              <>
                <Coffee className="w-5 h-5 mr-2" />
                PIT STOP
              </>
            )}
          </Badge>
        </div>

        {sessionType === 'race' && (
          <div className="flex items-center justify-center gap-2">
            <span className="text-sm text-muted-foreground tracking-wider">TIRE COMPOUND:</span>
            <Badge style={{ backgroundColor: selectedCompound.stripColor, color: 'white' }}>
              {selectedCompound.name}
            </Badge>
          </div>
        )}

        <div className="text-sm text-muted-foreground">
          LAP {currentLap} {currentTask && `• ${currentTask}`}
        </div>
      </div>

      {/* Starting Lights / Progress LEDs */}
      <div className="flex justify-center gap-3">
        {renderLEDs()}
      </div>

      {/* F1 Steering Wheel Display */}
      <div className="relative flex justify-center">
        <div className="relative">
          <svg width="600" height="400" viewBox="0 0 600 400" className="drop-shadow-2xl">
            {/* Carbon Fiber Background Pattern */}
            <defs>
              <pattern id="carbonFiber" x="0" y="0" width="6" height="6" patternUnits="userSpaceOnUse">
                <rect width="6" height="6" fill="#1a1a1a" />
                <circle cx="1.5" cy="1.5" r="0.8" fill="#333" />
                <circle cx="4.5" cy="4.5" r="0.8" fill="#333" />
                <circle cx="1.5" cy="4.5" r="0.6" fill="#2a2a2a" />
                <circle cx="4.5" cy="1.5" r="0.6" fill="#2a2a2a" />
              </pattern>

              {/* Gradient for screen */}
              <linearGradient id="screenGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#000000" />
                <stop offset="30%" stopColor="#1a1a1a" />
                <stop offset="70%" stopColor="#1a1a1a" />
                <stop offset="100%" stopColor="#000000" />
              </linearGradient>

              {/* Button gradient */}
              <linearGradient id="buttonGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#4a4a4a" />
                <stop offset="50%" stopColor="#2a2a2a" />
                <stop offset="100%" stopColor="#1a1a1a" />
              </linearGradient>
            </defs>

            {/* Main F1 Steering Wheel Body - Characteristic flat-bottom rectangular shape */}
            <path
              d="M 150 80
                 L 450 80
                 C 480 80, 500 100, 500 130
                 L 500 170
                 C 500 190, 490 200, 480 210
                 L 460 230
                 L 460 270
                 C 460 290, 450 300, 440 310
                 L 420 330
                 L 380 340
                 L 220 340
                 L 180 330
                 C 160 320, 140 290, 140 270
                 L 140 230
                 L 120 210
                 C 110 200, 100 190, 100 170
                 L 100 130
                 C 100 100, 120 80, 150 80 Z"
              fill="url(#carbonFiber)"
              stroke="#555"
              strokeWidth="3"
            />

            {/* Inner wheel frame */}
            <path
              d="M 170 100
                 L 430 100
                 C 450 100, 470 110, 470 130
                 L 470 160
                 C 470 175, 465 185, 455 195
                 L 440 210
                 L 440 250
                 C 440 270, 430 280, 420 290
                 L 400 310
                 L 370 320
                 L 230 320
                 L 200 310
                 C 180 300, 160 270, 160 250
                 L 160 210
                 L 145 195
                 C 135 185, 130 175, 130 160
                 L 130 130
                 C 130 110, 150 100, 170 100 Z"
              fill="none"
              stroke="#666"
              strokeWidth="1"
            />

            {/* Top LED Strip */}
            <rect x="200" y="110" width="200" height="12" fill="#000" rx="6" stroke="#333" strokeWidth="1" />
            {/* Individual LEDs - 60% red (12), 40% green (8) */}
            {[...Array(20)].map((_, i) => {
              const isLit = progress > (i * 5);
              const isRedLED = i < 12; // First 12 are red (60%)
              const ledColor = isLit ?
                (isRedLED ? '#FF0000' : '#00FF00') :
                '#333';

              return (
                <circle
                  key={i}
                  cx={210 + i * 9}
                  cy="116"
                  r="3"
                  fill={ledColor}
                  className="transition-all duration-300"
                  style={{
                    filter: isLit ? `drop-shadow(0 0 4px ${isRedLED ? '#FF0000' : '#00FF00'})` : 'none'
                  }}
                />
              );
            })}

            {/* Central Display Screen */}
            <rect
              x="220"
              y="150"
              width="160"
              height="100"
              fill="url(#screenGradient)"
              stroke="#666"
              strokeWidth="3"
              rx="8"
            />

            {/* Screen bezel */}
            <rect
              x="215"
              y="145"
              width="170"
              height="110"
              fill="none"
              stroke="#888"
              strokeWidth="2"
              rx="10"
            />

            {/* Left Side Controls */}
            {/* Top left rotary dial */}
            <circle cx="160" cy="140" r="20" fill="url(#buttonGradient)" stroke="#666" strokeWidth="2" />
            <circle cx="160" cy="140" r="15" fill="#333" stroke="#555" strokeWidth="1" />
            <circle cx="160" cy="140" r="8" fill="#1a1a1a" />
            <line x1="160" y1="125" x2="160" y2="132" stroke="#FFD700" strokeWidth="3" strokeLinecap="round" />
            <text x="160" y="170" textAnchor="middle" className="text-[10px] font-bold fill-white">DIFF</text>

            {/* DRS Button */}
            <rect x="150" y="180" width="40" height="25" fill="#FFD700" stroke="#333" strokeWidth="2" rx="4" />
            <text x="170" y="197" textAnchor="middle" className="text-sm font-black" fill="#000">DRS</text>

            {/* Red emergency button */}
            <circle cx="160" cy="220" r="15" fill="#DC2626" stroke="#333" strokeWidth="2" />
            <circle cx="160" cy="220" r="10" fill="#B91C1C" />

            {/* Blue button */}
            <rect x="145" y="245" width="30" height="20" fill="#1D4ED8" stroke="#333" strokeWidth="2" rx="3" />

            {/* Right Side Controls */}
            {/* Top right rotary dial */}
            <circle cx="440" cy="140" r="20" fill="url(#buttonGradient)" stroke="#666" strokeWidth="2" />
            <circle cx="440" cy="140" r="15" fill="#333" stroke="#555" strokeWidth="1" />
            <circle cx="440" cy="140" r="8" fill="#1a1a1a" />
            <line x1="440" y1="125" x2="440" y2="132" stroke="#10B981" strokeWidth="3" strokeLinecap="round" />
            <text x="440" y="170" textAnchor="middle" className="text-[10px] font-bold fill-white">BRAKE</text>

            {/* KERS/ERS Button */}
            <rect x="410" y="180" width="40" height="25" fill="#10B981" stroke="#333" strokeWidth="2" rx="4" />
            <text x="430" y="197" textAnchor="middle" className="text-sm font-black" fill="#fff">ERS</text>

            {/* Orange button */}
            <circle cx="440" cy="220" r="15" fill="#F97316" stroke="#333" strokeWidth="2" />
            <circle cx="440" cy="220" r="10" fill="#EA580C" />

            {/* Purple button */}
            <rect x="415" y="245" width="30" height="20" fill="#7C3AED" stroke="#333" strokeWidth="2" rx="3" />

            {/* Bottom Controls */}
            <g onClick={() => onTabChange('strategy')} className="cursor-pointer hover:brightness-125 transition-all">
              <circle cx="210" cy="290" r="22" fill="url(#buttonGradient)" stroke="#666" strokeWidth="2" />
              <circle cx="210" cy="290" r="17" fill="#333" stroke="#555" strokeWidth="1" />
              <circle cx="210" cy="290" r="10" fill="#1a1a1a" />
              <line x1="210" y1="273" x2="210" y2="280" stroke="#FFD700" strokeWidth="3" strokeLinecap="round" />
              <text x="210" y="318" textAnchor="middle" className="text-[8px] font-bold fill-white tracking-widest uppercase">STRATEGY</text>
            </g>

            {/* Center bottom rotary */}
            <g onClick={() => onTabChange('reaction')} className="cursor-pointer hover:brightness-125 transition-all">
              <circle cx="300" cy="310" r="20" fill="url(#buttonGradient)" stroke="#666" strokeWidth="2" />
              <circle cx="300" cy="310" r="15" fill="#333" stroke="#555" strokeWidth="1" />
              <circle cx="300" cy="310" r="8" fill="#1a1a1a" />
              <line x1="300" y1="295" x2="300" y2="302" stroke="#DC2626" strokeWidth="3" strokeLinecap="round" />
              <text x="300" y="335" textAnchor="middle" className="text-[8px] font-bold fill-white tracking-widest uppercase">REACTION</text>
            </g>

            {/* Right bottom rotary */}
            <g onClick={() => onTabChange('setup')} className="cursor-pointer hover:brightness-125 transition-all">
              <circle cx="390" cy="290" r="22" fill="url(#buttonGradient)" stroke="#666" strokeWidth="2" />
              <circle cx="390" cy="290" r="17" fill="#333" stroke="#555" strokeWidth="1" />
              <circle cx="390" cy="290" r="10" fill="#1a1a1a" />
              <line x1="390" y1="273" x2="390" y2="280" stroke="#10B981" strokeWidth="3" strokeLinecap="round" />
              <text x="390" y="318" textAnchor="middle" className="text-[8px] font-bold fill-white tracking-widest uppercase">SETUP</text>
            </g>

            {/* Paddle Shifters (behind wheel) - Functional Time Adjustment */}
            <g
              onClick={handleSubtractTime}
              className={!isRunning ? "cursor-pointer hover:opacity-80 transition-opacity" : ""}
              style={{ pointerEvents: !isRunning ? 'auto' : 'none' }}
            >
              <rect
                x="80" y="200" width="35" height="50"
                fill={!isRunning ? "#DC2626" : "#2a2a2a"}
                stroke="#666" strokeWidth="2" rx="8"
              />
              <text x="97" y="225" textAnchor="middle" className="text-sm font-bold fill-white pointer-events-none">-5</text>
              <text x="97" y="240" textAnchor="middle" className="text-xs fill-white pointer-events-none">MIN</text>
            </g>

            <g
              onClick={handleAddTime}
              className={!isRunning ? "cursor-pointer hover:opacity-80 transition-opacity" : ""}
              style={{ pointerEvents: !isRunning ? 'auto' : 'none' }}
            >
              <rect
                x="485" y="200" width="35" height="50"
                fill={!isRunning ? "#10B981" : "#2a2a2a"}
                stroke="#666" strokeWidth="2" rx="8"
              />
              <text x="502" y="225" textAnchor="middle" className="text-sm font-bold fill-white pointer-events-none">+5</text>
              <text x="502" y="240" textAnchor="middle" className="text-xs fill-white pointer-events-none">MIN</text>
            </g>

            {/* HANDLES - Simplified authentic F1 curved shape */}
            {/* LEFT HANDLE */}
            <path
              d="M 140 85 C 80 85, 60 130, 60 180 L 60 220 C 60 270, 80 320, 140 330"
              fill="none"
              stroke="url(#carbonFiber)"
              strokeWidth="24"
              strokeLinecap="round"
            />
            <path
              d="M 140 85 C 80 85, 60 130, 60 180 L 60 220 C 60 270, 80 320, 140 330"
              fill="none"
              stroke="#222"
              strokeWidth="20"
              strokeLinecap="round"
              opacity="0.8"
            />
            {[150, 175, 200, 225, 250].map(y => (
              <line key={`l-${y}`} x1="55" y1={y} x2="70" y2={y} stroke="#444" strokeWidth="1" />
            ))}

            {/* RIGHT HANDLE */}
            <path
              d="M 460 85 C 520 85, 540 130, 540 180 L 540 220 C 540 270, 520 320, 460 330"
              fill="none"
              stroke="url(#carbonFiber)"
              strokeWidth="24"
              strokeLinecap="round"
            />
            <path
              d="M 460 85 C 520 85, 540 130, 540 180 L 540 220 C 540 270, 520 320, 460 330"
              fill="none"
              stroke="#222"
              strokeWidth="20"
              strokeLinecap="round"
              opacity="0.8"
            />
            {[150, 175, 200, 225, 250].map(y => (
              <line key={`r-${y}`} x1="530" y1={y} x2="545" y2={y} stroke="#444" strokeWidth="1" />
            ))}
          </svg>

          {/* Timer Display Overlay */}
          <div className="absolute top-[150px] left-[220px] w-[160px] h-[100px] flex flex-col items-center justify-center">
            {/* Mercedes/F1 Logo */}
            <div className="text-xs text-gray-500 mb-1 tracking-widest">
              ★ PRODUCTIVITY
            </div>

            {/* Main Timer */}
            <div
              className="text-4xl font-mono font-black tracking-wider text-center leading-none"
              style={{
                color: sessionType === 'race' ? selectedCompound.stripColor : '#34a853',
                textShadow: `0 0 15px ${sessionType === 'race' ? selectedCompound.stripColor : '#34a853'}80`,
                fontFamily: 'monospace',
                letterSpacing: '0.1em'
              }}
            >
              {formatTime(timeLeft)}
            </div>

            {/* Session Info */}
            <div className="text-xs text-gray-400 mt-1 tracking-wider">
              {sessionType === 'race' ? 'RACE SESSION' : 'PIT STOP'} • {Math.round(progress)}%
            </div>

            {/* Status Indicators */}
            <div className="flex gap-1.5 mt-2">
              <div className={`w-2 h-2 rounded-full ${isRunning ? 'bg-green-400 animate-pulse' : 'bg-gray-600'}`}></div>
              <div className={`w-2 h-2 rounded-full ${sessionType === 'race' ? 'bg-red-400' : 'bg-green-400'}`}></div>
              <div className={`w-2 h-2 rounded-full ${progress > 50 ? 'bg-yellow-400' : 'bg-gray-600'}`}></div>
            </div>
          </div>
        </div>
      </div>

      {/* Session Controls */}
      <div className="flex flex-col items-center space-y-6">
        <div className="flex gap-6">
          {!isRunning && !isStarting ? (
            <Button
              onClick={handleStart}
              size="lg"
              className="bg-red-600 hover:bg-red-700 text-white px-12 py-6 text-xl rounded-xl tracking-wider shadow-lg"
            >
              <Play className="w-8 h-8 mr-3" />
              LIGHTS OUT!
            </Button>
          ) : isStarting ? (
            <Button
              disabled
              size="lg"
              className="bg-gray-700 text-gray-400 px-12 py-6 text-xl rounded-xl tracking-wider shadow-lg opacity-80"
            >
              WAITING...
            </Button>
          ) : (
            <Button
              onClick={handlePause}
              size="lg"
              variant="outline"
              className="border-red-600 text-red-600 hover:bg-red-900/20 px-12 py-6 text-xl rounded-xl tracking-wider shadow-lg"
            >
              <Pause className="w-8 h-8 mr-3" />
              PAUSE
            </Button>
          )}

          <Button
            onClick={handleReset}
            size="lg"
            variant="outline"
            className="px-12 py-6 text-xl rounded-xl tracking-wider shadow-lg border-gray-400 text-gray-300 hover:bg-gray-800/20"
          >
            <RotateCcw className="w-8 h-8 mr-3" />
            RESET
          </Button>

          {isAlarmPlaying && (
            <Button
              onClick={handleStopAlarm}
              size="lg"
              className="bg-yellow-500 hover:bg-yellow-600 text-black font-black px-12 py-6 text-xl rounded-xl tracking-wider shadow-[0_0_25px_rgba(234,179,8,0.5)] animate-bounce"
            >
              STOP ALARM
            </Button>
          )}
        </div>

        {/* Quick Session Switch */}
        <div className="flex gap-4">
          <Button
            onClick={handleSwitchToRace}
            variant={sessionType === 'race' ? 'default' : 'outline'}
            size="lg"
            className="tracking-wider px-8 py-4 text-lg"
          >
            <Flag className="w-6 h-6 mr-2" />
            RACE
          </Button>
          <Button
            onClick={handleSwitchToPitStop}
            variant={sessionType === 'pitStop' ? 'default' : 'outline'}
            size="lg"
            className="tracking-wider px-8 py-4 text-lg"
          >
            <Coffee className="w-6 h-6 mr-2" />
            PIT STOP
          </Button>
        </div>
      </div>

      {/* Race Information */}
      <div className="grid grid-cols-3 gap-4 text-center">
        <div className="bg-black/5 dark:bg-white/5 rounded-lg p-4">
          <div className="text-lg font-bold text-red-600">{currentLap}</div>
          <div className="text-xs text-muted-foreground tracking-wider">CURRENT LAP</div>
        </div>
        <div className="bg-black/5 dark:bg-white/5 rounded-lg p-4">
          <div className="text-lg font-bold">{selectedCompound.duration}min</div>
          <div className="text-xs text-muted-foreground tracking-wider">RACE DISTANCE</div>
        </div>
        <div className="bg-black/5 dark:bg-white/5 rounded-lg p-4">
          <div className="text-lg font-bold text-green-600">1min</div>
          <div className="text-xs text-muted-foreground tracking-wider">PIT WINDOW</div>
        </div>
      </div>
    </div>
  );
}