/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface BenefitItem {
  id: string;
  title: string;
  description: string;
  highlightText: string;
  iconName: string;
}

export interface MembershipPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  isPopular: boolean;
  tag?: string;
  discountBadge?: string;
}

export interface PartnerLogo {
  name: string;
  logoText: string;
}

export interface RegistrationSubmission {
  id: string;
  companyName: string;
  representative: string;
  position?: string;
  email: string;
  phone: string;
  membershipType: 'regular' | 'startup' | 'general';
  startupYears?: number;
  message?: string;
  status: 'pending' | 'approved' | 'rejected';
  submittedAt: string;
}
