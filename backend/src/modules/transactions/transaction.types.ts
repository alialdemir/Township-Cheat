import type { OrderStatus } from '../payments/payment.types.js';

export interface TransactionStep {
  status: OrderStatus;
  at: Date;
  detail?: string;
}

export interface TransactionRecord {
  transactionId: string;
  paymentId: string;
  userId: string;
  gameFileId: string;
  targetGameFileId: string | null;
  status: OrderStatus;
  steps: TransactionStep[];
  createdAt: Date;
  updatedAt: Date;
}

export interface TransactionRepository {
  insert(record: TransactionRecord): Promise<TransactionRecord>;
  findById(transactionId: string): Promise<TransactionRecord | null>;
  findByUser(userId: string): Promise<TransactionRecord[]>;
  appendStep(transactionId: string, step: TransactionStep): Promise<void>;
  setTargetGameFile(transactionId: string, fileId: string): Promise<void>;
}
