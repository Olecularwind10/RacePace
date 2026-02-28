import React, { useState, useEffect, useRef } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Play, Pause, RotateCcw, Settings } from 'lucide-react';

interface TimerProps {
  workDuration: number;
  shortBreakDuration: number;
  longBreakDuration: number;
  onSessionComplete: () => void;
}

type SessionType = 'work' | 'shortBreak' | 'longBreak';

export function Timer({ workDuration, shortBreakDuration, longBreakDuration, onSessionComplete }: TimerProps) {
  const [timeLeft, setTimeLeft] = useState(workDuration * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [sessionType, setSessionType] = useState<SessionType>('work');
  const [sessionsCompleted, setSessionsCompleted] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const getDuration = (type: SessionType) => {
    switch (type) {
      case 'work': return workDuration * 60;
      case 'shortBreak': return shortBreakDuration * 60;
      case 'longBreak': return longBreakDuration * 60;
    }
  };

  const getCurrentDuration = () => getDuration(sessionType);
  const progress = ((getCurrentDuration() - timeLeft) / getCurrentDuration()) * 100;

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            setIsRunning(false);
            onSessionComplete();
            
            // Auto-switch to next session
            if (sessionType === 'work') {
              const newSessionsCompleted = sessionsCompleted + 1;
              setSessionsCompleted(newSessionsCompleted);
              
              if (newSessionsCompleted % 4 === 0) {
                setSessionType('longBreak');
                return longBreakDuration * 60;
              } else {
                setSessionType('shortBreak');
                return shortBreakDuration * 60;
              }
            } else {
              setSessionType('work');
              return workDuration * 60;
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
  }, [isRunning, timeLeft, sessionType, workDuration, shortBreakDuration, longBreakDuration, sessionsCompleted, onSessionComplete]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStart = () => setIsRunning(true);
  const handlePause = () => setIsRunning(false);
  
  const handleReset = () => {
    setIsRunning(false);
    setTimeLeft(getCurrentDuration());
  };

  const getSessionColor = () => {
    switch (sessionType) {
      case 'work': return 'bg-red-600';
      case 'shortBreak': return 'bg-green-600';
      case 'longBreak': return 'bg-blue-600';
    }
  };

  const getSessionLabel = () => {
    switch (sessionType) {
      case 'work': return 'FOCUS';
      case 'shortBreak': return 'SHORT BREAK';
      case 'longBreak': return 'LONG BREAK';
    }
  };

  const circumference = 2 * Math.PI * 120;
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="flex flex-col items-center space-y-8">
      {/* Session Type Badge */}
      <Badge variant="secondary" className={`${getSessionColor()} text-white px-6 py-2 tracking-widest`}>
        {getSessionLabel()}
      </Badge>

      {/* Circular Timer Display */}
      <div className="relative">
        <svg width="280" height="280" className="transform -rotate-90">
          {/* Background circle */}
          <circle
            cx="140"
            cy="140"
            r="120"
            stroke="currentColor"
            strokeWidth="8"
            fill="none"
            className="text-gray-200 dark:text-gray-700"
          />
          {/* Progress circle */}
          <circle
            cx="140"
            cy="140"
            r="120"
            stroke="currentColor"
            strokeWidth="8"
            fill="none"
            strokeLinecap="round"
            className={sessionType === 'work' ? 'text-red-600' : sessionType === 'shortBreak' ? 'text-green-600' : 'text-blue-600'}
            style={{
              strokeDasharray,
              strokeDashoffset,
              transition: 'stroke-dashoffset 1s ease-in-out'
            }}
          />
        </svg>
        
        {/* Timer Display */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="text-5xl font-mono font-bold tracking-wider">
            {formatTime(timeLeft)}
          </div>
          <div className="text-sm text-muted-foreground mt-2 tracking-widest">
            SESSION {sessionsCompleted + 1}
          </div>
        </div>
      </div>

      {/* Control Buttons */}
      <div className="flex space-x-4">
        {!isRunning ? (
          <Button
            onClick={handleStart}
            size="lg"
            className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg"
          >
            <Play className="w-5 h-5 mr-2" />
            START
          </Button>
        ) : (
          <Button
            onClick={handlePause}
            size="lg"
            variant="outline"
            className="border-red-600 text-red-600 hover:bg-red-50 px-8 py-4 rounded-lg"
          >
            <Pause className="w-5 h-5 mr-2" />
            PAUSE
          </Button>
        )}
        
        <Button
          onClick={handleReset}
          size="lg"
          variant="outline"
          className="px-8 py-4 rounded-lg"
        >
          <RotateCcw className="w-5 h-5 mr-2" />
          RESET
        </Button>
      </div>

      {/* Session Progress */}
      <div className="flex space-x-2">
        {Array.from({ length: 4 }, (_, i) => (
          <div
            key={i}
            className={`w-4 h-4 rounded-full border-2 ${
              i < sessionsCompleted % 4
                ? 'bg-red-600 border-red-600'
                : 'border-gray-300 dark:border-gray-600'
            }`}
          />
        ))}
      </div>
    </div>
  );
}