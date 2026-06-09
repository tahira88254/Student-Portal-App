import React, { useState } from "react";
import { View, Text, FlatList, TouchableOpacity, SafeAreaView, StatusBar } from "react-native";
import { MaterialCommunityIcons } from '@expo/vector-icons';
import styles from "../styles/EnrolledCoursesScreenStyles";

const courses = [
  { id: "1", name: "Mobile Application Development", timing: "Mon, Wed, Fri - 9:00 AM", credits: "3 Credits", icon: "cellphone-iphone", instructor: "Dr. Sarah Johnson" },
  { id: "2", name: "Operating Systems", timing: "Tue, Thu - 10:30 AM", credits: "4 Credits", icon: "laptop", instructor: "Prof. Ahmed Ali" },
  { id: "3", name: "Machine Learning", timing: "Mon, Wed - 2:00 PM", credits: "3 Credits", icon: "robot-happy-outline", instructor: "Dr. Usman Khan" },
  { id: "4", name: "Database Systems", timing: "Tue, Thu - 1:00 PM", credits: "3 Credits", icon: "database", instructor: "Ms. Faiza Maryam" },
  { id: "5", name: "Data Structures", timing: "Mon, Wed, Fri - 11:00 AM", credits: "4 Credits", icon: "chart-tree", instructor: "Prof. Irfan Lodhi" },
  { id: "6", name: "Artificial Intelligence", timing: "Tue, Thu - 3:30 PM", credits: "3 Credits", icon: "brain", instructor: "Dr. Zeeshan" },
  { id: "7", name: "Software Engineering", timing: "Wed, Fri - 4:00 PM", credits: "3 Credits", icon: "cog-outline", instructor: "Mr. Kashif" },
];

export default function EnrolledCoursesScreen({ navigation }) {
  const [expandedId, setExpandedId] = useState(null);

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const renderCourseItem = ({ item }) => {
    const isExpanded = expandedId === item.id;

    return (
      <TouchableOpacity 
        style={styles.courseCard} 
        onPress={() => toggleExpand(item.id)}
        activeOpacity={0.7}
      >
        <View style={styles.cardMainRow}>
          {/* Left Icon Section */}
          <View style={styles.iconContainer}>
            <MaterialCommunityIcons name={item.icon} size={32} color="black" />
          </View>

          {/* Right Info Section */}
          <View style={styles.infoContainer}>
            <Text style={styles.courseName}>{item.name}</Text>
            
            <View style={styles.timeRow}>
              <MaterialCommunityIcons name="clock-outline" size={16} color="#8b5e3c" />
              <Text style={styles.timeText}>{item.timing}</Text>
            </View>

            {/* Credit Badge */}
            <View style={styles.creditBadge}>
              <Text style={styles.creditText}>{item.credits}</Text>
            </View>

            {/* Expanded Details */}
            {isExpanded && (
              <View style={styles.expandedDetails}>
                <View style={styles.divider} />
                <Text style={styles.instructorText}>
                  Instructor: <Text style={{fontWeight: '700'}}>{item.instructor}</Text>
                </Text>
              </View>
            )}
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <MaterialCommunityIcons name="arrow-left" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Enrolled Courses</Text>
      </View>

      <FlatList
        data={courses}
        renderItem={renderCourseItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listPadding}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}