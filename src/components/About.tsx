import React from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Info, Flag, Timer, Target, BarChart3, Settings, CheckCircle, Zap } from 'lucide-react';

export function About() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="border-red-600/50 text-red-400 hover:bg-red-900/20 hover:text-red-300 tracking-wider"
        >
          <Info className="w-4 h-4 mr-2" />
          ABOUT
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto overflow-x-hidden bg-gradient-to-br from-black via-gray-900 to-gray-800 border-red-600/30">
        <DialogHeader>
          <DialogTitle className="text-center">
            <div className="flex items-center justify-center space-x-4 mb-4">
              <div className="w-8 h-1 bg-red-500 rounded-full animate-pulse" />
              <Flag className="w-8 h-8 text-red-500" />
              <span className="text-3xl font-black tracking-[0.2em] text-white">RACEPACE</span>
              <Flag className="w-8 h-8 text-red-500 scale-x-[-1]" />
              <div className="w-8 h-1 bg-red-500 rounded-full animate-pulse" />
            </div>
            <p className="text-red-400 text-lg tracking-wide font-normal">
              CHAMPIONSHIP-LEVEL FOCUS • FORMULA 1 PRECISION
            </p>
          </DialogTitle>
          <DialogDescription className="text-center text-gray-400 mt-4">
            Complete guide to mastering the RacePace system - your comprehensive handbook for championship-level focus and performance.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 text-white">
          {/* What is F1 Productivity */}
          <Card className="bg-gray-900/60 border-red-600/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-red-400">
                <Flag className="w-6 h-6" />
                WHAT IS RACEPACE?
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-300 leading-relaxed">
                RacePace transforms your work sessions into high-octane Formula 1 racing experiences.
                Using the proven Pomodoro Technique with authentic F1 terminology and aesthetics, you'll
                <strong className="text-red-400"> race through tasks</strong> with championship precision.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <div className="bg-black/40 p-4 rounded-lg border border-red-600/20">
                  <h4 className="text-red-400 font-bold mb-2">🏁 RACE SESSIONS</h4>
                  <p className="text-sm text-gray-400">Focused work periods (15min - 2hrs) using F1 tire compounds</p>
                </div>
                <div className="bg-black/40 p-4 rounded-lg border border-green-600/20">
                  <h4 className="text-green-400 font-bold mb-2">⚡ PIT STOPS</h4>
                  <p className="text-sm text-gray-400">Strategic 5-minute breaks to recharge and refocus</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* How to Use */}
          <Card className="bg-gray-900/60 border-red-600/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-red-400">
                <CheckCircle className="w-6 h-6" />
                STEP-BY-STEP RACE GUIDE
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">

                {/* Step 1 */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <Badge className="bg-red-600 text-white px-3 py-1 text-lg font-bold">1</Badge>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Settings className="w-5 h-5 text-red-400" />
                      <h4 className="font-bold text-white">CHOOSE YOUR TIRE COMPOUND</h4>
                    </div>
                    <p className="text-gray-400 mb-3">Navigate to the <strong>SETUP</strong> tab and select your racing compound:</p>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 text-xs">
                      <div className="bg-red-600 p-2 rounded text-white text-center">
                        <strong>SOFT</strong><br />15 min
                      </div>
                      <div className="bg-yellow-500 p-2 rounded text-black text-center">
                        <strong>MEDIUM</strong><br />30 min
                      </div>
                      <div className="bg-white p-2 rounded text-black text-center">
                        <strong>HARD</strong><br />60 min
                      </div>
                      <div className="bg-green-600 p-2 rounded text-white text-center">
                        <strong>INTER</strong><br />90 min
                      </div>
                      <div className="bg-blue-600 p-2 rounded text-white text-center">
                        <strong>WETS</strong><br />120 min
                      </div>
                    </div>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <Badge className="bg-red-600 text-white px-3 py-1 text-lg font-bold">2</Badge>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Target className="w-5 h-5 text-red-400" />
                      <h4 className="font-bold text-white">PLAN YOUR RACE STRATEGY</h4>
                    </div>
                    <p className="text-gray-400">Go to <strong>STRATEGY</strong> tab to create and manage your racing objectives:</p>
                    <ul className="list-disc list-inside text-gray-400 mt-2 space-y-1">
                      <li>Add tasks with required lap counts</li>
                      <li>Set current active objective</li>
                      <li>Track progress through each stint</li>
                    </ul>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <Badge className="bg-red-600 text-white px-3 py-1 text-lg font-bold">3</Badge>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Flag className="w-5 h-5 text-red-400" />
                      <h4 className="font-bold text-white">START YOUR RACE SESSION</h4>
                    </div>
                    <p className="text-gray-400">Head to <strong>RACE CONTROL</strong> and hit the big red button:</p>
                    <div className="bg-black/40 p-3 rounded-lg mt-2 border border-red-600/20">
                      <p className="text-red-400 font-bold text-center">🚦 LIGHTS OUT AND AWAY WE GO! 🚦</p>
                    </div>
                  </div>
                </div>

                {/* Step 4 */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <Badge className="bg-red-600 text-white px-3 py-1 text-lg font-bold">4</Badge>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Timer className="w-5 h-5 text-red-400" />
                      <h4 className="font-bold text-white">FINE-TUNE YOUR SESSION</h4>
                    </div>
                    <p className="text-gray-400">Adjust session duration before starting:</p>
                    <div className="bg-black/40 p-3 rounded-lg mt-2 border border-yellow-600/20">
                      <div className="flex items-center justify-between">
                        <div className="text-center">
                          <div className="w-8 h-6 bg-red-600 rounded mb-1 mx-auto"></div>
                          <span className="text-xs text-white font-bold">-5 MIN</span>
                        </div>
                        <span className="text-yellow-400 font-bold">PADDLE SHIFTERS</span>
                        <div className="text-center">
                          <div className="w-8 h-6 bg-green-600 rounded mb-1 mx-auto"></div>
                          <span className="text-xs text-white font-bold">+5 MIN</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-gray-400 text-sm mt-2">Use the red (-) and green (+) paddle shifters on the steering wheel to subtract or add 5 minutes to your session time. Only works when timer is stopped.</p>
                  </div>
                </div>

                {/* Step 5 */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <Badge className="bg-red-600 text-white px-3 py-1 text-lg font-bold">5</Badge>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Timer className="w-5 h-5 text-red-400" />
                      <h4 className="font-bold text-white">FOCUS LIKE A CHAMPION</h4>
                    </div>
                    <p className="text-gray-400">During your race session:</p>
                    <ul className="list-disc list-inside text-gray-400 mt-2 space-y-1">
                      <li>Work with laser focus on your current objective</li>
                      <li>Watch the F1 steering wheel display for progress</li>
                      <li>Red LEDs light up first, then green LEDs</li>
                      <li>Session automatically switches to pit stop when complete</li>
                    </ul>
                  </div>
                </div>

                {/* Step 6 */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <Badge className="bg-yellow-500 text-black px-3 py-1 text-lg font-bold">6</Badge>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Zap className="w-5 h-5 text-yellow-500" />
                      <h4 className="font-bold text-white uppercase">THE REACTION TEST</h4>
                    </div>
                    <p className="text-gray-400">Refine your reflexes under pressure:</p>
                    <ul className="list-disc list-inside text-gray-400 mt-2 space-y-1">
                      <li>Navigate to the <strong>REACTION</strong> tab</li>
                      <li>Wait for the five red lights to light up one by one</li>
                      <li>The moment they go out, click as fast as you can</li>
                      <li>Analyze your reaction time to improve your focus starts</li>
                    </ul>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* F1 Terminology */}
          <Card className="bg-gray-900/60 border-red-600/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-red-400">
                <Flag className="w-6 h-6" />
                F1 TERMINOLOGY GUIDE
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div className="bg-black/40 p-3 rounded border border-red-600/20">
                    <strong className="text-red-400">RACE SESSION</strong>
                    <p className="text-sm text-gray-400">Focused work period (Pomodoro)</p>
                  </div>
                  <div className="bg-black/40 p-3 rounded border border-green-600/20">
                    <strong className="text-green-400">PIT STOP</strong>
                    <p className="text-sm text-gray-400">Break period (5 minutes)</p>
                  </div>
                  <div className="bg-black/40 p-3 rounded border border-yellow-600/20">
                    <strong className="text-yellow-400">LAP</strong>
                    <p className="text-sm text-gray-400">Completed work session</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="bg-black/40 p-3 rounded border border-blue-600/20">
                    <strong className="text-blue-400">TIRE COMPOUND</strong>
                    <p className="text-sm text-gray-400">Session duration type</p>
                  </div>
                  <div className="bg-black/40 p-3 rounded border border-yellow-600/20">
                    <strong className="text-red-400">RACE CONTROL</strong>
                    <p className="text-sm text-gray-400">Manage your sessions</p>
                  </div>
                  <div className="bg-black/40 p-3 rounded border border-purple-600/20">
                    <strong className="text-blue-400">STRATEGY</strong>
                    <p className="text-sm text-gray-400">Plan your tasks</p>
                  </div>
                  <div className="bg-black/40 p-3 rounded border border-orange-600/20">
                    <strong className="text-yellow-400">REACTION</strong>
                    <p className="text-sm text-gray-400">Test your reflexes</p>
                  </div>
                  <div className="bg-black/40 p-3 rounded border border-green-600/20">
                    <strong className="text-green-400">SETUP</strong>
                    <p className="text-sm text-gray-400">Configure tires</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Footer Quote */}
          <div className="text-center p-6 bg-gradient-to-r from-red-900/20 to-black/60 rounded-xl border border-red-600/30">
            <p className="text-lg font-bold text-red-400 mb-2 tracking-wide">
              "TO ACHIEVE ANYTHING IN THIS GAME, YOU MUST BE PREPARED TO DABBLE IN THE BOUNDARY OF DISASTER."
            </p>
            <p className="text-sm text-gray-400 tracking-widest">
              - STIRLING MOSS
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}