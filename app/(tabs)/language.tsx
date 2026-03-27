import {
  Pressable,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useLanguage } from "@/context/LanguageContext";
import { Ionicons } from "@expo/vector-icons";

export default function LanguageScreen() {
  const { lang, setLanguage, t } = useLanguage();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();

  const isTablet = width >= 768;
  const horizontalPadding = width < 380 ? 14 : width < 768 ? 20 : 28;
  const contentMaxWidth = isTablet ? 720 : 560;
  const titleSize = width < 380 ? 24 : width < 768 ? 28 : 34;
  const cardTextSize = width < 380 ? 16 : 18;
  const cardPaddingVertical = width < 380 ? 22 : 26;

  return (
    <View
      style={[
        styles.container,
        {
          paddingTop: insets.top + 12,
          paddingHorizontal: horizontalPadding,
          alignItems: "center",
        },
      ]}
    >
      <View style={{ width: "100%", maxWidth: contentMaxWidth }}>
        <Text style={[styles.title, { fontSize: titleSize }]}>
          {t.chooseLanguage}
        </Text>

        <Pressable
          style={[
            styles.card,
            { paddingVertical: cardPaddingVertical },
            lang === "en" && styles.activeCard,
          ]}
          onPress={() => setLanguage("en")}
        >
          <Text style={[styles.cardText, { fontSize: cardTextSize }]}>
            {t.english}
          </Text>

          {lang === "en" && (
            <Ionicons name="checkmark" size={28} color="#38bdf8" />
          )}
        </Pressable>

        <Pressable
          style={[
            styles.card,
            { paddingVertical: cardPaddingVertical },
            lang === "ar" && styles.activeCard,
          ]}
          onPress={() => setLanguage("ar")}
        >
          <Text style={[styles.cardText, { fontSize: cardTextSize }]}>
            {t.arabic}
          </Text>

          {lang === "ar" && (
            <Ionicons name="checkmark" size={28} color="#38bdf8" />
          )}
        </Pressable>

        <Pressable
          style={[
            styles.card,
            { paddingVertical: cardPaddingVertical },
            lang === "fr" && styles.activeCard,
          ]}
          onPress={() => setLanguage("fr")}
        >
          <Text style={[styles.cardText, { fontSize: cardTextSize }]}>
            {t.french}
          </Text>

          {lang === "fr" && (
            <Ionicons name="checkmark" size={28} color="#38bdf8" />
          )}
        </Pressable>

        <Pressable
          style={[
            styles.card,
            { paddingVertical: cardPaddingVertical },
            lang === "es" && styles.activeCard,
          ]}
          onPress={() => setLanguage("es")}
        >
          <Text style={[styles.cardText, { fontSize: cardTextSize }]}>
            {t.spanish}
          </Text>

          {lang === "es" && (
            <Ionicons name="checkmark" size={28} color="#38bdf8" />
          )}
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#06142b",
  },
  title: {
    color: "#ffffff",
    fontWeight: "800",
    marginBottom: 24,
  },
  card: {
    backgroundColor: "#102544",
    borderRadius: 22,
    paddingHorizontal: 20,
    marginBottom: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  activeCard: {
    borderWidth: 2,
    borderColor: "#2563eb",
  },
  cardText: {
    color: "#ffffff",
    fontWeight: "700",
  },
});