import React, { useEffect, useState } from "react";
import { View, Text, ActivityIndicator } from "react-native";
import {
  CameraView,
  useCameraPermissions,
  BarcodeScanningResult,
} from "expo-camera";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../navigation/AppNavigator";
import styles from "./ScannerScreen.styles";

type Props = NativeStackScreenProps<RootStackParamList, "Scanner">;

export default function ScannerScreen({ navigation }: Props) {
  const [permission, requestPermission] = useCameraPermissions();
  const [isReady, setIsReady] = useState(false);
  const [scanned, setScanned] = useState(false);

  useEffect(() => {
    (async () => {
      if (!permission || !permission.granted) {
        await requestPermission();
      }
    })();
  }, [permission, requestPermission]);

  const handleBarCodeScanned = (result: BarcodeScanningResult) => {
    if (scanned) return;
    setScanned(true);
    const code = result.data;
    navigation.replace("ProductForm", { code });
  };

  if (!permission) {
    return (
      <View style={styles.centerMessage}>
        <Text style={styles.messageText}>Verificando permissão da câmera...</Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.centerMessage}>
        <Text style={styles.messageText}>
          Permissão de câmera negada. Ative nas configurações do dispositivo.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView
        style={styles.camera}
        onBarcodeScanned={handleBarCodeScanned}
        onCameraReady={() => setIsReady(true)}
        barcodeScannerSettings={{
          barcodeTypes: ["qr", "ean13", "code128", "upc_a"],
        }}
      />

      {/* Overlay por cima da câmera */}
      <View style={styles.overlay}>
        <View style={styles.topOverlay} />
        <View style={styles.middleRow}>
          <View style={styles.sideOverlay} />
          <View style={styles.focusBox}>
            <View style={styles.focusBorder} />
          </View>
          <View style={styles.sideOverlay} />
        </View>
        <View style={styles.bottomOverlay}>
          {!isReady ? (
            <>
              <ActivityIndicator color="#fff" />
              <Text style={styles.hintText}>Abrindo câmera...</Text>
            </>
          ) : (
            <Text style={styles.hintText}>
              Aponte o código de barras ou QRCode dentro do quadrado
            </Text>
          )}
        </View>
      </View>
    </View>
  );
}
