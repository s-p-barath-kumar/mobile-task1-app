import React, { useContext } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Alert } from "react-native";
import { ThemeContext } from "../context/ThemeContext";
import { AuthContext } from "../context/AuthContext";

const SettingsScreen: React.FC = () => {
    const { logout } = useContext(AuthContext);
  const { theme, toggleTheme, isDark } = useContext(ThemeContext);

  const handleEditProfile = () => Alert.alert("Edit Profile", "Profile editing not implemented in mock.");

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <TouchableOpacity style={[styles.card, { backgroundColor: theme.cardBackground }]} onPress={handleEditProfile}>
        <Text style={{ color: theme.text }}>✏️ Edit Profile</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.card, { backgroundColor: theme.cardBackground }]} onPress={toggleTheme}>
        <Text style={{ color: theme.text }}>🌓 Change Theme ({isDark ? "Dark" : "Light"})</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.card, { backgroundColor: theme.cardBackground }]} onPress={() => logout()}>
        <Text style={{ color: theme.text }}>🚪 Logout</Text>
      </TouchableOpacity>
    </View>
  );
};

export default SettingsScreen;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24 },
  card: {
    padding: 20,
    borderRadius: 12,
    marginBottom: 16,
    elevation: 2,
  },
});
