import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { CardVisual } from '../../components/common/CardVisual';
import {
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Zap,
  TrendingUp,
  CreditCard,
  ChevronDown,
  ChevronUp,
  Lock,
  Headphones,
  Send,
  HelpCircle,
  Sparkles,
} from 'lucide-react';
import { motion } from 'motion/react';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const { exchangeRate, calculateTotals } = useData();

  // Live Exchange Rate Calculator state
  const [calcUsd, setCalcUsd] = useState<number>(20);
  const totals = calculateTotals(calcUsd);

  // FAQ Accordion state
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const steps = [
    { num: '01', title: 'Select Card', desc: 'Choose between supported Visa or Mastercard products.' },
    { num: '02', title: 'Enter Card Details', desc: 'Provide non-sensitive masked cardholder details for funding.' },
    { num: '03', title: 'Choose USD Amount', desc: 'Specify amount with transparent real-time BDT calculation.' },
    { num: '04', title: 'Complete bKash Payment', desc: 'Send Money manually to our verified bKash number.' },
    { num: '05', title: 'Admin Verification', desc: 'Our team verifies your Transaction ID in minutes.' },
    { num: '06', title: 'Funding Completed', desc: 'Your card is loaded and order status marks Successful.' },
  ];

  const faqs = [
    {
      q: 'How long does card funding verification take?',
      a: 'Manual bKash payment verification typically takes between 10 to 45 minutes during operational hours. Once verified, card funding is processed immediately.',
    },
    {
      q: 'Do I need to share my CVV or card PIN?',
      a: 'NEVER! DollarFlow will NEVER ask for your card CVV, PIN, OTP, or online banking passwords. We only collect required cardholder names and masked card identifiers.',
    },
    {
      q: 'How is the exchange rate determined?',
      a: 'The USD to BDT exchange rate is transparently configured by DollarFlow administration based on global exchange benchmarks and processing costs. Rate is locked at time of order creation.',
    },
    {
      q: 'What if my transaction ID is entered incorrectly?',
      a: 'You can contact customer support via live support tickets in your dashboard with screenshot proof. Our admins will manually review your transaction.',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 overflow-x-hidden">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-12 pb-20 md:pt-16 md:pb-28 overflow-hidden border-b border-slate-200 bg-white">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column - Headline & CTAs */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-xs font-bold text-blue-600">
                <Sparkles className="w-3.5 h-3.5 text-blue-600 animate-pulse" />
                <span>Next-Gen USD Card Funding Platform</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1] text-slate-900 italic">
                Fund Your USD Card,{' '}
                <span className="text-blue-600">
                  Simply & Securely.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
                Submit your USD card funding request, complete your manual bKash payment, and track your order in real-time from your personal dashboard.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <button
                  onClick={() => onNavigate('/load-usd')}
                  className="w-full sm:w-auto px-8 py-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-base shadow-lg shadow-blue-200 hover:shadow-xl transition-all flex items-center justify-center gap-3 transform active:scale-[0.98]"
                >
                  <span>Load USD Now</span>
                  <ArrowRight className="w-5 h-5" />
                </button>

                <button
                  onClick={() => onNavigate('/how-it-works')}
                  className="w-full sm:w-auto px-6 py-4 rounded-xl bg-slate-100 border border-slate-200 hover:bg-slate-200 text-slate-800 font-bold text-base transition-colors flex items-center justify-center gap-2"
                >
                  <span>How It Works</span>
                </button>
              </div>

              {/* Trust Badges */}
              <div className="pt-6 border-t border-slate-100 grid grid-cols-3 gap-4 text-left">
                <div>
                  <div className="font-extrabold text-xl text-slate-900">৳{exchangeRate.usd_to_bdt}</div>
                  <div className="text-xs text-slate-500 font-medium">1 USD Rate</div>
                </div>
                <div>
                  <div className="font-extrabold text-xl text-emerald-600 flex items-center gap-1">
                    <ShieldCheck className="w-4 h-4" /> 100% Safe
                  </div>
                  <div className="text-xs text-slate-500 font-medium">Zero CVV Storage</div>
                </div>
                <div>
                  <div className="font-extrabold text-xl text-blue-600 flex items-center gap-1">
                    <Zap className="w-4 h-4" /> Instant
                  </div>
                  <div className="text-xs text-slate-500 font-medium">bKash Verification</div>
                </div>
              </div>

            </div>

            {/* Right Column - Animated Visual */}
            <div className="lg:col-span-5 relative flex justify-center">
              <div className="relative w-full max-w-md">
                
                {/* Floating Visa Card */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: [0, -10, 0], opacity: 1 }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative z-20 shadow-2xl"
                >
                  <CardVisual cardType="visa" cardholderName="VALUED CUSTOMER" maskedNumber="•••• •••• •••• 4921" />
                </motion.div>

                {/* Floating Mastercard Background Card */}
                <motion.div
                  initial={{ y: -20, opacity: 0 }}
                  animate={{ y: [0, 10, 0], opacity: 0.85 }}
                  transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                  className="absolute top-12 left-6 z-10 w-full transform rotate-6 scale-95 shadow-xl opacity-80"
                >
                  <CardVisual cardType="mastercard" cardholderName="VALUED CUSTOMER" maskedNumber="•••• •••• •••• 8812" />
                </motion.div>

                {/* Status Indicator Floating Badge */}
                <div className="absolute -bottom-6 -left-4 z-30 bg-white border border-slate-200 rounded-2xl p-3.5 shadow-xl flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 font-bold">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-800">bKash Verified</div>
                    <div className="text-[10px] text-slate-500 font-medium">Transaction ID Verified</div>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. LIVE EXCHANGE RATE CALCULATOR CARD */}
      <section className="py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-10 shadow-xl relative overflow-hidden">
            <div className="absolute -right-4 -top-4 w-48 h-48 bg-blue-600/20 rounded-full blur-3xl"></div>
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
              
              <div className="lg:col-span-5 space-y-3">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-blue-300 text-xs font-semibold">
                  <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Admin Controlled Live Rates</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black italic text-white">
                  Transparent Rate Calculator
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                  Enter your required USD funding amount to see exact BDT calculations with locked exchange rates and transparent service fees.
                </p>
              </div>

              {/* Calculator Inputs & Output */}
              <div className="lg:col-span-7 bg-slate-950/80 border border-slate-800 rounded-2xl p-6 space-y-6">
                
                {/* Quick Buttons */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                    Quick Select USD Amount
                  </label>
                  <div className="grid grid-cols-6 gap-2">
                    {[1, 5, 10, 20, 50, 100].map((amt) => (
                      <button
                        key={amt}
                        onClick={() => setCalcUsd(amt)}
                        className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                          calcUsd === amt
                            ? 'bg-blue-600 text-white border-blue-500 shadow-md'
                            : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800'
                        }`}
                      >
                        ${amt}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Custom Input */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                    USD Amount ($)
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
                    <input
                      type="number"
                      min={exchangeRate.min_usd}
                      max={exchangeRate.max_usd}
                      value={calcUsd}
                      onChange={(e) => setCalcUsd(Math.max(1, parseFloat(e.target.value) || 0))}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3 pl-8 pr-4 text-white font-bold text-lg focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>

                {/* Calculation Breakdown */}
                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2 text-xs">
                  <div className="flex justify-between text-slate-400">
                    <span>Base Rate (1 USD):</span>
                    <span className="font-semibold text-slate-200">৳{exchangeRate.usd_to_bdt} BDT</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Subtotal ({calcUsd} USD):</span>
                    <span className="font-semibold text-slate-200">৳{totals.subtotalBdt} BDT</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Processing Service Fee:</span>
                    <span className="font-semibold text-slate-200">৳{totals.serviceFeeBdt} BDT</span>
                  </div>
                  <div className="pt-2 border-t border-slate-800 flex justify-between items-center text-sm font-bold">
                    <span className="text-white">Total Payable BDT:</span>
                    <span className="text-emerald-400 text-base">৳{totals.totalBdt} BDT</span>
                  </div>
                </div>

                <button
                  onClick={() => onNavigate('/load-usd')}
                  className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-lg shadow-blue-900/50 transition-all flex items-center justify-center gap-2"
                >
                  <span>Proceed to Load ${calcUsd} USD</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

              </div>

            </div>
          </div>
        </div>
      </section>

      {/* 3. HOW DOLLARFLOW WORKS */}
      <section className="py-20 border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs uppercase font-extrabold tracking-widest text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
              Simple Step-by-Step
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mt-3 italic">
              How DollarFlow Works
            </h2>
            <p className="text-slate-500 text-sm mt-2">
              Our manual bKash verification model guarantees speed, security, and complete transparency.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {steps.map((s) => (
              <div
                key={s.num}
                className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:border-blue-300 hover:shadow-md transition-all group"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 text-blue-600 font-extrabold text-sm flex items-center justify-center">
                    {s.num}
                  </span>
                  <span className="text-slate-400 text-xs font-semibold group-hover:text-blue-600 transition-colors">Step</span>
                </div>
                <h3 className="font-bold text-lg text-slate-800 mb-2">{s.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE DOLLARFLOW */}
      <section className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-black italic text-slate-900">Why Choose DollarFlow?</h2>
            <p className="text-slate-500 text-sm mt-2">Engineered for legitimate, authorized card funding workflows.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
              <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-slate-800 text-base">Zero Sensitive Data Storage</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                We never store or request CVV, PINs, or card passwords, keeping your financial credentials 100% safe.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600">
                <Send className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-slate-800 text-base">Manual bKash Verification</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Send Money directly via your bKash app and submit your Transaction ID for rapid operational approval.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
              <div className="w-12 h-12 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-slate-800 text-base">Live Order Tracking</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Follow your order status step-by-step from Payment Verification to Approved & Successful.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
              <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-600">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-slate-800 text-base">Locked Exchange Rates</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Rates are locked at order creation so you are protected against unexpected exchange rate fluctuations.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
              <div className="w-12 h-12 rounded-xl bg-purple-50 border border-purple-100 flex items-center justify-center text-purple-600">
                <Headphones className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-slate-800 text-base">Support Ticket System</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Get direct assistance from our admin team via integrated chat tickets inside your dashboard.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
              <div className="w-12 h-12 rounded-xl bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-600">
                <Lock className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-slate-800 text-base">Fraud & Duplicate Protection</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Automated duplicate transaction ID checks ensure security and prevent unauthorized double submissions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SUPPORTED CARD TYPES */}
      <section className="py-20 border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-black italic text-slate-900">Supported Card Products</h2>
            <p className="text-slate-500 text-sm mt-2">Fund your Visa or Mastercard prepaid & virtual products.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            
            {/* Visa Card Box */}
            <div className="p-8 rounded-3xl bg-slate-50 border border-blue-200 shadow-sm flex flex-col items-center text-center space-y-4">
              <CardVisual cardType="visa" cardholderName="VISA PREPAID" maskedNumber="•••• •••• •••• 4000" interactive={false} />
              <h3 className="font-bold text-xl text-slate-800">Visa Prepaid & Virtual</h3>
              <p className="text-xs text-slate-500">Supported for global online payments, subscriptions, and digital services.</p>
              <button
                onClick={() => onNavigate('/load-usd')}
                className="px-6 py-2.5 rounded-xl bg-blue-600 text-white font-bold text-xs shadow-md shadow-blue-200 hover:bg-blue-700 transition-all"
              >
                Fund Visa Card →
              </button>
            </div>

            {/* Mastercard Box */}
            <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200 shadow-sm flex flex-col items-center text-center space-y-4">
              <CardVisual cardType="mastercard" cardholderName="MASTERCARD PREPAID" maskedNumber="•••• •••• •••• 5100" interactive={false} />
              <h3 className="font-bold text-xl text-slate-800">Mastercard Products</h3>
              <p className="text-xs text-slate-500">Supported for international digital payments and authorized platforms.</p>
              <button
                onClick={() => onNavigate('/load-usd')}
                className="px-6 py-2.5 rounded-xl bg-slate-900 text-white font-bold text-xs shadow-md hover:bg-slate-800 transition-all"
              >
                Fund Mastercard →
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* 6. FAQ SECTION */}
      <section className="py-20 border-b border-slate-200 bg-slate-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black italic text-slate-900">Frequently Asked Questions</h2>
            <p className="text-slate-500 text-sm mt-2">Everything you need to know about DollarFlow USD card loading.</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="border border-slate-200 rounded-2xl bg-white shadow-sm overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full p-5 text-left font-bold text-sm text-slate-800 flex items-center justify-between gap-4"
                >
                  <span>{faq.q}</span>
                  {openFaq === idx ? (
                    <ChevronUp className="w-4 h-4 text-blue-600" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-400" />
                  )}
                </button>
                {openFaq === idx && (
                  <div className="px-5 pb-5 text-xs text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. BOTTOM BANNER CTA */}
      <section className="py-16 bg-slate-900 text-white">
        <div className="max-w-5xl mx-auto px-4 text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-black italic text-white">Ready to Load Your USD Card?</h2>
          <p className="text-slate-300 text-sm max-w-xl mx-auto font-normal">
            Join DollarFlow today for fast, transparent, and secure USD card funding through manual bKash verification.
          </p>
          <button
            onClick={() => onNavigate('/load-usd')}
            className="px-8 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-base shadow-xl shadow-blue-900/50 transition-all inline-flex items-center gap-2"
          >
            <CreditCard className="w-5 h-5" />
            <span>Start Funding Request</span>
          </button>
        </div>
      </section>

    </div>
  );
};
