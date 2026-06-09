import React from "react";
import { View, Text, TouchableOpacity } from "react-native";

export default function CourseCard({ course }) {
  return (
    <TouchableOpacity style={{ marginBottom: 10 }}>
      <View
        style={{
          backgroundColor: "#eee",
          padding: 15,
          borderRadius: 10,
        }}
      >
        <Text style={{ fontSize: 18 }}>{course.name}</Text>
        <Text>{course.timing}</Text>
      </View>
    </TouchableOpacity>
  );
}