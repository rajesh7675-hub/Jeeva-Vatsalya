"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import {
  Animal,
  Campaign,
  DonationRecord,
  AdoptionApplication,
  VolunteerApplication,
  HomepageSection,
  PageItem,
  MediaItem,
  AdminUser,
  AdminRole,
  NotificationItem,
  WebsiteSettings,
  CareStatus,
  AdoptionStatus,
  ContactEnquiry,
} from "@/types";
import {
  initialAnimals,
  initialCampaigns,
  initialDonations,
  initialAdoptions,
  initialVolunteers,
  initialHomepageSections,
  initialPages,
  initialMedia,
  initialUsers,
  initialNotifications,
  initialSettings,
  initialEnquiries,
} from "./mock-data";
import { syncWithFirebase, fetchFromFirebase } from "./firebase-sync";

interface AdminContextType {
  // Auth state
  currentUser: AdminUser | null;
  setCurrentUser: (user: AdminUser | null) => void;
  switchRole: (role: AdminRole) => void;
  login: (email: string, role?: AdminRole) => boolean;
  logout: () => void;

  // Animals
  animals: Animal[];
  addAnimal: (animal: Omit<Animal, "id" | "createdAt" | "updatedAt">) => Animal;
  updateAnimal: (id: string, updates: Partial<Animal>) => void;
  changeAnimalStatus: (id: string, careStatus: CareStatus, actorName?: string) => void;
  deleteAnimal: (id: string) => void;

  // Campaigns
  campaigns: Campaign[];
  addCampaign: (campaign: Omit<Campaign, "id" | "createdAt" | "currentParticipants" | "registrations">) => Campaign;
  updateCampaign: (id: string, updates: Partial<Campaign>) => void;
  setHeroCampaign: (campaignId: string) => void;
  deleteCampaign: (id: string) => void;
  updateRegistrationStatus: (campaignId: string, regId: string, status: "confirmed" | "pending" | "attended" | "cancelled") => void;

  // Homepage Studio
  homepageSections: HomepageSection[];
  reorderSections: (newSections: HomepageSection[]) => void;
  updateSection: (id: string, updates: Partial<HomepageSection>) => void;
  toggleSectionVisibility: (id: string) => void;
  toggleSectionEnabled: (id: string) => void;

  // Pages
  pages: PageItem[];
  togglePageSetting: (id: string, field: "isEnabled" | "showInNavigation" | "showOnHomepage" | "isPublished") => void;
  updatePage: (id: string, updates: Partial<PageItem>) => void;

  // Donations
  donations: DonationRecord[];
  addDonation: (donation: Omit<DonationRecord, "id" | "createdAt" | "receiptNumber">) => void;

  // Adoptions
  adoptions: AdoptionApplication[];
  addAdoptionApplication: (app: Omit<AdoptionApplication, "id" | "applicationDate" | "status" | "followUpTasks">) => void;
  updateAdoptionStatus: (id: string, status: AdoptionApplication["status"], note?: string) => void;
  updateFollowUp: (appId: string, month: number, updates: { status: "pending" | "completed" | "overdue" | "exception"; notes?: string; photoUrl?: string }) => void;

  // Volunteers
  volunteers: VolunteerApplication[];
  addVolunteerApplication: (vol: Omit<VolunteerApplication, "id" | "applicationDate" | "status" | "notes">) => void;
  updateVolunteerStatus: (id: string, status: VolunteerApplication["status"]) => void;

  // Media
  media: MediaItem[];
  addMedia: (item: Omit<MediaItem, "id" | "uploadedAt">) => void;
  deleteMedia: (id: string) => void;
  toggleReelFeature: (id: string) => void;

  // Enquiries
  enquiries: ContactEnquiry[];
  addEnquiry: (enquiry: Omit<ContactEnquiry, "id" | "date" | "status">) => void;
  updateEnquiryStatus: (id: string, status: ContactEnquiry["status"], notes?: string) => void;
  addRescueReport: (report: { animalType: string; situation: string; location: string; description: string; reporterName: string; reporterPhone: string; photoUrl?: string }) => string;

  // Notifications
  notifications: NotificationItem[];
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;

  // Settings
  settings: WebsiteSettings;
  updateSettings: (updates: Partial<WebsiteSettings>) => void;

