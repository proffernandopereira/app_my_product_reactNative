import AsyncStorage from "@react-native-async-storage/async-storage";
import { Product } from "../../domain/entities/Product";

const KEY = "@products";

export async function save(product: Product): Promise<void> {
  const stored = await AsyncStorage.getItem(KEY);
  const list: Product[] = stored ? JSON.parse(stored) : [];
  list.push(product);
  await AsyncStorage.setItem(KEY, JSON.stringify(list));
}

export async function list(): Promise<Product[]> {
  const stored = await AsyncStorage.getItem(KEY);
  return stored ? JSON.parse(stored) : [];
}
