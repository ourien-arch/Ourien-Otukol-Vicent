import React, { useState } from 'react';
import { Check, ShieldCheck, Zap, Star, Smartphone, CreditCard } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const PayPalIcon = ({ size = 24, className = "" }) => (
  <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width={size} height={size} className={className} fill="currentColor">
    <path d="M7.396 23.723c-.092.607.382 1.156 1.002 1.156h3.633c.48 0 .895-.355.972-.828l.84-5.35c.03-.19.19-.333.383-.333h1.23c4.438 0 7.37-1.77 8.21-6.953.22-1.35.08-2.58-.39-3.55-.8-1.65-2.65-2.5-5.4-2.5H11.5c-.48 0-.896.355-.973.828L7.396 23.723zM8.98 11.004c.03-.19.19-.333.383-.333h2.137c2.657 0 4.414.86 4.91 3.018.15.65.11 1.34-.11 2.04-.5 1.58-1.99 2.45-4.14 2.45h-1.23c-.48 0-.895.355-.972.828l-.66 4.19c-.03.19-.19.333-.383.333H5.35c-.62 0-1.094-.55-.1002-1.156l2.39-15.17c.077-.473.493-.828.973-.828h5.103c2.75 0 4.6.85 5.4 2.5.47.97.61 2.2.39 3.55-.84 5.183-3.772 6.953-8.21 6.953h-1.23c-.193 0-.353.143-.383.333l-.84 5.35z"/>
  </svg>
);

