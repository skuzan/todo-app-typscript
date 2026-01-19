//TO DO TYPE

interface TodoType {
  id : string | number;  
  task: string;
  isDone: boolean;
  priority : "low" | "medium" | "high"
}






//FUNCTIONS TYPES

type AddFn = (text: string, priority: "low" | "medium" | "high") => void;
type ToggleFn = (id: TodoType) => void;
type DeleteFn = (id: string | number) => void;
type EditFn = (id: string | number, newTask: string) => void;