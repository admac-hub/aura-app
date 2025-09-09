import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 20,
    resizeMode: "contain",
  },
  title: {
    fontSize: 20,
    fontWeight: "600",
    color: "#fbbf24",
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 12,
    fontWeight: "400",
    color: "#94a3b8",
    marginBottom: 25,
    letterSpacing: 1,
  },
  input: {
    width: "100%",
    height: 50,
    backgroundColor: "#1e293b",
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 15,
    color: "#fff",
  },
  button: {
    width: "100%",
    height: 50,
    backgroundColor: "#14b8a6",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
    marginBottom: 15,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  link: {
    color: "#fbbf24",
    fontSize: 14,
    marginTop: 10,
    fontWeight: "500",
  },
});
