import { ScrollView, Pressable, StyleSheet, Text, View, useWindowDimensions } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { DayForecast } from "@/types/weather";
import { formatDay, isToday } from "@/utils/weather";
import { useLanguage } from "@/context/LanguageContext";

type Props = {
  days: DayForecast[];
  selectedIndex: number;
  onSelect: (index: number) => void;
};

export default function DaySelector({
  days,
  selectedIndex,
  onSelect,
}: Props) {
  const { width } = useWindowDimensions();
  const { t } = useLanguage();

  const isTablet = width >= 768;
  const chipPaddingHorizontal = width < 380 ? 12 : isTablet ? 18 : 14;
  const chipPaddingVertical = width < 380 ? 10 : 12;
  const iconSize = width < 380 ? 16 : 18;
  const fontSize = width < 380 ? 12 : 13;

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.row}
    >
      {days.map((day, index) => {
        const active = index === selectedIndex;

        return (
          <Pressable
            key={`${day.date}-${index}`}
            style={[
              styles.chip,
              {
                paddingHorizontal: chipPaddingHorizontal,
                paddingVertical: chipPaddingVertical,
              },
              active && styles.activeChip,
            ]}
            onPress={() => onSelect(index)}
          >
            <View style={styles.iconWrap}>
              <Ionicons name={day.icon as any} size={iconSize} color="#ffffff" />
            </View>

            <Text
              style={[
                styles.dayText,
                { fontSize },
                active && styles.activeDayText,
              ]}
              numberOfLines={1}
            >
              {isToday(day.date) ? t.today : formatDay(day.date)}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: {
    paddingRight: 8,
  },
  chip: {
    backgroundColor: "#102544",
    borderRadius: 18,
    marginRight: 10,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.06)",
    minHeight: 48,
  },
  activeChip: {
    backgroundColor: "#1d4ed8",
  },
  iconWrap: {
    marginRight: 8,
  },
  dayText: {
    color: "#e2e8f0",
    fontWeight: "600",
    maxWidth: 110,
  },
  activeDayText: {
    color: "#ffffff",
  },
});