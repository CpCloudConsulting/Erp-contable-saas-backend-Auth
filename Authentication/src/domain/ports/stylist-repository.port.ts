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
  UpdateStylistRequest} from "../models/stylist.models";

export interface StylistRepositoryPort {

  findByEmail(email: string): Promise<boolean>;
  create(user: StylistRequest): Promise<boolean>;
  list(companyId: string, sedeId: string): Promise<StylistResponse[]>;
  findByDocumentId(DocumentId: string): Promise<StylistResponse>;
  getEarningsDaily(companyId: string, sedeId: string, date: string): Promise<StylistEarningsDailyResponse>;
  getEarningsById(companyId: string, sedeId: string, id: string, date: string): Promise<StylistEarningsByIdResponse>;
  createBonus(companyId: string, sedeId: string, data: BonusRequest): Promise<Bonus>;
  createCreditNote(companyId: string, sedeId: string, data: CreditNoteRequest): Promise<CreditNote>;
  createPayment(companyId: string, sedeId: string, data: PaymentRequest): Promise<Payment>;
  findById(companyId: string, sedeId: string, id: string): Promise<StylistResponse>;
  updateStylist(companyId: string, sedeId: string, data: UpdateStylistRequest): Promise<StylistResponse>;
}