import React, { useState, useCallback } from "react";
import { View, Text, FlatList, Button } from "react-native";
import styles from "./ProductListScreen.styles";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../navigation/AppNavigator";
import { productRepository } from "../../data/ProductDI";
import { listProductsUseCase } from "../../domain/usecases/listProducts";
import { useFocusEffect } from "@react-navigation/native";
const listProducts = listProductsUseCase(productRepository);

type Props = NativeStackScreenProps<RootStackParamList, "ProductList">;

export default function ProductListScreen({ navigation }: Props) {
  const [data, setData] = useState<any[]>([]);

  useFocusEffect(
    useCallback(() => {
      listProducts().then(setData);
    }, [])
  );

  return (
    <View style={styles.container}>
      {data.length === 0 ? (
        <Text style={styles.empty}>Nenhum produto cadastrado</Text>
      ) : (
        <FlatList
          data={data}
          keyExtractor={(item) => item.code}
          // dentro do renderItem:
        renderItem={({ item }) => (
        <View style={styles.item}>
            <Text style={styles.name}>{item.name}</Text>
            <Text>Código: {item.code}</Text>
            <Text>Qtd: {item.quantity} | Valor: R$ {item.price}</Text>
            {item.description ? <Text>{item.description}</Text> : null}
        </View>
        )}
        />
      )}
      <Button title="Ler Produto" onPress={() => navigation.navigate("Scanner")} />
    </View>
  );
}
