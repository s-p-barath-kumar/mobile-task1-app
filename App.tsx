import React, { useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";
import AppNavigator from "./src/navigation/AppNavigator";
import { AuthProvider } from "./src/context/AuthContext";
import { ThemeProvider } from "./src/context/ThemeContext";
import { getFcmToken, notificationListeners, requestNotificationPermission } from "./src/services/pushNotifications";

const App = () => {
  useEffect(() => {
  requestNotificationPermission();
  getFcmToken();
  notificationListeners();
}, []);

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
