import { StyleSheet } from "react-native";

const overlayColor = "rgba(0,0,0,0.5)";
const focusBoxSize = 250;

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  camera: {
    flex: 1,
    width: "100%",
  },
  // Mensagens simples (sem câmera)
  centerMessage: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
    backgroundColor: "#000",
  },
  messageText: {
    color: "#fff",
    textAlign: "center",
  },

  // Overlay
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "space-between",
  },
  topOverlay: {
    flex: 1,
    backgroundColor: overlayColor,
  },
  middleRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  sideOverlay: {
    flex: 1,
    backgroundColor: overlayColor,
  },
  focusBox: {
    width: focusBoxSize,
    height: focusBoxSize,
    justifyContent: "center",
    alignItems: "center",
  },
  focusBorder: {
    width: focusBoxSize - 8,
    height: focusBoxSize - 8,
    borderWidth: 3,
    borderRadius: 12,
    borderColor: "#00FFAA",
  },
  bottomOverlay: {
    padding: 16,
    backgroundColor: overlayColor,
    alignItems: "center",
  },
  hintText: {
    marginTop: 8,
    color: "#fff",
    textAlign: "center",
  },
});
