import { useColorScheme } from "react-native";

import colors from "@/constants/colors";

export function useColors() {
  const scheme = useColorScheme();
  const palette =
    scheme === "light"
      ? colors.light
      : (colors as Record<string, typeof colors.light>).dark;
  return { ...palette, radius: colors.radius };
}
