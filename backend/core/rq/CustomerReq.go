package rq

import (
	"encoding/json"
	"time"
)

// CustomTime parses YYYY-MM-DD format from frontend
type CustomTime struct {
	time.Time
}

func (ct *CustomTime) UnmarshalJSON(b []byte) error {
	var s string
	if err := json.Unmarshal(b, &s); err != nil {
		return err
	}
	// Try parsing YYYY-MM-DD format
	t, err := time.Parse("2006-01-02", s)
	if err != nil {
		// Try RFC3339 format
		t, err = time.Parse(time.RFC3339, s)
		if err != nil {
			return err
		}
	}
	ct.Time = t
	return nil
}

type CustomerRequest struct {
	FirstName              string                          `json:"first_name" binding:"required"`
	LastName               string                          `json:"last_name" binding:"required"`
	Gender                 string                          `json:"gender" binding:"required"`
	DateOfBirth            CustomTime                      `json:"date_of_birth" binding:"required"`
	Email                  string                          `json:"email" binding:"required,email"`
	Phone                  string                          `json:"phone" binding:"required"`
	IdCard                 string                          `json:"id_card" binding:"required"`
	PlanID                 string                          `json:"plan_id" binding:"required"`
	YearsOfCoverage        int                             `json:"years_of_coverage" binding:"required"`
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
	HospitalName  string     `json:"hospital_name" binding:"required"`
	AdmissionDate CustomTime `json:"admission_date" binding:"required"`
	DischargeDate CustomTime `json:"discharge_date" binding:"required"`
	Reason        string     `json:"reason" binding:"required"`
}

type HealthRecordRequest struct {
	Height             float64 `json:"height" binding:"required"`
	Weight             float64 `json:"weight" binding:"required"`
	UnderlyingDiseases string  `json:"underlying_diseases" binding:"required"`
	SmokingStatus      bool    `json:"smoking_status" binding:"required"`
}
