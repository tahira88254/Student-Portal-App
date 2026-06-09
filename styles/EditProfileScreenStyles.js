import { StyleSheet, Dimensions } from "react-native";

const { width } = Dimensions.get("window");

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FDF8F5", // Light cream background
  },
  header: {
    backgroundColor: "#8b5e3c", // Main Brown theme
    height: 120,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 40,
  },
  backCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    justifyContent: "center",
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "white",
    marginLeft: 15,
  },
  scrollContent: {
    paddingBottom: 30,
  },
  avatarSection: {
    alignItems: "center",
    marginTop: -40, // Header ke thora upar overlap karne ke liye
    marginBottom: 20,
  },
  mainAvatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#8b5e3c",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 4,
    borderColor: "white",
    elevation: 5,
    position: "relative",
  },
  mainAvatarText: {
    color: "white",
    fontSize: 32,
    fontWeight: "bold",
  },
  cameraBadge: {
    position: "absolute",
    bottom: 0,
    right: 0,
    backgroundColor: "#6D4C41",
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "white",
  },
  formGroup: {
    paddingHorizontal: 25,
    marginTop: 10,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#5D4037",
    marginBottom: 8,
    marginTop: 15,
  },
  input: {
    backgroundColor: "#FFFBF9",
    borderWidth: 1,
    borderColor: "#E0D4CD",
    borderRadius: 12,
    paddingHorizontal: 15,
    height: 50,
    color: "#3E2723",
    fontSize: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  rowInputs: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
  },
  updateButton: {
    backgroundColor: "#8b5e3c",
    flexDirection: "row",
    marginHorizontal: 25,
    height: 55,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 35,
    elevation: 4,
    shadowColor: "#8b5e3c",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  updateButtonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  }
});