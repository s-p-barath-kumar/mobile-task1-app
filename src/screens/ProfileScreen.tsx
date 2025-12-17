import React, { useContext } from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import { ThemeContext } from "../context/ThemeContext";
import { useNavigation, NavigationProp } from "@react-navigation/native";

type RootStackParamList = {
  Settings: undefined;
  Profile: undefined;
};

const ProfileScreen: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();

  const user = {
    name: "Barath Kumar",
    email: "spbarathkum@gmail.com",
    phone: "9463446464",
    avatar: "https://i.pravatar.cc/150?img=12",
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Image source={{ uri: user.avatar }} style={styles.avatar} />
      <Text style={[styles.name, { color: theme.text }]}>{user.name}</Text>
      <Text style={[styles.email, { color: theme.text }]}>{user.email}</Text>

      <TouchableOpacity onPress={() => navigation.navigate("Settings")}>
        <Text style={{ color: theme.buttonBackground, marginTop: 20, fontWeight: "600" }}>⚙️ Settings</Text>
      </TouchableOpacity>
    </View>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", padding: 24 },
  avatar: { width: 120, height: 120, borderRadius: 60, marginBottom: 16 },
  name: { fontSize: 22, fontWeight: "bold" },
  email: { fontSize: 16, marginBottom: 20 },
});
