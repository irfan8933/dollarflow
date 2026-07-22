import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { CardVisual } from '../../components/common/CardVisual';
import { CardType } from '../../types';
import {
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Lock,
  Smartphone,
  CheckCircle2,
  AlertCircle,
  Copy,
  Upload,
  Clock,
  Sparkles,
  CreditCard,
  DollarSign,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Props {
  onNavigate: (path: string) => void;
}

export const LoadUsdWizardPage: React.FC<Props> = ({ onNavigate }) => {
  const { user } = useAuth();
  const { exchangeRate, bkashSetting, createOrder, calculateTotals, checkDuplicateTransactionId } = useData();

  // Wizard state: 1: Card Select, 2: Card Info, 3: USD Amount, 4: bKash Payment, 5: Submission Success
  const [step, setStep] = useState<number>(1);
  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);

  // Form states
  const [selectedCard, setSelectedCard] = useState<CardType>('visa');
  const [cardholderName, setCardholderName] = useState<string>(user?.full_name || '');
  const [maskedCardNumber, setMaskedCardNumber] = useState<string>('');
  const [usdAmount, setUsdAmount] = useState<number>(20);

  // bKash Payment Submission states
  const [senderPhone, setSenderPhone] = useState<string>(user?.phone || '');
  const [transactionId, setTransactionId] = useState<string>('');
  const [screenshotUrl, setScreenshotUrl] = useState<string>('');
  const [userNotes, setUserNotes] = useState<string>('');
  const [copiedBkash, setCopiedBkash] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submissionLoadingText, setSubmissionLoadingText] = useState<string>('');

  // Submitted Order Result
  const [createdOrderResult, setCreatedOrderResult] = useState<any>(null);

  const totals = calculateTotals(usdAmount);

  // Smooth Step Transitions
  const handleNextStep = (next: number) => {
    setIsTransitioning(true);
    setTimeout(() => {
      setStep(next);
      setIsTransitioning(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 500);
  };

  const handleCopyBkash = () => {
    navigator.clipboard.writeText(bkashSetting.account_number);
    setCopiedBkash(true);
    setTimeout(() => setCopiedBkash(false), 2000);
  };

  const handleConfirmPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!senderPhone || senderPhone.length < 10) {
      setErrorMessage('Please enter a valid sender bKash phone number.');
      return;
    }

    if (!transactionId || transactionId.trim().length < 6) {
      setErrorMessage('Please enter a valid bKash Transaction ID.');
      return;
    }

    const isDup = checkDuplicateTransactionId(transactionId);
    if (isDup) {
      setErrorMessage('Warning: This Transaction ID has already been submitted on DollarFlow. Duplicate submission flagged.');
    }

    setIsSubmitting(true);
    setSubmissionLoadingText('Submitting your funding request...');

    setTimeout(() => {
      setSubmissionLoadingText('Verifying bKash payment details...');
    }, 800);

    setTimeout(async () => {
      setSubmissionLoadingText('Saving order to secure database...');
      
      const res = await createOrder({
        cardType: selectedCard,
        cardholderName,
        maskedCardIdentifier: maskedCardNumber,
        usdAmount,
        senderPhone,
        transactionId,
        screenshotUrl: screenshotUrl || undefined,
        userNotes: userNotes || undefined,
      });

      setIsSubmitting(false);

      if (res.success && res.order) {
        setCreatedOrderResult(res.order);
        setStep(5); // Success step
      } else {
        setErrorMessage(res.error || 'Failed to submit order.');
      }
    }, 1800);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Wizard Header & Progress Bar */}
        {step < 5 && (
          <div className="space-y-4 text-center">
            <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-bold border border-blue-100">
              USD Card Funding Workflow
            </span>
            <h1 className="text-3xl font-black italic text-slate-900">Load USD onto Your Card</h1>
            
            {/* Step Indicators */}
            <div className="max-w-xl mx-auto pt-4">
              <div className="flex items-center justify-between text-xs font-bold text-slate-500 mb-2">
                <span className={step >= 1 ? 'text-blue-600 font-extrabold' : ''}>1. Select Card</span>
                <span className={step >= 2 ? 'text-blue-600 font-extrabold' : ''}>2. Card Details</span>
                <span className={step >= 3 ? 'text-blue-600 font-extrabold' : ''}>3. USD Amount</span>
                <span className={step >= 4 ? 'text-blue-600 font-extrabold' : ''}>4. bKash Payment</span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-slate-200 overflow-hidden border border-slate-300">
                <div
                  className="h-full bg-blue-600 transition-all duration-500"
                  style={{ width: `${(step / 4) * 100}%` }}
                />
              </div>
            </div>
          </div>
        )}

        {/* Transition Loading Spinner */}
        {isTransitioning && (
          <div className="py-20 text-center space-y-3">
            <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-xs font-bold text-slate-500">Loading step details...</p>
          </div>
        )}

        {!isTransitioning && (
          <AnimatePresence mode="wait">
            
            {/* ================= STEP 1: SELECT CARD ================= */}
            {step === 1 && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 space-y-8 shadow-sm"
              >
                <div className="text-center space-y-2">
                  <h2 className="text-2xl font-black italic text-slate-900">Choose Your Card Type</h2>
                  <p className="text-xs text-slate-500 font-medium">Select the card network product you wish to fund.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 justify-items-center">
                  
                  {/* Visa Option */}
                  <div
                    onClick={() => setSelectedCard('visa')}
                    className={`w-full max-w-sm p-4 rounded-3xl border cursor-pointer transition-all ${
                      selectedCard === 'visa'
                        ? 'bg-blue-50/60 border-blue-600 ring-2 ring-blue-600 shadow-md scale-[1.02]'
                        : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <CardVisual cardType="visa" cardholderName={cardholderName || 'VISA USER'} maskedNumber="•••• •••• •••• 4900" selected={selectedCard === 'visa'} interactive={false} />
                    <div className="mt-4 flex items-center justify-between text-xs font-bold px-2">
                      <span className="text-slate-800">Visa Prepaid Card</span>
                      <span className={selectedCard === 'visa' ? 'text-blue-600 font-extrabold' : 'text-slate-400'}>
                        {selectedCard === 'visa' ? '✓ Selected' : 'Select'}
                      </span>
                    </div>
                  </div>

                  {/* Mastercard Option */}
                  <div
                    onClick={() => setSelectedCard('mastercard')}
                    className={`w-full max-w-sm p-4 rounded-3xl border cursor-pointer transition-all ${
                      selectedCard === 'mastercard'
                        ? 'bg-blue-50/60 border-blue-600 ring-2 ring-blue-600 shadow-md scale-[1.02]'
                        : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <CardVisual cardType="mastercard" cardholderName={cardholderName || 'MASTERCARD USER'} maskedNumber="•••• •••• •••• 5200" selected={selectedCard === 'mastercard'} interactive={false} />
                    <div className="mt-4 flex items-center justify-between text-xs font-bold px-2">
                      <span className="text-slate-800">Mastercard Prepaid</span>
                      <span className={selectedCard === 'mastercard' ? 'text-blue-600 font-extrabold' : 'text-slate-400'}>
                        {selectedCard === 'mastercard' ? '✓ Selected' : 'Select'}
                      </span>
                    </div>
                  </div>

                </div>

                <div className="pt-4 flex justify-end">
                  <button
                    onClick={() => handleNextStep(2)}
                    className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-md shadow-blue-200 flex items-center justify-center gap-2"
                  >
                    <span>Continue to Card Info</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* ================= STEP 2: CARD DETAILS ================= */}
            {step === 2 && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 space-y-8 shadow-sm"
              >
                <div className="text-center space-y-2">
                  <h2 className="text-2xl font-black italic text-slate-900">Enter Cardholder Details</h2>
                  <p className="text-xs text-slate-500 font-medium">Provide non-sensitive cardholder information for funding verification.</p>
                </div>

                {/* Mandatory Security Notice Banner */}
                <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-800 text-xs flex items-start gap-3">
                  <Lock className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <span className="font-bold text-slate-900 block">Strict Security Commitment</span>
                    <p className="leading-relaxed text-[11px] text-amber-800">
                      Never share your CVV, PIN, OTP, online banking password, or card security codes. DollarFlow will NEVER collect or ask for sensitive security information.
                    </p>
                  </div>
                </div>

                <div className="space-y-4 max-w-lg mx-auto">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Cardholder Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Enter cardholder name"
                      value={cardholderName}
                      onChange={(e) => setCardholderName(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-xl py-3 px-4 text-slate-900 text-sm focus:outline-none focus:border-blue-600 font-bold"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Masked Card Number / Identifier
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. •••• 4829 or last 4 digits"
                      value={maskedCardNumber}
                      onChange={(e) => setMaskedCardNumber(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-xl py-3 px-4 text-slate-900 font-mono text-sm focus:outline-none focus:border-blue-600 font-bold"
                    />
                    <span className="text-[10px] text-slate-500 mt-1 block">
                      Used by admins to verify card funding destination. Do not enter full 16-digit card numbers if not permitted.
                    </span>
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-between">
                  <button
                    onClick={() => handleNextStep(1)}
                    className="px-5 py-3 rounded-xl bg-slate-100 border border-slate-200 text-slate-700 text-xs font-bold flex items-center gap-2"
                  >
                    <ArrowLeft className="w-4 h-4" /> Back
                  </button>

                  <button
                    onClick={() => {
                      if (!cardholderName) return alert('Please enter cardholder name.');
                      handleNextStep(3);
                    }}
                    className="px-8 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-md shadow-blue-200 flex items-center gap-2"
                  >
                    <span>Continue to Amount</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* ================= STEP 3: USD AMOUNT ================= */}
            {step === 3 && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 space-y-8 shadow-sm"
              >
                <div className="text-center space-y-2">
                  <h2 className="text-2xl font-black italic text-slate-900">How Much USD Would You Like to Load?</h2>
                  <p className="text-xs text-slate-500 font-medium">Select pre-set USD chips or enter a custom amount.</p>
                </div>

                {/* Amount Quick Select */}
                <div className="space-y-4 max-w-lg mx-auto">
                  <div className="grid grid-cols-6 gap-2">
                    {[1, 5, 10, 20, 50, 100].map((amt) => (
                      <button
                        key={amt}
                        type="button"
                        onClick={() => setUsdAmount(amt)}
                        className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                          usdAmount === amt
                            ? 'bg-blue-600 text-white border-blue-600 shadow-md'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        ${amt}
                      </button>
                    ))}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      USD Amount ($)
                    </label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-slate-400">$</span>
                      <input
                        type="number"
                        min={exchangeRate.min_usd}
                        max={exchangeRate.max_usd}
                        value={usdAmount}
                        onChange={(e) => setUsdAmount(Math.max(1, parseFloat(e.target.value) || 0))}
                        className="w-full bg-white border border-slate-200 rounded-xl py-3 pl-8 pr-4 text-slate-900 font-bold text-xl focus:outline-none focus:border-blue-600"
                      />
                    </div>
                  </div>

                  {/* Real-time BDT Breakdown */}
                  <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5 text-xs">
                    <div className="flex justify-between text-slate-500 font-medium">
                      <span>USD Amount:</span>
                      <span className="font-bold text-slate-900">${usdAmount}.00 USD</span>
                    </div>
                    <div className="flex justify-between text-slate-500 font-medium">
                      <span>Active Exchange Rate:</span>
                      <span className="font-bold text-slate-900">1 USD = ৳{exchangeRate.usd_to_bdt} BDT</span>
                    </div>
                    <div className="flex justify-between text-slate-500 font-medium">
                      <span>Service & Operational Fee:</span>
                      <span className="font-bold text-slate-900">৳{totals.serviceFeeBdt} BDT</span>
                    </div>
                    <div className="pt-2 border-t border-slate-200 flex justify-between items-center text-sm font-bold">
                      <span className="text-slate-900">Total Amount Payable (BDT):</span>
                      <span className="text-emerald-600 text-base font-extrabold">৳{totals.totalBdt} BDT</span>
                    </div>
                  </div>

                  <p className="text-[11px] text-slate-500 leading-relaxed text-center font-medium">
                    Disclaimer: Final funding availability and processing time depend on payment verification and supported card program providers.
                  </p>
                </div>

                <div className="pt-4 flex items-center justify-between">
                  <button
                    onClick={() => handleNextStep(2)}
                    className="px-5 py-3 rounded-xl bg-slate-100 border border-slate-200 text-slate-700 text-xs font-bold flex items-center gap-2"
                  >
                    <ArrowLeft className="w-4 h-4" /> Back
                  </button>

                  <button
                    onClick={() => handleNextStep(4)}
                    className="px-8 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-md shadow-blue-200 flex items-center gap-2"
                  >
                    <span>Continue to Payment</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* ================= STEP 4: MANUAL BKASH PAYMENT ================= */}
            {step === 4 && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 space-y-8 shadow-sm"
              >
                <div className="text-center space-y-2">
                  <span className="px-3 py-1 rounded-full bg-rose-50 text-rose-600 border border-rose-100 text-xs font-bold">
                    bKash Send Money Payment
                  </span>
                  <h2 className="text-2xl font-black italic text-slate-900">Complete Your bKash Payment</h2>
                  <p className="text-xs text-slate-500 font-medium">Send exact amount and submit your transaction ID for instant verification.</p>
                </div>

                {errorMessage && (
                  <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2 font-bold">
                    <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                {/* Instructions & bKash Number Box */}
                <div className="p-6 rounded-2xl bg-rose-50/50 border border-rose-100 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-rose-100">
                    <div>
                      <div className="text-xs text-slate-500 font-bold uppercase">Total Payable BDT</div>
                      <div className="text-3xl font-black text-emerald-600">৳{totals.totalBdt} BDT</div>
                    </div>

                    {/* Official bKash Number Display */}
                    <div className="p-3 rounded-xl bg-white border border-slate-200 flex items-center gap-3 shadow-sm">
                      <div>
                        <div className="text-[10px] text-slate-500 uppercase font-bold">Official bKash Number</div>
                        <div className="font-mono font-bold text-lg text-rose-600">{bkashSetting.account_number}</div>
                      </div>
                      <button
                        onClick={handleCopyBkash}
                        className="p-2 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100 border border-rose-200 text-xs font-bold"
                        title="Copy Number"
                      >
                        {copiedBkash ? 'Copied!' : <Copy className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Payment Instructions */}
                  <div className="space-y-2 text-xs text-slate-700 leading-relaxed">
                    <span className="font-bold text-slate-900 block">bKash Send Money Instructions:</span>
                    <ol className="list-decimal list-inside space-y-1 text-slate-600 font-medium">
                      <li>Open your bKash Mobile App or dial *247#.</li>
                      <li>Select <span className="font-bold text-slate-900">Send Money</span>.</li>
                      <li>Enter bKash Number: <span className="font-mono text-rose-600 font-bold">{bkashSetting.account_number}</span></li>
                      <li>Enter Exact Amount: <span className="font-bold text-emerald-600">৳{totals.totalBdt}</span></li>
                      <li>Complete payment & copy your <span className="font-bold text-slate-900">Transaction ID</span> from bKash SMS or app statement.</li>
                    </ol>
                  </div>
                </div>

                {/* Form Inputs for Verification */}
                <form onSubmit={handleConfirmPayment} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Sender bKash Phone Number
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="017XXXXXXXX"
                        value={senderPhone}
                        onChange={(e) => setSenderPhone(e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-xl py-2.5 px-3.5 text-slate-900 text-sm focus:outline-none focus:border-blue-600 font-mono font-bold"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        bKash Transaction ID (TrxID)
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. BKS9822771X"
                        value={transactionId}
                        onChange={(e) => setTransactionId(e.target.value.toUpperCase())}
                        className="w-full bg-white border border-slate-200 rounded-xl py-2.5 px-3.5 text-slate-900 font-mono uppercase text-sm focus:outline-none focus:border-blue-600 font-bold"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Payment Proof Screenshot URL / Upload (Optional)
                    </label>
                    <input
                      type="text"
                      placeholder="https://... or upload screenshot link"
                      value={screenshotUrl}
                      onChange={(e) => setScreenshotUrl(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-xl py-2.5 px-3.5 text-slate-900 text-xs focus:outline-none focus:border-blue-600"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Additional Notes for Admin (Optional)
                    </label>
                    <input
                      type="text"
                      placeholder="Any specific instructions..."
                      value={userNotes}
                      onChange={(e) => setUserNotes(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-xl py-2.5 px-3.5 text-slate-900 text-xs focus:outline-none focus:border-blue-600"
                    />
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-slate-500 font-medium">
                    ⚠️ Please ensure the transaction ID matches your bKash payment statement. Incorrect transaction IDs may delay approval.
                  </div>

                  <div className="pt-4 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => handleNextStep(3)}
                      className="px-5 py-3 rounded-xl bg-slate-100 border border-slate-200 text-slate-700 text-xs font-bold flex items-center gap-2"
                    >
                      <ArrowLeft className="w-4 h-4" /> Back
                    </button>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="px-8 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-md shadow-blue-200 flex items-center gap-2 disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <span className="flex items-center gap-2">
                          <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          {submissionLoadingText}
                        </span>
                      ) : (
                        <span className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4" />
                          Confirm & Submit Order
                        </span>
                      )}
                    </button>
                  </div>
                </form>
              </motion.div>
            )}

            {/* ================= STEP 5: SUCCESS CONFIRMATION ================= */}
            {step === 5 && createdOrderResult && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white border border-emerald-200 rounded-3xl p-8 sm:p-12 space-y-8 shadow-sm text-center max-w-2xl mx-auto"
              >
                <div className="w-20 h-20 rounded-full bg-emerald-50 border-2 border-emerald-200 flex items-center justify-center text-emerald-600 mx-auto animate-bounce">
                  <CheckCircle2 className="w-10 h-10" />
                </div>

                <div className="space-y-2">
                  <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-extrabold border border-emerald-200">
                    Submitted Successfully
                  </span>
                  <h2 className="text-3xl font-black italic text-slate-900">Order Submitted for Verification!</h2>
                  <p className="text-xs text-slate-500 max-w-md mx-auto font-medium">
                    Your USD card funding request has been recorded. Our team is verifying your bKash payment.
                  </p>
                </div>

                {/* Summary Box */}
                <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 text-left text-xs text-slate-700">
                  <div className="flex justify-between border-b border-slate-200 pb-2">
                    <span className="text-slate-500 font-medium">Order Number:</span>
                    <span className="font-mono font-bold text-slate-900 text-sm">{createdOrderResult.order_number}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-medium">Card Product:</span>
                    <span className="font-bold text-slate-900 uppercase">{createdOrderResult.card_type} ({createdOrderResult.masked_card_identifier})</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-medium">USD Amount Requested:</span>
                    <span className="font-bold text-emerald-600">${createdOrderResult.usd_amount} USD</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-medium">Total BDT Paid:</span>
                    <span className="font-bold text-slate-900">৳{createdOrderResult.total_bdt} BDT</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-medium">Transaction ID:</span>
                    <span className="font-mono font-bold text-rose-600">{createdOrderResult.transaction_id}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-medium">Current Status:</span>
                    <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-700 font-bold border border-amber-200">
                      Payment Verification
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button
                    onClick={() => onNavigate(`/orders/${createdOrderResult.id}`)}
                    className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-md shadow-blue-200 flex items-center justify-center gap-2"
                  >
                    <span>Track Order Status →</span>
                  </button>

                  <button
                    onClick={() => onNavigate('/dashboard')}
                    className="w-full py-3.5 rounded-xl bg-slate-100 border border-slate-200 hover:bg-slate-200 text-slate-800 font-bold text-sm"
                  >
                    Back to Dashboard
                  </button>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        )}

      </div>
    </div>
  );
};
