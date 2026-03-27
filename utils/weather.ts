import { WEATHER_ICONS } from "@/constants/weather";
import { DayForecast, HourForecast, WeatherResponse } from "@/types/weather";

export function getWeatherInfo(code: number) {
  return WEATHER_ICONS[code] || {
    label: "Unknown",
    icon: "help-circle",
  };
}

export function formatDay(dateString: string) {
  return new Date(dateString).toLocaleDateString([], {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

export function formatHour(dateString: string) {
  return new Date(dateString).toLocaleTimeString([], {
    hour: "numeric",
    hour12: true,
  });
}

export function isToday(dateString: string) {
  const today = new Date();
  const date = new Date(dateString);

  return (
    today.getFullYear() === date.getFullYear() &&
    today.getMonth() === date.getMonth() &&
    today.getDate() === date.getDate()
  );
}

export function buildDailyForecast(data: WeatherResponse): DayForecast[] {
  return data.daily.time.map((date, index) => {
    const info = getWeatherInfo(data.daily.weather_code[index]);

    return {
      index,
      date,
      max: data.daily.temperature_2m_max[index],
      min: data.daily.temperature_2m_min[index],
      code: data.daily.weather_code[index],
      label: info.label,
      icon: info.icon,
    };
  });
}

export function buildHourlyForecastForDay(
  data: WeatherResponse,
  targetDate: string
): HourForecast[] {
  const result: HourForecast[] = [];

  for (let i = 0; i < data.hourly.time.length; i++) {
    const time = data.hourly.time[i];

    if (!time.startsWith(targetDate)) continue;

    const info = getWeatherInfo(data.hourly.weather_code[i]);

    result.push({
      time,
      temp: data.hourly.temperature_2m[i],
      code: data.hourly.weather_code[i],
      label: info.label,
      icon: info.icon,
    });
  }

  return result;
}