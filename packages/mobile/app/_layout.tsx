// System-managed layout — extend in place, never rewrite from scratch.
// Keep the provider chain intact: ErrorBoundary → SafeArea → QueryClient.
// To switch navigation, replace only the <Slot /> line with <Stack /> or <Tabs />.
import { useEffect, useState } from "react";
import { Stack } from "expo-router";
import { View, ActivityIndicator } from "react-native";
import { useFonts } from "expo-font";
import { Sora_600SemiBold, Sora_700Bold } from "@expo-google-fonts/sora";
import { Manrope_400Regular, Manrope_500Medium, Manrope_700Bold } from "@expo-google-fonts/manrope";
import { AppStoreProvider, useStore } from "../lib/store";
import { Intro } from "../components/intro";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ErrorBoundary } from "../components/__ErrorBoundary";
import { isWeb, startWebSafeArea } from "../lib/__web-safe-area";

const queryClient = new QueryClient();


function ThemedStack() {
  const { colors, ready, settings } = useStore();
  const [intro, setIntro] = useState(true);
  if (!ready) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: colors.background }}>
        <ActivityIndicator color={colors.primary} />
      </View>
    );
  }
  return (
    <>
      <StatusBar style={colors.dark ? "light" : "dark"} />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }} />
      {intro && settings.intro ? <Intro onDone={() => setIntro(false)} /> : null}
    </>
  );
}

export default function RootLayout() {
  useEffect(() => {
    if (isWeb) startWebSafeArea();
  }, []);
  const [fontsLoaded] = useFonts({ Sora_600SemiBold, Sora_700Bold, Manrope_400Regular, Manrope_500Medium, Manrope_700Bold });
  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: "#EEF3F9" }}>
        <ActivityIndicator color="#0B6BCB" />
      </View>
    );
  }

  return (
    <ErrorBoundary>
        <SafeAreaProvider>
          <QueryClientProvider client={queryClient}>
            <AppStoreProvider>
              <ThemedStack />
            </AppStoreProvider>
          </QueryClientProvider>
        </SafeAreaProvider>
    </ErrorBoundary>
  );
}
