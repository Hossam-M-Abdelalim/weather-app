import { useEffect } from "react";
import { Image, StyleSheet, View, useWindowDimensions } from "react-native";
import { router } from "expo-router";

export default function IntroScreen() {
  const { width, height } = useWindowDimensions();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/(tabs)");
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  const imageWidth =
    width < 380 ? width * 0.92 : width < 768 ? width * 0.86 : 460;

  const imageHeight = Math.min(height * 0.82, 820);

  return (
    <View style={styles.container}>
      <Image
        source={require("@/assets/images/splash.png")}
        resizeMode="contain"
        style={{
          width: imageWidth,
          height: imageHeight,
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#efefef",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
});