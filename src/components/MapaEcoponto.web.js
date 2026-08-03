import { StyleSheet, Text, View } from "react-native";

export default function MapaEcoponto({ latitude, longitude, titulo }) {
  if (!latitude || !longitude) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>📍 {titulo}</Text>
      <Text style={styles.coords}>
        {latitude.toFixed(6)}, {longitude.toFixed(6)}
      </Text>
      <Text style={styles.aviso}>Mapa disponível apenas no app móvel.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f0f0f0",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    gap: 8,
  },
  titulo: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111",
  },
  coords: {
    fontSize: 13,
    color: "#666",
  },
  aviso: {
    fontSize: 13,
    color: "#999",
    marginTop: 8,
  },
});
