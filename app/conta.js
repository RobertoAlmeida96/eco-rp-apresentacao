import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { Pressable, SafeAreaView, StyleSheet, Text, View } from "react-native";
import BottomNav from "../src/components/BottomNav";

export default function Conta() {
  const router = useRouter();
  const [nomeUsuario, setNomeUsuario] = useState("Usuário");

  useFocusEffect(
    useCallback(() => {
      (async () => {
        const nome = await AsyncStorage.getItem("@usuario_nome");
        setNomeUsuario(nome && nome.trim() ? nome.trim() : "Usuário");
      })();
    }, [])
  );

  async function sair() {
    await AsyncStorage.removeItem("@usuario_nome");
    router.replace("/login");
  }

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Conta</Text>
      </View>
      <View style={styles.centro}>
        <View style={styles.avatar}>
          <Ionicons name="person" size={40} color="#ccc" />
        </View>
        <Text style={styles.titulo}>{nomeUsuario}</Text>
        <Text style={styles.sub}>
          Gerencie seu perfil, configurações e preferências.
        </Text>
        <Pressable
          style={({ pressed }) => [styles.sair, pressed && styles.sairPressed]}
          onPress={sair}
        >
          <Ionicons name="log-out-outline" size={18} color="#c62828" />
          <Text style={styles.sairTexto}>Sair</Text>
        </Pressable>
      </View>
      <BottomNav />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#fff" },
  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  headerTitle: { fontSize: 24, fontWeight: "700", color: "#111" },
  centro: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 32,
    gap: 12,
  },
  avatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: "#f0f0f0",
    alignItems: "center",
    justifyContent: "center",
  },
  titulo: { fontSize: 18, fontWeight: "600", color: "#111" },
  sub: { fontSize: 14, color: "#888", textAlign: "center", lineHeight: 20 },
  sair: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 24,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#f0c4c4",
    backgroundColor: "#fff5f5",
  },
  sairPressed: { opacity: 0.7 },
  sairTexto: { color: "#c62828", fontSize: 14, fontWeight: "700" },
});
