import { StyleSheet, useColorScheme } from "react-native";
import { LightColors, DarkColors, Spacing, Radius, Typography } from "./theme";

export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: LightColors.background,
    padding: Spacing.md,
  },
  card: {
    backgroundColor: LightColors.surface,
    borderRadius: Radius.md,
    padding: Spacing.md,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  buttonPrimary: {
    backgroundColor: LightColors.primary,
    paddingVertical: Spacing.sm + 4,
    paddingHorizontal: Spacing.md,
    borderRadius: Radius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonSecondary: {
    backgroundColor: LightColors.secondary,
    paddingVertical: Spacing.sm + 4,
    paddingHorizontal: Spacing.md,
    borderRadius: Radius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: {
    ...Typography.button,
    letterSpacing: 0.5,
  },
  textHeading: { ...Typography.heading, color: LightColors.textHeading },
  textBody: { ...Typography.body, color: LightColors.textBody },
  textMuted: { ...Typography.caption, color: LightColors.textMuted },
});

// ✅ Pick colors depending on theme mode
export const getThemeColors = (mode: "light" | "dark" = "light") =>
  mode === "dark" ? DarkColors : LightColors;

// ✅ Hook to auto-detect theme from system
export const useThemeColors = () => {
  const scheme = useColorScheme();
  return getThemeColors(scheme === "dark" ? "dark" : "light");
};
