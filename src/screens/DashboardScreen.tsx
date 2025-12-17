import React, { useContext } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { ThemeContext } from "../context/ThemeContext";
import { useNavigation } from "@react-navigation/native";
import { RootStackParamList } from "../navigation/AppNavigator";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

type NavProp = NativeStackNavigationProp<RootStackParamList>;

const DashboardScreen: React.FC = () => {
const { theme } = useContext(ThemeContext); 
const navigation = useNavigation<NavProp>(); 
const menus: string[] = ["Posts", "Profile", "Settings"]; 

const handlePress = (menu: string) => { if (menu === "Posts") navigation.navigate("Posts"); else if (menu === "Profile") navigation.navigate("Profile"); else navigation.navigate("Settings"); };
  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={[styles.title, { color: theme.text }]}>
        Welcome, Barath Kumar
      </Text>

      {menus.map((menu) => (
        <TouchableOpacity
          key={menu}
          style={[
            styles.card,
            {
              backgroundColor: theme.cardBackground,
              shadowColor: theme.text,
            },
          ]}
          activeOpacity={0.85}
          onPress={() => handlePress(menu)}
        >
          <Text style={[styles.cardText, { color: theme.text }]}>
            {menu}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

export default DashboardScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
  },

  title: {
    fontSize: 22,
    fontWeight: "600",
    marginBottom: 24,
  },

  card: {
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
    elevation: 5,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
  },

  cardText: {
    fontSize: 18,
    fontWeight: "600",
  },

  subText: {
    fontSize: 13,
    marginTop: 4,
  },
});
