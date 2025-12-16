import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 8 },
  label: { fontWeight: "bold", color: "#444" },
  code: { marginBottom: 10, fontWeight: "600" },
  input: {
    borderWidth: 1,
    borderRadius: 6,
    padding: 10,
    borderColor: "#aaa",
    fontSize: 15,
  },
});
