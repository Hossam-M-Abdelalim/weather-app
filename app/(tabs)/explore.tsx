import { useMemo, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  useWindowDimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { searchCities, fetchWeather } from "@/services/weather";
import { getWeatherInfo } from "@/utils/weather";
import { LocationResult, WeatherResponse } from "@/types/weather";
import { useLanguage } from "@/context/LanguageContext";

function getBackgroundColors(code?: number, isDay?: number) {
  if (isDay === 0) {
    return ["#020617", "#0f172a"] as const;
  }

  if (code === 0) return ["#0ea5e9", "#2563eb"] as const;
  if ((code ?? 0) <= 3) return ["#1e3a8a", "#0f172a"] as const;
  if ((code ?? 0) >= 51) return ["#334155", "#020617"] as const;

  return ["#0ea5e9", "#0f172a"] as const;
}

export default function ExploreScreen() {
  const { t, lang } = useLanguage();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();

  const [query, setQuery] = useState("");
  const [results, setResults] = useState<LocationResult[]>([]);
  const [searching, setSearching] = useState(false);
  const [loadingWeather, setLoadingWeather] = useState(false);
  const [error, setError] = useState("");
  const [selectedCity, setSelectedCity] = useState<LocationResult | null>(null);
  const [weather, setWeather] = useState<WeatherResponse | null>(null);

  const weatherInfo = useMemo(() => {
    if (!weather) return null;
    return getWeatherInfo(weather.current.weather_code);
  }, [weather]);

  const isTablet = width >= 768;
  const horizontalPadding = width < 380 ? 14 : width < 768 ? 20 : 28;
  const contentMaxWidth = isTablet ? 720 : 560;
  const titleSize = width < 380 ? 24 : width < 768 ? 28 : 34;
  const subtitleSize = width < 380 ? 14 : 15;
  const searchButtonMinWidth = width < 380 ? 88 : 100;
  const cityTempSize = width < 380 ? 58 : width < 768 ? 72 : 86;
  const cardIconSize = width < 380 ? 46 : 54;

  const handleSearch = async () => {
    try {
      setError("");
      setSearching(true);
      const cities = await searchCities(query);
      setResults(cities);
    } catch {
      setError("Could not search cities.");
      setResults([]);
    } finally {
      setSearching(false);
    }
  };

  const handleSelectCity = async (city: LocationResult) => {
    try {
      setError("");
      setLoadingWeather(true);
      setSelectedCity(city);

      const data = await fetchWeather(city.latitude, city.longitude);
      setWeather(data);
    } catch {
      setError("Could not load weather for this city.");
      setWeather(null);
    } finally {
      setLoadingWeather(false);
    }
  };

  return (
    <LinearGradient
      colors={getBackgroundColors(
        weather?.current.weather_code,
        weather?.current.is_day
      )}
      style={styles.container}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop: insets.top + 12,
          paddingBottom: 120 + insets.bottom,
          paddingHorizontal: horizontalPadding,
          alignItems: "center",
        }}
      >
        <View style={{ width: "100%", maxWidth: contentMaxWidth }}>
          <Text
            style={[
              styles.title,
              {
                fontSize: titleSize,
                textAlign: lang === "ar" ? "right" : "left",
              },
            ]}
          >
            {lang === "ar" ? "استكشاف المدن" : "Explore Cities"}
          </Text>

          <Text
            style={[
              styles.subtitle,
              {
                fontSize: subtitleSize,
                textAlign: lang === "ar" ? "right" : "left",
              },
            ]}
          >
            {lang === "ar"
              ? "ابحث عن أي مدينة واعرض حالة الطقس"
              : "Search any city and view its weather"}
          </Text>

          <View
            style={[
              styles.searchRow,
              width < 430 && !isTablet ? styles.searchRowStack : null,
            ]}
          >
            <View style={styles.inputWrap}>
              <Ionicons name="search" size={18} color="#cbd5e1" />
              <TextInput
                value={query}
                onChangeText={setQuery}
                placeholder={lang === "ar" ? "ابحث عن مدينة..." : "Search city..."}
                placeholderTextColor="#94a3b8"
                style={[
                  styles.input,
                  { textAlign: lang === "ar" ? "right" : "left" },
                ]}
                onSubmitEditing={handleSearch}
                returnKeyType="search"
              />
            </View>

            <Pressable
              style={[styles.searchButton, { minWidth: searchButtonMinWidth }]}
              onPress={handleSearch}
            >
              <Text style={styles.searchButtonText}>
                {lang === "ar" ? "بحث" : "Search"}
              </Text>
            </Pressable>
          </View>

          {error ? (
            <Text
              style={[
                styles.errorText,
                { textAlign: lang === "ar" ? "right" : "left" },
              ]}
            >
              {error}
            </Text>
          ) : null}

          {searching ? (
            <View style={styles.centerBlock}>
              <ActivityIndicator size="large" color="#ffffff" />
              <Text style={styles.loadingText}>
                {lang === "ar" ? "جاري البحث..." : "Searching cities..."}
              </Text>
            </View>
          ) : null}

          {!searching && results.length > 0 ? (
            <View style={styles.resultsCard}>
              <Text
                style={[
                  styles.sectionTitle,
                  { textAlign: lang === "ar" ? "right" : "left" },
                ]}
              >
                {lang === "ar" ? "النتائج" : "Results"}
              </Text>

              {results.map((item, index) => (
                <View key={`${item.id}-${index}`}>
                  <Pressable
                    style={styles.resultItem}
                    onPress={() => handleSelectCity(item)}
                  >
                    <View style={styles.resultTextWrap}>
                      <Text
                        style={[
                          styles.resultName,
                          { textAlign: lang === "ar" ? "right" : "left" },
                        ]}
                        numberOfLines={1}
                      >
                        {item.name}
                      </Text>

                      <Text
                        style={[
                          styles.resultMeta,
                          { textAlign: lang === "ar" ? "right" : "left" },
                        ]}
                        numberOfLines={2}
                      >
                        {[item.admin1, item.country].filter(Boolean).join(", ")}
                      </Text>
                    </View>

                    <Ionicons
                      name={lang === "ar" ? "chevron-back" : "chevron-forward"}
                      size={18}
                      color="#cbd5e1"
                    />
                  </Pressable>

                  {index !== results.length - 1 && (
                    <View style={styles.separator} />
                  )}
                </View>
              ))}
            </View>
          ) : null}

          {loadingWeather ? (
            <View style={styles.centerBlock}>
              <ActivityIndicator size="large" color="#ffffff" />
              <Text style={styles.loadingText}>
                {lang === "ar" ? "جاري تحميل الطقس..." : "Loading weather..."}
              </Text>
            </View>
          ) : null}

          {selectedCity && weather && weatherInfo ? (
            <View style={styles.weatherCard}>
              <Text
                style={[
                  styles.cityName,
                  { fontSize: width < 380 ? 24 : width < 768 ? 28 : 34 },
                ]}
                numberOfLines={2}
              >
                {selectedCity.name}
              </Text>

              <Text style={styles.cityMeta} numberOfLines={2}>
                {[selectedCity.admin1, selectedCity.country]
                  .filter(Boolean)
                  .join(", ")}
              </Text>

              <Ionicons
                name={weatherInfo.icon as any}
                size={cardIconSize}
                color="#ffffff"
                style={styles.weatherIcon}
              />

              <Text style={[styles.temp, { fontSize: cityTempSize }]}>
                {Math.round(weather.current.temperature_2m)}°
              </Text>

              <Text style={styles.condition}>{weatherInfo.label}</Text>

              <View
                style={[
                  styles.statsRow,
                  width < 430 && !isTablet ? styles.statsRowStack : null,
                ]}
              >
                <View style={styles.statBox}>
                  <Text style={styles.statLabel}>
                    {lang === "ar" ? "المحسوسة" : "Feels Like"}
                  </Text>
                  <Text style={styles.statValue}>
                    {Math.round(weather.current.apparent_temperature)}°
                  </Text>
                </View>

                <View style={styles.statBox}>
                  <Text style={styles.statLabel}>
                    {lang === "ar" ? "الرطوبة" : "Humidity"}
                  </Text>
                  <Text style={styles.statValue}>
                    {weather.current.relative_humidity_2m}%
                  </Text>
                </View>

                <View style={styles.statBox}>
                  <Text style={styles.statLabel}>
                    {lang === "ar" ? "الرياح" : "Wind"}
                  </Text>
                  <Text style={styles.statValue}>
                    {Math.round(weather.current.wind_speed_10m)} km/h
                  </Text>
                </View>
              </View>
            </View>
          ) : null}
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  title: {
    color: "#ffffff",
    fontWeight: "800",
  },
  subtitle: {
    color: "#cbd5e1",
    marginTop: 6,
    marginBottom: 18,
  },
  searchRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 14,
  },
  searchRowStack: {
    flexDirection: "column",
  },
  inputWrap: {
    flex: 1,
    minHeight: 52,
    borderRadius: 16,
    backgroundColor: "rgba(15, 23, 42, 0.55)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
  },
  input: {
    flex: 1,
    color: "#ffffff",
    marginLeft: 10,
    marginRight: 10,
    fontSize: 15,
    paddingVertical: 12,
  },
  searchButton: {
    minHeight: 52,
    paddingHorizontal: 18,
    borderRadius: 16,
    backgroundColor: "#2563eb",
    justifyContent: "center",
    alignItems: "center",
  },
  searchButtonText: {
    color: "#ffffff",
    fontWeight: "700",
    fontSize: 14,
  },
  errorText: {
    color: "#fecaca",
    marginBottom: 12,
  },
  centerBlock: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 24,
  },
  loadingText: {
    color: "#ffffff",
    marginTop: 10,
  },
  resultsCard: {
    backgroundColor: "rgba(15, 23, 42, 0.55)",
    borderRadius: 22,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
    padding: 14,
    marginBottom: 18,
  },
  sectionTitle: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 10,
  },
  resultItem: {
    paddingVertical: 12,
    paddingHorizontal: 4,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
  },
  resultTextWrap: {
    flex: 1,
  },
  resultName: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "700",
  },
  resultMeta: {
    color: "#94a3b8",
    fontSize: 13,
    marginTop: 4,
  },
  separator: {
    height: 1,
    backgroundColor: "rgba(255,255,255,0.06)",
  },
  weatherCard: {
    backgroundColor: "rgba(13, 34, 71, 0.65)",
    borderRadius: 28,
    padding: 22,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
  },
  cityName: {
    color: "#ffffff",
    fontWeight: "800",
    textAlign: "center",
  },
  cityMeta: {
    color: "#cbd5e1",
    fontSize: 14,
    marginTop: 4,
    textAlign: "center",
  },
  weatherIcon: {
    marginTop: 12,
  },
  temp: {
    color: "#7dd3fc",
    fontWeight: "800",
    marginTop: 10,
  },
  condition: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "600",
    marginTop: 4,
    textAlign: "center",
  },
  statsRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 18,
    width: "100%",
  },
  statsRowStack: {
    flexDirection: "column",
  },
  statBox: {
    flex: 1,
    backgroundColor: "rgba(11, 29, 58, 0.7)",
    borderRadius: 18,
    paddingVertical: 16,
    paddingHorizontal: 10,
    alignItems: "center",
    minHeight: 88,
    justifyContent: "center",
  },
  statLabel: {
    color: "#94a3b8",
    fontSize: 12,
    marginBottom: 8,
    textAlign: "center",
  },
  statValue: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "700",
    textAlign: "center",
  },
});