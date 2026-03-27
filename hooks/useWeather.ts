import { useEffect, useMemo, useState } from "react";
import { getCityName, getCurrentCoordinates, fetchWeather } from "@/services/weather";
import { WeatherResponse } from "@/types/weather";
import { buildDailyForecast, buildHourlyForecastForDay } from "@/utils/weather";

export function useWeather() {
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [city, setCity] = useState("Your Location");
  const [weather, setWeather] = useState<WeatherResponse | null>(null);
  const [selectedDayIndex, setSelectedDayIndex] = useState(3);

  const loadWeather = async (isRefresh = false) => {
    try {
      setError("");
      if (isRefresh) setRefreshing(true);
      else setLoading(true);

      const { latitude, longitude } = await getCurrentCoordinates();
      const cityName = await getCityName(latitude, longitude);
      const weatherData = await fetchWeather(latitude, longitude);

      setCity(cityName);
      setWeather(weatherData);

      const todayIndex = 3;
      setSelectedDayIndex(todayIndex);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Something went wrong while loading weather.";
      setError(message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadWeather();
  }, []);

  const dailyForecast = useMemo(() => {
    if (!weather) return [];
    return buildDailyForecast(weather);
  }, [weather]);

  const selectedDay = dailyForecast[selectedDayIndex] || null;

  const hourlyForecast = useMemo(() => {
    if (!weather || !selectedDay) return [];
    return buildHourlyForecastForDay(weather, selectedDay.date);
  }, [weather, selectedDay]);

  return {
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
  };
}