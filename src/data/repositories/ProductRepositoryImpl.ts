import { Product } from "../../domain/entities/Product";
import { ProductRepository } from "../../domain/repositories/ProductRepository";
import * as ds from "../datasources/LocalProductDataSource";

export class ProductRepositoryImpl implements ProductRepository {
  async save(product: Product): Promise<void> {
    await ds.save(product);
  }
  async list(): Promise<Product[]> {
    return ds.list();
  }
}
