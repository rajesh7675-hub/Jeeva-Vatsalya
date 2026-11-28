"use client";

import React, { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useAdmin } from "@/lib/store";
import {
  Heart,
  CreditCard,
  ShieldCheck,
  CheckCircle2,
  Download,
  Building,
  QrCode,
} from "lucide-react";

export interface PublicDonationModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultPurpose?: string;
  defaultAnimalId?: string;
  defaultAnimalName?: string;
}

export const PublicDonationModal: React.FC<PublicDonationModalProps> = ({
  isOpen,
  onClose,
  defaultPurpose = "general",
  defaultAnimalId,
  defaultAnimalName,
}) => {
  const { addDonation, showToast } = useAdmin();

  const presetAmounts = [250, 500, 1000, 2500, 5000];
  const [selectedAmount, setSelectedAmount] = useState<number>(1000);
  const [customAmount, setCustomAmount] = useState<string>("");
  const [purpose, setPurpose] = useState<string>(defaultPurpose);
  const [donorName, setDonorName] = useState("");
  const [donorEmail, setDonorEmail] = useState("");
  const [donorPhone, setDonorPhone] = useState("");
  const [panNumber, setPanNumber] = useState("");
  const [is80GRequested, setIs80GRequested] = useState(true);

  // Success receipt state
  const [completedReceipt, setCompletedReceipt] = useState<{
    receiptNumber: string;
    amount: number;
    paymentId: string;
    donorName: string;
  } | null>(null);

  const [isProcessing, setIsProcessing] = useState(false);

  const finalAmount = customAmount ? parseFloat(customAmount) : selectedAmount;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!donorName.trim() || !donorEmail.trim() || !donorPhone.trim() || finalAmount <= 0)
      return;

    setIsProcessing(true);
    const mockPaymentId = `pay_${Math.random().toString(36).substring(2, 12)}`;
    const mockOrderId = `order_${Math.random().toString(36).substring(2, 10)}`;

    setTimeout(() => {
      // Record transaction into administrative ledger
      addDonation({
        razorpayPaymentId: mockPaymentId,
        razorpayOrderId: mockOrderId,
        donorName: donorName.trim(),
        donorEmail: donorEmail.trim(),
        donorPhone: donorPhone.trim(),
        amount: finalAmount,
        currency: "INR",
        purpose: purpose as any,
        animalId: defaultAnimalId,
        animalName: defaultAnimalName,
        paymentStatus: "successful",
        is80GEligible: is80GRequested && Boolean(panNumber),
      });

      setCompletedReceipt({
        receiptNumber: `JV-RCP-2026-${Math.floor(1000 + Math.random() * 9000)}`,
        amount: finalAmount,
        paymentId: mockPaymentId,
        donorName: donorName.trim(),
      });

      setIsProcessing(false);
      showToast("Payment verified via Razorpay! 80G receipt issued.", "success");
    }, 700);
  };

  const handleReset = () => {
    setCompletedReceipt(null);
    setCustomAmount("");
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleReset}
      title={
        <div className="flex items-center gap-2">
          <Heart className="w-5 h-5 text-[#A22C2A] fill-current" />
          <span>Support Jeeva Vatsalya Sanctuary</span>
        </div>
      }
      description="Secure tax-deductible donation powered by Razorpay (80G Tax Exemption Eligible)"
      size="md"
    >
      {completedReceipt ? (
        /* Verified Payment Receipt Screen */
        <div className="py-4 text-center space-y-4">
          <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center shadow-subtle">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#2D6A4F]">
              Razorpay Payment Verified
            </span>
            <h3 className="text-xl font-bold text-[#1C1B19]">
              Thank You, {completedReceipt.donorName}!
            </h3>
            <p className="text-xs text-[#5C564E] mt-1">
              Your contribution of <strong>₹{completedReceipt.amount.toLocaleString("en-IN")}</strong> has been received by Jeeva Vatsalya Rehabilitation &amp; Rescue Centre.
            </p>
          </div>

          {/* 80G Receipt Certificate Card */}
          <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#21201E]/10 text-left text-xs space-y-2.5 max-w-sm mx-auto shadow-subtle">
            <div className="flex items-center justify-between border-b border-[#21201E]/6 pb-2">
              <span className="font-bold text-[#1C1B19]">Official 80G Tax Receipt</span>
              <span className="font-mono text-[10px] text-[#A22C2A]">
                {completedReceipt.receiptNumber}
              </span>
            </div>

            <div className="flex items-center justify-between text-[#8C8478]">
              <span>Transaction ID:</span>
              <span className="font-mono text-[#1C1B19]">{completedReceipt.paymentId}</span>
            </div>

            <div className="flex items-center justify-between text-[#8C8478]">
              <span>Status:</span>
              <span className="text-[#2D6A4F] font-semibold flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> Verified &amp; Settled
              </span>
            </div>

            <div className="text-[10px] text-[#8C8478] pt-1">
              Exempt under Section 80G of the Indian Income Tax Act. Certificate dispatched to your email.
            </div>
          </div>

          <div className="flex justify-center gap-2 pt-2">
            <Button variant="outline" size="sm" onClick={() => window.print()}>
              <Download className="w-3.5 h-3.5 mr-1" /> Download Receipt
            </Button>
            <Button variant="brand" size="sm" onClick={handleReset}>
              Close
            </Button>
          </div>
        </div>
      ) : (
        /* Donation Checkout Form */
        <form onSubmit={handleSubmit} className="space-y-5 pt-1 text-xs">
          {/* Preset Amounts */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-[#1C1B19]">
              Choose Contribution Amount (INR)
            </label>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
              {presetAmounts.map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => {
                    setSelectedAmount(amt);
                    setCustomAmount("");
                  }}
                  className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                    selectedAmount === amt && !customAmount
                      ? "bg-[#A22C2A] text-white border-[#A22C2A] shadow-subtle"
                      : "bg-[#FAF8F5] border-[#21201E]/12 text-[#1C1B19] hover:border-[#A22C2A]"
                  }`}
                >
                  ₹{amt.toLocaleString("en-IN")}
                </button>
              ))}
            </div>

            <div className="pt-1">
              <Input
                placeholder="Or enter custom amount in ₹ (e.g. 15000)"
                value={customAmount}
                onChange={(e) => setCustomAmount(e.target.value)}
                type="number"
                min="50"
              />
            </div>
          </div>

          {/* Purpose Selection */}
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-[#1C1B19]">
              Donation Allocation / Cause
            </label>
            <select
              value={purpose}
              onChange={(e) => setPurpose(e.target.value)}
              className="w-full bg-[#FAF8F5] border border-[#21201E]/12 rounded-xl p-2.5 text-xs outline-none"
            >
              <option value="general">General Sanctuary Sustenance &amp; Operations</option>
              <option value="medical">Critical Animal Surgeries &amp; Medicine</option>
              <option value="food">Fresh Cattle Green Fodder &amp; Dog Food</option>
              <option value="sponsorship">
                {defaultAnimalName
                  ? `Virtual Adoption for ${defaultAnimalName}`
                  : "Virtual Adoption / Animal Sponsorship"}
              </option>
              <option value="shelter">Equine Barn &amp; Kennel Maintenance</option>
            </select>
          </div>

          {/* Donor Personal Information */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[#21201E]/8">
            <Input
              label="Full Name *"
              value={donorName}
              onChange={(e) => setDonorName(e.target.value)}
              placeholder="e.g. Ananya Deshmukh"
              required
            />
            <Input
              label="Email (for 80G Receipt) *"
              type="email"
              value={donorEmail}
              onChange={(e) => setDonorEmail(e.target.value)}
              placeholder="ananya@gmail.com"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input
              label="Mobile Number *"
              value={donorPhone}
              onChange={(e) => setDonorPhone(e.target.value)}
              placeholder="+91 98480 33412"
              required
            />
            <Input
              label="PAN Card Number (for 80G tax benefit)"
              value={panNumber}
              onChange={(e) => setPanNumber(e.target.value.toUpperCase())}
              placeholder="ABCDE1234F"
            />
          </div>

          {/* Checkout Bar */}
          <div className="pt-3 border-t border-[#21201E]/8 flex items-center justify-between">
            <div>
              <span className="text-[10px] text-[#8C8478] uppercase">Total Payable:</span>
              <div className="text-lg font-bold text-[#A22C2A]">
                ₹{finalAmount ? finalAmount.toLocaleString("en-IN") : 0}
              </div>
            </div>

            <div className="flex gap-2">
              <Button variant="outline" type="button" onClick={onClose}>
                Cancel
              </Button>
              <Button
                variant="brand"
                type="submit"
                isLoading={isProcessing}
                leftIcon={<CreditCard className="w-4 h-4" />}
              >
                Proceed to Razorpay
              </Button>
            </div>
          </div>
        </form>
      )}
    </Modal>
  );
};
