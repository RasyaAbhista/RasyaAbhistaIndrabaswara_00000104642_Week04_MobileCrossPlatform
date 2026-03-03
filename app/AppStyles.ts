import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  scrollContainer: {
    padding: 10,
    alignItems: "center",
  },
  card: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    width: 330,
    marginBottom: 10,
    backgroundColor: "#fff",
  },
  avatar: {
    width: 75,
    height: 75,
    borderRadius: 50,
  },
  textContainer: {
    marginLeft: 10,
  },
  boldText: {
    fontWeight: "bold",
    fontSize: 16,
  },
});

export default styles;