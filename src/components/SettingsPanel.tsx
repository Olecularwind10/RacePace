import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Separator } from './ui/separator';

interface SettingsPanelProps {
  workDuration: number;
  shortBreakDuration: number;
  longBreakDuration: number;
  onWorkDurationChange: (duration: number) => void;
  onShortBreakDurationChange: (duration: number) => void;
  onLongBreakDurationChange: (duration: number) => void;
  onClose: () => void;
}

export function SettingsPanel({
  workDuration,
  shortBreakDuration,
  longBreakDuration,
  onWorkDurationChange,
  onShortBreakDurationChange,
  onLongBreakDurationChange,
  onClose
}: SettingsPanelProps) {
  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader className="bg-red-600 text-white rounded-t-lg">
        <CardTitle className="text-center tracking-widest">RACE SETTINGS</CardTitle>
      </CardHeader>
      <CardContent className="p-6 space-y-6">
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="work-duration" className="tracking-wider">
              FOCUS SESSION (minutes)
            </Label>
            <Input
              id="work-duration"
              type="number"
              min="1"
              max="60"
              value={workDuration}
              onChange={(e) => onWorkDurationChange(parseInt(e.target.value) || 25)}
              className="bg-gray-50 dark:bg-gray-800 border-2 focus:border-red-500"
            />
          </div>

          <Separator />

          <div className="space-y-2">
            <Label htmlFor="short-break-duration" className="tracking-wider">
              PIT STOP - SHORT (minutes)
            </Label>
            <Input
              id="short-break-duration"
              type="number"
              min="1"
              max="30"
              value={shortBreakDuration}
              onChange={(e) => onShortBreakDurationChange(parseInt(e.target.value) || 5)}
              className="bg-gray-50 dark:bg-gray-800 border-2 focus:border-green-500"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="long-break-duration" className="tracking-wider">
              PIT STOP - LONG (minutes)
            </Label>
            <Input
              id="long-break-duration"
              type="number"
              min="1"
              max="60"
              value={longBreakDuration}
              onChange={(e) => onLongBreakDurationChange(parseInt(e.target.value) || 15)}
              className="bg-gray-50 dark:bg-gray-800 border-2 focus:border-blue-500"
            />
          </div>
        </div>

        <Separator />

        <div className="flex justify-center">
          <Button
            onClick={onClose}
            size="lg"
            className="bg-red-600 hover:bg-red-700 text-white px-12 py-4 text-lg tracking-widest"
          >
            SAVE & CLOSE
          </Button>
        </div>

        <div className="text-xs text-muted-foreground text-center space-y-1">
          <p>• Complete 4 focus sessions for a long pit stop</p>
          <p>• Stay focused and dominate your productivity race!</p>
        </div>
      </CardContent>
    </Card>
  );
}