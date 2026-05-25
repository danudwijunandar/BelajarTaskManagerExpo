// src/hooks/useTasks.ts
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Alert, Platform, ToastAndroid } from "react-native";
import { TaskRepository } from "../repositories/TaskRepository";
export const useTasks = () => {
  const queryClient = useQueryClient();

  // 1. GET DATA (Membaca dari SQLite)
  // useQuery ini otomatis memantau data. Jika ada perubahan, UI akan render ulang.
  const { data: tasks = [], isLoading } = useQuery({
    queryKey: ["tasks"],
    queryFn: () => TaskRepository.getTasks(),
  });

  // 2. MUTASI DATA (Menambah Data)
  const addTaskMutation = useMutation({
    mutationFn: (title: string) => TaskRepository.addTask(title),
    onSuccess: () => {
      // Jika berhasil ditambah (baik ke SQLite saja, maupun tembus ke server),
      // kita perintahkan TanStack Query untuk me-refresh data 'tasks' di UI.
      queryClient.invalidateQueries({ queryKey: ["tasks"] });

      // Feedback kepada pengguna
      if (Platform.OS === "android") {
        ToastAndroid.show("Tugas berhasil ditambahkan!", ToastAndroid.SHORT);
      } else {
        Alert.alert("Sukses", "Tugas berhasil ditambahkan!");
      }
    },
    onError: (error) => {
      Alert.alert("Gagal", "Terjadi kesalahan saat menyimpan tugas.");
    },
  });

  return {
    tasks,
    isLoading,
    addTask: addTaskMutation.mutate,
    isAdding: addTaskMutation.isPending,
  };
};
