export type Species =
  | "dog"
  | "cat"
  | "equine"
  | "bovine"
  | "bird"
  | "wildlife"
  | "other";

export type CareStatus =
  | "rescued"
  | "under-treatment"
  | "recovering"
  | "sheltered"
  | "released"
  | "deceased";

export type AdoptionAvailability =
  | "available"
  | "paused"
  | "unavailable"
  | "pending";

export type AdoptionStatus =
  | "not-adopted"
  | "in-progress"
  | "adopted";

export interface MedicalEntry {
  id: string;
  date: string;
  veterinarian: string;
  diagnosis: string;
  treatment: string;
  prescriptions: string[];
  notes: string;
  isRestricted: boolean;
}

export interface TreatmentEntry {
  id: string;
  date: string;
  title: string;
  details: string;
  vitals?: {
    weightKg?: number;
    temperatureF?: number;
    heartRate?: number;
  };
  attachments?: string[];
}

export interface RehabEntry {
  id: string;
  milestone: string;
  date: string;
  status: "pending" | "in-progress" | "achieved";
  notes: string;
}

export interface AdoptionProfile {
  goodWithDogs: boolean;
  goodWithCats: boolean;
  goodWithChildren: boolean;
  energyLevel: "low" | "medium" | "high";
  specialNeeds?: string;
  adoptionFee?: number;
  isSpayedNeutered: boolean;
  vaccinationStatus: "up-to-date" | "partial" | "pending";
}

export interface SponsorshipProfile {
  monthlyAmount: number;
  currentSponsorsCount: number;
  foodSponsorActive: boolean;
  medicalSponsorActive: boolean;
}

export interface ActivityEntry {
  id: string;
  timestamp: string;
  actor: string;
  action: string;
  details: string;
}

export interface Animal {
  id: string;
  slug: string;
  name: string;
  identifier: string; // e.g. JV-2026-D042
  species: Species;
  breed: string;
  gender: "male" | "female" | "unknown";
  estimatedAge: string;
  rescueDate: string;
  rescueLocation: string;
  healthCondition: string;
  careStatus: CareStatus;
  adoptionAvailability: AdoptionAvailability;
  adoptionStatus: AdoptionStatus;
  description: string;
  rescueStory: string;
  coverPhoto: string;
  additionalPhotos: string[];
  videos: string[];
  medicalHistory: MedicalEntry[];
  treatmentUpdates: TreatmentEntry[];
  rehabilitationJourney: RehabEntry[];
  adoptionInfo?: AdoptionProfile;
  sponsorshipInfo?: SponsorshipProfile;
  activityTimeline: ActivityEntry[];
  featured: boolean;
  createdAt: string;
  updatedAt: string;
}

export type CampaignCategory =
  | "rescue-operation"
  | "feeding-drive"
  | "vaccination-drive"
  | "medical-camp"
  | "adoption-drive"
  | "awareness"
  | "outreach";

export type CampaignStatus = "draft" | "upcoming" | "active" | "completed" | "cancelled";

export interface CampaignRegistration {
  id: string;
  campaignId: string;
  fullName: string;
  mobileNumber: string;
  email: string;
  numberOfParticipants: number;
  optionalMessage?: string;
  status: "confirmed" | "pending" | "attended" | "cancelled";
  registeredAt: string;
}

export interface Campaign {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: CampaignCategory;
  startDate: string;
  endDate: string;
  location: string;
  coverImage: string;
  galleryImages: string[];
  videos: string[];
  objectives: string[];
  results?: string;
  isHeroCampaign: boolean; // Only ONE can be true across the platform
  isFeatured: boolean;
  isPublished: boolean;
  showOnHomepage: boolean;
  registrationEnabled: boolean;
  maxParticipants?: number;
  currentParticipants: number;
  status: CampaignStatus;
  registrations: CampaignRegistration[];
  createdAt: string;
}

