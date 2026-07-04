import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useState } from 'react';
import {
    StyleSheet,
    Switch,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

export default function SettingsScreen() {
  const [darkMode, setDarkMode] = useState(false);
  const [pushNotifications, setPushNotifications] = useState(true);

  const bg = darkMode ? '#1a1a2e' : '#f0f4f8';
  const cardBg = darkMode ? '#23273a' : '#fff';
  const textColor = darkMode ? '#fff' : '#1a1a2e';
  const subTextColor = darkMode ? '#aaa' : '#888';
  const sectionLabelColor = darkMode ? '#888' : '#555';
  const dividerColor = darkMode ? '#333' : '#eee';

  return (
    <View style={[styles.container, { backgroundColor: bg }]}>
      {/* APP PREFERENCES section */}
      <Text style={[styles.sectionLabel, { color: sectionLabelColor }]}>
        APP PREFERENCES
      </Text>

      <View style={[styles.card, { backgroundColor: cardBg }]}>
        {/* Dark Mode row */}
        <View style={[styles.row, { borderBottomColor: dividerColor }]}>
          <View style={[styles.iconBox, { backgroundColor: '#37474f' }]}>
            <Ionicons name="moon" size={16} color="#fff" />
          </View>
          <Text style={[styles.rowText, { color: textColor }]}>Dark Mode</Text>
          <Switch
            value={darkMode}
            onValueChange={setDarkMode}
            trackColor={{ false: '#ccc', true: '#0e53f3' }}
            thumbColor="#fff"
          />
        </View>

        {/* Push Notifications row */}
        <View style={[styles.row, { borderBottomWidth: 0 }]}>
          <View style={[styles.iconBox, { backgroundColor: '#e65100' }]}>
            <Ionicons name="notifications" size={16} color="#fff" />
          </View>
          <Text style={[styles.rowText, { color: textColor }]}>Push Notifications</Text>
          <Switch
            value={pushNotifications}
            onValueChange={setPushNotifications}
            trackColor={{ false: '#ccc', true: '#0e53f3' }}
            thumbColor="#fff"
          />
        </View>
      </View>

      {/* SYSTEM & SUPPORT section */}
      <Text style={[styles.sectionLabel, { color: sectionLabelColor, marginTop: 20 }]}>
        SYSTEM &amp; SUPPORT
      </Text>

      <View style={[styles.card, { backgroundColor: cardBg }]}>
        {/* Language row */}
        <TouchableOpacity style={[styles.row, { borderBottomColor: dividerColor }]}>
          <View style={[styles.iconBox, { backgroundColor: '#2e7d32' }]}>
            <MaterialCommunityIcons name="translate" size={16} color="#fff" />
          </View>
          <Text style={[styles.rowText, { color: textColor }]}>Language</Text>
          <View style={styles.rightSide}>
            <Text style={[styles.rightLabel, { color: subTextColor }]}>English</Text>
            <Ionicons name="chevron-forward" size={16} color={subTextColor} />
          </View>
        </TouchableOpacity>

        {/* Help & Feedback row */}
        <TouchableOpacity style={[styles.row, { borderBottomWidth: 0 }]}>
          <View style={[styles.iconBox, { backgroundColor: '#0277bd' }]}>
            <MaterialCommunityIcons name="help-circle-outline" size={16} color="#fff" />
          </View>
          <Text style={[styles.rowText, { color: textColor }]}>Help &amp; Feedback</Text>
          <Ionicons name="chevron-forward" size={16} color={subTextColor} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.8,
    marginBottom: 8,
    marginLeft: 4,
  },
  card: {
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 1,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderBottomWidth: 1,
    gap: 12,
  },
  iconBox: {
    width: 30,
    height: 30,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rowText: {
    flex: 1,
    fontSize: 15,
    fontWeight: '500',
  },
  rightSide: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  rightLabel: {
    fontSize: 14,
  },
});
