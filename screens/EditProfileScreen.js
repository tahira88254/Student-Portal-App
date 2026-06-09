import React, { useState, useContext } from "react";
import { View, Text, TextInput, TouchableOpacity, ScrollView, SafeAreaView, Alert } from "react-native";
import { AppContext } from "../context/AppContext";
import { MaterialCommunityIcons } from '@expo/vector-icons';
import styles from "../styles/EditProfileScreenStyles";

export default function EditProfileScreen({ navigation }) {
  const { user, setUser } = useContext(AppContext);

  // Form states based on the image fields
  const [name, setName] = useState(user?.name || "tahira");
  const [sapId, setSapId] = useState(user?.sapId || "123");
  const [semester, setSemester] = useState(user?.semester || "1st");
  const [gpa, setGpa] = useState(user?.gpa || "3");
  const [cgpa, setCgpa] = useState(user?.cgpa || "3");
  const [selectedAvatar, setSelectedAvatar] = useState(user?.avatar || "ST");

  const handleUpdate = () => {
    if (!name.trim() || !sapId.trim()) {
      Alert.alert("Error", "Name and SAP ID are required!");
      return;
    }

    // Updating context with new values
    const updatedUser = { 
      ...user, 
      name, 
      sapId, 
      semester, 
      gpa, 
      cgpa, 
      avatar: selectedAvatar 
    };
    
    setUser(updatedUser);
    Alert.alert("Success", "Profile Updated Successfully!", [
      { text: "OK", onPress: () => navigation.goBack() }
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header with Back Button */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backCircle}>
          <MaterialCommunityIcons name="arrow-left" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Edit Profile</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Profile Avatar Section */}
        <View style={styles.avatarSection}>
          <View style={styles.mainAvatar}>
            <Text style={styles.mainAvatarText}>{selectedAvatar}</Text>
            <TouchableOpacity style={styles.cameraBadge}>
              <MaterialCommunityIcons name="camera-outline" size={16} color="white" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Input Fields */}
        <View style={styles.formGroup}>
          <Text style={styles.inputLabel}>Full Name</Text>
          <TextInput 
            value={name} 
            onChangeText={setName} 
            style={styles.input} 
            placeholder="Full Name"
          />

          <Text style={styles.inputLabel}>SAP ID</Text>
          <TextInput 
            value={sapId} 
            onChangeText={setSapId} 
            style={[styles.input, { backgroundColor: '#F5F5F5' }]} // Read-only look if needed
            keyboardType="numeric"
            editable={false} // Match image where SAP ID looks locked
          />

          <Text style={styles.inputLabel}>Semester</Text>
          <TextInput 
            value={semester} 
            onChangeText={setSemester} 
            style={styles.input} 
            placeholder="e.g. 5th"
          />

          <View style={styles.rowInputs}>
            <View style={{ width: '48%' }}>
              <Text style={styles.inputLabel}>GPA</Text>
              <TextInput 
                value={gpa} 
                onChangeText={setGpa} 
                style={styles.input} 
                keyboardType="decimal-pad"
              />
            </View>
            <View style={{ width: '48%' }}>
              <Text style={styles.inputLabel}>CGPA</Text>
              <TextInput 
                value={cgpa} 
                onChangeText={setCgpa} 
                style={styles.input} 
                keyboardType="decimal-pad"
              />
            </View>
          </View>
        </View>

        {/* Update Button */}
        <TouchableOpacity style={styles.updateButton} onPress={handleUpdate}>
          <MaterialCommunityIcons name="content-save-outline" size={20} color="white" style={{ marginRight: 8 }} />
          <Text style={styles.updateButtonText}>Update Profile</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}