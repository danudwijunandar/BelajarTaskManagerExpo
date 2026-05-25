// src/app/index.tsx
import { useState } from "react";
import {
  ActivityIndicator,
  Button,
  FlatList,
  Text,
  TextInput,
  View,
} from "react-native";
import { useTasks } from "../../src/hooks/useTask";

export default function HomeScreen() {
  const { tasks, isLoading, addTask, isAdding } = useTasks();
  const [title, setTitle] = useState("");

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <TextInput
        placeholder="Tambah tugas baru..."
        value={title}
        onChangeText={setTitle}
        style={{ borderWidth: 1, padding: 10, marginBottom: 10 }}
      />
      <Button
        title={isAdding ? "Menyimpan..." : "Tambah"}
        onPress={() => {
          addTask(title);
          setTitle("");
        }}
        disabled={isAdding}
      />

      {isLoading ? (
        <ActivityIndicator size="large" />
      ) : (
        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={{ padding: 10, borderBottomWidth: 1 }}>
              <Text>{item.title}</Text>
              <Text
                style={{ fontSize: 10, color: item.isSynced ? "green" : "red" }}
              >
                {item.isSynced ? "Synced" : "Pending Sync"}
              </Text>
            </View>
          )}
        />
      )}
    </View>
  );
}
