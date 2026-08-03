import { Ionicons } from "@expo/vector-icons";
import { usePathname, useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

const TABS = [
  { label: "Início", icon: "home-outline", activeIcon: "home", route: "/" },
  { label: "Ecopontos", icon: "leaf-outline", activeIcon: "leaf", route: "/ecopontos" },
  { label: "Agendamentos", icon: "calendar-outline", activeIcon: "calendar", route: "/agendamentos" },
  { label: "Recompensas", icon: "gift-outline", activeIcon: "gift", route: "/recompensas" },
  { label: "Conta", icon: "person-outline", activeIcon: "person", route: "/conta" },
];

export default function BottomNav() {
  const router = useRouter();
  const pathname = usePathname();

  return (
    <View style={styles.container}>
      {TABS.map((tab) => {
        const isActive =
          pathname === tab.route ||
          (tab.route !== "/" && pathname.startsWith(tab.route));
        return (
          <Pressable
            key={tab.route}
            style={styles.tab}
            onPress={() => router.push(tab.route)}
          >
            <Ionicons
              name={isActive ? tab.activeIcon : tab.icon}
              size={22}
              color={isActive ? "#111" : "#aaa"}
            />
            <Text style={[styles.label, isActive && styles.labelActive]}>
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
    backgroundColor: "#fff",
    paddingBottom: 8,
    paddingTop: 8,
  },
  tab: {
    flex: 1,
    alignItems: "center",
    gap: 3,
  },
  label: {
    fontSize: 10,
    color: "#aaa",
  },
  labelActive: {
    color: "#111",
    fontWeight: "600",
  },
});
