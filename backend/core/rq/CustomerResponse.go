package rq

import "time"

type CustomerResponse struct {
	FirstName              string                          `json:"first_name"`
	LastName               string                          `json:"last_name"`
	Gender                 string                          `json:"gender"`
	DateOfBirth            time.Time                       `json:"date_of_birth"`
	Email                  string                          `json:"email"`
	Phone                  string                          `json:"phone"`
	IdCard                 string                          `json:"id_card"`
	PlanID                 string                          `json:"plan_id"`
	PremiumAmount          float64                         `json:"premium_amount"`
	Beneficiarys           []BeneficiaryRequest            `json:"beneficiaries"`
	HospitalizationHistory []HospitalizationHistoryRequest `json:"hospitalization_history"`
	HealthRecord           HealthRecordRequest             `json:"health_record"`
	PolicyResponse         PolicyResponse                  `json:"policy_response"`
}


type BeneficiaryResponse struct {
	FirstName    string  `json:"first_name"`
	LastName     string  `json:"last_name"`
	Relationship string  `json:"relationship"`
	Percentage   float64 `json:"percentage"`
}

type HospitalizationHistoryResponse struct {
	HospitalName  string    `json:"hospital_name"`
	AdmissionDate time.Time `json:"admission_date"`
	DischargeDate time.Time `json:"discharge_date"`
	Reason        string    `json:"reason"`
}

type HealthRecordResponse struct {
	Height             float64 `json:"height"`
	Weight             float64 `json:"weight"`
	UnderlyingDiseases string  `json:"underlying_diseases"`
	SmokingStatus      bool    `json:"smoking_status"`
}

type PolicyResponse struct {
	PlanID        string    `json:"plan_id"`
	StartDate     time.Time `json:"start_date"`
	EndDate       time.Time `json:"end_date"`
	Status        string    `json:"status"`
	PremiumAmount float64   `json:"premium_amount"`
}
