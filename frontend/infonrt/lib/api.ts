const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api';

export interface Plan {
  ID?: string;
  PlanId?: string;
  Name: string;
  Description: string;
  MinAge: number;
  MaxAge: number;
  Coverage: string;
  PremiumRate: number;
  ImageURL?: string;
}

export interface Policy {
  ID?: string;
  PolicyNumber?: string;
  CustomerID: string;
  PlanID: string;
  Status: string;
  StartDate: string;
  EndDate: string;
  PremiumAmount: number;
}

export interface Customer {
  ID?: string;
  IdCard: string;
  FirstName: string;
  LastName: string;
  Gender: string;
  DateOfBirth: string;
  Phone: string;
  Email: string;
}

export interface BeneficiaryRequest {
  first_name: string;
  last_name: string;
  relationship: string;
  percentage: number;
}

export interface HospitalizationHistoryRequest {
  hospital_name: string;
  admission_date: string;
  discharge_date: string;
  reason: string;
}

export interface HealthRecordRequest {
  height: number;
  weight: number;
  underlying_diseases: string;
  smoking_status: boolean;
}

export interface InsuranceRequest {
  first_name: string;
  last_name: string;
  gender: string;
  date_of_birth: string;
  email: string;
  phone: string;
  id_card: string;
  plan_id: string;
  years_of_coverage: number;
  premium_amount: number;
  beneficiaries: BeneficiaryRequest[];
  hospitalization_history: HospitalizationHistoryRequest[];
  health_record: HealthRecordRequest;
}

// Plans API
export async function getPlans(): Promise<Plan[]> {
  const response = await fetch(`${API_BASE_URL}/plans`, {
    headers: { 'Accept': 'application/json' },
  });
  if (!response.ok) {
    throw new Error('Failed to fetch plans');
  }
  const result = await response.json();
  return result.data || result;
}

export async function getPlanById(id: string): Promise<Plan> {
  const response = await fetch(`${API_BASE_URL}/plans/${id}`);
  if (!response.ok) {
    throw new Error('Failed to fetch plan');
  }
  const data = await response.json();
  return data.data || data;
}

export async function getRecommendedPlans(age: number, premium: number): Promise<Plan[]> {
  const response = await fetch(`${API_BASE_URL}/plans?age=${age}&premium=${premium}`);
  if (!response.ok) {
    throw new Error('Failed to fetch recommended plans');
  }
  const data = await response.json();
  return data.data || data;
}

// Policy API
export async function getPolicyById(id: string): Promise<Policy> {
  const response = await fetch(`${API_BASE_URL}/policies/${id}`);
  if (!response.ok) {
    throw new Error('Failed to fetch policy');
  }
  const data = await response.json();
  return data.data || data;
}

export async function createPolicy(policy: Policy): Promise<Policy> {
  const response = await fetch(`${API_BASE_URL}/policies`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(policy),
  });
  if (!response.ok) {
    throw new Error('Failed to create policy');
  }
  const data = await response.json();
  return data.data || data;
}

export async function updatePolicyStatus(id: string, status: string): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/policies/${id}/status?status=${status}`, {
    method: 'PUT',
  });
  if (!response.ok) {
    throw new Error('Failed to update policy status');
  }
}

export async function successfulPolicy(id: string): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/policies/${id}/success`, {
    method: 'POST',
  });
  if (!response.ok) {
    throw new Error('Failed to mark policy as successful');
  }
}

// Insurance API
export async function addInsurance(request: InsuranceRequest): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/insurance`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(request),
  });
  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Failed to add insurance: ${response.status} ${errorText}`);
  }
}

export async function getInsuranceByCustomerID(idCard: string): Promise<any> {
  const response = await fetch(`${API_BASE_URL}/insurance/${idCard}`);
  if (!response.ok) {
    throw new Error('Failed to fetch insurance');
  }
  const data = await response.json();
  return data.data || data;
}
