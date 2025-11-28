// App.js
import React from "react";
import {
  NavigationContainer,
  DefaultTheme,
  DarkTheme,
} from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { ThemeProvider, useTheme } from "./src/context/ThemeContext";
import HomeScreen from "./src/screens/HomeScreen";
import CreateNote from "./src/screens/CreateNote";
import EditNote from "./src/screens/EditNote";

const Stack = createNativeStackNavigator();

function RootNavigator() {
  const { isDark, colors } = useTheme();

  // Use RN Navigation default themes as base so fonts etc. exist
  const baseTheme = isDark ? DarkTheme : DefaultTheme;

  const navTheme = {
    ...baseTheme,
    colors: {
      ...baseTheme.colors,
      background: colors.background,
      card: colors.card,
      text: colors.text,
      primary: colors.accent,
      border: colors.border,
      notification: colors.accent,
    },
  };

  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: colors.card },
          headerTintColor: colors.text,
          headerTitleStyle: { fontWeight: "700" },
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: "Notes" }}
        />
        <Stack.Screen
          name="CreateNote"
          component={CreateNote}
          options={{ title: "Create note" }}
        />
        <Stack.Screen
          name="EditNote"
          component={EditNote}
          options={{ title: "Edit note" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <RootNavigator />
    </ThemeProvider>
  );
}
