
import React, { useState } from 'react';
import { CreditCard, ShieldCheck, Smartphone, CheckCircle2 } from 'lucide-react';
import { BookingDetails } from '../types';
import { SERVICES } from '../constants';

interface PaymentGatewayProps {
  booking: BookingDetails;
  onSuccess: () => void;
}

const PaymentGateway: React.FC<PaymentGatewayProps> = ({ booking, onSuccess }) => {
  const [method, setMethod] = useState<'CARD' | 'UPI'>('CARD');
  const [isProcessing, setIsProcessing] = useState(false);
  const service = SERVICES.find(s => s.id === booking.service) || SERVICES[0];

  const handlePay = () => {
    setIsProcessing(true);
    setTimeout(() => {
      onSuccess();
    }, 2000);
  };

  return (
    <div className="py-24 px-6 min-h-screen flex items-center justify-center">
      <div className="max-w-md w-full">
        <div className="bg-white dark:bg-zinc-900 border border-orange-100 dark:border-white/10 p-8 rounded-[40px] shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-orange-500 shadow-[0_0_15px_rgba(255,122,0,0.2)]" />
          
          <div className="mb-8 text-center">
            <h2 className="font-mystic text-2xl mb-2 text-zinc-900 dark:text-white">Checkout</h2>
            <div className="text-zinc-500 dark:text-zinc-400 text-sm">Payment for {service.title}</div>
            <div className="mt-4 text-4xl font-black text-orange-500">${service.price}</div>
          </div>

          <div className="flex gap-4 mb-8">
            <button 
              onClick={() => setMethod('CARD')}
              className={`flex-1 py-3 px-4 rounded-xl border flex items-center justify-center gap-2 transition-all ${method === 'CARD' ? 'bg-orange-500/10 dark:bg-orange-500/20 border-orange-500 text-orange-600 dark:text-orange-500 font-bold' : 'bg-zinc-50 dark:bg-black/50 border-zinc-200 dark:border-white/10 text-zinc-500 dark:text-zinc-500'}`}
            >
              <CreditCard className="w-4 h-4" /> Card
            </button>
            <button 
              onClick={() => setMethod('UPI')}
              className={`flex-1 py-3 px-4 rounded-xl border flex items-center justify-center gap-2 transition-all ${method === 'UPI' ? 'bg-orange-500/10 dark:bg-orange-500/20 border-orange-500 text-orange-600 dark:text-orange-500 font-bold' : 'bg-zinc-50 dark:bg-black/50 border-zinc-200 dark:border-white/10 text-zinc-500 dark:text-zinc-500'}`}
            >
              <Smartphone className="w-4 h-4" /> UPI
            </button>
          </div>

          {method === 'CARD' ? (
            <div className="space-y-4 mb-8">
              <div className="space-y-1">
                <label className="text-xs text-zinc-400 ml-1">Card Number</label>
                <input 
                  type="text" 
                  placeholder="Card Number" 
                  className="w-full bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-white/10 rounded-xl py-4 px-4 outline-none focus:border-orange-500 transition-all text-zinc-800 dark:text-white" 
                  defaultValue="4242 4242 4242 4242"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs text-zinc-400 ml-1">Expiry</label>
                  <input type="text" placeholder="MM/YY" className="w-full bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-white/10 rounded-xl py-4 px-4 outline-none focus:border-orange-500 transition-all text-zinc-800 dark:text-white" defaultValue="12/28" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-zinc-400 ml-1">CVV</label>
                  <input type="password" placeholder="CVV" className="w-full bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-white/10 rounded-xl py-4 px-4 outline-none focus:border-orange-500 transition-all text-zinc-800 dark:text-white" defaultValue="123" />
                </div>
              </div>
            </div>
          ) : (
            <div className="mb-8 p-6 bg-zinc-50 dark:bg-black/30 border border-zinc-100 dark:border-white/5 rounded-2xl text-center">
              <div className="w-24 h-24 mx-auto mb-4 bg-white p-2 rounded-lg border border-zinc-200">
                <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=CEL-PAY-DUMMY" alt="QR Code" className="w-full h-full" />
              </div>
              <p className="text-xs text-zinc-500">Scan QR to pay securely via UPI</p>
            </div>
          )}

          <button
            onClick={handlePay}
            disabled={isProcessing}
            className="w-full py-4 bg-orange-500 hover:bg-orange-600 disabled:bg-zinc-200 dark:disabled:bg-zinc-800 disabled:text-zinc-400 text-white dark:text-black dark:font-bold rounded-xl flex items-center justify-center gap-3 transition-all shadow-lg shadow-orange-500/20"
          >
            {isProcessing ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent animate-spin rounded-full" />
                SECURELY PROCESSING...
              </>
            ) : (
              <>
                <ShieldCheck className="w-5 h-5" /> PAY NOW
              </>
            )}
          </button>
          
          <div className="mt-6 flex items-center justify-center gap-2 text-[10px] text-zinc-400 uppercase tracking-widest">
            <CheckCircle2 className="w-3 h-3 text-orange-500" /> Secure Encryption Active
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentGateway;
