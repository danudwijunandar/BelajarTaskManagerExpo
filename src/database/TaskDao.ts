// src/database/TaskDao.ts
import { Task } from "../models/Task";
import { db } from "./database";

export const TaskDao = {
  // 1. SELECT: Mengambil semua data (Setara @Query("SELECT * FROM tasks"))
  getAllTasks: (): Task[] => {
    try {
      const result = db.getAllSync("SELECT * FROM tasks;");

      // Penting: SQLite tidak punya tipe data Boolean murni.
      // SQLite menyimpan true sebagai 1 dan false sebagai 0.
      // Jadi, kita harus me-mapping ("parse") angka tersebut kembali menjadi Boolean JS.
      return result.map((row: any) => ({
        id: row.id,
        title: row.title,
        completed: row.completed === 1,
        isSynced: row.isSynced === 1,
      }));
    } catch (error) {
      console.error("Gagal mengambil data dari SQLite:", error);
      return [];
    }
  },

  // 2. INSERT: Menambahkan data baru (Setara @Insert)
  addTask: (task: Task) => {
    try {
      // Kita konversi boolean (true/false) menjadi angka (1/0) sebelum masuk ke SQLite
      db.runSync(
        "INSERT INTO tasks (id, title, completed, isSynced) VALUES (?, ?, ?, ?);",
        [task.id, task.title, task.completed ? 1 : 0, task.isSynced ? 1 : 0],
      );
      console.log(`SQLite: Task '${task.title}' berhasil disimpan!`);
    } catch (error) {
      console.error("SQLite Error (Insert):", error);
    }
  },

  // 3. UPDATE: Mengubah status sync (Setara @Update)
  markAsSynced: (id: string) => {
    try {
      db.runSync("UPDATE tasks SET isSynced = 1 WHERE id = ?;", [id]);
      console.log(`SQLite: Task ID ${id} ditandai sebagai tersinkronisasi!`);
    } catch (error) {
      console.error("SQLite Error (Update):", error);
    }
  },
};
