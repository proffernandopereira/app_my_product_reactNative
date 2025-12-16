import React, { useState } from "react";
import { Text, TextInput, Button, View, Alert } from "react-native";
import styles from "./ProductFormScreen.styles";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../navigation/AppNavigator";
import { productRepository } from "../../data/ProductDI";
import { saveProductUseCase } from "../../domain/usecases/saveProduct";

type Props = NativeStackScreenProps<RootStackParamList, "ProductForm">;

const saveProduct = saveProductUseCase(productRepository);

export default function ProductFormScreen({ route, navigation }: Props) {
  const { code } = route.params;

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");

  async function handleSave() {
    const qty = Number(quantity.replace(",", "."));
    const val = Number(price.replace(",", "."));

    if (!name || isNaN(qty) || isNaN(val)) {
      Alert.alert("Atenção", "Preencha nome, quantidade e valor corretamente.");
      return;
    }

    await saveProduct({
      code,
      name,
      description,
      quantity: qty,
      price: val,
      createdAt: Date.now(),
    });

    navigation.replace("ProductList");
  }

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Código lido:</Text>
      <Text style={styles.code}>{code}</Text>

      <TextInput
        placeholder="Nome do produto"
        style={styles.input}
        value={name}
        onChangeText={setName}
      />

      <TextInput
        placeholder="Descrição"
        style={styles.input}
        value={description}
        onChangeText={setDescription}
      />

      <TextInput
        placeholder="Quantidade"
        style={styles.input}
        value={quantity}
        onChangeText={setQuantity}
        keyboardType="numeric"
      />

      <TextInput
        placeholder="Valor (ex: 19.90)"
        style={styles.input}
        value={price}
        onChangeText={setPrice}
        keyboardType="numeric"
      />

      <Button title="Salvar" onPress={handleSave} />
    </View>
  );
}
