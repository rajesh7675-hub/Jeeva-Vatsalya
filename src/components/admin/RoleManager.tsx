"use client";

import React, { useState } from "react";
import { useAdmin } from "@/lib/store";
import { initialUsers } from "@/lib/mock-data";
import { AdminUser, AdminRole } from "@/types";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { Shield, UserPlus, Key, Check, Lock, Users } from "lucide-react";

export const RoleManager: React.FC = () => {
  const { currentUser, switchRole, showToast } = useAdmin();
  const [users, setUsers] = useState<AdminUser[]>(initialUsers);
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);

  // Invite form state
  const [inviteName, setInviteName] = useState("");
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState<AdminRole>("animal-manager");

  const roleDefinitions: Record<
    AdminRole,
    { title: string; desc: string; permissions: string[] }
  > = {
    "super-admin": {
      title: "Super Administrator",
      desc: "Unrestricted operational, financial, and CMS authority across the platform",
      permissions: [
        "Create & archive animal records",
        "Designate & replace Main Hero Campaign",
        "Publish live Homepage Studio changes",
        "View and export Razorpay transaction ledger",
        "Manage staff access & security credentials",
      ],
    },
    "animal-manager": {
      title: "Animal & Medical Manager",
      desc: "Veterinary triage, clinical notes, and adoption screenings",
      permissions: [
        "Create animal records and update treatment notes",
        "Update 6-month post-adoption follow-ups",
        "Manage animal individual photo albums",
      ],
    },
    "campaign-manager": {
      title: "Campaign & Events Manager",
      desc: "Ground drives, volunteer mobilization, and registration rosters",
      permissions: [
        "Create and edit public drives & feeding campaigns",
        "Export volunteer rosters and check attendance",
      ],
    },
    "donation-manager": {
      title: "Finance & Donation Manager",
      desc: "Razorpay reconciliation, 80G tax receipt compliance",
      permissions: [
        "Inspect verified Razorpay transactions",
        "Export financial ledgers and issue tax certificates",
      ],
    },
    "content-manager": {
      title: "Content & Homepage Editor",
      desc: "Homepage Studio sections, media reels, and public page SEO",
      permissions: [
        "Reorder homepage sections and edit copy",
        "Upload photography and vertical reel videos",
        "Configure SEO titles and URL slugs",
      ],
    },
  };

  const handleInviteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteName.trim() || !inviteEmail.trim()) return;

    const newUser: AdminUser = {
      id: "usr-" + Date.now(),
      name: inviteName.trim(),
      email: inviteEmail.trim(),
      avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      role: inviteRole,
      status: "active",
      lastLogin: "Never logged in",
    };

    setUsers([...users, newUser]);
    setIsInviteModalOpen(false);
    setInviteName("");
    setInviteEmail("");
    showToast(`Staff invitation dispatched to ${newUser.email}`, "success");
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-[#1C1B19] dark:text-[#F7F5F2]">
            Staff Access &amp; Role-Based Governance
          </h2>
          <p className="text-xs text-[#5C564E] dark:text-[#B5AFA6] mt-0.5">
            Enforce least-privilege security across veterinary clinicians, event coordinators, and finance accountants
          </p>
        </div>

        <Button
          variant="brand"
          size="sm"
          onClick={() => setIsInviteModalOpen(true)}
          leftIcon={<UserPlus className="w-4 h-4" />}
        >
          Invite Staff Member
        </Button>
      </div>

      {/* Role Definitions Matrix */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {(Object.keys(roleDefinitions) as AdminRole[]).map((roleKey) => {
          const r = roleDefinitions[roleKey];
          const isActivePerspective = currentUser?.role === roleKey;
          return (
            <div
              key={roleKey}
              className={`p-5 rounded-2xl bg-white dark:bg-[#1C1B19] border transition-all shadow-subtle flex flex-col justify-between ${
                isActivePerspective
                  ? "border-[#A22C2A]/40 ring-2 ring-[#A22C2A]/15"
                  : "border-[#21201E]/8 dark:border-white/10"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <Badge
                    variant={isActivePerspective ? "brand" : "neutral"}
                    size="sm"
                  >
                    {isActivePerspective ? "Current View" : "Role"}
                  </Badge>
                  <Shield className="w-4 h-4 text-[#A22C2A]" />
                </div>
                <h3 className="text-sm font-bold text-[#1C1B19] dark:text-[#F7F5F2]">
                  {r.title}
                </h3>
                <p className="text-xs text-[#5C564E] dark:text-[#B5AFA6] mt-1 line-clamp-2">
                  {r.desc}
                </p>

                <div className="pt-3 border-t border-[#21201E]/6 mt-3 space-y-1 text-[11px] text-[#8C8478]">
                  {r.permissions.map((p, i) => (
                    <div key={i} className="flex items-start gap-1.5">
                      <Check className="w-3 h-3 text-[#2D6A4F] flex-shrink-0 mt-0.5" />
                      <span>{p}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 mt-2">
                <Button
                  variant={isActivePerspective ? "primary" : "outline"}
                  size="xs"
                  className="w-full text-xs"
                  onClick={() => switchRole(roleKey)}
                >
                  {isActivePerspective ? "Active Perspective" : "Switch Perspective"}
                </Button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Staff Users Table */}
      <div className="bg-white dark:bg-[#1C1B19] rounded-2xl border border-[#21201E]/8 overflow-hidden shadow-subtle">
        <div className="p-4 border-b border-[#21201E]/8 flex items-center justify-between">
          <h3 className="font-bold text-sm text-[#1C1B19] dark:text-[#F7F5F2]">
            Authorized Staff Roster ({users.length})
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAF8F5] border-b border-[#21201E]/8 text-[#5C564E] uppercase text-[10px] tracking-wider font-semibold">
              <tr>
                <th className="py-3 px-4">Staff Member</th>
                <th className="py-3 px-4">Assigned Role</th>
                <th className="py-3 px-4">Account Status</th>
                <th className="py-3 px-4">Last Activity</th>
                <th className="py-3 px-4 text-right">Switch Perspective</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#21201E]/6">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-[#FAF8F5]/60 transition-colors">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-[#A22C2A]/15 text-[#A22C2A] font-bold flex items-center justify-center text-xs">
                        {u.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </div>
                      <div>
                        <div className="font-semibold text-[#1C1B19] dark:text-[#F7F5F2]">
                          {u.name}
                        </div>
                        <div className="text-[11px] text-[#8C8478]">{u.email}</div>
                      </div>
                    </div>
                  </td>

                  <td className="py-3 px-4 capitalize font-medium text-[#1C1B19]">
                    <Badge variant="brand" size="sm">
                      {u.role.replace("-", " ")}
                    </Badge>
                  </td>

                  <td className="py-3 px-4">
                    <Badge variant="heal" size="sm" dot>
                      Active
                    </Badge>
                  </td>

                  <td className="py-3 px-4 text-[#8C8478] text-[11px]">
                    {u.lastLogin}
                  </td>

                  <td className="py-3 px-4 text-right">
                    <Button
                      variant="ghost"
                      size="xs"
                      onClick={() => switchRole(u.role)}
                    >
                      Assume Role
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Invite Modal */}
      <Modal
        isOpen={isInviteModalOpen}
        onClose={() => setIsInviteModalOpen(false)}
        title="Invite New Staff Administrator"
        description="Grant role-based credentials to a team member"
        size="md"
      >
        <form onSubmit={handleInviteSubmit} className="space-y-4 pt-2 text-xs">
          <Input
            label="Full Name *"
            value={inviteName}
            onChange={(e) => setInviteName(e.target.value)}
            placeholder="e.g. Dr. Sandhya Reddy"
            required
          />

          <Input
            label="Staff Email Address *"
            type="email"
            value={inviteEmail}
            onChange={(e) => setInviteEmail(e.target.value)}
            placeholder="e.g. sandhya@jeevavatsalya.org"
            required
          />

          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-[#4A453E]">
              Assigned Operational Role *
            </label>
            <select
              value={inviteRole}
              onChange={(e) => setInviteRole(e.target.value as AdminRole)}
              className="w-full bg-[#FAF8F5] border border-[#21201E]/12 rounded-xl p-2.5 text-xs outline-none"
            >
              <option value="super-admin">Super Admin (Full Access)</option>
              <option value="animal-manager">Animal Manager (Clinical &amp; Intakes)</option>
              <option value="campaign-manager">Campaign Manager (Drives &amp; Registrations)</option>
              <option value="donation-manager">Donation Manager (Financials &amp; 80G)</option>
              <option value="content-manager">Content Manager (Homepage &amp; Media)</option>
            </select>
          </div>

          <div className="flex justify-end gap-2 pt-4 border-t border-[#21201E]/8">
            <Button
              variant="outline"
              type="button"
              onClick={() => setIsInviteModalOpen(false)}
            >
              Cancel
            </Button>
            <Button variant="brand" type="submit">
              Send Invitation &amp; Setup 2FA
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
