import { Stack } from 'expo-router';
import { useColorScheme } from 'react-native';
import {
  ThemeProvider,
  DarkTheme as NavDark,
  DefaultTheme as NavLight,
} from '@react-navigation/native';
import Colors from '@/constants/Colors';

import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { useMemo, useEffect } from 'react';

import * as SQLite from 'expo-sqlite';
import { useDrizzleStudio } from 'expo-drizzle-studio-plugin';
import { dbName } from '@/db';
import { useWorkouts } from '@/store';

const db = SQLite.openDatabaseSync(dbName);

export default function RootLayout() {
  const scheme = useColorScheme(); // 👈 this was missing

  useDrizzleStudio(db);
  const loadWorkouts = useWorkouts((state) => state.loadWorkouts);

  useEffect(() => {
    loadWorkouts();
  }, [loadWorkouts]);

  const light = useMemo(
    () => ({
      ...NavLight,
      colors: { ...NavLight.colors, primary: Colors.light.tint },
    }),
    []
  );

  const dark = useMemo(
    () => ({
      ...NavDark,
      colors: { ...NavDark.colors, primary: Colors.dark.tint },
    }),
    []
  );

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemeProvider value={scheme === 'dark' ? dark : light}>
        <Stack>
          <Stack.Screen name="index" options={{ title: 'Home' }} />
          <Stack.Screen name="workout/current" options={{ title: 'Workout' }} />
          <Stack.Screen name="workout/[id]" options={{ title: 'Workout' }} />
        </Stack>
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}
