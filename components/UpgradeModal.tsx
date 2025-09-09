import React, { useState } from 'react';
import { Icon } from './common/Icon';

interface UpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpgradeSuccess: () => void;
}

const UpgradeModal: React.FC<UpgradeModalProps> = ({ isOpen, onClose, onUpgradeSuccess }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');

  if (!isOpen) return null;

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!/^\d{4}\s?\d{4}\s?\d{4}\s?\d{4}$/.test(cardNumber)) {
        setError('Invalid card number. Please enter 16 digits.');
        return;
    }
    if (!/^(0[1-9]|1[0-2])\/?([0-9]{2})$/.test(expiry)) {
        setError('Invalid expiry date. Use MM/YY format.');
        return;
    }
    if (!/^\d{3,4}$/.test(cvc)) {
        setError('Invalid CVC. It should be 3 or 4 digits.');
        return;
    }
     if (!cardName.trim()) {
        setError('Please enter the name on the card.');
        return;
    }

    setIsProcessing(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsProcessing(false);
    onUpgradeSuccess();
  };
  
  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 2) {
      value = value.slice(0, 2) + '/' + value.slice(2, 4);
    }
    setExpiry(value);
  };

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '');
    const formattedValue = value.replace(/(.{4})/g, '$1 ').trim();
    setCardNumber(formattedValue.slice(0, 19));
  };

  return (
    <div 
      className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4 transition-opacity duration-300" 
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="upgrade-modal-title"
    >
      <div 
        className="bg-slate-800 rounded-lg shadow-2xl w-full max-w-md transform transition-all duration-300 scale-95 opacity-0 animate-fade-in-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-slate-700 flex justify-between items-center">
          <h2 id="upgrade-modal-title" className="text-2xl font-bold text-slate-100">Upgrade to PRO</h2>
          <button 
            onClick={onClose} 
            className="text-slate-400 hover:text-white transition-colors text-2xl"
            aria-label="Close modal"
          >
            &times;
          </button>
        </div>
        <div className="p-6">
          <h3 className="text-lg font-semibold text-blue-400 mb-2">Unlock PRO Features:</h3>
          <ul className="list-disc list-inside text-slate-300 space-y-1 mb-6">
            <li>Legal Research Assistant with live web search</li>
            <li>Evidence Analyzer for image analysis</li>
            <li>Video Summarizer for deposition transcripts</li>
          </ul>

          <form onSubmit={handlePayment} className="space-y-4">
            <div>
              <label htmlFor="cardName" className="block text-sm font-medium text-slate-300 mb-1">Name on Card</label>
              <input type="text" id="cardName" value={cardName} onChange={e => setCardName(e.target.value)} className="w-full p-2 bg-slate-700 rounded-md border border-slate-600 focus:ring-blue-500 focus:border-blue-500" />
            </div>
            <div>
              <label htmlFor="cardNumber" className="block text-sm font-medium text-slate-300 mb-1">Card Number</label>
              <div className="relative">
                <input type="text" id="cardNumber" value={cardNumber} onChange={handleCardNumberChange} placeholder="0000 0000 0000 0000" className="w-full p-2 pl-10 bg-slate-700 rounded-md border border-slate-600 focus:ring-blue-500 focus:border-blue-500" />
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                    <Icon><path d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h6m3-3.75l-3 3m3 0l-3-3m-9.75 6.75h16.5a2.25 2.25 0 002.25-2.25V6.75a2.25 2.25 0 00-2.25-2.25H3.75A2.25 2.25 0 001.5 6.75v10.5a2.25 2.25 0 002.25 2.25z" /></Icon>
                </div>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-1">
                <label htmlFor="expiry" className="block text-sm font-medium text-slate-300 mb-1">Expiry Date</label>
                <input type="text" id="expiry" value={expiry} onChange={handleExpiryChange} placeholder="MM/YY" className="w-full p-2 bg-slate-700 rounded-md border border-slate-600 focus:ring-blue-500 focus:border-blue-500" />
              </div>
              <div className="flex-1">
                <label htmlFor="cvc" className="block text-sm font-medium text-slate-300 mb-1">CVC</label>
                <input type="text" id="cvc" value={cvc} onChange={e => setCvc(e.target.value.replace(/\D/g, '').slice(0,4))} placeholder="123" className="w-full p-2 bg-slate-700 rounded-md border border-slate-600 focus:ring-blue-500 focus:border-blue-500" />
              </div>
            </div>
            {error && <p className="text-red-400 text-sm text-center pt-2">{error}</p>}
            <button 
              type="submit" 
              disabled={isProcessing} 
              className="w-full mt-4 bg-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 disabled:bg-slate-600 transition-colors flex items-center justify-center shadow-lg"
            >
              {isProcessing ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Processing...
                  </>
              ) : 'Pay $500'}
            </button>
            <p className="text-xs text-slate-500 text-center pt-2">This is a simulated payment for demo purposes.</p>
          </form>
        </div>
      </div>
      <style>{`
        @keyframes fade-in-up {
            0% {
                opacity: 0;
                transform: scale(0.95) translateY(10px);
            }
            100% {
                opacity: 1;
                transform: scale(1) translateY(0);
            }
        }
        .animate-fade-in-up {
            animation: fade-in-up 0.2s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default UpgradeModal;