export interface HomepageSection {
  id: string;
  key:
    | "hero"
    | "impact"
    | "story"
    | "rescue-stories"
    | "animals"
    | "campaigns"
    | "initiatives"
    | "life-at-center"
    | "get-involved"
    | "donate"
    | "about"
    | "contact";
  title: string;
  subtitle?: string;
  heading: string;
  description: string;
  ctaText?: string;
  ctaLink?: string;
  secondaryCtaText?: string;
  secondaryCtaLink?: string;
  mediaUrls: string[];
  isEnabled: boolean;
  isVisible: boolean;
  order: number;
  settings?: Record<string, any>;
}

export interface PageItem {
  id: string;
  slug: string;
  title: string;
  category:
    | "about"
    | "animals"
    | "campaigns"
    | "initiatives"
    | "community"
    | "media"
    | "donations"
    | "information"
    | "legal";
  isEnabled: boolean;
  isPublished: boolean;
  showInNavigation: boolean;
  showOnHomepage: boolean;
  seoTitle: string;
  seoDescription: string;
  lastUpdated: string;
}

export interface DonationRecord {
  id: string;
  razorpayPaymentId: string;
  razorpayOrderId: string;
  donorName: string;
  donorEmail: string;
  donorPhone: string;
  amount: number;
  currency: string;
  purpose:
    | "general"
    | "medical"
    | "food"
    | "shelter"
    | "campaign"
    | "sponsorship";
  campaignId?: string;
  animalId?: string;
  animalName?: string;
  campaignTitle?: string;
  paymentStatus: "successful" | "pending" | "failed" | "refunded";
  receiptNumber: string;
  is80GEligible: boolean;
  createdAt: string;
}

export interface FollowUpTask {
  month: 1 | 2 | 3 | 4 | 5 | 6;
  dueDate: string;
  completedDate?: string;
  status: "pending" | "completed" | "overdue" | "exception";
  notes?: string;
  photoUrl?: string;
}

export interface AdoptionApplication {
  id: string;
  animalId: string;
  animalName: string;
  applicantName: string;
  applicantEmail: string;
  applicantPhone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  householdType: string;
  existingPets: string;
  experience: string;
  reason: string;
  applicationDate: string;
  status: "new" | "under-review" | "approved" | "rejected" | "completed";
  followUpTasks?: FollowUpTask[];
  notes: string[];
}

export interface VolunteerApplication {
  id: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  areasOfInterest: string[];
  availability: string;
  applicationDate: string;
  status: "new" | "under-review" | "approved" | "rejected" | "active" | "inactive";
  notes: string;
}

export interface MediaItem {
  id: string;
  type: "image" | "video";
  url: string;
  thumbnail?: string;
  title: string;
  albumCategory: "animals" | "campaigns" | "life-at-center" | "facilities" | "general";
  animalId?: string;
  campaignId?: string;
  tags: string[];
  isFeaturedInReels: boolean;
  duration?: string;
  fileSize: string;
  uploadedAt: string;
}

export interface ContactEnquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  date: string;
  status: "new" | "in-progress" | "resolved";
  internalNotes?: string;
}

export type AdminRole =
  | "super-admin"
  | "content-manager"
  | "animal-manager"
  | "campaign-manager"
  | "donation-manager";

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  role: AdminRole;
  status: "active" | "inactive";
  lastLogin: string;
}

export interface NotificationItem {
  id: string;
  type: "donation" | "rescue" | "adoption" | "volunteer" | "campaign" | "system";
  title: string;
  message: string;
  read: boolean;
  timestamp: string;
  link?: string;
}

export interface WebsiteSettings {
  organizationName: string;
  tagline: string;
  location: string;
  address: string;
  primaryPhone: string;
  emergencyPhone: string;
  email: string;
  whatsAppNumber: string;
  defaultWhatsAppMessage: string;
  brandPrimaryColor: string;
  brandSecondaryColor: string;
  razorpayKeyId: string;
  enableLiveDonations: boolean;
  allowGuestRescueReports: boolean;
  emergencyAlertBanner: {
    enabled: boolean;
    message: string;
  };
}
