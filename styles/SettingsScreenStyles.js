import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFBFA",
  },
  darkContainer: {
    flex: 1,
    backgroundColor: "#121212",
  },
  headerBrown: {
    backgroundColor: "#8D6E63",
    height: 140,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    paddingHorizontal: 20,
    paddingTop: 50,
    flexDirection: "row",
    alignItems: "center",
  },
  backButton: {
    backgroundColor: "rgba(255,255,255,0.2)",
    padding: 8,
    borderRadius: 20,
  },
  headerTitle: {
    color: "white",
    fontSize: 22,
    fontWeight: "bold",
    marginLeft: 15,
  },
  content: {
    padding: 20,
    marginTop: -20,
  },
  card: {
    backgroundColor: "white",
    borderRadius: 15,
    padding: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 15,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  darkCard: {
    backgroundColor: "#1E1E1E",
    borderRadius: 15,
    padding: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 15,
  },
  cardLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconCircle: {
    width: 45,
    height: 45,
    borderRadius: 12,
    backgroundColor: "#F5F5F5",
    justifyContent: "center",
    alignItems: "center",
  },
  logoutIconCircle: {
    width: 45,
    height: 45,
    borderRadius: 12,
    backgroundColor: "#FFEBEE",
    justifyContent: "center",
    alignItems: "center",
  },
  textContainer: {
    marginLeft: 15,
  },
  textMain: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#3E2723",
  },
  darkTextMain: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#D7CCC8",
  },
  logoutTextMain: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#E53935",
  },
  textSub: {
    fontSize: 12,
    color: "#9E9E9E",
    marginTop: 2,
  },
  logoutCard: {
    borderColor: "#FFCDD2",
    borderWidth: 1,
  },
});