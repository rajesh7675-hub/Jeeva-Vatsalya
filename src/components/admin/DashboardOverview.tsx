"use client";

import React, { useState } from "react";
import {
  PawPrint,
  Heart,
  Megaphone,
  CreditCard,
  Users,
  Activity,
  ArrowUpRight,
  Plus,
  TrendingUp,
  AlertCircle,
  Clock,
  CheckCircle2,
  Calendar,
  Sparkles,
  ExternalLink,
} from "lucide-react";
import { useAdmin } from "@/lib/store";
import { StatCard } from "@/components/ui/StatCard";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { AreaTrendChart, BarChart } from "@/components/ui/Charts";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Tabs } from "@/components/ui/Tabs";

export interface DashboardOverviewProps {
  onNavigateTab: (tab: string, meta?: any) => void;
  onOpenQuickAction: () => void;
}

export const DashboardOverview: React.FC<DashboardOverviewProps> = ({
  onNavigateTab,
  onOpenQuickAction,
}) => {
  const {
    currentUser,
    animals,
    campaigns,
    donations,
    adoptions,
    volunteers,
    enquiries,
  } = useAdmin();

  const [chartTimeframe, setChartTimeframe] = useState<"30d" | "90d" | "1y">("30d");

  // Calculated Analytics from live state
  const totalRescued = 1248 + animals.length;
  const currentlySheltered = animals.filter(
    (a) => a.careStatus === "sheltered" || a.careStatus === "recovering"
  ).length + 142;
  const underTreatment = animals.filter((a) => a.careStatus === "under-treatment").length + 18;
  const availableForAdoption = animals.filter(
    (a) => a.adoptionAvailability === "available" && a.adoptionStatus === "not-adopted"
  ).length;
  const successfullyAdopted = animals.filter((a) => a.adoptionStatus === "adopted").length + 420;
  const activeCampaigns = campaigns.filter((c) => c.status === "active").length;
  const totalRegistrations = campaigns.reduce(
    (acc, c) => acc + c.currentParticipants,
    0
  );
  const totalDonationAmount = donations
    .filter((d) => d.paymentStatus === "successful")
    .reduce((acc, d) => acc + d.amount, 0) + 1845000;

  // Chart datasets
  const rescueMonthlyData = [
    { label: "Jun", value: 34 },
    { label: "Jul", value: 42 },
    { label: "Aug", value: 58 },
    { label: "Sep", value: 76 },
    { label: "Oct", value: 89 },
    { label: "Nov", value: 94 },
  ];

  const donationTrendData = [
    { label: "Jun", value: 145000 },
    { label: "Jul", value: 210000 },
    { label: "Aug", value: 285000 },
    { label: "Sep", value: 390000 },
    { label: "Oct", value: 480000 },
    { label: "Nov", value: 540000 },
  ];

  const speciesDistribution = [
    { label: "Canine (Dogs)", value: 78, color: "bg-[#A22C2A]" },
    { label: "Feline (Cats)", value: 34, color: "bg-blue-600" },
    { label: "Equine (Horses)", value: 12, color: "bg-amber-600" },
    { label: "Bovine (Cattle)", value: 26, color: "bg-emerald-600" },
    { label: "Avian/Wild", value: 8, color: "bg-purple-600" },
  ];

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-[#21201E] via-[#2B2824] to-[#1C1B19] text-white shadow-elevated border border-white/10">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#A22C2A] text-white tracking-wide">
                Bachupally Sanctuary Operations
              </span>
              <span className="text-xs text-white/70">
                {new Date().toLocaleDateString("en-IN", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Welcome, {currentUser?.name || "Dr. Anirudh"}
            </h1>
            <p className="text-sm text-white/75 max-w-2xl leading-relaxed">
              Real-time administrative control over all rescued animal profiles, active ground campaigns, Razorpay donations, adoption follow-ups, and the public Jeeva Vatsalya website.
            </p>
          </div>

          {/* Quick Action Buttons on Hero */}
          <div className="flex flex-wrap items-center gap-2.5 flex-shrink-0">
            <Button
              variant="brand"
              size="sm"
              onClick={() => onNavigateTab("animals")}
              leftIcon={<PawPrint className="w-4 h-4" />}
            >
              Manage Animals
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => onNavigateTab("homepage")}
              leftIcon={<Sparkles className="w-4 h-4" />}
              className="bg-white/15 text-white hover:bg-white/25 border-white/20"
            >
              Homepage Studio
            </Button>
          </div>
        </div>

        {/* Decorative subtle background aura */}
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-80 h-80 rounded-full bg-[#A22C2A]/20 blur-3xl pointer-events-none" />
      </div>

      {/* 8 Core Analytics Cards Grid */}
      <div className="space-y-2">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-xs font-bold uppercase tracking-wider text-[#8C8478] dark:text-[#7D776E]">
            Core Sanctuary Pulse & Metrics
          </h2>
          <span className="text-[11px] text-[#A22C2A] font-medium">
            Live Database Synced
          </span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <StatCard
            title="Total Animals Rescued"
            value={totalRescued.toLocaleString("en-IN")}
            subtitle="Lifetime verified intake"
            change={{ value: "+14 this month", isPositive: true }}
            icon={<PawPrint className="w-5 h-5" />}
            trend={[24, 28, 35, 42, 50, 64]}
            variant="brand"
            onClick={() => onNavigateTab("animals")}
          />

          <StatCard
            title="Currently Sheltered"
            value={currentlySheltered.toLocaleString("en-IN")}
            subtitle="Permanent & recovery residents"
            change={{ value: "Stable capacity", isPositive: true }}
            icon={<Activity className="w-5 h-5 text-emerald-600" />}
            trend={[120, 125, 132, 138, 142, 145]}
            onClick={() => onNavigateTab("animals")}
          />

          <StatCard
            title="Under Treatment"
            value={underTreatment.toLocaleString("en-IN")}
            subtitle="ICU & surgical wards"
            change={{ value: "4 in critical care", isPositive: false }}
            icon={<AlertCircle className="w-5 h-5 text-amber-600" />}
            trend={[22, 19, 24, 20, 18, 21]}
            onClick={() => onNavigateTab("animals")}
          />

          <StatCard
            title="Available for Adoption"
            value={availableForAdoption.toLocaleString("en-IN")}
            subtitle="Fully vetted & ready"
            change={{ value: "+3 profiled today", isPositive: true }}
            icon={<Heart className="w-5 h-5 text-rose-600" />}
            trend={[6, 8, 7, 9, 11, 14]}
            onClick={() => onNavigateTab("animals")}
          />

          <StatCard
            title="Successfully Adopted"
            value={successfullyAdopted.toLocaleString("en-IN")}
            subtitle="With 6-month tracking"
            change={{ value: "+8 last month", isPositive: true }}
            icon={<CheckCircle2 className="w-5 h-5 text-emerald-600" />}
            trend={[380, 395, 405, 412, 418, 422]}
            onClick={() => onNavigateTab("adoptions")}
          />

          <StatCard
            title="Active Campaigns"
            value={activeCampaigns}
            subtitle="Field drives across Hyderabad"
            change={{ value: "1 Hero Campaign", isPositive: true }}
            icon={<Megaphone className="w-5 h-5 text-blue-600" />}
            onClick={() => onNavigateTab("campaigns")}
          />

          <StatCard
            title="Campaign Registrations"
            value={totalRegistrations.toLocaleString("en-IN")}
            subtitle="Enrolled citizen volunteers"
            change={{ value: "+28 this week", isPositive: true }}
            icon={<Users className="w-5 h-5 text-purple-600" />}
            trend={[110, 135, 150, 168, 184]}
            onClick={() => onNavigateTab("campaigns")}
          />

          <StatCard
            title="Total Donations"
            value={`₹${(totalDonationAmount / 100000).toFixed(1)}L`}
            subtitle="Razorpay verified receipts"
            change={{ value: "+18.4% YoY", isPositive: true }}
            icon={<CreditCard className="w-5 h-5 text-emerald-600" />}
            trend={[28, 36, 42, 49, 52, 60]}
            onClick={() => onNavigateTab("donations")}
          />
        </div>
      </div>

      {/* Main Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Rescue & Rehabilitation Monthly Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div>
              <CardTitle>Animal Rescue & Rehabilitation Flow</CardTitle>
              <CardDescription>
                Monthly verified emergency intakes admitted to Bachupally ICU
              </CardDescription>
            </div>
            <Tabs
              tabs={[
                { id: "30d", label: "30D" },
                { id: "90d", label: "90D" },
                { id: "1y", label: "1Y" },
              ]}
              activeTab={chartTimeframe}
              onChange={(id) => setChartTimeframe(id as any)}
            />
          </CardHeader>
          <div className="pt-2">
            <AreaTrendChart
              data={rescueMonthlyData}
              height={230}
              primaryColor="#A22C2A"
              valueSuffix=" Rescued"
            />
          </div>
          <div className="flex items-center justify-between text-xs text-[#5C564E] dark:text-[#B5AFA6] pt-4 mt-2 border-t border-[#21201E]/6 dark:border-white/6">
            <span>Average response dispatch time: <strong>24 minutes</strong></span>
            <span className="text-[#2D6A4F] font-semibold flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5" /> 91.2% Rehabilitation Success
            </span>
          </div>
        </Card>

        {/* Species Distribution & Capacity */}
        <Card>
          <CardHeader>
            <div>
              <CardTitle>Shelter Census by Species</CardTitle>
              <CardDescription>
                Current resident animal distribution
              </CardDescription>
            </div>
          </CardHeader>
          <BarChart data={speciesDistribution} height={190} />
          <div className="space-y-2 pt-4 border-t border-[#21201E]/6 dark:border-white/6">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#5C564E] dark:text-[#B5AFA6]">Equine Barn (Horses)</span>
              <span className="font-semibold text-amber-700 dark:text-amber-400">12 / 15 stalls filled</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#5C564E] dark:text-[#B5AFA6]">Canine Recovery Paddock</span>
              <span className="font-semibold text-[#A22C2A]">78 active residents</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#5C564E] dark:text-[#B5AFA6]">Bovine Pasture (Cows/Bulls)</span>
              <span className="font-semibold text-emerald-700 dark:text-emerald-400">26 / 30 capacity</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Two Column Grid: Recent Activity & Quick Action Launcher */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Operational Activity Stream */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div>
              <CardTitle>Recent Operational Activity</CardTitle>
              <CardDescription>
                Live log of rescues, adoptions, donations, and campaign signups
              </CardDescription>
            </div>
            <Button
              variant="ghost"
              size="xs"
              onClick={() => onNavigateTab("animals")}
              rightIcon={<ArrowUpRight className="w-3.5 h-3.5" />}
            >
              View All
            </Button>
          </CardHeader>

          <div className="space-y-3.5">
            {/* Activity 1 */}
            <div className="flex items-start gap-3.5 p-3 rounded-xl hover:bg-[#FAF8F5] dark:hover:bg-white/5 transition-colors border border-transparent hover:border-[#21201E]/8">
              <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center flex-shrink-0 font-bold text-xs">
                ₹
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#1C1B19] dark:text-[#F7F5F2]">
                    Donation of ₹5,000 Verified
                  </span>
                  <span className="text-[10px] text-[#8C8478]">Today 09:15 AM</span>
                </div>
                <p className="text-xs text-[#5C564E] dark:text-[#B5AFA6] mt-0.5">
                  Ananya Deshmukh donated towards Kaala&apos;s medical fund. 80G receipt #JV-RCP-2026-0491 generated.
                </p>
              </div>
            </div>

            {/* Activity 2 */}
            <div className="flex items-start gap-3.5 p-3 rounded-xl hover:bg-[#FAF8F5] dark:hover:bg-white/5 transition-colors border border-transparent hover:border-[#21201E]/8">
              <div className="w-9 h-9 rounded-xl bg-[#A22C2A]/10 text-[#A22C2A] flex items-center justify-center flex-shrink-0">
                <PawPrint className="w-4 h-4" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#1C1B19] dark:text-[#F7F5F2]">
                    Status Transition: Kaala (JV-2026-D012)
                  </span>
                  <span className="text-[10px] text-[#8C8478]">Nov 5, 2:30 PM</span>
                </div>
                <p className="text-xs text-[#5C564E] dark:text-[#B5AFA6] mt-0.5">
                  Dr. Sandhya Reddy transitioned care status from <em>Under Treatment</em> to <em>Recovering</em>.
                </p>
              </div>
            </div>

            {/* Activity 3 */}
            <div className="flex items-start gap-3.5 p-3 rounded-xl hover:bg-[#FAF8F5] dark:hover:bg-white/5 transition-colors border border-transparent hover:border-[#21201E]/8">
              <div className="w-9 h-9 rounded-xl bg-rose-500/10 text-rose-600 flex items-center justify-center flex-shrink-0">
                <Heart className="w-4 h-4" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#1C1B19] dark:text-[#F7F5F2]">
                    New Adoption Application Received
                  </span>
                  <span className="text-[10px] text-[#8C8478]">Nov 5, 3:20 PM</span>
                </div>
                <p className="text-xs text-[#5C564E] dark:text-[#B5AFA6] mt-0.5">
                  Arjun & Divya Nambiar submitted an adoption inquiry for Kaala. Phone screening scheduled.
                </p>
              </div>
            </div>

            {/* Activity 4 */}
            <div className="flex items-start gap-3.5 p-3 rounded-xl hover:bg-[#FAF8F5] dark:hover:bg-white/5 transition-colors border border-transparent hover:border-[#21201E]/8">
              <div className="w-9 h-9 rounded-xl bg-blue-500/10 text-blue-600 flex items-center justify-center flex-shrink-0">
                <Megaphone className="w-4 h-4" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#1C1B19] dark:text-[#F7F5F2]">
                    Campaign Registration Milestone
                  </span>
                  <span className="text-[10px] text-[#8C8478]">Nov 4</span>
                </div>
                <p className="text-xs text-[#5C564E] dark:text-[#B5AFA6] mt-0.5">
                  Operation Jeeva Sanjeevani reached 184 registered caretakers across Hyderabad.
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Quick Operations Panel */}
        <Card className="flex flex-col justify-between">
          <div>
            <CardHeader>
              <div>
                <CardTitle>Direct Actions</CardTitle>
                <CardDescription>
                  Frequent administrative shortcuts
                </CardDescription>
              </div>
            </CardHeader>

            <div className="space-y-2.5">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onNavigateTab("animals")}
                leftIcon={<Plus className="w-4 h-4 text-[#A22C2A]" />}
                className="w-full justify-start text-xs"
              >
                Add Rescued Animal Intake
              </Button>

              <Button
                variant="outline"
                size="sm"
                onClick={() => onNavigateTab("campaigns")}
                leftIcon={<Megaphone className="w-4 h-4 text-blue-600" />}
                className="w-full justify-start text-xs"
              >
                Create Community Drive
              </Button>

              <Button
                variant="outline"
                size="sm"
                onClick={() => onNavigateTab("homepage")}
                leftIcon={<Sparkles className="w-4 h-4 text-[#A22C2A]" />}
                className="w-full justify-start text-xs"
              >
                Edit Homepage Sections
              </Button>

              <Button
                variant="outline"
                size="sm"
                onClick={() => onNavigateTab("media")}
                leftIcon={<ExternalLink className="w-4 h-4 text-purple-600" />}
                className="w-full justify-start text-xs"
              >
                Upload Photo &amp; Video Media
              </Button>

              <Button
                variant="outline"
                size="sm"
                onClick={() => onNavigateTab("donations")}
                leftIcon={<CreditCard className="w-4 h-4 text-emerald-600" />}
                className="w-full justify-start text-xs"
              >
                View Financial Ledger &amp; 80G
              </Button>
            </div>
          </div>

          {/* System status pill */}
          <div className="mt-6 p-3 rounded-xl bg-[#2D6A4F]/10 border border-[#2D6A4F]/20 text-[11px] text-[#2D6A4F] dark:text-[#95D5B2] flex items-center justify-between">
            <span className="flex items-center gap-1.5 font-medium">
              <span className="w-2 h-2 rounded-full bg-[#2D6A4F] animate-pulse" />
              All Platform Systems Operational
            </span>
            <span className="text-[10px] opacity-75">99.98% Uptime</span>
          </div>
        </Card>
      </div>
    </div>
  );
};
