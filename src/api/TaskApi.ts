// src/api/TaskApi.ts
import { Task } from "../models/Task";

const BASE_URL = "https://jsonplaceholder.typicode.com/todos";

export const TaskApi = {
  // Simulasi menghantar data ke pelayan (POST)
  pushTaskToServer: async (task: Task): Promise<boolean> => {
    try {
      const response = await fetch(BASE_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        // JSONPlaceholder mengharapkan medan 'userId' dan 'title'
        body: JSON.stringify({
          userId: 1,
          title: task.title,
          completed: task.completed,
        }),
      });

      return response.ok; // Mengembalikan 'true' jika berjaya (HTTP 200-299)
    } catch (error) {
      console.log("Ralat sambungan API:", error);
      return false; // Mengembalikan 'false' jika tiada internet atau ralat
    }
  },
};
