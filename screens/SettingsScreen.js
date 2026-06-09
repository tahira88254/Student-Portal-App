import React, { useContext } from "react";
import { View, Text, TouchableOpacity, SafeAreaView, StatusBar, Switch, Alert, ScrollView } from "react-native";
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { AppContext } from "../context/AppContext";
import styles from "../styles/SettingsScreenStyles";

export default function SettingsScreen({ navigation }) {
  const { isDarkMode, toggleTheme, logout, setUser } = useContext(AppContext);

  // Logout Function with Alert
  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      { 
        text: "Logout", 
        onPress: () => {
          logout(); 
          Alert.alert("Success", "Logged out successfully!");
        },
        style: "destructive"
      },
    ]);
  };

  // Reset Data Function
  const handleReset = () => {
    Alert.alert("Reset Data", "This will clear all your profile information. Continue?", [
      { text: "Cancel", style: "cancel" },
      { 
        text: "Reset", 
        onPress: () => {
          setUser(null); 
          Alert.alert("Success", "Data reset successfully!");
        }
      },
    ]);
  };

  return (
    <SafeAreaView style={isDarkMode ? styles.darkContainer : styles.container}>
      <StatusBar barStyle={isDarkMode ? "light-content" : "dark-content"} />
      
      {/* Brown Header */}
      <View style={styles.headerBrown}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <MaterialCommunityIcons name="arrow-left" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Settings</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Dark Mode Toggle Card */}
        <View style={isDarkMode ? styles.darkCard : styles.card}>
          <View style={styles.cardLeft}>
            <View style={styles.iconCircle}>
              <MaterialCommunityIcons name="brightness-6" size={22} color="#8D6E63" />
            </View>
            <View style={styles.textContainer}>
              <Text style={isDarkMode ? styles.darkTextMain : styles.textMain}>
                {isDarkMode ? "Dark Mode" : "Light Mode"}
              </Text>
              <Text style={styles.textSub}>Toggle theme appearance</Text>
            </View>
          </View>
          <Switch 
            value={!!isDarkMode} 
            onValueChange={toggleTheme} 
            trackColor={{ false: "#D7CCC8", true: "#A1887F" }}
            thumbColor={isDarkMode ? "#5D4037" : "#F4F3F4"}
          />
        </View>

        {/* Reset Data Card - Fix applied here */}
        <TouchableOpacity style={isDarkMode ? styles.darkCard : styles.card} onPress={handleReset}>
          <View style={styles.cardLeft}>
            <View style={styles.iconCircle}>
              <MaterialCommunityIcons name="refresh" size={22} color="#8D6E63" />
            </View>
            <View style={styles.textContainer}>
              <Text style={isDarkMode ? styles.darkTextMain : styles.textMain}>Reset Data</Text>
              <Text style={styles.textSub}>Clear all saved information</Text>
            </View>
          </View>
        </TouchableOpacity>

        {/* Logout Card */}
        <TouchableOpacity 
          style={[isDarkMode ? styles.darkCard : styles.card, styles.logoutCard]} 
          onPress={handleLogout}
        >
          <View style={styles.cardLeft}>
            <View style={styles.logoutIconCircle}>
              <MaterialCommunityIcons name="logout" size={22} color="#E53935" />
            </View>
            <View style={styles.textContainer}>
              <Text style={styles.logoutTextMain}>Logout</Text>
              <Text style={styles.textSub}>Sign out from your account</Text>
            </View>
          </View>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}