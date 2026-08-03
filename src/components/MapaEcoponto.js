import { StyleSheet } from "react-native";
import MapView, { Marker } from "react-native-maps";

export default function MapaEcoponto({ latitude, longitude, titulo, descricao }) {
  if (!latitude || !longitude) return null;

  return (
    <MapView
      style={styles.mapa}
      initialRegion={{
        latitude,
        longitude,
        latitudeDelta: 0.005,
        longitudeDelta: 0.005,
      }}
    >
      <Marker
        coordinate={{ latitude, longitude }}
        title={titulo}
        description={descricao}
      />
    </MapView>
  );
}

const styles = StyleSheet.create({
  mapa: { flex: 1 },
});
