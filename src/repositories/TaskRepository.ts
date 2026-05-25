// src/repositories/TaskRepository.ts
import { TaskApi } from "../api/TaskApi";
import { TaskDao } from "../database/TaskDao";
import { Task } from "../models/Task";

export const TaskRepository = {
  getTasks: (): Task[] => {
    return TaskDao.getAllTasks();
  },

  addTask: async (title: string): Promise<boolean> => {
    try {
      const newTask: Task = {
        id: Date.now().toString(),
        title: title,
        completed: false,
        isSynced: false,
      };

      TaskDao.addTask(newTask);

      // Panggil lewat modul yang sudah di-import sebagai namespace
      const isSuccess = await TaskApi.pushTaskToServer(newTask);

      if (isSuccess) {
        TaskDao.markAsSynced(newTask.id);
      }
      return true;
    } catch (error) {
      console.error("Repository Error:", error);
      return false;
    }
  },

  // Lakukan hal yang sama untuk syncPendingTasks
  syncPendingTasks: async () => {
    const tasks = TaskDao.getAllTasks();
    const pendingTasks = tasks.filter((t) => !t.isSynced);
    for (const task of pendingTasks) {
      const isSuccess = await TaskApi.pushTaskToServer(task);
      if (isSuccess) {
        TaskDao.markAsSynced(task.id);
      }
    }
  },
};
