import React, { useState, useRef, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Zap, RotateCcw, Trophy } from 'lucide-react';

type GameState = 'idle' | 'ready' | 'waiting' | 'lights-on' | 'go' | 'result' | 'too-early';

export function ReactionTest() {
  const [gameState, setGameState] = useState<GameState>('idle');
  const [currentLights, setCurrentLights] = useState(0);
  const [reactionTime, setReactionTime] = useState<number | null>(null);
  const [bestTime, setBestTime] = useState<number | null>(() => {
    const saved = localStorage.getItem('f1-best-reaction-time');
    return saved ? parseFloat(saved) : null;
  });
  const [attempts, setAttempts] = useState(0);

  const startTimeRef = useRef<number | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const lightsIntervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      if (lightsIntervalRef.current) clearInterval(lightsIntervalRef.current);
    };
  }, []);

  const clearAllTimers = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    if (lightsIntervalRef.current) clearInterval(lightsIntervalRef.current);
    timeoutRef.current = null;
    lightsIntervalRef.current = null;
  };

  const startTest = () => {
    clearAllTimers();
    setGameState('ready');
    setCurrentLights(0);
    setReactionTime(null);

    // Wait a moment before starting the light sequence
    setTimeout(() => {
      setGameState('lights-on');
      let lightCount = 0;

      // Turn on lights one by one (each light set every 500ms)
      lightsIntervalRef.current = setInterval(() => {
        lightCount++;
        setCurrentLights(lightCount);

        if (lightCount === 5) {
          if (lightsIntervalRef.current) clearInterval(lightsIntervalRef.current);

          // Random delay between 2-5 seconds after all lights are on
          const randomDelay = Math.random() * 3000 + 2000;

          timeoutRef.current = setTimeout(() => {
            // LIGHTS OUT!
            setGameState('go');
            setCurrentLights(0);
            startTimeRef.current = performance.now();
          }, randomDelay);
        }
      }, 500);
    }, 500);
  };

  const handleClick = () => {
    if (gameState === 'idle' || gameState === 'result' || gameState === 'too-early') {
      // Start new test
      startTest();
    } else if (gameState === 'ready' || gameState === 'waiting' || gameState === 'lights-on') {
      // Clicked too early!
      clearAllTimers();
      setGameState('too-early');
      setCurrentLights(0);
      setAttempts(attempts + 1);
    } else if (gameState === 'go') {
      // Clicked at the right time!
      if (startTimeRef.current) {
        const time = performance.now() - startTimeRef.current;
        setReactionTime(time);
        setGameState('result');
        setAttempts(attempts + 1);

        // Update best time
        if (bestTime === null || time < bestTime) {
          setBestTime(time);
          localStorage.setItem('f1-best-reaction-time', time.toString());
        }
      }
    }
  };

  const reset = () => {
    clearAllTimers();
    setGameState('idle');
    setCurrentLights(0);
    setReactionTime(null);
  };

  const getInstructions = () => {
    switch (gameState) {
      case 'idle':
        return 'CLICK TO START THE RACE';
      case 'ready':
        return 'PREPARE FOR LAUNCH...';
      case 'lights-on':
        return 'WAIT FOR LIGHTS OUT...';
      case 'go':
        return 'GO! GO! GO!';
      case 'result':
        return reactionTime !== null
          ? `REACTION TIME: ${(reactionTime / 1000).toFixed(3)}s`
          : 'ERROR';
      case 'too-early':
        return 'FALSE START! 🚫';
      default:
        return '';
    }
  };

  const getSubtext = () => {
    switch (gameState) {
      case 'idle':
        return 'Test your F1 start reflexes';
      case 'ready':
      case 'lights-on':
        return "Don't click until lights out!";
      case 'go':
        return 'CLICK NOW!';
      case 'result':
        if (reactionTime !== null && bestTime !== null && reactionTime === bestTime) {
          return '🏆 NEW PERSONAL BEST!';
        }
        return 'Click to try again';
      case 'too-early':
        return 'Jumped the start! Wait for all lights to go out';
      default:
        return '';
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <div className="flex items-center justify-center space-x-3 mb-4">
          <Zap className="w-8 h-8 text-red-600" />
          <h3 className="text-2xl font-black tracking-widest text-white">
            F1 START REACTION TEST
          </h3>
          <Zap className="w-8 h-8 text-red-600" />
        </div>
        <p className="text-sm text-gray-400 tracking-wide">
          When the lights go out, click as fast as you can!
        </p>
      </div>

      {/* Stats Bar */}
      <div className="flex justify-center gap-8 text-center">
        <div>
          <div className="text-2xl font-bold text-yellow-500">
            {bestTime !== null ? `${(bestTime / 1000).toFixed(3)}s` : '—'}
          </div>
          <div className="text-xs text-gray-400 tracking-wider">BEST TIME</div>
        </div>
        <div>
          <div className="text-2xl font-bold text-white">
            {attempts}
          </div>
          <div className="text-xs text-gray-400 tracking-wider">ATTEMPTS</div>
        </div>
      </div>

      {/* F1 Start Lights Display */}
      <Card className="bg-black/80 border-2 border-gray-700">
        <CardContent className="p-12">
          <div className="flex justify-center items-center gap-6 mb-8">
            {[1, 2, 3, 4, 5].map((num) => (
              <div
                key={num}
                className="flex flex-col gap-2"
              >
                {/* Each light set has 2 vertical lights */}
                <div
                  className={`w-12 h-12 rounded-full transition-all duration-200 ${currentLights >= num && gameState === 'lights-on'
                      ? 'bg-red-600 shadow-[0_0_40px_rgba(220,38,38,0.9)]'
                      : 'bg-gray-800 border-2 border-gray-700'
                    }`}
                />
                <div
                  className={`w-12 h-12 rounded-full transition-all duration-200 ${currentLights >= num && gameState === 'lights-on'
                      ? 'bg-red-600 shadow-[0_0_40px_rgba(220,38,38,0.9)]'
                      : 'bg-gray-800 border-2 border-gray-700'
                    }`}
                />
              </div>
            ))}
          </div>

          {/* Click Zone */}
          <div
            onClick={handleClick}
            className={`min-h-48 flex flex-col items-center justify-center cursor-pointer rounded-xl transition-all duration-300 ${gameState === 'go'
                ? 'bg-green-600/20 border-4 border-green-500 animate-pulse'
                : gameState === 'too-early'
                  ? 'bg-red-600/20 border-4 border-red-500'
                  : gameState === 'lights-on'
                    ? 'bg-red-600/10 border-4 border-red-800'
                    : 'bg-gray-800/50 border-4 border-gray-700 hover:border-gray-600'
              }`}
          >
            <div className="text-center space-y-4">
              <div
                className={`text-3xl font-black tracking-wider ${gameState === 'go'
                    ? 'text-green-400'
                    : gameState === 'too-early'
                      ? 'text-red-400'
                      : gameState === 'result'
                        ? 'text-yellow-400'
                        : 'text-white'
                  }`}
              >
                {getInstructions()}
              </div>
              <div
                className={`text-sm tracking-wide ${gameState === 'result' && reactionTime !== null && bestTime !== null && reactionTime === bestTime
                    ? 'text-yellow-400 font-bold'
                    : 'text-gray-400'
                  }`}
              >
                {getSubtext()}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Reset Button */}
      {(gameState === 'result' || gameState === 'too-early') && (
        <div className="flex justify-center gap-4">
          <Button
            onClick={startTest}
            className="bg-red-600 hover:bg-red-700 text-white font-bold tracking-wider px-8"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            TRY AGAIN
          </Button>
        </div>
      )}

      {/* Tips */}
      <Card className="bg-gray-800/50 border-gray-700">
        <CardContent className="p-4">
          <div className="text-xs text-gray-400 space-y-2">
            <p className="font-bold text-gray-300 tracking-wider">📋 HOW IT WORKS:</p>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li>Five sets of lights will illuminate one by one</li>
              <li>After a random delay, all lights will go out</li>
              <li>Click as soon as the lights go out to measure your reaction time</li>
              <li>Clicking before lights out = False start!</li>
              <li>Pro drivers typically react in 0.200s - 0.300s</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}