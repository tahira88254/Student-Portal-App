import React, { useState, useContext } from "react";
import { View, Text, TextInput, TouchableOpacity, ImageBackground, Alert } from "react-native";
import { AppContext } from "../../context/AppContext";
import styles from "../../styles/LoginScreenStyles";

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useContext(AppContext);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Details lazmi bharain");
      return;
    }
    const userData = { name: "Student", email, sapId: "12345", semester: "5th", gpa: "3.5", cgpa: "3.4" };
    await login(userData);
  };

  return (
    <View style={styles.container}>
      <ImageBackground source={require("../../assets/images/bg.png")} style={styles.background}>
        <View style={styles.card}>
          <View style={styles.iconCircle}><Text style={{fontSize: 40}}>🎓</Text></View>
          <Text style={styles.title}>Student Portal</Text>
          
          <TextInput 
            placeholder="Email" 
            value={email} 
            onChangeText={setEmail} 
            style={styles.input} 
            placeholderTextColor="#8D6E63"
            keyboardType="email-address"
          />
          
          <TextInput 
            placeholder="Password" 
            value={password} 
            secureTextEntry={true} 
            onChangeText={setPassword} 
            style={styles.input} 
            placeholderTextColor="#8D6E63"
          />
          
          <TouchableOpacity style={styles.loginBtn} onPress={handleLogin}>
            <Text style={styles.loginText}>Login</Text>
          </TouchableOpacity>

          {/* Signup Link Section */}
          <TouchableOpacity 
            style={{ marginTop: 20 }} 
            onPress={() => navigation.navigate("Signup")}
          >
            <Text style={styles.footerText}>
              Don't have an account? <Text style={styles.signupText}>Sign Up</Text>
            </Text>
          </TouchableOpacity>

        </View>
      </ImageBackground>
    </View>
  );
}