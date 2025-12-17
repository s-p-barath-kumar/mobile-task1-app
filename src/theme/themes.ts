export interface Theme {
  background: string;
  gradient: string[];
  text: string;
  textSecondary: string;
  inputBackground: string;
  buttonBackground: string;
  buttonText: string;
  cardBackground: string;
  errorText: string;
}

export const LightTheme: Theme = {
  background: "#F8F9FF",

  gradient: ["#6D4AFE", "#8B7CFF"],

  text: "#0F172A",
  textSecondary: "#64748B",

  inputBackground: "#FFFFFF",
  cardBackground: "#FFFFFF",

  buttonBackground: "#6D4AFE",
  buttonText: "#FFFFFF",

  errorText: "#EF4444",
};


export const DarkTheme: Theme = {
  background: "#0F172A",

  // Dark gradient
  gradient: ["#1E1B4B", "#312E81"],

  text: "#E5E7EB",
  textSecondary: "#9CA3AF",

  inputBackground: "#1E293B",
  cardBackground: "#1E293B",

  buttonBackground: "#6D4AFE",
  buttonText: "#FFFFFF",

  errorText: "#F87171",
};
