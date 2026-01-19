import axios from "axios";

const API_URL = "https://69455dfbed253f51719b2366.mockapi.io/api/v1/todos";

export const todoService = {
  getAllTodos: async (): Promise<TodoType[]> => {
    const { data } = await axios.get<TodoType[]>(API_URL);
    return data;
  },
  addTodo: async (
    text: string,
    priority: "low" | "medium" | "high",
  ): Promise<TodoType> => {
    const newTodo = {
      task: text,
      isDone: false,
      priority: priority,
    };
    const { data } = await axios.post<TodoType>(API_URL, newTodo);
    return data;
  },

  updateTodo: async (
    id: string | number,
    updatedTodo: Partial<TodoType>,
  ): Promise<TodoType> => {
    const { data } = await axios.put<TodoType>(`${API_URL}/${id}`,
      updatedTodo,
    );
    return data;
  },



  deleteTodo: async (id: string | number): Promise<void> => {
    await axios.delete(`${API_URL}/${id}`);
  },


};
