import { CreditCard, Wallet, Landmark } from "lucide-react";
import { useState } from "react";

export default function PaymentOptions() {
  const [selected, setSelected] = useState("Credit Card");

  const methods = [
    { label: "Credit Card", icon: <CreditCard className="w-5 h-5" /> },
    { label: "Debit Card", icon: <CreditCard className="w-5 h-5" /> },
    { label: "Net Banking", icon: <Landmark className="w-5 h-5" /> },
    { label: "COD - Cash on Delivery", icon: <Wallet className="w-5 h-5" /> },
  ];

  return (
    <div className="w-full flex flex-col gap-3">
      {methods.map((method) => {
        const isActive = selected === method.label;

        return (
          <button
            key={method.label}
            onClick={() => setSelected(method.label)}
            className={`
              w-full flex justify-between items-center px-4 py-3 rounded-xl border 
              transition-all
              ${isActive ? "border-green-600 bg-green-50" : "border-zinc-200 bg-white"}
            `}
          >
            <div className="flex items-center gap-2">
              {/* Radio Circle */}
              <span
                className={`
                  w-4 h-4 rounded-full border flex items-center justify-center
                  ${isActive ? "border-green-600" : "border-zinc-400"}
                `}
              >
                {isActive && <span className="w-2 h-2 bg-green-600 rounded-full"></span>}
              </span>

              <span
                className={`text-base font-[Poppins] ${
                  isActive ? "text-zinc-900 font-medium" : "text-zinc-600"
                }`}
              >
                {method.label}
              </span>
            </div>

            {/* Right Icon */}
            <span className={isActive ? "text-green-600" : "text-zinc-400"}>
              {method.icon}
            </span>
          </button>
        );
      })}
    </div>
  );
}
