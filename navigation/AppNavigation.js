import React, { useContext } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { AppContext } from "../context/AppContext";

// Icons Import
import { MaterialCommunityIcons } from '@expo/vector-icons';

import LoginScreen from "../screens/Auth/LoginScreen";
import SignupScreen from "../screens/Auth/SignupScreen";
import HomeScreen from "../screens/HomeScreen";
import EditProfileScreen from "../screens/EditProfileScreen";
import SettingsScreen from "../screens/SettingsScreen";
import EnrolledCoursesScreen from "../screens/EnrolledCoursesScreen";

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

function HomeTabs() {
  return (
    <Tab.Navigator 
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: "#8b5e3c", // Brown theme color
        tabBarInactiveTintColor: "gray",
        tabBarStyle: {
          position: 'absolute', // Isse tab bar floating ho jata hai
          bottom: 15,          // Isse tab bar screen se thora upar move ho jayega
          left: 20,            // Side spaces
          right: 20,           // Side spaces
          elevation: 5,        // Shadow for Android
          backgroundColor: "white",
          borderRadius: 20,    // Rounded corners taake upar utha hua dikhe
          height: 70,          // Height thori barhai hai taake icons clear hon
          paddingBottom: 10,
          paddingTop: 10,
          // Shadow for iOS
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.1,
          shadowRadius: 8,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "bold",
          marginBottom: 5,
        },
        tabBarIcon: ({ color, focused }) => {
          let iconName;
          if (route.name === "Home") {
            iconName = focused ? "home" : "home-outline";
          } else if (route.name === "Courses") {
            iconName = focused ? "book-open-variant" : "book-open-blank-variant";
          } else if (route.name === "Settings") {
            iconName = focused ? "cog" : "cog-outline";
          }
          return <MaterialCommunityIcons name={iconName} size={28} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Courses" component={EnrolledCoursesScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
}

export default function AppNavigation() {
  const { user } = useContext(AppContext);

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {user ? (
          <>
            {/* Dashboard contains the Tab Navigator */}
            <Stack.Screen name="Dashboard" component={HomeTabs} />
            {/* EditProfile is a separate stack screen for full-screen view */}
            <Stack.Screen name="EditProfile" component={EditProfileScreen} />
          </>
        ) : (
          <>
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Signup" component={SignupScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}