export const SubscriptionView: React.FC = () => {
  const { setIsSubscribed, setCurrentView } = useAppContext();
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'mobile_money' | 'paypal'>('mobile_money');
  const [phoneNumber, setPhoneNumber] = useState('+********6072');
  const [network, setNetwork] = useState('mtn');
  
  // User details appended as requested
  const userEmail = "ourvicent@gmail.com";

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      setIsSubscribed(true);
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div className="flex flex-col h-full pb-20 md:pb-6 p-4 items-center justify-center overflow-y-auto">
        <div className="max-w-md w-full bg-green-500/10 border border-green-500/20 p-8 rounded-3xl text-center">
          <div className="w-20 h-20 bg-green-500 text-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-green-500/30">
            <Check size={40} />
          </div>
          <h2 className="text-3xl font-bold mb-4">Payment Successful!</h2>
          <p className="text-lg opacity-80 mb-6">
            Thank you for subscribing. Your account (<span className="font-semibold">{userEmail}</span>) has been upgraded to Premium.
          </p>
          <button 
            onClick={() => setCurrentView('bible')}
            className="px-8 py-3 bg-green-600 text-white rounded-xl font-bold hover:bg-green-700 transition-colors"
          >
            Return to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full pb-20 md:pb-6 p-4 overflow-y-auto">
      <div className="max-w-4xl mx-auto w-full">
        <div className="text-center mb-12 mt-4">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Upgrade to Premium</h1>
          <p className="text-lg opacity-70 max-w-2xl mx-auto">
            Unlock advanced projector features, unlimited cloud sync for notes and prayers, and high-quality audio recording.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          {/* Plan Details */}
          <div className="bg-blue-600/10 border border-blue-500/20 rounded-3xl p-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-blue-600 text-white text-xs font-bold px-4 py-1 rounded-bl-xl uppercase tracking-wider">
              Most Popular
            </div>
            <h3 className="text-2xl font-bold mb-2 flex items-center gap-2">
              <Star className="text-blue-500" fill="currentColor" /> Pro Plan
            </h3>
            <div className="mb-6">
              <span className="text-5xl font-extrabold">
                {paymentMethod === 'paypal' ? '$9.99' : 'UGX 38,000'}
              </span>
              <span className="opacity-70">/month</span>
            </div>
            
            <ul className="space-y-4 mb-8">
              {[
                'Unlimited Cloud Sync for Notes & Prayers',
                'Advanced Projector Customization',
                'High-Quality Audio Recording (WAV/MP3)',
                'Priority Support',
                'Ad-free experience'
              ].map((feature, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <div className="mt-1 bg-blue-500/20 p-1 rounded-full text-blue-500">
                    <Check size={14} strokeWidth={3} />
                  </div>
                  <span className="font-medium opacity-90">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Checkout Form */}
          <div className="bg-black/5 border border-gray-500/20 rounded-3xl p-8">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <ShieldCheck size={24} className="text-blue-500" /> Payment Details
            </h3>
            
            <div className="flex gap-2 mb-6 bg-black/5 p-1 rounded-xl">
              <button
                type="button"
                onClick={() => setPaymentMethod('mobile_money')}
                className={`flex-1 py-2 text-sm font-bold rounded-lg transition-colors flex items-center justify-center gap-2 ${
                  paymentMethod === 'mobile_money' 
                    ? 'bg-white text-black shadow-sm dark:bg-gray-800 dark:text-white' 
                    : 'opacity-60 hover:opacity-100'
                }`}
              >
                <Smartphone size={16} /> Mobile Money
              </button>
              <button
                type="button"
                onClick={() => setPaymentMethod('paypal')}
                className={`flex-1 py-2 text-sm font-bold rounded-lg transition-colors flex items-center justify-center gap-2 ${
                  paymentMethod === 'paypal' 
                    ? 'bg-white text-black shadow-sm dark:bg-gray-800 dark:text-white' 
                    : 'opacity-60 hover:opacity-100'
                }`}
              >
                <PayPalIcon size={16} /> PayPal (USD)
              </button>
            </div>

            <form onSubmit={handleSubscribe} className="space-y-5">
              {paymentMethod === 'mobile_money' ? (
                <>
                  <div>
                    <label className="block text-sm font-bold opacity-70 mb-2">Network Provider</label>
                    <select
                      value={network}
                      onChange={(e) => setNetwork(e.target.value)}
                      className="w-full p-3 rounded-xl bg-black/5 border border-gray-500/20 focus:border-blue-500 outline-none font-medium appearance-none"
                    >
                      <option value="mtn">MTN Mobile Money</option>
                      <option value="airtel">Airtel Money</option>
                      <option value="vodafone">Vodafone Cash</option>
                      <option value="mpesa">M-Pesa</option>
                      <option value="orange">Orange Money</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-bold opacity-70 mb-2 flex justify-between items-center">
                      <span>Mobile Number</span>
                      <span className="text-blue-500 text-[10px] uppercase tracking-wider font-bold bg-blue-500/10 px-2 py-1 rounded">Linked Account</span>
                    </label>
                    <div className="relative">
                      <input 
                        type="tel" 
                        placeholder="e.g. 024 123 4567"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        required
                        className="w-full p-3 pl-10 rounded-xl bg-black/5 border border-gray-500/20 focus:border-blue-500 outline-none font-mono"
                      />
                      <Smartphone size={18} className="absolute left-3 top-3.5 opacity-50" />
                    </div>
                    <p className="text-xs opacity-50 mt-1">A prompt will be sent to this number to authorize payment.</p>
                  </div>
                </>
              ) : (
                <div className="text-center py-6 border border-gray-500/20 rounded-xl bg-black/5">
                  <div className="w-16 h-16 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-500">
                    <PayPalIcon size={32} />
                  </div>
                  <h4 className="text-lg font-bold mb-2">Secure PayPal Checkout</h4>
                  <p className="text-sm opacity-70 px-4">You will be redirected to PayPal to complete your $9.99 payment securely.</p>
                </div>
              )}
              
              <div className="pt-4">
                <button 
                  type="submit"
                  disabled={isProcessing}
                  className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold text-lg shadow-lg shadow-blue-600/20 hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
                >
                  {isProcessing ? (
                    <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      {paymentMethod === 'paypal' ? <PayPalIcon size={20} /> : <ShieldCheck size={20} />} 
                      Pay {paymentMethod === 'paypal' ? '$9.99' : 'UGX 38,000'} & Subscribe
                    </>
                  )}
                </button>
                <p className="text-center text-xs opacity-50 mt-4 flex items-center justify-center gap-1">
                  <Zap size={12} /> Secured {paymentMethod === 'paypal' ? 'PayPal' : 'Mobile'} Payment. Cancel anytime.
                </p>
              </div>
            </form>
          </div>
        </div>

        <div className="mt-8 p-6 bg-black/5 border border-gray-500/20 rounded-3xl text-center">
          <p className="text-sm opacity-80">
            <strong>Monetization Policy:</strong> All advertising revenue and proceeds calculated from downloads are converted to USD and paid directly to the PayPal account linked to <span className="font-semibold">{userEmail}</span>.
          </p>
        </div>
      </div>
    </div>
  );
};
