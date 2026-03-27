import {
  ActivityIndicator,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import DaySelector from "@/components/DaySelector";
import ForecastCard from "@/components/ForecastCard";
import StatCard from "@/components/StatCard";

import { useWeather } from "@/hooks/useWeather";
import { formatDay, isToday } from "@/utils/weather";
import { useLanguage } from "@/context/LanguageContext";

function getBackgroundColors(code: number, isDay: number) {
  if (isDay === 0) return ["#020617", "#0f172a"] as const;
  if (code === 0) return ["#0ea5e9", "#2563eb"] as const;
  if (code <= 3) return ["#1e3a8a", "#0f172a"] as const;
  if (code >= 51) return ["#334155", "#020617"] as const;
  return ["#0ea5e9", "#0f172a"] as const;
}

export default function HomeScreen() {
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();

  const {
    loading,
    refreshing,
    error,
    city,
    weather,
    dailyForecast,
    hourlyForecast,
    selectedDay,
    selectedDayIndex,
    setSelectedDayIndex,
    loadWeather,
  } = useWeather();

  const weatherCode = weather?.current?.weather_code ?? 0;
  const isDayTime = weather?.current?.is_day ?? 1;

  const isTablet = width >= 768;
  const horizontalPadding = width < 380 ? 14 : width < 768 ? 20 : 28;
  const contentMaxWidth = isTablet ? 720 : 560;
  const statCardWidth = isTablet ? "31%" : "31%";
  const heroTempSize = width < 380 ? 60 : width < 768 ? 72 : 86;
  const cityFontSize = width < 380 ? 22 : width < 768 ? 26 : 32;
  const sectionTitleSize = width < 380 ? 18 : 20;

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#7dd3fc" />
        <Text style={styles.loadingText}>Loading weather...</Text>
      </View>
    );
  }

  if (error || !weather || !selectedDay) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.errorText}>{error || "No weather data found."}</Text>

        <Pressable style={styles.retryButton} onPress={() => loadWeather()}>
          <Text style={styles.retryButtonText}>{t.refresh}</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <LinearGradient
      colors={getBackgroundColors(weatherCode, isDayTime)}
      style={{ flex: 1 }}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop: insets.top + 8,
          paddingBottom: 120 + insets.bottom,
          paddingHorizontal: horizontalPadding,
          alignItems: "center",
        }}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => loadWeather(true)}
            tintColor="#ffffff"
          />
        }
      >
        <View style={{ width: "100%", maxWidth: contentMaxWidth }}>
          <View style={styles.heroCard}>
            <Text style={[styles.city, { fontSize: cityFontSize }]}>{city}</Text>
            <Text style={styles.subtitle}>{t.updatedNow}</Text>

            <Ionicons
              name={selectedDay.icon as any}
              size={width < 380 ? 44 : 52}
              color="#ffffff"
              style={styles.heroIcon}
            />

            <Text style={[styles.temperature, { fontSize: heroTempSize }]}>
              {Math.round(weather.current.temperature_2m)}°
            </Text>

            <Text style={styles.condition}>{selectedDay.label}</Text>

            <Text style={styles.rangeText}>
              H:{Math.round(selectedDay.max)}°  L:{Math.round(selectedDay.min)}°
            </Text>
          </View>

          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { fontSize: sectionTitleSize }]}>
              {t.timeline}
            </Text>

            <DaySelector
              days={dailyForecast}
              selectedIndex={selectedDayIndex}
              onSelect={setSelectedDayIndex}
            />
          </View>

          <View style={styles.statsRow}>
            <View style={{ width: statCardWidth }}>
              <StatCard
                label={t.feelsLike}
                value={`${Math.round(weather.current.apparent_temperature)}°`}
              />
            </View>

            <View style={{ width: statCardWidth }}>
              <StatCard
                label={t.humidity}
                value={`${weather.current.relative_humidity_2m}%`}
              />
            </View>

            <View style={{ width: statCardWidth }}>
              <StatCard
                label={t.wind}
                value={`${Math.round(weather.current.wind_speed_10m)} km/h`}
              />
            </View>
          </View>

          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { fontSize: sectionTitleSize }]}>
              {t.hourly}
            </Text>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.hourlyRow}
            >
              {hourlyForecast.map((item, index) => (
                <ForecastCard
                  key={`${item.time}-${index}`}
                  time={item.time}
                  icon={item.icon}
                  temp={item.temp}
                  label={index === 0 ? "Now" : undefined}
                />
              ))}
            </ScrollView>
          </View>

          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { fontSize: sectionTitleSize }]}>
              Daily Overview
            </Text>

            <View style={styles.dailyContainer}>
              {dailyForecast.map((item, index) => {
                const active = index === selectedDayIndex;

                return (
                  <Pressable
                    key={`${item.date}-${index}`}
                    style={[styles.dayRow, active && styles.activeDayRow]}
                    onPress={() => setSelectedDayIndex(index)}
                  >
                    <View style={styles.dayLeft}>
                      <Text style={styles.dayName}>
                        {isToday(item.date) ? t.today : formatDay(item.date)}
                      </Text>

                      <Text style={styles.dayCondition}>{item.label}</Text>
                    </View>

                    <Ionicons
                      name={item.icon as any}
                      size={22}
                      color="#ffffff"
                    />

                    <View style={styles.dayTemps}>
                      <Text style={styles.dayMin}>{Math.round(item.min)}°</Text>
                      <Text style={styles.dayMax}>{Math.round(item.max)}°</Text>
                    </View>
                  </Pressable>
                );
              })}
            </View>
          </View>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    backgroundColor: "#06142b",
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  loadingText: {
    marginTop: 12,
    color: "#e2e8f0",
    fontSize: 16,
  },
  errorText: {
    color: "#fca5a5",
    fontSize: 16,
    textAlign: "center",
    marginBottom: 16,
  },
  retryButton: {
    backgroundColor: "#2563eb",
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 14,
  },
  retryButtonText: {
    color: "#ffffff",
    fontWeight: "700",
  },
  heroCard: {
    backgroundColor: "rgba(13, 34, 71, 0.65)",
    borderRadius: 28,
    padding: 24,
    alignItems: "center",
    marginTop: 8,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
  },
  city: {
    fontWeight: "700",
    color: "#ffffff",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 14,
    color: "#cbd5e1",
    marginTop: 4,
    textAlign: "center",
  },
  heroIcon: {
    marginTop: 10,
  },
  temperature: {
    fontWeight: "800",
    color: "#7dd3fc",
    marginTop: 10,
  },
  condition: {
    fontSize: 20,
    color: "#e2e8f0",
    fontWeight: "600",
    marginTop: 4,
    textAlign: "center",
  },
  rangeText: {
    fontSize: 16,
    color: "#94a3b8",
    marginTop: 8,
    textAlign: "center",
  },
  section: {
    marginBottom: 22,
  },
  sectionTitle: {
    color: "#ffffff",
    fontWeight: "700",
    marginBottom: 14,
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 22,
    gap: 10,
  },
  hourlyRow: {
    paddingRight: 8,
  },
  dailyContainer: {
    backgroundColor: "rgba(11, 29, 58, 0.7)",
    borderRadius: 22,
    padding: 10,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.06)",
  },
  dayRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 14,
    paddingHorizontal: 8,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.05)",
  },
  activeDayRow: {
    backgroundColor: "rgba(59,130,246,0.12)",
    borderRadius: 14,
  },
  dayLeft: {
    flex: 1,
    paddingRight: 10,
  },
  dayName: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "700",
  },
  dayCondition: {
    color: "#94a3b8",
    fontSize: 13,
    marginTop: 4,
  },
  dayTemps: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    minWidth: 82,
    justifyContent: "flex-end",
    marginLeft: 12,
  },
  dayMin: {
    color: "#94a3b8",
    fontSize: 16,
    fontWeight: "600",
  },
  dayMax: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "700",
  },
});