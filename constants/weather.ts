import { Ionicons } from "@expo/vector-icons";

export const WEATHER_ICONS: Record<
  number,
  { label: string; icon: keyof typeof Ionicons.glyphMap }
> = {
  0: { label: "Clear Sky", icon: "sunny" },

  1: { label: "Mainly Clear", icon: "partly-sunny" },
  2: { label: "Partly Cloudy", icon: "partly-sunny" },
  3: { label: "Overcast", icon: "cloudy" },

  45: { label: "Fog", icon: "cloudy" },
  48: { label: "Rime Fog", icon: "cloudy" },

  51: { label: "Light Drizzle", icon: "rainy" },
  53: { label: "Moderate Drizzle", icon: "rainy" },
  55: { label: "Dense Drizzle", icon: "rainy" },

  61: { label: "Slight Rain", icon: "rainy" },
  63: { label: "Moderate Rain", icon: "rainy" },
  65: { label: "Heavy Rain", icon: "rainy" },

  71: { label: "Slight Snow", icon: "snow" },
  73: { label: "Moderate Snow", icon: "snow" },
  75: { label: "Heavy Snow", icon: "snow" },

  80: { label: "Rain Showers", icon: "rainy" },
  81: { label: "Moderate Showers", icon: "rainy" },
  82: { label: "Violent Showers", icon: "thunderstorm" },

  95: { label: "Thunderstorm", icon: "thunderstorm" },
};