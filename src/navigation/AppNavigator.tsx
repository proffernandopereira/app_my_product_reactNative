import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import ProductListScreen from "../presentation/screens/ProductListScreen";
import ScannerScreen from "../presentation/screens/ScannerScreen";
import ProductFormScreen from "../presentation/screens/ProductFormScreen";

export type RootStackParamList = {
  ProductList: undefined;
  Scanner: undefined;
  ProductForm: { code: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="ProductList">
        <Stack.Screen name="ProductList" component={ProductListScreen} options={{ title: "Produtos" }} />
        <Stack.Screen name="Scanner" component={ScannerScreen} options={{ title: "Scanner" }} />
        <Stack.Screen name="ProductForm" component={ProductFormScreen} options={{ title: "Cadastro" }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
