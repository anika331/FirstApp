import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
  },
  title: {
    color: "#e6dedeff",
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  input: {
    color: "#ffffff", 
    fontSize: 18,
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
  list: {
    marginTop: 20,
  },
  listItem: {
    color: "#ffffff",
    fontSize: 16,
    marginBottom: 5,
  },
  placeholder: {
    color: "#ffffff",
    fontSize: 12,
  }
});
