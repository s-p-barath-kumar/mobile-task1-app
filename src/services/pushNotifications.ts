import messaging from "@react-native-firebase/messaging";
import { Alert } from "react-native";

// Ask permission
export const requestNotificationPermission = async (): Promise<void> => {
  const status = await messaging().requestPermission();
  console.log("Permission status:", status);
};

// Get FCM token
export const getFcmToken = async (): Promise<string | null> => {
  try {
    const token = await messaging().getToken();
    console.log("FCM Token:", token);
    return token;
  } catch (error) {
    console.log("Token error", error);
    return null;
  }
};

// Foreground & background handlers
export const notificationListeners = (): void => {
  messaging().onMessage(async remoteMessage => {
    Alert.alert(
      remoteMessage.notification?.title || "Notification",
      remoteMessage.notification?.body || ""
    );
  });

  messaging().setBackgroundMessageHandler(async remoteMessage => {
    console.log("Background message:", remoteMessage);
  });
};
