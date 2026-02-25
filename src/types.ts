export type ApplicationStatus = 'Student' | 'Employed' | 'Freelancer' | 'Other';

export interface PersonalInfo {
  fullName: string;
  dob: string;
  phone: string;
  email: string;
  regionCity: string;
  address: string;
  status: ApplicationStatus;
}

export interface StudentDetails {
  universityName: string;
  program: string;
  level: string;
  studentProofType: 'School ID' | 'Admission Letter';
  studentProof: string; // base64
  legalDocType: string;
  legalDoc: string; // base64
  selfie: string; // base64
}

export interface ProfessionalDetails {
  companyName: string;
  companyType: string;
  position: string;
  yearsExperience: string;
  proofOfEmployment: string; // base64
  legalDocType: string;
  legalDoc: string; // base64
  selfie: string; // base64
}

export interface OtherDetails {
  q1: string;
  q2: string;
  q3: string;
  legalDocType: string;
  legalDoc: string; // base64
  selfie: string; // base64
}

export interface WorkSample {
  type: 'file' | 'url';
  value: string;
}

export interface ApplicationDetails {
  role: string;
  yearsExperience: string;
  portfolio: string;
  socialPlatform: 'Instagram' | 'Twitter' | 'LinkedIn' | 'Behance' | 'Dribbble' | 'Other';
  socialHandle: string;
  workSamples: WorkSample[];
  freeHours: string;
  availability: 'Remote' | 'Onsite' | 'Hybrid';
  workType: 'Full-time' | 'Part-time' | 'Contract' | 'Volunteer';
  motivation: {
    whyJoin: string;
    valueBring: string;
    projectInterest: string;
    differentiation: string;
  };
  emergencyContact?: {
    name: string;
    phone: string;
  };
  confidentiality: boolean;
}
