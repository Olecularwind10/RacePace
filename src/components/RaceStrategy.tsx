import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Textarea } from './ui/textarea';
import { Plus, Target, CheckCircle, Circle, Trash2, Flag } from 'lucide-react';

export interface Task {
  id: string;
  title: string;
  priority: 'low' | 'medium' | 'high';

  completed: boolean;
  lapsRequired: number;
  lapsCompleted: number;
  createdAt: Date;
}

interface RaceStrategyProps {
  tasks: Task[];
  currentTask: string | null;
  onTasksChange: (tasks: Task[]) => void;
  onCurrentTaskChange: (taskId: string | null) => void;
}

export function RaceStrategy({ tasks, currentTask, onTasksChange, onCurrentTaskChange }: RaceStrategyProps) {
  const [isAddingTask, setIsAddingTask] = useState(false);
  const [newTask, setNewTask] = useState({
    title: '',
    priority: 'medium' as Task['priority'],

    lapsRequired: 4
  });

  const handleAddTask = () => {
    if (!newTask.title.trim()) return;

    const task: Task = {
      id: crypto.randomUUID(),
      title: newTask.title.trim(),
      priority: newTask.priority,

      completed: false,
      lapsRequired: newTask.lapsRequired,
      lapsCompleted: 0,
      createdAt: new Date()
    };

    onTasksChange([...tasks, task]);
    setNewTask({ title: '', priority: 'medium', lapsRequired: 4 });
    setIsAddingTask(false);

  };

  const handleDeleteTask = (taskId: string) => {
    onTasksChange(tasks.filter(t => t.id !== taskId));
    if (currentTask === taskId) {
      onCurrentTaskChange(null);
    }
  };

  const handleCompleteTask = (taskId: string) => {
    onTasksChange(tasks.map(t =>
      t.id === taskId
        ? { ...t, completed: !t.completed, lapsCompleted: t.completed ? 0 : t.lapsRequired }
        : t
    ));
  };

  const handleUpdateLaps = (taskId: string, increment: boolean) => {
    onTasksChange(tasks.map(t => {
      if (t.id === taskId) {
        const newLapsCompleted = increment
          ? Math.min(t.lapsCompleted + 1, t.lapsRequired)
          : Math.max(t.lapsCompleted - 1, 0);

        return {
          ...t,
          lapsCompleted: newLapsCompleted,
          completed: newLapsCompleted === t.lapsRequired
        };
      }
      return t;
    }));
  };

  const getPriorityColor = (priority: Task['priority']) => {
    switch (priority) {
      case 'high': return 'bg-red-600 text-white';
      case 'medium': return 'bg-yellow-600 text-white';
      case 'low': return 'bg-green-600 text-white';
    }
  };

  const getPriorityLabel = (priority: Task['priority']) => {
    switch (priority) {
      case 'high': return 'POLE POSITION';
      case 'medium': return 'PODIUM TARGET';
      case 'low': return 'POINTS FINISH';
    }
  };

  const activeTasks = tasks.filter(t => !t.completed);
  const completedTasks = tasks.filter(t => t.completed);

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-xl font-bold tracking-wider mb-2">RACE STRATEGY</h2>
        <p className="text-sm text-muted-foreground">Plan your championship campaign</p>
      </div>

      {/* Add New Task */}
      <Card>
        <CardHeader className="bg-gradient-to-r from-red-600 to-red-700 text-white rounded-t-lg">
          <CardTitle className="text-center tracking-wider flex items-center justify-center gap-2">
            <Target className="w-5 h-5" />
            NEW RACE OBJECTIVE
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4">
          {!isAddingTask ? (
            <Button
              onClick={() => setIsAddingTask(true)}
              size="lg"
              className="w-full bg-red-600 hover:bg-red-700 text-white tracking-wider py-4 text-lg"
            >
              <Plus className="w-6 h-6 mr-3" />
              ADD RACE OBJECTIVE
            </Button>
          ) : (
            <div className="space-y-4">
              <Input
                placeholder="Race objective title..."
                value={newTask.title}
                onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                className="border-2 focus:border-red-500"
              />

              <div className="grid grid-cols-2 gap-4">

                <div>
                  <label className="text-sm font-medium tracking-wider">PRIORITY LEVEL</label>
                  <select
                    value={newTask.priority}
                    onChange={(e) => setNewTask({ ...newTask, priority: e.target.value as Task['priority'] })}
                    className="w-full mt-1 p-2 border-2 rounded-md focus:border-red-500"
                  >
                    <option value="high">POLE POSITION</option>
                    <option value="medium">PODIUM TARGET</option>
                    <option value="low">POINTS FINISH</option>
                  </select>
                </div>

                <div>
                  <label className="text-sm font-medium tracking-wider">LAPS REQUIRED</label>
                  <Input
                    type="number"
                    min="1"
                    max="20"
                    value={newTask.lapsRequired}
                    onChange={(e) => setNewTask({ ...newTask, lapsRequired: parseInt(e.target.value) || 1 })}
                    className="border-2 focus:border-red-500"
                  />
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={handleAddTask}
                  size="lg"
                  className="bg-green-600 hover:bg-green-700 text-white tracking-wider px-8 py-3"
                >
                  <CheckCircle className="w-5 h-5 mr-2" />
                  START RACE
                </Button>
                <Button
                  onClick={() => setIsAddingTask(false)}
                  variant="outline"
                  size="lg"
                  className="tracking-wider px-8 py-3 border-gray-400 text-gray-300 hover:bg-gray-800/20"
                >
                  CANCEL
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Active Race Objectives */}
      {activeTasks.length > 0 && (
        <Card>
          <CardHeader className="bg-black text-white rounded-t-lg">
            <CardTitle className="text-center tracking-wider">ACTIVE RACE OBJECTIVES</CardTitle>
          </CardHeader>
          <CardContent className="p-4 space-y-4">
            {activeTasks.map((task) => (
              <div
                key={task.id}
                className={`p-4 rounded-lg border-2 transition-all ${currentTask === task.id
                    ? 'border-red-500 bg-red-50 dark:bg-red-950/20'
                    : 'border-gray-200 dark:border-gray-700'
                  }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-bold tracking-wide">{task.title}</h3>
                      <Badge className={getPriorityColor(task.priority)}>
                        {getPriorityLabel(task.priority)}
                      </Badge>
                    </div>
                  </div>


                  <div className="flex gap-3">
                    <Button
                      onClick={() => onCurrentTaskChange(currentTask === task.id ? null : task.id)}
                      size="lg"
                      variant={currentTask === task.id ? 'default' : 'outline'}
                      className="tracking-wider px-6 py-2"
                    >
                      <Flag className="w-5 h-5 mr-2" />
                      {currentTask === task.id ? 'RACING' : 'RACE'}
                    </Button>
                    <Button
                      onClick={() => handleDeleteTask(task.id)}
                      size="lg"
                      variant="outline"
                      className="text-red-600 border-red-600 hover:bg-red-900/20 px-4 py-2"
                    >
                      <Trash2 className="w-5 h-5" />
                    </Button>
                  </div>
                </div>

                {/* Lap Progress */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="tracking-wider">LAP PROGRESS</span>
                    <span className="font-mono">{task.lapsCompleted}/{task.lapsRequired}</span>
                  </div>

                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-red-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${(task.lapsCompleted / task.lapsRequired) * 100}%` }}
                    />
                  </div>

                  <div className="flex gap-3 justify-center">
                    <Button
                      onClick={() => handleUpdateLaps(task.id, false)}
                      size="lg"
                      variant="outline"
                      disabled={task.lapsCompleted === 0}
                      className="text-sm px-4 py-2 border-gray-400 text-gray-300 hover:bg-gray-800/20"
                    >
                      -1 LAP
                    </Button>
                    <Button
                      onClick={() => handleCompleteTask(task.id)}
                      size="lg"
                      className="bg-green-600 hover:bg-green-700 text-white text-sm px-6 py-2"
                    >
                      <CheckCircle className="w-4 h-4 mr-2" />
                      FINISH
                    </Button>
                    <Button
                      onClick={() => handleUpdateLaps(task.id, true)}
                      size="lg"
                      variant="outline"
                      disabled={task.lapsCompleted === task.lapsRequired}
                      className="text-sm px-4 py-2 border-gray-400 text-gray-300 hover:bg-gray-800/20"
                    >
                      +1 LAP
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Completed Objectives */}
      {completedTasks.length > 0 && (
        <Card>
          <CardHeader className="bg-gradient-to-r from-green-600 to-green-700 text-white rounded-t-lg">
            <CardTitle className="text-center tracking-wider">🏆 CHAMPIONSHIP VICTORIES</CardTitle>
          </CardHeader>
          <CardContent className="p-4 space-y-3">
            {completedTasks.map((task) => (
              <div
                key={task.id}
                className="p-3 rounded-lg bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span className="font-medium">{task.title}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className="bg-green-600 text-white">VICTORY</Badge>
                    <Button
                      onClick={() => handleDeleteTask(task.id)}
                      size="lg"
                      variant="ghost"
                      className="text-red-600 hover:bg-red-900/20 px-4 py-2"
                    >
                      <Trash2 className="w-5 h-5" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {tasks.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">
          <Target className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p className="tracking-wider">NO RACE OBJECTIVES SET</p>
          <p className="text-sm">Add your first objective to start racing!</p>
        </div>
      )}
    </div>
  );
}