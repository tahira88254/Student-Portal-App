import React, { useState, useContext } from "react";
import { View, Text, TouchableOpacity, ScrollView, SafeAreaView, StatusBar } from "react-native";
import { AppContext } from "../context/AppContext";
import { MaterialCommunityIcons } from '@expo/vector-icons';
import styles from "../styles/HomeScreenStyles";

export default function HomeScreen({ navigation }) {
  const { user } = useContext(AppContext);
  
  // State to track which tab is currently active
  const [activeTab, setActiveTab] = useState("Home");

  // Helper component for Tab Items with Active/Hover Color
  const TabItem = ({ icon, label, target }) => {
    const isActive = activeTab === label;
    const activeColor = "#8b5e3c"; // Brown color for active/hover
    const inactiveColor = "#9E9E9E"; // Gray color for inactive

    return (
      <TouchableOpacity 
        style={styles.tabItem} 
        onPress={() => {
          setActiveTab(label);
          if (target && target !== "Home") {
            navigation.navigate(target);
          }
        }}
      >
        <MaterialCommunityIcons 
          name={icon} 
          size={28} 
          color={isActive ? activeColor : inactiveColor} 
        />
        <Text style={[
          styles.tabText, 
          { color: isActive ? activeColor : inactiveColor, fontWeight: isActive ? 'bold' : '500' }
        ]}>
          {label}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF" />
      
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Profile Section */}
        <View style={styles.headerCard}>
          <View style={styles.profileRow}>
            <View style={styles.avatarCircle}>
              <Text style={styles.avatarLabel}>{user?.avatar || "JD"}</Text>
            </View>
            <View style={styles.userInfo}>
              <Text style={styles.userName}>{user?.name || "Tahira"}</Text>
              <Text style={styles.userId}>SAP ID: {user?.sapId || "123"}</Text>
            </View>
          </View>

          {/* Academic Stats */}
          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statTitle}>Semester</Text>
              <Text style={styles.statValue}>{user?.semester || "1st"}</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statTitle}>GPA</Text>
              <Text style={styles.statValue}>{user?.gpa || "3.5"}</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statTitle}>CGPA</Text>
              <Text style={styles.statValue}>{user?.cgpa || "3.5"}</Text>
            </View>
          </View>
        </View>

        {/* Action Cards */}
        <View style={styles.contentBody}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          
          <TouchableOpacity style={styles.actionCard} onPress={() => navigation.navigate("EditProfile")}>
            <View style={[styles.iconBg, {backgroundColor: '#8b5e3c'}]}>
              <MaterialCommunityIcons name="account-edit" size={24} color="white" />
            </View>
            <Text style={styles.actionText}>Edit Profile</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionCard} onPress={() => navigation.navigate("Courses")}>
            <View style={[styles.iconBg, {backgroundColor: '#8b5e3c'}]}>
              <MaterialCommunityIcons name="book-open-variant" size={24} color="white" />
            </View>
            <Text style={styles.actionText}>Enrolled Courses</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionCard} onPress={() => navigation.navigate("Settings")}>
            <View style={[styles.iconBg, {backgroundColor: '#F5E6D3'}]}>
              <MaterialCommunityIcons name="cog-outline" size={24} color="#8b5e3c" />
            </View>
            <Text style={styles.actionText}>Settings</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* FIXED BOTTOM NAVIGATION TAB */}
      
    </SafeAreaView>
  );
}