import * as Location from "expo-location";
import { LocationResult, WeatherResponse } from "@/types/weather";

export async function getCurrentCoordinates() {
  const { status } = await Location.requestForegroundPermissionsAsync();

  if (status !== "granted") {
    throw new Error("Location permission was denied.");
  }

  const location = await Location.getCurrentPositionAsync({});
  return location.coords;
}

export async function getCityName(latitude: number, longitude: number) {
  const places = await Location.reverseGeocodeAsync({ latitude, longitude });
  const place = places[0];

  if (!place) return "Your Location";
  return place.city || place.region || place.district || "Your Location";
}

export async function fetchWeather(
  latitude: number,
  longitude: number
): Promise<WeatherResponse> {
  const url =
    `https://api.open-meteo.com/v1/forecast` +
    `?latitude=${latitude}` +
    `&longitude=${longitude}` +
    `&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code,is_day` +
    `&hourly=temperature_2m,weather_code` +
    `&daily=weather_code,temperature_2m_max,temperature_2m_min` +
    `&past_days=3` +
    `&forecast_days=10` +
    `&timezone=auto`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Failed to fetch weather data.");
  }

  return response.json();
}

export async function searchCities(query: string): Promise<LocationResult[]> {
  const trimmed = query.trim();

  if (!trimmed) return [];

  const url =
    `https://geocoding-api.open-meteo.com/v1/search` +
    `?name=${encodeURIComponent(trimmed)}` +
    `&count=10` +
    `&language=en` +
    `&format=json`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Failed to search cities.");
  }

  const data = await response.json();

  if (!data?.results) return [];

  return data.results.map((item: any) => ({
    id: item.id,
    name: item.name,
    country: item.country,
    admin1: item.admin1,
    latitude: item.latitude,
    longitude: item.longitude,
  }));
}