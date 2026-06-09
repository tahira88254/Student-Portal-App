import { StyleSheet } from "react-native";

export default StyleSheet.create({

  background: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  },

  overlay: {
    flex: 1,
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    padding: 20
  },

  card: {
    width: "90%",
    backgroundColor: "rgba(255,255,255,0.95)",
    padding: 30,
    borderRadius: 20
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 5
  },

  subtitle: {
    textAlign: "center",
    color: "#777",
    marginBottom: 25
  },

  input: {
    width: "100%",
    height: 50,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 18,
    backgroundColor: "#fff"
  },

  button: {
    width: "100%",
    height: 50,
    backgroundColor: "#8b5e3c",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16
  },

  loginText: {
    textAlign: "center",
    marginTop: 20,
    color: "#8b5e3c",   // brown color
    fontSize: 14,
    fontWeight: "500"
  }

});
