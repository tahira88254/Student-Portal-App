import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FDF9F3",
  },
  headerCard: {
    backgroundColor: "#8b5e3c",
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    padding: 25,
    paddingTop: 40,
  },
  profileRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 30,
  },
  avatarCircle: {
    width: 65,
    height: 65,
    borderRadius: 33,
    backgroundColor: "#7B61FF", // Blue like your image
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "white",
  },
  avatarLabel: {
    color: "white",
    fontSize: 22,
    fontWeight: "bold",
  },
  userInfo: {
    flex: 1,
    marginLeft: 15,
  },
  userName: {
    color: "white",
    fontSize: 22,
    fontWeight: "bold",
  },
  userId: {
    color: "#E0E0E0",
    fontSize: 14,
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  statBox: {
    width: "30%",
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: 20,
    padding: 15,
    height: 110,
  },
  statTitle: {
    color: "#D7CCC8",
    fontSize: 12,
  },
  statValue: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 15,
  },
  contentBody: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#3E2723",
    marginBottom: 15,
  },
  actionCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    borderRadius: 20,
    padding: 15,
    marginBottom: 15,
    elevation: 3,
  },
  iconBg: {
    width: 50,
    height: 50,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
  },
  actionText: {
    marginLeft: 15,
    fontSize: 16,
    fontWeight: "600",
    color: "#3E2723",
  },
  bottomTab: {
    flexDirection: "row",
    height: 70,
    backgroundColor: "white",
    borderTopWidth: 1,
    borderColor: "#EEE",
    justifyContent: "space-around",
    alignItems: "center",
  },
  tabItem: {
    alignItems: "center",
  },
  tabText: {
    fontSize: 10,
    color: "gray",
  }
});