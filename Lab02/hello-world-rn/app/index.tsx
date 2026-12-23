import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  const [count, setCount] = useState(0);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Hello World - React Native</Text>
        <Text style={styles.subtitle}>Tôn Thất Dương Đạt - 24090061</Text>

        <Text style={styles.count}>{count}</Text>

        <View style={styles.row}>
          <TouchableOpacity style={styles.btn} onPress={() => setCount((c) => c - 1)}>
            <Text style={styles.btnText}>-</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.btnReset} onPress={() => setCount(0)}>
            <Text style={styles.btnText}>Reset</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.btn} onPress={() => setCount((c) => c + 1)}>
            <Text style={styles.btnText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#f4f6f9" },
  card: { width: "86%", padding: 24, borderRadius: 16, backgroundColor: "#fff", alignItems: "center", elevation: 3 },
  title: { fontSize: 22, fontWeight: "700", color: "#111827", textAlign: "center" },
  subtitle: { fontSize: 15, color: "#4b5563", marginTop: 6, marginBottom: 24 },
  count: { fontSize: 48, fontWeight: "800", color: "#2563eb", marginBottom: 24 },
  row: { flexDirection: "row", gap: 12 },
  btn: { backgroundColor: "#2563eb", paddingVertical: 12, paddingHorizontal: 22, borderRadius: 10 },
  btnReset: { backgroundColor: "#6b7280", paddingVertical: 12, paddingHorizontal: 18, borderRadius: 10 },
  btnText: { color: "#fff", fontSize: 16, fontWeight: "700" },
});