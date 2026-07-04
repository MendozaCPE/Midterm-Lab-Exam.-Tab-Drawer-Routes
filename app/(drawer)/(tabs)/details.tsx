import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const INGREDIENTS = [
  "1 cup Fresh Avocado (sliced)",
  "1/2 cup Quinoa or Brown Rice (cooked)",
  "1/2 cup Cherry Tomatoes (halved)",
  "100g Grilled Chicken Breast or Tofu",
  "1 tbsp Olive Oil & Lemon juice dressing",
  "A pinch of Salt and Black Pepper",
];

const STEPS = [
  "Prepare the base by placing the cooked quinoa or brown rice into a clean, presentation bowl.",
  "Arrange the sliced fresh avocado, halved cherry tomatoes, and grilled chicken breast evenly on top of the base.",
  "Drizzle the mixture with olive oil and fresh lemon juice dressing for a refreshing zest.",
  "Season with a pinch of salt and cracked black pepper according to your taste preferences.",
  "Serve immediately and enjoy your ultimate nutrient-dense post-workout meal!",
];

export default function DetailsScreen() {
  const router = useRouter();
  const [checked, setChecked] = useState<boolean[]>(
    new Array(INGREDIENTS.length).fill(false),
  );

  const toggleCheck = (idx: number) => {
    setChecked((prev) => {
      const next = [...prev];
      next[idx] = !next[idx];
      return next;
    });
  };

  return (
    <View style={styles.container}>
      {/* Sub-header with back */}
      <View style={styles.subHeader}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={18} color="#fff" />
          <Text style={styles.backText}>Back Special Recipe</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero card */}
        <View style={styles.heroCard}>
          <Text style={styles.heroTitle}>
            Premium Healthy Avocado{"\n"}& Quinoa Bowl 🥑
          </Text>
          <Text style={styles.heroDesc}>
            A perfect balance of healthy fats, complex carbohydrates, and lean
            protein designed to refuel your body.
          </Text>
        </View>

        {/* Stats row */}
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Ionicons name="time-outline" size={20} color="#666" />
            <Text style={styles.statValue}>15 Mins</Text>
            <Text style={styles.statLabel}>PREP TIME</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <MaterialCommunityIcons name="fire" size={20} color="#666" />
            <Text style={styles.statValue}>350 kcal</Text>
            <Text style={styles.statLabel}>CALORIES</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <MaterialCommunityIcons name="dumbbell" size={20} color="#666" />
            <Text style={styles.statValue}>High</Text>
            <Text style={styles.statLabel}>PROTEIN</Text>
          </View>
        </View>

        {/* Ingredients Checklist — interactive */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Ingredients Checklist</Text>
          <Text style={styles.sectionSubtitle}>
            Tap ingredients to check off what you have:
          </Text>
          {INGREDIENTS.map((item, idx) => (
            <TouchableOpacity
              key={idx}
              style={styles.ingredientRow}
              onPress={() => toggleCheck(idx)}
              activeOpacity={0.7}
            >
              <View
                style={[
                  styles.checkbox,
                  checked[idx] && styles.checkboxChecked,
                ]}
              >
                {checked[idx] && (
                  <Ionicons name="checkmark" size={12} color="#fff" />
                )}
              </View>
              <Text style={styles.ingredientText}>{item}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Preparation Steps */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Preparation Steps</Text>
          {STEPS.map((step, idx) => (
            <View key={idx} style={styles.stepRow}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>{idx + 1}</Text>
              </View>
              <Text style={styles.stepText}>{step}</Text>
            </View>
          ))}
        </View>

        <View style={{ height: 24 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f0f4f8",
  },
  subHeader: {
    backgroundColor: "#0e53f3",
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  backBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  backText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "500",
  },
  heroCard: {
    backgroundColor: "#fff",
    margin: 12,
    borderRadius: 10,
    padding: 16,
    elevation: 1,
  },
  heroTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1a1a2e",
    marginBottom: 8,
    lineHeight: 27,
  },
  heroDesc: {
    fontSize: 13,
    color: "#666",
    lineHeight: 19,
  },
  statsRow: {
    flexDirection: "row",
    backgroundColor: "#fff",
    marginHorizontal: 12,
    marginBottom: 12,
    borderRadius: 10,
    padding: 16,
    justifyContent: "space-around",
    elevation: 1,
  },
  statItem: {
    alignItems: "center",
    gap: 4,
  },
  statValue: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1a1a2e",
  },
  statLabel: {
    fontSize: 10,
    color: "#999",
    letterSpacing: 0.5,
  },
  statDivider: {
    width: 1,
    backgroundColor: "#e0e0e0",
  },
  section: {
    backgroundColor: "#fff",
    marginHorizontal: 12,
    marginBottom: 12,
    borderRadius: 10,
    padding: 16,
    elevation: 1,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1a1a2e",
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 12,
    color: "#999",
    marginBottom: 12,
  },
  ingredientRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#f5f5f5",
    gap: 12,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 1.5,
    borderColor: "#aaa",
    borderRadius: 4,
    justifyContent: "center",
    alignItems: "center",
  },
  checkboxChecked: {
    backgroundColor: "#0e53f3",
    borderColor: "#0e53f3",
  },
  ingredientText: {
    flex: 1,
    fontSize: 14,
    color: "#333",
  },
  stepRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingVertical: 8,
    gap: 12,
  },
  stepNumber: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: "#0e53f3",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 1,
  },
  stepNumberText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 12,
  },
  stepText: {
    flex: 1,
    fontSize: 13,
    color: "#333",
    lineHeight: 19,
  },
});
