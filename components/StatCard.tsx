import { StyleSheet, Text, View, useWindowDimensions } from "react-native";

type Props = {
  label: string;
  value: string;
};

export default function StatCard({ label, value }: Props) {
  const { width } = useWindowDimensions();
  const valueSize = width < 380 ? 18 : 20;

  return (
    <View style={styles.card}>
      <Text style={styles.label}>{label}</Text>
      <Text style={[styles.value, { fontSize: valueSize }]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#102544",
    borderRadius: 20,
    paddingVertical: 18,
    paddingHorizontal: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.06)",
    minHeight: 92,
    justifyContent: "center",
  },
  label: {
    color: "#94a3b8",
    fontSize: 12,
    marginBottom: 8,
    textAlign: "center",
  },
  value: {
    color: "#ffffff",
    fontWeight: "700",
    textAlign: "center",
  },
});