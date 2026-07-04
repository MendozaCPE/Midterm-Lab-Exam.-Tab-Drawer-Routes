import { useRouter } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

export default function LogoutScreen() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/(auth)/" as any);
  }, []);
}
