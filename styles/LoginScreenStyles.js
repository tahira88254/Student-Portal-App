import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },

  background: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  bgImage: {
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
  },

  card: {
    width: "85%",
    backgroundColor: "#F2F2F2",
    borderRadius: 20,
    padding: 25,
    alignItems: "center",
  },

  iconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#8B5E3C",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },

  iconText: {
    fontSize: 24,
    color: "#fff",
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#3E2C23",
  },

  subtitle: {
    color: "#7A7A7A",
    marginBottom: 20,
  },

  input: {
    width: "100%",
    backgroundColor: "#EDE6E2",
    borderRadius: 10,
    padding: 12,
    marginVertical: 8,
    paddingHorizontal: 15,
  },

  loginBtn: {
    width: "100%",
    backgroundColor: "#8B5E3C",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },

  loginText: {
    color: "#fff",
    fontWeight: "bold",
  },

  footerText: {
    marginTop: 15,
    color: "#7A7A7A",
  },

  signupText: {
    color: "#8B5E3C",
    fontWeight: "bold",
  },
}); 