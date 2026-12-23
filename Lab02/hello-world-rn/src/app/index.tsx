import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function Index() {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hello World - React Native</Text>
      <Text style={styles.subtitle}>Tôn Thất Dương Đạt - 24090061</Text>

      <Text style={styles.count}>{count}</Text>

      <View style={styles.row}>
        <Pressable
          style={styles.button}
          onPress={() => setCount((prev) => prev - 1)}
        >
          <Text style={styles.buttonText}>-</Text>
        </Pressable>

        <Pressable
          style={[styles.button, styles.resetButton]}
          onPress={() => setCount(0)}
        >
          <Text style={styles.buttonText}>Reset</Text>
        </Pressable>

        <Pressable
          style={styles.button}
          onPress={() => setCount((prev) => prev + 1)}
        >
          <Text style={styles.buttonText}>+</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#ffffff",
    padding: 24,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#111827",
  },
  subtitle: {
    fontSize: 14,
    color: "#4b5563",
    marginTop: 6,
    marginBottom: 28,
  },
  count: {
    fontSize: 56,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 28,
  },
  row: {
    flexDirection: "row",
    gap: 12,
  },
  button: {
    minWidth: 76,
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderRadius: 12,
    backgroundColor: "#2563eb",
    alignItems: "center",
  },
  resetButton: {
    backgroundColor: "#4b5563",
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "600",
  },
});