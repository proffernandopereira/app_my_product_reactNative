import { Product } from "../entities/Product";
import { ProductRepository } from "../repositories/ProductRepository";

export function saveProductUseCase(repo: ProductRepository) {
  return async (product: Product) => repo.save(product);
}
