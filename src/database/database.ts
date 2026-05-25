// src/database/database.ts
import * as SQLite from "expo-sqlite";

// Gunakan 'openDatabaseSync' untuk akses sinkron agar stabil
const db = SQLite.openDatabaseSync("task_manager.db");

export const initDatabase = () => {
  try {
    db.execSync(`
      CREATE TABLE IF NOT EXISTS tasks (
        id TEXT PRIMARY KEY NOT NULL,
        title TEXT NOT NULL,
        completed INTEGER DEFAULT 0,
        isSynced INTEGER DEFAULT 0
      );
    `);
    console.log("Database terinisialisasi!");
  } catch (error) {
    console.error("Gagal inisialisasi database:", error);
  }
};

export { db };

