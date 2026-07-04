import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';
import { useRouter } from 'expo-router';
import { Drawer } from 'expo-router/drawer';
import {
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

function CustomDrawerContent(props: any) {
  const router = useRouter();

  return (
    <View style={styles.drawerContainer}>
      {/* Header */}
      <View style={styles.drawerHeader}>
        <Text style={styles.drawerTitle}>Drawer Menus</Text>
      </View>

      {/* Items */}
      <DrawerContentScrollView
        {...props}
        contentContainerStyle={styles.scrollContent}
      >
        <DrawerItemList {...props} />
      </DrawerContentScrollView>

      {/* Logout at bottom */}
      <TouchableOpacity
        style={styles.logoutRow}
        onPress={() => router.replace('/(auth)/' as any)}
      >
        <MaterialCommunityIcons name="logout" size={20} color="#e53935" />
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

export default function DrawerLayout() {
  return (
    <Drawer
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerShown: false,
        drawerStyle: { backgroundColor: '#fff' },
        drawerActiveTintColor: '#0e53f3',
        drawerInactiveTintColor: '#333',
        drawerLabelStyle: { fontSize: 15, fontWeight: '500' },
      }}
    >
      <Drawer.Screen
        name="(tabs)"
        options={{
          title: 'Home Dashboard',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="home-outline" size={size} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="profile"
        options={{
          title: 'My Profile',
          drawerIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="account-group-outline" size={size} color={color} />
          ),
        }}
      />
      {/* Hidden from drawer list but accessible via navigation */}
      <Drawer.Screen
        name="account-details"
        options={{
          title: 'Account Details',
          drawerItemStyle: { display: 'none' },
        }}
      />
      <Drawer.Screen
        name="logout"
        options={{
          title: 'Logout',
          drawerItemStyle: { display: 'none' },
        }}
      />
    </Drawer>
  );
}

const styles = StyleSheet.create({
  drawerContainer: {
    flex: 1,
  },
  drawerHeader: {
    paddingTop: 56,
    paddingBottom: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  drawerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1a1a2e',
  },
  scrollContent: {
    paddingTop: 8,
  },
  logoutRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    marginBottom: 24,
    gap: 10,
  },
  logoutText: {
    fontSize: 15,
    color: '#e53935',
    fontWeight: '500',
  },
});
