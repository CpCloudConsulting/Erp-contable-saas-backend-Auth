
import {
  Bonus,
  BonusRequest,
  CreditNote,
  CreditNoteRequest,
  Payment,
  PaymentRequest,
  StylistEarningsByIdResponse,
  StylistEarningsDailyResponse,
  StylistRequest,
  StylistResponse,
  UpdateStylistRequest
} from "../../domain/models/stylist.models";
import { StylistRepositoryPort } from "../../domain/ports/stylist-repository.port";
import { PoolClient } from "pg";

export class PostgresStylistRepository implements StylistRepositoryPort {

  constructor(
    private readonly client: PoolClient
  ) { }

  async getEarningsDaily(companyId: string, sedeId: string, date: string): Promise<StylistEarningsDailyResponse> {
    const query = 'SELECT * FROM core.get_stylist_earnings_daily($1, $2, $3)';
    const result = await this.client.query(query, [companyId, sedeId, date]);
    return result.rows[0].get_stylist_earnings_daily as StylistEarningsDailyResponse;
  }

  async getEarningsById(companyId: string, sedeId: string, date: string, id: string): Promise<StylistEarningsByIdResponse> {
    const query = 'SELECT * FROM core.get_stylist_earnings_by_id($1, $2, $3, $4)';
    const result = await this.client.query(query, [companyId, sedeId, date, id]);
    return result.rows[0].get_stylist_earnings_by_id as StylistEarningsByIdResponse;
  }

  async createBonus(companyId: string, sedeId: string, data: BonusRequest): Promise<Bonus> {
    const query = 'SELECT * FROM core.create_stylist_bonus($1, $2, $3::jsonb)';
    const result = await this.client.query(query, [companyId, sedeId, JSON.stringify(data)]);
    return result.rows[0].create_stylist_bonus as Bonus;
  }

  async createCreditNote(companyId: string, sedeId: string, data: CreditNoteRequest): Promise<CreditNote> {
    const query = 'SELECT * FROM core.create_stylist_credit_note($1, $2, $3::jsonb)';
    const result = await this.client.query(query, [companyId, sedeId, JSON.stringify(data)]);
    return result.rows[0].create_stylist_credit_note as CreditNote;
  }

  async createPayment(companyId: string, sedeId: string, data: PaymentRequest): Promise<Payment> {
    const query = 'SELECT * FROM core.create_stylist_payment($1, $2, $3::jsonb)';
    const result = await this.client.query(query, [companyId, sedeId, JSON.stringify(data)]);
    return result.rows[0].create_stylist_payment as Payment;
  }

  async findByDocumentId(DocumentId: string): Promise<StylistResponse> {
    const query = 'SELECT * FROM stylists WHERE document_id = $1 LIMIT 1';
    const result = await this.client.query(query, [DocumentId]);
    const row = result.rows[0];
    if (!row) {
      throw new Error('Stylist not found');
    }
    return {
      id: row.id,
      name: row.name,
      phone: row.phone,
      email: row.email,
      specialty: row.specialty,
      commission: Number(row.commission_percentage),
      active: row.active,
    };
  }

  async findByEmail(email: string): Promise<boolean> {
    const query = 'SELECT COUNT(*) FROM stylists WHERE email = $1';
    const result = await this.client.query(query, [email]);
    return result.rows[0].count > 0;
  }

  async create(client: StylistRequest): Promise<boolean> {
    const query = 'SELECT core.create_stylist($1, $2, $3, $4, $5, $6, $7, $8, NULL) AS stylist_id';
    const result = await this.client.query(query, [client.companyId, client.name, client.phone, client.email, client.specialty, client.commission, client.active, client.sedeId]);
    return result.rows[0]?.stylist_id != null;
  }

  async list(companyId: string, sedeId: string): Promise<StylistResponse[]> {
    const query = 'SELECT * FROM core.list_stylists_by_sede($1, $2)';
    const result = await this.client.query(query, [companyId, sedeId]);

    return result.rows.map((row) => ({
      id: row.id,
      name: row.name,
      phone: row.phone,
      email: row.email,
      specialty: row.specialty,
      commission: Number(row.commission_percentage),
      active: row.active,
    }));
  }

  async findById(
    companyId: string,
    sedeId: string,
    id: string
  ): Promise<StylistResponse> {

    const query = `
    SELECT core.get_stylist_by_id($1, $2, $3) AS stylist
  `;

    const result = await this.client.query(query, [
      companyId,
      sedeId,
      id
    ]);

    const stylist = result.rows[0]?.stylist;

    if (!stylist) {
      throw new Error('Stylist not found');
    }

    return {
      id: stylist.id,
      name: stylist.name,
      phone: stylist.phone,
      email: stylist.email,
      specialty: stylist.specialty,
      commission: Number(stylist.commission_percentage),
      active: stylist.active
    };
  }

  async updateStylist(companyId: string, sedeId: string, data: UpdateStylistRequest): Promise<StylistResponse> {
    const query = `SELECT core.update_stylist_by_id($1, $2, $3) AS stylist`;
    const result = await this.client.query(query, [companyId, sedeId, data]);
    const stylist = result.rows[0]?.stylist;

    if (!stylist) {
      throw new Error('stylist not found');
    }

    return {
      id: stylist.id,
      name: stylist.name,
      phone: stylist.phone,
      email: stylist.email,
      specialty: stylist.specialty,
      commission: Number(stylist.commission),
      active: stylist.active
    };
  }

}
