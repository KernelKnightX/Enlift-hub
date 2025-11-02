import Razorpay from 'razorpay';

export interface RazorpayPaymentData {
  amount: number;
  currency: string;
  receipt: string;
  notes?: Record<string, string>;
}

export interface RazorpayOrderResponse {
  id: string;
  entity: string;
  amount: string | number;
  amount_paid: number;
  amount_due: number;
  currency: string;
  receipt: string | undefined;
  offer_id: string | null;
  status: string;
  attempts: number;
  notes: Record<string, string>;
  created_at: number;
}

export interface RazorpayPaymentResponse {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}

class RazorpayService {
  private razorpay: Razorpay;
  private keyId: string;
  private keySecret: string;

  constructor() {
    this.keyId = (import.meta.env?.REACT_APP_RAZORPAY_KEY_ID || import.meta.env?.VITE_RAZORPAY_KEY_ID) || 'YOUR_RAZORPAY_KEY_ID';
    this.keySecret = (import.meta.env?.REACT_APP_RAZORPAY_KEY_SECRET || import.meta.env?.VITE_RAZORPAY_KEY_SECRET) || 'YOUR_RAZORPAY_KEY_SECRET';

    this.razorpay = new Razorpay({
      key_id: this.keyId,
      key_secret: this.keySecret,
    });
  }

  async createOrder(paymentData: RazorpayPaymentData): Promise<any> {
    try {
      const options = {
        amount: paymentData.amount * 100, // Razorpay expects amount in paisa
        currency: paymentData.currency,
        receipt: paymentData.receipt,
        notes: paymentData.notes || {},
      };

      const order = await this.razorpay.orders.create(options);
      return order;
    } catch (error) {
      console.error('Razorpay order creation failed:', error);
      throw new Error('Failed to create payment order');
    }
  }

  async verifyPayment(paymentResponse: RazorpayPaymentResponse): Promise<boolean> {
    try {
      const { razorpay_payment_id, razorpay_order_id, razorpay_signature } = paymentResponse;

      // Create the expected signature
      const sign = this.keyId + '|' + razorpay_order_id + '|' + razorpay_payment_id;
      const expectedSignature = require('crypto')
        .createHmac('sha256', this.keySecret)
        .update(sign.toString())
        .digest('hex');

      // Verify signature
      return expectedSignature === razorpay_signature;
    } catch (error) {
      console.error('Payment verification failed:', error);
      return false;
    }
  }

  getKeyId(): string {
    return this.keyId;
  }

  generateReceipt(): string {
    return `rcpt_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }
}

export const razorpayService = new RazorpayService();