import { PoolClient } from "pg";
import { ProductRepositoryPort } from "../../domain/ports/product-repository.port";
import { ProductRequest, ProductResponse } from "../../domain/models/products.models";

export class PostgresProductRepository implements ProductRepositoryPort {

  constructor(
    private readonly client: PoolClient
  ) { }

  async list(companyId: string, sedeId: string): Promise<ProductResponse[]> {
    const query = 'SELECT * FROM core.list_products_by_sede($1, $2)';
    const result = await this.client.query(query, [companyId,sedeId]);

    return result.rows.map((row) => ({
      id: row.id,
      sku: row.sku,
      barcode: row.barcode,
      name: row.name,
      description: row.description,
      category: row.category,
      brand: row.brand,
      purchasePrice: Number(row.purchase_price),
      salePrice: Number(row.sale_price),
      stock: Number(row.stock),
      minimumStock: Number(row.minimum_stock),
      unit: row.unit,
      active: row.active,
    }));
  }

  async create(product: ProductRequest): Promise<boolean> {
    const query = 'SELECT core.create_products($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, NULL) AS product_id';
    const result = await this.client.query(query, [product.companyId, product.name, product.description, product.sedeId, product.category, product.sku, product.barcode, product.brand, product.purchasePrice, product.salePrice, product.stock, product.minimumStock, product.unit, product.active]);
    return result.rows[0]?.product_id != null;
  }

  async findById(docId: string): Promise<ProductResponse | null> {
    const query = 'SELECT * FROM products WHERE id = $1';
    const result = await this.client.query(query, [docId]);

    if (result.rows.length === 0) {
      return null;
    }

    const row = result.rows[0];
    return {
      id: row.id,
      name: row.name,
      sku: row.sku,
      barcode: row.barcode,
      description: row.description,
      category: row.category,
      brand: row.brand,
      purchasePrice: Number(row.purchase_price),
      salePrice: Number(row.sale_price),
      stock: Number(row.stock),
      minimumStock: Number(row.minimum_stock),
      unit: row.unit,
      active: row.active,
    };
  }

}