export interface StylistRequest {
    companyId: string,
    name: string,
    phone: string,
    email: string,
    sedeId: string,
    specialty: string,
    commission: number,
    active: boolean
}

export interface UpdateStylistRequest {
    id: string,
    name?: string,
    phone?: string,
    email?: string,
    sedeId?: string,
    specialty?: string,
    commission?: number,
    active?: boolean
}

export interface StylistResponse {
    id: string,
    name: string,
    phone: string,
    email: string,
    specialty: string,
    commission: number,
    active: boolean
}

export interface StylistEarningsDailyResponse {
    date: string,
    summary: summaryEarnings,
    stylists: StylistWithEarnings[]
}

export interface summaryEarnings {
    totalCommissions: number,
    totalBonuses: number,
    totalCreditNotes: number,
    totalPaid: number,
    totalPending: number
}

export interface StylistWithEarnings {
    stylistId: string,
    stylistName: string,
    specialty: string,
    commissionPercentage: number,
    totalCommissions: number,
    totalBonuses: number,
    totalCreditNotes: number,
    totalPaid: number,
    pendingAmount: number
}

export interface StylistEarningsByIdResponse {
    stylistId: string,
    stylistName: string,
    commissions: Commission[],
    bonuses: Bonus[],
    creditNotes: CreditNote[],
    payments: Payment[],
    totalEarned: number,
    totalPaid: number,
    pendingAmount: number
}

export interface Commission {
    id: string,
    saleId: string,
    serviceName: string,
    serviceAmount: number,
    commissionPercentage: number,
    commissionAmount: number,
    commissionDate: string,
    status: string
}

export interface Bonus {
    id: string,
    amount: number,
    reason: string,
    date: string
}

export interface CreditNote {
    id: string,
    amount: number,
    reason: string,
    date: string
}

export interface Payment {
    id: string,
    amount: number,
    date: string
}

export interface PaymentRequest {
    stylistId: string,
    paymentDate: string,
    amount: number,
    paymentMethod: string,
    reference: string,
    notes: string,
    createdBy: string,
    details: PaymentDetail[]
}

export interface PaymentDetail {
    earning_id: string,
    type: string,
    amount: number
}

export interface CreditNoteRequest {
    stylistId: string,
    creditNoteDate: string,
    amount: number,
    description: string,
    createdBy: string
}

export interface BonusRequest {
    stylistId: string,
    bonusDate: string,
    amount: number,
    description: string,
    createdBy: string
}