  // Toast notifications
  toast: { message: string; type: "success" | "info" | "warning" | "error" } | null;
  showToast: (message: string, type?: "success" | "info" | "warning" | "error") => void;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

export function AdminProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<AdminUser | null>(initialUsers[0]);
  const [animals, setAnimals] = useState<Animal[]>(initialAnimals);
  const [campaigns, setCampaigns] = useState<Campaign[]>(initialCampaigns);
  const [homepageSections, setHomepageSections] = useState<HomepageSection[]>(initialHomepageSections);
  const [pages, setPages] = useState<PageItem[]>(initialPages);
  const [donations, setDonations] = useState<DonationRecord[]>(initialDonations);
  const [adoptions, setAdoptions] = useState<AdoptionApplication[]>(initialAdoptions);
  const [volunteers, setVolunteers] = useState<VolunteerApplication[]>(initialVolunteers);
  const [media, setMedia] = useState<MediaItem[]>(initialMedia);
  const [enquiries, setEnquiries] = useState<ContactEnquiry[]>(initialEnquiries);
  const [notifications, setNotifications] = useState<NotificationItem[]>(initialNotifications);
  const [settings, setSettings] = useState<WebsiteSettings>(initialSettings);
  const [toast, setToast] = useState<{ message: string; type: "success" | "info" | "warning" | "error" } | null>(null);

  // Initial load from Firebase Firestore
  useEffect(() => {
    fetchFromFirebase().then((remoteData) => {
      if (remoteData) {
        if (remoteData.animals?.length) setAnimals(remoteData.animals);
        if (remoteData.campaigns?.length) setCampaigns(remoteData.campaigns);
        if (remoteData.donations?.length) setDonations(remoteData.donations);
        if (remoteData.adoptions?.length) setAdoptions(remoteData.adoptions);
        if (remoteData.volunteers?.length) setVolunteers(remoteData.volunteers);
        if (remoteData.homepage_sections?.length) setHomepageSections(remoteData.homepage_sections);
        if (remoteData.pages?.length) setPages(remoteData.pages);
        if (remoteData.enquiries?.length) setEnquiries(remoteData.enquiries);
        if (remoteData.settings?.length) setSettings(remoteData.settings[0]);
      }
    });
  }, []);

  const showToast = (message: string, type: "success" | "info" | "warning" | "error" = "success") => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  const login = (email: string, role: AdminRole = "super-admin") => {
    const existing = initialUsers.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (existing) {
      setCurrentUser(existing);
      showToast(`Welcome back, ${existing.name}`, "success");
      return true;
    }
    const newUser: AdminUser = {
      id: "usr-" + Date.now(),
      name: email.split("@")[0].replace(".", " "),
      email,
      avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      role,
      status: "active",
      lastLogin: new Date().toISOString(),
    };
    setCurrentUser(newUser);
    showToast(`Signed in as ${newUser.name} (${role})`, "success");
    return true;
  };

  const logout = () => {
    setCurrentUser(null);
    showToast("Signed out successfully", "info");
  };

  const switchRole = (role: AdminRole) => {
    if (!currentUser) return;
    const match = initialUsers.find((u) => u.role === role);
    if (match) {
      setCurrentUser(match);
      showToast(`Switched perspective to ${match.name} (${role})`, "info");
    } else {
      setCurrentUser({ ...currentUser, role });
      showToast(`Active role changed to ${role}`, "info");
    }
  };

  // Animal handlers
  const addAnimal = (animalData: Omit<Animal, "id" | "createdAt" | "updatedAt">) => {
    const newAnimal: Animal = {
      ...animalData,
      id: "an-" + Date.now(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setAnimals((prev) => [newAnimal, ...prev]);
    syncWithFirebase({ action: "set", collection: "animals", docId: newAnimal.id, data: newAnimal });
    showToast(`Animal record created: ${newAnimal.name} (${newAnimal.identifier})`, "success");
    return newAnimal;
  };

  const updateAnimal = (id: string, updates: Partial<Animal>) => {
    setAnimals((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const updated = { ...item, ...updates, updatedAt: new Date().toISOString() };
          syncWithFirebase({ action: "set", collection: "animals", docId: id, data: updated });
          return updated;
        }
        return item;
      })
    );
    showToast("Animal profile updated", "success");
  };

