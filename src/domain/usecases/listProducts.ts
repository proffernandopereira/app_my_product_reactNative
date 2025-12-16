import { ProductRepository } from "../repositories/ProductRepository";

export function listProductsUseCase(repo: ProductRepository) {
  return async () => repo.list();
}
