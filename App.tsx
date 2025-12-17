import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import AppNavigator from "./src/navigation/AppNavigator";
import { AuthProvider } from "./src/context/AuthContext";
import { ThemeProvider } from "./src/context/ThemeContext";

const App = () => {
  return (
    <AuthProvider>
      <ThemeProvider>
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
      </ThemeProvider>
    </AuthProvider>
  );
};

export default App;
