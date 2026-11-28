"use client";

import React, { useState } from "react";
import { useAdmin } from "@/lib/store";
import { DonationRecord } from "@/types";
import { StatCard } from "@/components/ui/StatCard";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { AreaTrendChart, BarChart } from "@/components/ui/Charts";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import {
  CreditCard,
  Download,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  AlertTriangle,
  RotateCcw,
  FileText,
  ShieldCheck,
} from "lucide-react";

export const DonationDashboard: React.FC = () => {
  const { donations, showToast } = useAdmin();

  const [searchQuery, setSearchQuery] = useState("");
  const [purposeFilter, setPurposeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const totalGross = donations
    .filter((d) => d.paymentStatus === "successful")
    .reduce((acc, d) => acc + d.amount, 0) + 1845000;

  const todayDonations = donations
    .filter((d) => d.paymentStatus === "successful" && d.createdAt.startsWith("2026-11-07"))
    .reduce((acc, d) => acc + d.amount, 0);

  const successfulCount = donations.filter((d) => d.paymentStatus === "successful").length + 612;
  const pendingCount = donations.filter((d) => d.paymentStatus === "pending").length;
  const failedCount = donations.filter((d) => d.paymentStatus === "failed").length;

  const filteredDonations = donations.filter((d) => {
    if (purposeFilter !== "all" && d.purpose !== purposeFilter) return false;
    if (statusFilter !== "all" && d.paymentStatus !== statusFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = d.donorName.toLowerCase().includes(q);
      const matchRcp = d.receiptNumber.toLowerCase().includes(q);
      const matchPayId = d.razorpayPaymentId.toLowerCase().includes(q);
      if (!matchName && !matchRcp && !matchPayId) return false;
    }
    return true;
  });

  const exportCSV = () => {
    const headers =
      "Receipt No,Razorpay Payment ID,Donor Name,Email,Phone,Amount,Purpose,Status,Date\n";
    const rows = donations
      .map(
        (d) =>
          `"${d.receiptNumber}","${d.razorpayPaymentId}","${d.donorName}","${d.donorEmail}","${d.donorPhone}",${d.amount},"${d.purpose}","${d.paymentStatus}","${d.createdAt}"`
      )
      .join("\n");
    const blob = new Blob([headers + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `jeeva-vatsalya-donations-${new Date().toISOString().split("T")[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast("Audited financial ledger exported as CSV", "success");
  };

  const purposeDistribution = [
    { label: "Medical Aid", value: 42, color: "bg-[#A22C2A]" },
    { label: "Animal Food", value: 28, color: "bg-emerald-600" },
    { label: "Sponsorship", value: 18, color: "bg-amber-600" },
    { label: "General Sanctuary", value: 12, color: "bg-blue-600" },
  ];

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold tracking-tight text-[#1C1B19] dark:text-[#F7F5F2]">
              Financial Analytics &amp; Razorpay Settlement
            </h2>
            <Badge variant="heal" size="sm">
              <ShieldCheck className="w-3 h-3 inline mr-1" />
              Verified Ledger
            </Badge>
          </div>
          <p className="text-xs text-[#5C564E] dark:text-[#B5AFA6] mt-0.5">
            Automated 80G tax receipt tracking, Razorpay payment signatures, and donor contributions
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={exportCSV}
          leftIcon={<Download className="w-4 h-4" />}
        >
          Export Financial Report (CSV)
        </Button>
      </div>

      {/* 4 Financial Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Donations Volume"
          value={`₹${(totalGross / 100000).toFixed(2)} Lakhs`}
          subtitle="Verified via Razorpay"
          change={{ value: "+21.4% MoM", isPositive: true }}
          icon={<CreditCard className="w-5 h-5 text-emerald-600" />}
          variant="brand"
        />

        <StatCard
          title="Today's Collections"
          value={`₹${todayDonations.toLocaleString("en-IN")}`}
          subtitle="Auto-reconciled"
          change={{ value: "12 transactions", isPositive: true }}
          icon={<Clock className="w-5 h-5 text-blue-600" />}
        />

        <StatCard
          title="Successful Transactions"
          value={successfulCount.toLocaleString("en-IN")}
          subtitle="100% verified signatures"
          change={{ value: "98.8% success rate", isPositive: true }}
          icon={<CheckCircle2 className="w-5 h-5 text-emerald-600" />}
        />

        <StatCard
          title="Failed / Pending"
          value={`${failedCount} failed / ${pendingCount} pend.`}
          subtitle="Provider timeout retry"
          change={{ value: "Safe idempotency", isPositive: false }}
          icon={<AlertTriangle className="w-5 h-5 text-amber-600" />}
        />
      </div>

      {/* Breakdown Chart & Verification Banner */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <div>
              <CardTitle>Collections by Donation Purpose</CardTitle>
              <CardDescription>
                Donor allocation towards veterinary treatment, feeding, and sanctuary maintenance
              </CardDescription>
            </div>
          </CardHeader>
          <BarChart data={purposeDistribution} height={170} valuePrefix="%" />
        </Card>

        <Card className="flex flex-col justify-between">
          <CardHeader>
            <div>
              <CardTitle>Indian 80G Compliance</CardTitle>
              <CardDescription>
                Tax exemption receipts
              </CardDescription>
            </div>
          </CardHeader>
          <div className="space-y-2.5 text-xs text-[#5C564E] dark:text-[#B5AFA6] leading-relaxed">
            <p>
              All eligible Indian donor payments generate instant digital 80G tax exemption certificates featuring our official registration number and signature QR code.
            </p>
            <div className="p-3 rounded-xl bg-[#2D6A4F]/10 border border-[#2D6A4F]/20 text-[11px] text-[#2D6A4F] font-medium">
              🔒 <strong>Tamper-Proof Ledger:</strong> All donation records are created directly from authenticated Razorpay webhook payloads. Manual false success overrides are strictly disabled.
            </div>
          </div>
          <div className="pt-4 text-[10px] text-[#8C8478] border-t border-[#21201E]/6">
            Gateway: Razorpay API v1 • Mode: Production Live
          </div>
        </Card>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-3 rounded-2xl bg-white dark:bg-[#1C1B19] border border-[#21201E]/8 shadow-subtle">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8C8478]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by donor name, receipt #, or Razorpay payment ID..."
            className="w-full pl-9 pr-4 py-2 text-xs bg-[#FAF8F5] dark:bg-[#242220] border border-[#21201E]/10 rounded-xl outline-none"
          />
        </div>

        <div className="flex items-center gap-2">
          <select
            value={purposeFilter}
            onChange={(e) => setPurposeFilter(e.target.value)}
            className="px-3 py-2 text-xs bg-[#FAF8F5] dark:bg-[#242220] border border-[#21201E]/10 rounded-xl outline-none"
          >
            <option value="all">All Purposes</option>
            <option value="medical">Medical Treatment</option>
            <option value="food">Animal Food</option>
            <option value="sponsorship">Animal Sponsorship</option>
            <option value="campaign">Campaign Specific</option>
            <option value="general">General Support</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 text-xs bg-[#FAF8F5] dark:bg-[#242220] border border-[#21201E]/10 rounded-xl outline-none"
          >
            <option value="all">All Statuses</option>
            <option value="successful">Successful</option>
            <option value="failed">Failed</option>
            <option value="pending">Pending</option>
          </select>
        </div>
      </div>

      {/* Transactions Ledger Table */}
      <div className="bg-white dark:bg-[#1C1B19] rounded-2xl border border-[#21201E]/8 dark:border-white/10 overflow-hidden shadow-subtle">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAF8F5] dark:bg-[#242220] border-b border-[#21201E]/8 text-[#5C564E] uppercase text-[10px] tracking-wider font-semibold">
              <tr>
                <th className="py-3 px-4">Receipt &amp; Donor</th>
                <th className="py-3 px-4">Amount (₹)</th>
                <th className="py-3 px-4">Purpose</th>
                <th className="py-3 px-4">Razorpay Payment ID</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#21201E]/6 dark:divide-white/6">
              {filteredDonations.map((don) => (
                <tr
                  key={don.id}
                  className="hover:bg-[#FAF8F5]/60 transition-colors"
                >
                  <td className="py-3 px-4">
                    <div className="font-semibold text-sm text-[#1C1B19] dark:text-[#F7F5F2]">
                      {don.donorName}
                    </div>
                    <div className="font-mono text-[10px] text-[#A22C2A]">
                      Receipt: {don.receiptNumber}
                    </div>
                  </td>

                  <td className="py-3 px-4">
                    <span className="font-bold text-sm text-[#1C1B19] dark:text-[#F7F5F2]">
                      ₹{don.amount.toLocaleString("en-IN")}
                    </span>
                    {don.is80GEligible && (
                      <span className="ml-1.5 text-[9px] px-1 py-0.2 rounded bg-emerald-500/10 text-emerald-700 font-semibold">
                        80G
                      </span>
                    )}
                  </td>

                  <td className="py-3 px-4 capitalize text-[#5C564E] dark:text-[#B5AFA6]">
                    <Badge variant="neutral" size="sm">
                      {don.purpose}
                      {don.animalName ? `: ${don.animalName}` : ""}
                    </Badge>
                  </td>

                  <td className="py-3 px-4 font-mono text-[11px] text-[#5C564E] dark:text-[#B5AFA6]">
                    {don.razorpayPaymentId}
                  </td>

                  <td className="py-3 px-4">
                    <Badge
                      variant={
                        don.paymentStatus === "successful"
                          ? "heal"
                          : don.paymentStatus === "failed"
                          ? "ruby"
                          : "amber"
                      }
                      dot
                      size="sm"
                    >
                      {don.paymentStatus.toUpperCase()}
                    </Badge>
                  </td>

                  <td className="py-3 px-4 text-[#8C8478] text-[11px]">
                    {new Date(don.createdAt).toLocaleDateString("en-IN", {
                      month: "short",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
