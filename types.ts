export interface Registration {
  id: string;
  teenName: string;
  teenAge: number;
  registeredBy: "Parent" | "Teen";
  parentName: string;
  parentPhone: string;
  emergencyContactName: string;
  emergencyContactPhone: string;
  equipment: "Laptop" | "Phone only";
  couponCode: string | null;
  finalPrice: number;
  paymentStatus: "Paid" | "Unpaid";
  submittedAt: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface BootcampModule {
  id: number;
  title: string;
  description: string;
  details: string[];
}
