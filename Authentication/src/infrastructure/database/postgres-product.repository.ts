import { PoolClient } from "pg";
import { ProductRepositoryPort } from "../../domain/ports/product-repository.port";
import { ProductRequest, ProductResponse, UpdateProductRequest } from "../../domain/models/products.models";

export class PostgresProductRepository implements ProductRepositoryPort {

  constructor(
    private readonly client: PoolClient
  ) { }

  async list(companyId: string, sedeId: string): Promise<ProductResponse[]> {
    const query = 'SELECT * FROM core.list_products_by_sede($1, $2)';
    const result = await this.client.query(query, [companyId, sedeId]);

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

  async findById(
    companyId: string,
    sedeId: string,
    id: string
  ): Promise<ProductResponse> {

    const query = `
    SELECT core.get_product_by_id($1, $2, $3) AS product
  `;

    const result = await this.client.query(query, [
      companyId,
      sedeId,
      id
    ]);

    const product = result.rows[0]?.product;

    if (!product) {
      throw new Error('Product not found');
    }

    return {
      id: product.id,
      name: product.name,
      sku: product.sku,
      barcode: product.barcode,
      description: product.description,
      category: product.category,
      brand: product.brand,
      purchasePrice: Number(product.purchase_price ?? 0),
      salePrice: Number(product.sale_price ?? 0),
      stock: Number(product.stock ?? 0),
      minimumStock: Number(product.minimum_stock ?? 0),
      unit: product.unit,
      active: product.active,
    };
  }

  async updateProduct(companyId: string, sedeId: string, data: UpdateProductRequest): Promise<ProductResponse> {
    const query = `SELECT core.update_product_by_id($1, $2, $3) AS product`;
    const result = await this.client.query(query, [companyId, sedeId, data]);
    const product = result.rows[0]?.product;

    if (!product) {
      throw new Error('Product not found');
    }

    return {
      id: product.id,
      name: product.name,
      sku: product.sku,
      barcode: product.barcode,
      description: product.description,
      category: product.category,
      brand: product.brand,
      purchasePrice: Number(product.purchase_price ?? 0),
      salePrice: Number(product.sale_price ?? 0),
      stock: Number(product.stock ?? 0),
      minimumStock: Number(product.minimum_stock ?? 0),
      unit: product.unit,
      active: product.active,
    };

  }

}