  const changeAnimalStatus = (id: string, careStatus: CareStatus, actorName = "Admin") => {
    setAnimals((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const newActivity = {
            id: "act-" + Date.now(),
            timestamp: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
            actor: actorName,
            action: `Status Transition: ${item.careStatus.toUpperCase()} → ${careStatus.toUpperCase()}`,
            details: `Care status updated to ${careStatus}. Operational logs preserved.`,
          };
          return {
            ...item,
            careStatus,
            activityTimeline: [newActivity, ...(item.activityTimeline || [])],
            updatedAt: new Date().toISOString(),
          };
        }
        return item;
      })
    );
    showToast(`Care status transitioned to ${careStatus}`, "success");
  };

  const deleteAnimal = (id: string) => {
    setAnimals((prev) => prev.filter((a) => a.id !== id));
    syncWithFirebase({ action: "delete", collection: "animals", docId: id });
    showToast("Animal record archived", "warning");
  };

  // Campaign handlers
  const addCampaign = (campaignData: Omit<Campaign, "id" | "createdAt" | "currentParticipants" | "registrations">) => {
    const newCampaign: Campaign = {
      ...campaignData,
      id: "cmp-" + Date.now(),
      currentParticipants: 0,
      registrations: [],
      createdAt: new Date().toISOString(),
    };
    // If set as hero campaign, remove hero flag from others
    if (newCampaign.isHeroCampaign) {
      setCampaigns((prev) =>
        prev.map((c) => ({ ...c, isHeroCampaign: false }))
      );
    }
    setCampaigns((prev) => [newCampaign, ...prev]);
    showToast(`Campaign '${newCampaign.title}' created successfully`, "success");
    return newCampaign;
  };

  const updateCampaign = (id: string, updates: Partial<Campaign>) => {
    setCampaigns((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...updates } : c))
    );
    showToast("Campaign updated", "success");
  };

  const setHeroCampaign = (campaignId: string) => {
    const target = campaigns.find((c) => c.id === campaignId);
    if (!target) return;
    setCampaigns((prev) =>
      prev.map((c) => ({
        ...c,
        isHeroCampaign: c.id === campaignId,
      }))
    );
    showToast(`'${target.title}' is now the Main Hero Campaign`, "success");
  };

  const deleteCampaign = (id: string) => {
    setCampaigns((prev) => prev.filter((c) => c.id !== id));
    showToast("Campaign deleted", "warning");
  };

  const updateRegistrationStatus = (
    campaignId: string,
    regId: string,
    status: "confirmed" | "pending" | "attended" | "cancelled"
  ) => {
    setCampaigns((prev) =>
      prev.map((c) => {
        if (c.id === campaignId) {
          const updatedRegs = c.registrations.map((r) =>
            r.id === regId ? { ...r, status } : r
          );
          return { ...c, registrations: updatedRegs };
        }
        return c;
      })
    );
    showToast(`Registration marked as ${status}`, "info");
  };

  // Homepage Studio handlers
  const reorderSections = (newSections: HomepageSection[]) => {
    const indexed = newSections.map((sec, idx) => ({ ...sec, order: idx + 1 }));
    setHomepageSections(indexed);
    showToast("Homepage section layout updated", "success");
  };

  const updateSection = (id: string, updates: Partial<HomepageSection>) => {
    setHomepageSections((prev) =>
      prev.map((s) => (s.id === id ? { ...s, ...updates } : s))
    );
    showToast("Section content saved", "success");
  };

  const toggleSectionVisibility = (id: string) => {
    setHomepageSections((prev) =>
      prev.map((s) => (s.id === id ? { ...s, isVisible: !s.isVisible } : s))
    );
  };

  const toggleSectionEnabled = (id: string) => {
    setHomepageSections((prev) =>
      prev.map((s) => (s.id === id ? { ...s, isEnabled: !s.isEnabled } : s))
    );
  };

  // Page settings handlers
  const togglePageSetting = (
    id: string,
    field: "isEnabled" | "showInNavigation" | "showOnHomepage" | "isPublished"
  ) => {
    setPages((prev) =>
      prev.map((p) => (p.id === id ? { ...p, [field]: !p[field] } : p))
    );
    showToast("Page visibility controls updated", "info");
  };

  const updatePage = (id: string, updates: Partial<PageItem>) => {
    setPages((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, ...updates, lastUpdated: new Date().toISOString().split("T")[0] }
          : p
      )
    );
    showToast("Page SEO and configuration updated", "success");
  };

  // Donations handlers
  const addDonation = (donationData: Omit<DonationRecord, "id" | "createdAt" | "receiptNumber">) => {
    const newRecord: DonationRecord = {
      ...donationData,
      id: "don-" + Date.now(),
      receiptNumber: `JV-RCP-2026-${String(donations.length + 500).padStart(4, "0")}`,
      createdAt: new Date().toISOString(),
    };
    setDonations((prev) => [newRecord, ...prev]);
    syncWithFirebase({ action: "set", collection: "donations", docId: newRecord.id, data: newRecord });
    showToast(`Recorded payment of ₹${donationData.amount.toLocaleString("en-IN")}`, "success");
  };

  // Adoptions handlers
  const addAdoptionApplication = (
    appData: Omit<AdoptionApplication, "id" | "applicationDate" | "status" | "followUpTasks">
  ) => {
    const newApp: AdoptionApplication = {
      ...appData,
      id: "adp-" + Date.now(),
      applicationDate: new Date().toISOString().split("T")[0],
      status: "new",
      notes: ["Application received via public website"],
      followUpTasks: [
        { month: 1, dueDate: new Date(Date.now() + 30 * 86400000).toISOString().split("T")[0], status: "pending", notes: "Initial adjustment check" },
        { month: 2, dueDate: new Date(Date.now() + 60 * 86400000).toISOString().split("T")[0], status: "pending", notes: "Vaccination boost" },
        { month: 3, dueDate: new Date(Date.now() + 90 * 86400000).toISOString().split("T")[0], status: "pending", notes: "Home environment visit" },
        { month: 4, dueDate: new Date(Date.now() + 120 * 86400000).toISOString().split("T")[0], status: "pending", notes: "Diet and activity review" },
        { month: 5, dueDate: new Date(Date.now() + 150 * 86400000).toISOString().split("T")[0], status: "pending", notes: "Caregiver feedback" },
        { month: 6, dueDate: new Date(Date.now() + 180 * 86400000).toISOString().split("T")[0], status: "pending", notes: "Final certification" },
      ],
    };
    setAdoptions((prev) => [newApp, ...prev]);
    syncWithFirebase({ action: "set", collection: "adoptions", docId: newApp.id, data: newApp });
    showToast(`Adoption inquiry submitted for ${appData.animalName}!`, "success");
  };

  const updateAdoptionStatus = (id: string, status: AdoptionApplication["status"], note?: string) => {
    setAdoptions((prev) =>
      prev.map((app) => {
        if (app.id === id) {
          const notes = note ? [...app.notes, note] : app.notes;
          return { ...app, status, notes };
        }
        return app;
      })
    );
    showToast(`Adoption status changed to ${status.toUpperCase()}`, "info");
  };

  const updateFollowUp = (
    appId: string,
    month: number,
    updates: { status: "pending" | "completed" | "overdue" | "exception"; notes?: string; photoUrl?: string }
  ) => {
    setAdoptions((prev) =>
      prev.map((app) => {
        if (app.id === appId && app.followUpTasks) {
          const updatedTasks = app.followUpTasks.map((t) =>
            t.month === month
              ? {
                ...t,
                ...updates,
                completedDate: updates.status === "completed" ? new Date().toISOString().split("T")[0] : t.completedDate,
              }
              : t
          );
          return { ...app, followUpTasks: updatedTasks };
        }
        return app;
      })
    );
    showToast(`Month ${month} post-adoption follow-up updated`, "success");
  };

  // Volunteers
  const addVolunteerApplication = (
    volData: Omit<VolunteerApplication, "id" | "applicationDate" | "status" | "notes">
  ) => {
    const newVol: VolunteerApplication = {
      ...volData,
      id: "vol-" + Date.now(),
      applicationDate: new Date().toISOString().split("T")[0],
      status: "new",
      notes: "Submitted via public website form",
    };
    setVolunteers((prev) => [newVol, ...prev]);
    syncWithFirebase({ action: "set", collection: "volunteers", docId: newVol.id, data: newVol });
    showToast(`Thank you ${volData.name}, your volunteer application was received!`, "success");
  };

  const updateVolunteerStatus = (id: string, status: VolunteerApplication["status"]) => {
    setVolunteers((prev) =>
      prev.map((v) => (v.id === id ? { ...v, status } : v))
    );
    showToast(`Volunteer application marked as ${status}`, "info");
  };

  // Media
  const addMedia = (item: Omit<MediaItem, "id" | "uploadedAt">) => {
    const newMedia: MediaItem = {
      ...item,
      id: "med-" + Date.now(),
      uploadedAt: new Date().toISOString(),
    };
    setMedia((prev) => [newMedia, ...prev]);
    showToast("Media asset uploaded to library", "success");
  };

  const deleteMedia = (id: string) => {
    setMedia((prev) => prev.filter((m) => m.id !== id));
    showToast("Media asset removed", "warning");
  };

  const toggleReelFeature = (id: string) => {
    setMedia((prev) =>
      prev.map((m) => (m.id === id ? { ...m, isFeaturedInReels: !m.isFeaturedInReels } : m))
    );
    showToast("Reel feature state updated for homepage showcase", "info");
  };

  // Enquiries
  const addEnquiry = (enquiryData: Omit<ContactEnquiry, "id" | "date" | "status">) => {
    const newEnquiry: ContactEnquiry = {
      ...enquiryData,
      id: "enq-" + Date.now(),
      date: new Date().toISOString().split("T")[0],
      status: "new",
    };
    setEnquiries((prev) => [newEnquiry, ...prev]);
    syncWithFirebase({ action: "set", collection: "enquiries", docId: newEnquiry.id, data: newEnquiry });
    showToast(`Thank you, your enquiry has been sent to our team!`, "success");
  };

  const addRescueReport = (report: {
    animalType: string;
    situation: string;
    location: string;
    description: string;
    reporterName: string;
    reporterPhone: string;
    photoUrl?: string;
  }): string => {
    const ticketId = `SOS-HYD-${Math.floor(10000 + Math.random() * 90000)}`;
    const newEnquiry: ContactEnquiry = {
      id: "sos-" + Date.now(),
      name: report.reporterName || "Anonymous Reporter",
      email: "rescue-sos@jeevavatsalya.org",
      phone: report.reporterPhone,
      subject: `[EMERGENCY SOS ${ticketId}] ${report.animalType} - ${report.situation}`,
      message: `Location: ${report.location}\nSituation: ${report.situation}\nDetails: ${report.description}`,
      date: new Date().toISOString().split("T")[0],
      status: "new",
      internalNotes: `Priority Emergency SOS dispatch code: ${ticketId}. Ambulance alerted.`,
    };
    setEnquiries((prev) => [newEnquiry, ...prev]);
    syncWithFirebase({ action: "set", collection: "enquiries", docId: newEnquiry.id, data: newEnquiry });
    showToast(`Emergency Rescue alert ${ticketId} transmitted to ambulance unit!`, "warning");
    return ticketId;
  };

  const updateEnquiryStatus = (id: string, status: ContactEnquiry["status"], notes?: string) => {
    setEnquiries((prev) =>
      prev.map((e) => (e.id === id ? { ...e, status, internalNotes: notes || e.internalNotes } : e))
    );
    showToast(`Enquiry marked as ${status}`, "info");
  };

  // Notifications
  const markNotificationRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    showToast("All notifications marked as read", "info");
  };

  // Settings
  const updateSettings = (updates: Partial<WebsiteSettings>) => {
    setSettings((prev) => ({ ...prev, ...updates }));
    showToast("Global website settings saved", "success");
  };

  return (
    <AdminContext.Provider
      value={{
        currentUser,
        setCurrentUser,
        switchRole,
        login,
        logout,
        animals,
        addAnimal,
        updateAnimal,
        changeAnimalStatus,
        deleteAnimal,
        campaigns,
        addCampaign,
        updateCampaign,
        setHeroCampaign,
        deleteCampaign,
        updateRegistrationStatus,
        homepageSections,
        reorderSections,
        updateSection,
        toggleSectionVisibility,
        toggleSectionEnabled,
        pages,
        togglePageSetting,
        updatePage,
        donations,
        addDonation,
        adoptions,
        addAdoptionApplication,
        updateAdoptionStatus,
        updateFollowUp,
        volunteers,
        addVolunteerApplication,
        updateVolunteerStatus,
        media,
        addMedia,
        deleteMedia,
        toggleReelFeature,
        enquiries,
        addEnquiry,
        addRescueReport,
        updateEnquiryStatus,
        notifications,
        markNotificationRead,
        markAllNotificationsRead,
        settings,
        updateSettings,
        toast,
        showToast,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error("useAdmin must be used within an AdminProvider");
  }
  return context;
}
