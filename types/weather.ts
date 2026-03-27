export type CurrentWeather = {
  temperature_2m: number;
  apparent_temperature: number;
  relative_humidity_2m: number;
  wind_speed_10m: number;
  weather_code: number;
  is_day: number;
};

export type HourlyWeather = {
  time: string[];
  temperature_2m: number[];
  weather_code: number[];
};

export type DailyWeather = {
  time: string[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
  weather_code: number[];
};

export type WeatherResponse = {
  current: CurrentWeather;
  hourly: HourlyWeather;
  daily: DailyWeather;
};

export type DayForecast = {
  index: number;
  date: string;
  max: number;
  min: number;
  code: number;
  label: string;
  icon: string;
};

export type HourForecast = {
  time: string;
  temp: number;
  code: number;
  label: string;
  icon: string;
};
export type LocationResult = {
  id: number;
  name: string;
  country?: string;
  admin1?: string;
  latitude: number;
  longitude: number;
};