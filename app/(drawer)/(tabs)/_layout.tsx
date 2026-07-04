import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { DrawerActions, useNavigation } from "@react-navigation/native";
import { Tabs, useRouter } from "expo-router";
import { StyleSheet, TouchableOpacity, View } from "react-native";

function HeaderLeft() {
  const navigation = useNavigation();
  return (
    <TouchableOpacity
      onPress={() => navigation.dispatch(DrawerActions.toggleDrawer())}
      style={{ marginLeft: 16 }}
    >
      <Ionicons name="menu" size={24} color="#fff" />
    </TouchableOpacity>
  );
}

function FABButton({ onPress }: { onPress: () => void }) {
  return (
    <View style={styles.fabContainer}>
      <TouchableOpacity
        onPress={onPress}
        style={styles.fab}
        activeOpacity={0.8}
      >
        <MaterialCommunityIcons name="qrcode-scan" size={28} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

export default function TabsLayout() {
  const router = useRouter();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "#0e53f3",
        tabBarInactiveTintColor: "#888",
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.tabLabel,
        headerStyle: styles.header,
        headerTintColor: "#fff",
        headerTitleStyle: styles.headerTitle,
        headerLeft: () => <HeaderLeft />,
        headerShown: true,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          headerTitle: "News Feed - Fitness",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home-outline" size={size} color={color} />
          ),
          tabBarLabel: "Dashboard",
        }}
      />
      <Tabs.Screen
        name="scan"
        options={{
          headerTitle: "News Feed - Fitness",
          tabBarButton: () => (
            <FABButton
              onPress={() => router.push("/(drawer)/(tabs)/scan" as any)}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          headerTitle: "News Feed - Fitness",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="settings-outline" size={size} color={color} />
          ),
          tabBarLabel: "Settings",
        }}
      />
      {/* Details — hidden from tab bar, accessible via push */}
      <Tabs.Screen
        name="details"
        options={{
          headerTitle: "News Feed - Fitness",
          tabBarButton: () => null,
          tabBarItemStyle: { display: "none" },
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#e0e0e0",
    height: 64,
    paddingBottom: 8,
    paddingTop: 4,
  },
  tabLabel: {
    fontSize: 11,
  },
  header: {
    backgroundColor: "#0e53f3",
  },
  headerTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
  fabContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    // Overflow so FAB can float above tab bar
    overflow: "visible",
  },
  fab: {
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: "#0e53f3",
    justifyContent: "center",
    alignItems: "center",
    // Float above tab bar
    marginBottom: 28,
    elevation: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
});
