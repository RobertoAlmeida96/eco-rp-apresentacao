import { Ionicons } from "@expo/vector-icons";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

export default function EcopontoCard({ ecoponto, onPress }) {
  const enderecoResumido = [ecoponto.rua, ecoponto.bairro, ecoponto.cidade]
    .filter(Boolean)
    .join(", ");

  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      onPress={onPress}
    >
      {ecoponto.fotoUri ? (
        <Image source={{ uri: ecoponto.fotoUri }} style={styles.foto} />
      ) : (
        <View style={[styles.foto, styles.fotoPlaceholder]}>
          <Ionicons name="leaf-outline" size={28} color="#ccc" />
        </View>
      )}
      <View style={styles.info}>
        <Text style={styles.nome} numberOfLines={1}>
          {ecoponto.nome}
        </Text>
        {!!enderecoResumido && (
          <Text style={styles.endereco} numberOfLines={1}>
            {enderecoResumido}
          </Text>
        )}
        {!!ecoponto.categoria && (
          <View style={styles.badge}>
            <Text style={styles.badgeTexto}>{ecoponto.categoria}</Text>
          </View>
        )}
      </View>
      <Ionicons name="chevron-forward" size={18} color="#ccc" />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#f0f0f0",
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.99 }],
  },
  foto: {
    width: 60,
    height: 60,
    borderRadius: 10,
    marginRight: 12,
    backgroundColor: "#f0f0f0",
  },
  fotoPlaceholder: {
    alignItems: "center",
    justifyContent: "center",
  },
  info: {
    flex: 1,
  },
  nome: {
    fontSize: 15,
    fontWeight: "600",
    color: "#111",
    marginBottom: 3,
  },
  endereco: {
    fontSize: 12,
    color: "#888",
    marginBottom: 4,
  },
  badge: {
    alignSelf: "flex-start",
    backgroundColor: "#f0f0f0",
    borderRadius: 100,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  badgeTexto: {
    fontSize: 10,
    color: "#555",
    fontWeight: "600",
  },
});
