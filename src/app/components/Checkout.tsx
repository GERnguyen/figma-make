import { useState } from "react";
import {
  CreditCard, Tag, ShieldCheck, ChevronRight, Check,
  Lock, ArrowLeft, Gift
} from "lucide-react";
import { useNavigate } from "react-router";

const steps = ["Cart Review", "Payment", "Confirmation"];

const cartItems = [
  { id: 1, title: "React Masterclass 2026", instructor: "Sarah Chen", price: 49.99, originalPrice: 89.99 },
  { id: 2, title: "Advanced TypeScript Patterns", instructor: "Mike Torres", price: 39.99, originalPrice: 59.99 },
];

const paymentMethods = [
  { id: "stripe", name: "Stripe", desc: "Credit / Debit Card", icon: "💳" },
  { id: "momo", name: "MoMo", desc: "E-Wallet", icon: "📱" },
  { id: "vnpay", name: "VNPay", desc: "Bank Transfer / QR", icon: "🏦" },
];

export default function Checkout() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [coupon, setCoupon] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [selectedPayment, setSelectedPayment] = useState("stripe");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");

  const subtotal = cartItems.reduce((s, i) => s + i.price, 0);
  const discount = appliedCoupon ? subtotal * 0.1 : 0;
  const total = subtotal - discount;

  const applyCoupon = () => {
    if (coupon.trim().toUpperCase() === "LEARN10") {
      setAppliedCoupon("LEARN10");
    }
  };

  return (
    <div className="p-8 font-['Poppins',sans-serif] max-w-[1000px] mx-auto">
      {/* Steps */}
      <div className="flex items-center justify-center mb-10">
        {steps.map((s, i) => (
          <div key={s} className="flex items-center">
            <div className="flex items-center gap-2.5">
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center text-[13px] transition ${
                  i <= step ? "text-white" : "text-[#959ba5]"
                }`}
                style={{
                  background: i <= step ? "linear-gradient(135deg, #a78bfa, #6366f1)" : "rgba(0,0,0,0.04)",
                  fontWeight: 600,
                  boxShadow: i <= step ? "0 4px 15px rgba(99,102,241,0.3)" : "none",
                }}
              >
                {i < step ? <Check className="w-4 h-4" /> : i + 1}
              </div>
              <span
                className={`text-[14px] ${i <= step ? "text-[#242730]" : "text-[#959ba5]"}`}
                style={{ fontWeight: i === step ? 600 : 400 }}
              >
                {s}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div className={`w-16 h-px mx-4 ${i < step ? "bg-violet-400" : "bg-black/10"}`} />
            )}
          </div>
        ))}
      </div>

      <div className="flex gap-8">
        {/* Main Content */}
        <div className="flex-1">
          {/* Step 0: Cart Review */}
          {step === 0 && (
            <div>
              <h2 className="text-[22px] text-[#242730] mb-6" style={{ fontWeight: 700 }}>Order Summary</h2>
              <div className="flex flex-col gap-4 mb-6">
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-[20px] p-5 flex items-center gap-5"
                    style={{ background: "rgba(255,255,255,0.7)", backdropFilter: "blur(20px)", boxShadow: "5px 5px 40px rgba(63,39,102,0.06)" }}
                  >
                    <div className="w-16 h-16 rounded-2xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #c4b5fd, #8b5cf6)" }}>
                      <CreditCard className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-[#242730] text-[15px]" style={{ fontWeight: 600 }}>{item.title}</p>
                      <p className="text-[#959ba5] text-[13px]">by {item.instructor}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[#242730] text-[18px]" style={{ fontWeight: 700 }}>${item.price}</p>
                      <p className="text-[#959ba5] text-[13px] line-through">${item.originalPrice}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Coupon */}
              <div
                className="rounded-[20px] p-5 mb-6"
                style={{ background: "rgba(255,255,255,0.7)", backdropFilter: "blur(20px)", boxShadow: "5px 5px 40px rgba(63,39,102,0.06)" }}
              >
                <div className="flex items-center gap-2 mb-3">
                  <Gift className="w-5 h-5 text-violet-500" />
                  <span className="text-[#242730] text-[15px]" style={{ fontWeight: 600 }}>Have a coupon?</span>
                </div>
                <div className="flex gap-2">
                  <input
                    value={coupon}
                    onChange={(e) => setCoupon(e.target.value)}
                    placeholder='Try "LEARN10"'
                    className="flex-1 bg-[#f4f4f9] rounded-xl px-4 py-2.5 text-[14px] outline-none focus:ring-2 focus:ring-violet-300"
                  />
                  <button
                    onClick={applyCoupon}
                    className="px-5 py-2.5 rounded-xl text-white text-[14px]"
                    style={{ background: "linear-gradient(135deg, #a78bfa, #6366f1)", fontWeight: 500 }}
                  >
                    Apply
                  </button>
                </div>
                {appliedCoupon && (
                  <div className="flex items-center gap-2 mt-3 text-emerald-600 text-[13px]">
                    <Check className="w-4 h-4" />
                    <span style={{ fontWeight: 500 }}>LEARN10 applied — 10% off!</span>
                  </div>
                )}
              </div>

              <button
                onClick={() => setStep(1)}
                className="w-full py-3.5 rounded-2xl text-white text-[15px] transition-transform hover:scale-[1.01]"
                style={{ background: "linear-gradient(135deg, #a78bfa, #6366f1)", fontWeight: 600, boxShadow: "0 8px 24px rgba(99,102,241,0.3)" }}
              >
                Proceed to Payment
              </button>
            </div>
          )}

          {/* Step 1: Payment */}
          {step === 1 && (
            <div>
              <button onClick={() => setStep(0)} className="flex items-center gap-1 text-[#959ba5] text-[14px] mb-6 hover:text-[#242730] transition">
                <ArrowLeft className="w-4 h-4" /> Back to cart
              </button>
              <h2 className="text-[22px] text-[#242730] mb-6" style={{ fontWeight: 700 }}>Payment Method</h2>

              <div className="flex flex-col gap-3 mb-6">
                {paymentMethods.map((pm) => (
                  <button
                    key={pm.id}
                    onClick={() => setSelectedPayment(pm.id)}
                    className={`rounded-[20px] p-5 flex items-center gap-4 text-left transition border-2 ${
                      selectedPayment === pm.id ? "border-violet-400" : "border-transparent"
                    }`}
                    style={{
                      background: "rgba(255,255,255,0.7)",
                      backdropFilter: "blur(20px)",
                      boxShadow: selectedPayment === pm.id ? "0 4px 20px rgba(99,102,241,0.15)" : "5px 5px 40px rgba(63,39,102,0.06)",
                    }}
                  >
                    <span className="text-[28px]">{pm.icon}</span>
                    <div className="flex-1">
                      <p className="text-[#242730] text-[15px]" style={{ fontWeight: 600 }}>{pm.name}</p>
                      <p className="text-[#959ba5] text-[13px]">{pm.desc}</p>
                    </div>
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${selectedPayment === pm.id ? "border-violet-500" : "border-black/10"}`}>
                      {selectedPayment === pm.id && <div className="w-2.5 h-2.5 rounded-full bg-violet-500" />}
                    </div>
                  </button>
                ))}
              </div>

              {selectedPayment === "stripe" && (
                <div
                  className="rounded-[20px] p-5 mb-6"
                  style={{ background: "rgba(255,255,255,0.7)", backdropFilter: "blur(20px)", boxShadow: "5px 5px 40px rgba(63,39,102,0.06)" }}
                >
                  <p className="text-[#242730] text-[15px] mb-4" style={{ fontWeight: 600 }}>Card Details</p>
                  <div className="flex flex-col gap-3">
                    <input
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      placeholder="4242 4242 4242 4242"
                      className="w-full bg-[#f4f4f9] rounded-xl px-4 py-3 text-[14px] outline-none focus:ring-2 focus:ring-violet-300"
                    />
                    <div className="flex gap-3">
                      <input
                        value={expiry}
                        onChange={(e) => setExpiry(e.target.value)}
                        placeholder="MM / YY"
                        className="flex-1 bg-[#f4f4f9] rounded-xl px-4 py-3 text-[14px] outline-none focus:ring-2 focus:ring-violet-300"
                      />
                      <input
                        value={cvc}
                        onChange={(e) => setCvc(e.target.value)}
                        placeholder="CVC"
                        className="w-[120px] bg-[#f4f4f9] rounded-xl px-4 py-3 text-[14px] outline-none focus:ring-2 focus:ring-violet-300"
                      />
                    </div>
                  </div>
                </div>
              )}

              <button
                onClick={() => setStep(2)}
                className="w-full py-3.5 rounded-2xl text-white text-[15px] transition-transform hover:scale-[1.01] flex items-center justify-center gap-2"
                style={{ background: "linear-gradient(135deg, #a78bfa, #6366f1)", fontWeight: 600, boxShadow: "0 8px 24px rgba(99,102,241,0.3)" }}
              >
                <Lock className="w-4 h-4" /> Pay ${total.toFixed(2)}
              </button>
              <p className="text-center text-[#959ba5] text-[12px] mt-3 flex items-center justify-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> Secured by SSL encryption
              </p>
            </div>
          )}

          {/* Step 2: Confirmation */}
          {step === 2 && (
            <div className="text-center py-10">
              <div
                className="w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, #6ee7b7, #10b981)", boxShadow: "0 8px 30px rgba(16,185,129,0.3)" }}
              >
                <Check className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-[26px] text-[#242730] mb-2" style={{ fontWeight: 700 }}>Payment Successful!</h2>
              <p className="text-[#959ba5] text-[15px] mb-8">Your courses are now available in your dashboard.</p>

              <div
                className="rounded-[20px] p-6 mb-6 text-left inline-block w-full max-w-[400px]"
                style={{ background: "rgba(255,255,255,0.7)", backdropFilter: "blur(20px)", boxShadow: "5px 5px 40px rgba(63,39,102,0.06)" }}
              >
                <p className="text-[#959ba5] text-[12px] uppercase tracking-wider mb-3" style={{ fontWeight: 600 }}>Order #LH-20260317-001</p>
                {cartItems.map((item) => (
                  <div key={item.id} className="flex justify-between py-2 border-b border-black/5 last:border-0">
                    <span className="text-[#242730] text-[14px]">{item.title}</span>
                    <span className="text-[#242730] text-[14px]" style={{ fontWeight: 600 }}>${item.price}</span>
                  </div>
                ))}
                {appliedCoupon && (
                  <div className="flex justify-between py-2 border-b border-black/5 text-emerald-600">
                    <span className="text-[14px]">Coupon ({appliedCoupon})</span>
                    <span className="text-[14px]" style={{ fontWeight: 600 }}>-${discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between pt-3">
                  <span className="text-[#242730] text-[16px]" style={{ fontWeight: 600 }}>Total</span>
                  <span className="text-[#242730] text-[18px]" style={{ fontWeight: 700 }}>${total.toFixed(2)}</span>
                </div>
              </div>

              <div className="flex gap-3 justify-center">
                <button
                  onClick={() => navigate("/")}
                  className="px-6 py-3 rounded-2xl text-white text-[14px]"
                  style={{ background: "linear-gradient(135deg, #a78bfa, #6366f1)", fontWeight: 600 }}
                >
                  Go to Dashboard
                </button>
                <button
                  onClick={() => navigate("/invoices")}
                  className="px-6 py-3 rounded-2xl text-[#242730] text-[14px] border border-black/10 hover:bg-black/5 transition"
                  style={{ fontWeight: 500 }}
                >
                  View Invoice
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Order Summary Sidebar (steps 0-1) */}
        {step < 2 && (
          <div className="w-[300px] shrink-0">
            <div
              className="rounded-[24px] p-6 sticky top-8"
              style={{ background: "rgba(255,255,255,0.7)", backdropFilter: "blur(20px)", boxShadow: "10px 10px 60px rgba(63,39,102,0.08)" }}
            >
              <h3 className="text-[#242730] text-[16px] mb-4" style={{ fontWeight: 600 }}>Summary</h3>
              {cartItems.map((item) => (
                <div key={item.id} className="flex justify-between mb-2 text-[13px]">
                  <span className="text-[#959ba5] truncate max-w-[160px]">{item.title}</span>
                  <span className="text-[#242730]" style={{ fontWeight: 500 }}>${item.price}</span>
                </div>
              ))}
              <div className="border-t border-black/5 my-3" />
              {appliedCoupon && (
                <div className="flex justify-between mb-2 text-[13px] text-emerald-600">
                  <span>Discount</span>
                  <span style={{ fontWeight: 500 }}>-${discount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-[#242730] text-[16px]" style={{ fontWeight: 600 }}>Total</span>
                <span className="text-[#242730] text-[22px]" style={{ fontWeight: 700 }}>${total.toFixed(2)}</span>
              </div>

              <div className="mt-5 pt-4 border-t border-black/5">
                <p className="text-[#959ba5] text-[11px] flex items-center gap-1 mb-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" /> 30-day money-back guarantee
                </p>
                <p className="text-[#959ba5] text-[11px] flex items-center gap-1">
                  <Lock className="w-3.5 h-3.5 text-violet-500" /> Secure payment processing
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
