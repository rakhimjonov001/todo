import  { useState } from "react"
import { Trash } from "lucide-react"
import "./App.css"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "./components/ui/button"
import { ThemeProvider } from "./components/ui/theme-provider"
import { ModeToggle } from "./components/ui/mode-toggle"
import { EditTodo } from "./components/ui/editTodo"

type Todo = {
  id: number
  task: string
  time: string
  status: string
}

function App() {
  const [tasks, setTasks] = useState<Array<Todo>>([
    { id: 1, task: "Go to the GYM", time: "11:00", status: "to do" },
    { id: 2, task: "Read a book", time: "13:30", status: "in progress" },
    { id: 3, task: "Finish project", time: "15:00", status: "to do" },
    { id: 4, task: "Call mom", time: "16:30", status: "done" },
    { id: 5, task: "Buy groceries", time: "18:00", status: "to do" },
    { id: 6, task: "Walk the dog", time: "19:00", status: "done" },
    { id: 7, task: "Watch a movie", time: "21:00", status: "to do" },
    { id: 8, task: "Plan next day", time: "22:00", status: "in progress" },
    { id: 9, task: "Check emails", time: "10:00", status: "done" },
    { id: 10, task: "Meditate", time: "07:30", status: "to do" }
  ])

  const handleSave = (updatedTodo: Todo) => {
    setTasks(prev => prev.map(t => (t.id === updatedTodo.id ? updatedTodo : t)))
  }

  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <main className="w-[80%] mx-auto my-0 pt-5">
        <h1 className="text-[36px]">Todo Table</h1>
        <span className="text-[32px]">Here is the list of your tasks</span>
        <div className="pb-[20px] pt-[20px] flex gap-4">
          <ModeToggle />
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>№</TableHead>
              <TableHead>Title</TableHead>
              <TableHead>Deadline</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {tasks.map(todo => (
              <TodoRow key={todo.id} todo={todo} onSave={handleSave} />
            ))}
          </TableBody>
        </Table>
      </main>
    </ThemeProvider>
  )
}

function TodoRow({ todo, onSave }: { todo: Todo; onSave: (t: Todo) => void }) {
  return (
    <TableRow>
      <TableCell>{todo.id}</TableCell>
      <TableCell>{todo.task}</TableCell>
      <TableCell>{todo.time}</TableCell>
      <TableCell>{todo.status}</TableCell>
      <TableCell className="flex items-center gap-4">
        <Button variant={"destructive"}>
          <Trash />
        </Button>
        <EditTodo todo={todo} onSave={onSave} />
      </TableCell>
    </TableRow>
  )
}

export default App
