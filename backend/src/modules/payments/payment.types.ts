export type OrderStatus =
  | 'PENDING'
  | 'PAYMENT_PROCESSING'
  | 'PAYMENT_SUCCEEDED'
  | 'XML_PROCESSING'
  | 'COMPLETED'
  | 'FAILED';

export interface PaymentRecord {
  paymentId: string;
  transactionId: string;
  userId: string;
  gameFileId: string;
  packageId: string;
  categoryId: string;
  planCode: string;
  amount: number;
  /** Original catalog price before discount. */
  price: number;
  /** Final charged price after discount (same as price when no campaign). */
  finalPrice: number;
  currency: string | null;
  idempotencyKey: string;
  status: OrderStatus;
  providerReference: string | null;
  failureReason: string | null;
  campaignId: string | null;
  campaignName: string | null;
  discountRate: number | null;
  discountAmount: number | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface PaymentRepository {
  insert(record: PaymentRecord): Promise<PaymentRecord>;
  findById(paymentId: string): Promise<PaymentRecord | null>;
  findByIdempotencyKey(key: string): Promise<PaymentRecord | null>;
  findByOrder(userId: string, gameFileId: string, packageId: string): Promise<PaymentRecord[]>;
  findByUser(userId: string): Promise<PaymentRecord[]>;
  updateStatus(
    paymentId: string,
    status: OrderStatus,
    patch?: Partial<Pick<PaymentRecord, 'providerReference' | 'failureReason'>>,
  ): Promise<void>;
}
