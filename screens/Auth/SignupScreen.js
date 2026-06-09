import React, { useState, useContext } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert, ImageBackground, SafeAreaView } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Picker } from '@react-native-picker/picker'; 
import { AppContext } from "../../context/AppContext";
import styles from "../../styles/SignupScreenStyles";

export default function SignupScreen() {
  const navigation = useNavigation();
  const { login } = useContext(AppContext);
  const [step, setStep] = useState(1);
  
  // Input States
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [sapId, setSapId] = useState("");
  const [semester, setSemester] = useState("1st Semester");
  const [gpa, setGpa] = useState("3.8");
  const [cgpa, setCgpa] = useState("3.7");
  const [selectedAvatar, setSelectedAvatar] = useState(null);

  // Email Validation Logic
  const validateEmail = (email) => {
    return String(email)
      .toLowerCase()
      .match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
  };

  const handleNext = () => {
    // --- Step 1 Validations ---
    if (step === 1) {
      if (!name.trim() || !email.trim() || !password.trim()) {
        return Alert.alert("Error", "Please fill the required details!");
      }
      if (!validateEmail(email)) {
        return Alert.alert("Invalid Email", "Please enter a valid university email!");
      }
      if (password.length < 8) {
        return Alert.alert("Weak Password", "Password must be at least 8 characters long!");
      }
    }
    
    // --- Step 2 Validations ---
    if (step === 2) {
      if (!sapId.trim()) {
        return Alert.alert("Error", "Please fill the required details!");
      }
    }
    
    setStep(step + 1);
  };

  const handleFinalSignup = async () => {
    if (!selectedAvatar) {
      return Alert.alert("Error", "Please select an avatar!");
    }
    
    try {
      const userData = { name, email, sapId, semester, gpa, cgpa, avatar: selectedAvatar };
      await login(userData);
      
      Alert.alert("Success", "Account created successfully!", [
        { text: "OK", onPress: () => navigation.navigate("Home") }
      ]);
    } catch (e) {
      Alert.alert("Error", "Something went wrong!");
    }
  };

  return (
    <ImageBackground source={require("../../assets/images/bg.png")} style={styles.background}>
      <SafeAreaView style={styles.overlay}>
        <View style={styles.card}>
          {/* Top Graduation Icon */}
          <View style={styles.iconCircle}>
            <Text style={{fontSize: 40}}>🎓</Text>
          </View>
          
          <Text style={styles.title}>Student Portal</Text>

          {/* STEP 1: Basic Info */}
          {step === 1 && (
            <View style={{width: '100%', alignItems: 'center'}}>
              <Text style={styles.subtitle}>Create your account</Text>
              <TextInput 
                placeholder="Full Name" 
                value={name} 
                onChangeText={setName} 
                style={styles.input} 
                placeholderTextColor="#8D6E63"
              />
              <TextInput 
                placeholder="student@university.edu" 
                value={email} 
                onChangeText={setEmail} 
                style={styles.input} 
                keyboardType="email-address"
                autoCapitalize="none"
                placeholderTextColor="#8D6E63"
              />
              <TextInput 
                placeholder="Password (8+ characters)" 
                value={password} 
                onChangeText={setPassword} 
                secureTextEntry 
                style={styles.input} 
                placeholderTextColor="#8D6E63"
              />
              <TouchableOpacity style={styles.button} onPress={handleNext}>
                <Text style={styles.buttonText}>Continue</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* STEP 2: Academic Details */}
          {step === 2 && (
            <View style={{width: '100%', alignItems: 'center'}}>
              <Text style={styles.subtitle}>Academic Details</Text>
              
              <TextInput 
                placeholder="SAP ID" 
                value={sapId} 
                onChangeText={setSapId} 
                style={styles.input} 
                keyboardType="numeric"
                placeholderTextColor="#8D6E63"
              />
              
              {/* Semester Dropdown */}
              <View style={[styles.input, { justifyContent: 'center', paddingHorizontal: 0 }]}>
                <Picker
                  selectedValue={semester}
                  onValueChange={(itemValue) => setSemester(itemValue)}
                  style={{ width: '100%', color: '#3E2723' }}
                  dropdownIconColor="#8b5e3c"
                >
                  {[1,2,3,4,5,6,7,8].map(num => (
                    <Picker.Item 
                      key={num} 
                      label={`${num}${num===1?'st':num===2?'nd':num===3?'rd':'th'} Semester`} 
                      value={`${num} Semester`} 
                    />
                  ))}
                </Picker>
              </View>

              <View style={{flexDirection: 'row', justifyContent: 'space-between', width: '100%'}}>
                 <TextInput placeholder="GPA" value={gpa} onChangeText={setGpa} style={[styles.input, {width: '48%'}]} keyboardType="numeric" placeholderTextColor="#8D6E63" />
                 <TextInput placeholder="CGPA" value={cgpa} onChangeText={setCgpa} style={[styles.input, {width: '48%'}]} keyboardType="numeric" placeholderTextColor="#8D6E63" />
              </View>

              <TouchableOpacity style={[styles.button, {backgroundColor: '#FFF', borderWidth: 1, borderColor: '#D7CCC8', marginBottom: 10}]} onPress={() => setStep(1)}>
                <Text style={[styles.buttonText, {color: '#8b5e3c'}]}>Back</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.button} onPress={handleNext}>
                <Text style={styles.buttonText}>Continue</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* STEP 3: Avatar Selection */}
          {step === 3 && (
            <View style={{width: '100%', alignItems: 'center'}}>
              <Text style={styles.subtitle}>Choose your avatar</Text>
              <View style={styles.avatarGrid}>
                 {['JD', 'JS', 'AJ', 'SW'].map(item => (
                   <TouchableOpacity 
                     key={item} 
                     onPress={() => setSelectedAvatar(item)}
                     style={[
                       styles.avatarBox, 
                       selectedAvatar === item && {borderColor: '#3E2723', borderWidth: 3, transform: [{scale: 1.05}]}
                     ]}
                   >
                     <Text style={styles.avatarText}>{item}</Text>
                   </TouchableOpacity>
                 ))}
              </View>

              <TouchableOpacity style={[styles.button, {backgroundColor: '#FFF', borderWidth: 1, borderColor: '#D7CCC8', marginBottom: 10}]} onPress={() => setStep(2)}>
                <Text style={[styles.buttonText, {color: '#8b5e3c'}]}>Back</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.button} onPress={handleFinalSignup}>
                <Text style={styles.buttonText}>Create Account</Text>
              </TouchableOpacity>
            </View>
          )}

          <TouchableOpacity onPress={() => navigation.navigate("Login")} style={{marginTop: 15}}>
            <Text style={styles.loginText}>
              Already have an account? <Text style={styles.loginLink}>Login</Text>
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
}