package rq

import "time"

type CustomerRequest struct {
	FirstName              string                          `json:"first_name" binding:"required"`
	LastName               string                          `json:"last_name" binding:"required"`
	Gender                 string                          `json:"gender" binding:"required"`
	DateOfBirth            time.Time                       `json:"date_of_birth" binding:"required"`
	Email                  string                          `json:"email" binding:"required,email"`
	Phone                  string                          `json:"phone" binding:"required"`
	IdCard                 string                          `json:"id_card" binding:"required"`
	PlanID                 string                          `json:"plan_id" binding:"required"`
	YearsOfCoverage         int                             `json:"years_of_coverage" binding:"required"`
	PremiumAmount          float64                         `json:"premium_amount" binding:"required"`
	Beneficiarys           []BeneficiaryRequest            `json:"beneficiaries" binding:"required,dive"`
	HospitalizationHistory []HospitalizationHistoryRequest `json:"hospitalization_history" binding:"required,dive"`
	HealthRecord           HealthRecordRequest             `json:"health_record" binding:"required"`
}

type BeneficiaryRequest struct {
	FirstName    string  `json:"first_name" binding:"required"`
	LastName     string  `json:"last_name" binding:"required"`
	Relationship string  `json:"relationship" binding:"required"`
	Percentage   float64 `json:"percentage" binding:"required,min=0,max=100"`
}

type HospitalizationHistoryRequest struct {
	HospitalName  string    `json:"hospital_name" binding:"required"`
	AdmissionDate time.Time `json:"admission_date" binding:"required"`
	DischargeDate time.Time `json:"discharge_date" binding:"required"`
	Reason        string    `json:"reason" binding:"required"`
}

type HealthRecordRequest struct {
	Height             float64 `json:"height" binding:"required"`
	Weight             float64 `json:"weight" binding:"required"`
	UnderlyingDiseases string  `json:"underlying_diseases" binding:"required"`
	SmokingStatus      bool    `json:"smoking_status" binding:"required"`
}
