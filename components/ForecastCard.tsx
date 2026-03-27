import { StyleSheet, Text, View, useWindowDimensions } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { formatHour } from "@/utils/weather";

type Props = {
  time: string;
  icon: string;
  temp: number;
  label?: string;
};

export default function ForecastCard({ time, icon, temp, label }: Props) {
  const { width } = useWindowDimensions();
  const cardWidth = width < 380 ? 76 : width < 768 ? 86 : 96;

  return (
    <View style={[styles.card, { width: cardWidth }]}>
      <Text style={styles.time}>{label || formatHour(time)}</Text>
      <Ionicons name={icon as any} size={24} color="#ffffff" />
      <Text style={styles.temp}>{Math.round(temp)}°</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#102544",
    borderRadius: 18,
    paddingVertical: 16,
    paddingHorizontal: 10,
    alignItems: "center",
    marginRight: 12,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.06)",
  },
  time: {
    color: "#cbd5e1",
    fontSize: 13,
    marginBottom: 10,
    textAlign: "center",
  },
  temp: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "700",
    marginTop: 10,
  },
});