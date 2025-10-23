import { useState } from "react";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

type Todo = {
  id: number;
  task: string;
  time: string;
  status: string;
};

type EditTodoProps = {
  todo: Todo;
  onSave: (updated: Todo) => void;
};

export function EditTodo({ todo, onSave }: EditTodoProps) {
  const [task, setTask] = useState(todo.task);
  const [time, setTime] = useState(todo.time);
  const [status, setStatus] = useState(todo.status);

  const handleSave = () => {
    if (!task.trim()) return;
    onSave({ ...todo, task, time, status });
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button> Edit </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Edit Task</AlertDialogTitle>
        </AlertDialogHeader>

        <div className="flex flex-col gap-4 py-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor={`task-${todo.id}`}>Task Name</Label>
            <Input id={`task-${todo.id}`} value={task} onChange={(e) => setTask(e.target.value)} />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor={`time-${todo.id}`}>Deadline</Label>
            <Input id={`time-${todo.id}`} type="time" value={time} onChange={(e) => setTime(e.target.value)} />
          </div>

          <div className="flex flex-col gap-2">
            <Label>Status</Label>
            <Select value={status} onValueChange={(v) => setStatus(v)}>
              <SelectTrigger>
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="to do">To do</SelectItem>
                <SelectItem value="in progress">In progress</SelectItem>
                <SelectItem value="done">Done</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={handleSave}>Save</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
