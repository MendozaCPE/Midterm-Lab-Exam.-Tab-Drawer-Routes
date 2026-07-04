import { MaterialCommunityIcons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

export default function ScanScreen() {
  return (
    <View style={styles.container}>
      {/* Corner brackets icon */}
      <MaterialCommunityIcons
        name="crop-free"
        size={80}
        color="#0e53f3"
        style={styles.icon}
      />

      <Text style={styles.title}>Scan QR Code</Text>

      {/* Dotted scan frame */}
      <View style={styles.scanFrame} />

      <Text style={styles.hint}>Place QR code inside the frame</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4f8',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
  },
  icon: {
    marginBottom: 4,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1a1a2e',
  },
  scanFrame: {
    width: 220,
    height: 220,
    borderWidth: 2,
    borderColor: '#aaa',
    borderStyle: 'dashed',
    borderRadius: 12,
    marginVertical: 8,
  },
  hint: {
    fontSize: 13,
    color: '#888',
  },
});
