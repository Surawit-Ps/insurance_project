package service

import (
	"backend/core/entity"
	"backend/core/port"
	request "backend/core/rq"
	"backend/pkg/errs"
	"fmt"
	"time"

	"gorm.io/gorm"
)

type InsuranceServiceImpl struct {
	cust   port.CustomerRepository
	benef  port.BeneficiaryRepository
	health port.HealthRecordRepository
	plan   port.PlanRepository
	hosp   port.HospitalizationHistoryRepository
	pol    port.PolicyPlanRepository
	db     *gorm.DB
}

func NewInsuranceService(cust port.CustomerRepository, benef port.BeneficiaryRepository, health port.HealthRecordRepository, plan port.PlanRepository, hosp port.HospitalizationHistoryRepository, pol port.PolicyPlanRepository, db *gorm.DB) InsuranceServiceImpl {
	return InsuranceServiceImpl{cust: cust, benef: benef, health: health, plan: plan, hosp: hosp, pol: pol, db: db}
}

func (s InsuranceServiceImpl) AddInsurance(req request.CustomerRequest) error {
	// age calculation
	tx := s.db.Begin()
	defer func() {
		if r := recover(); r != nil {
			tx.Rollback()
			panic(r) // Re-panic after rollback
		}
	}()

	age := time.Now().Year() - req.DateOfBirth.Year()
	plan, err := s.plan.GetPlanByID(req.PlanID)
	if err != nil {
		tx.Rollback()
		return fmt.Errorf("failed to get plan: %v", err)
	}
	if age < plan.MinAge || age > plan.MaxAge {
		tx.Rollback()
		return errs.ErrAgeRequirementNotMet
	}
	customer := entity.Customer{
		FirstName:   req.FirstName,
		LastName:    req.LastName,
		IdCard:      req.IdCard,
		Phone:       req.Phone,
		Email:       req.Email,
		DateOfBirth: req.DateOfBirth.Time,
		Gender:      req.Gender,
	}
	createdCustomer, err := s.cust.AddCustomer(customer)
	if err != nil {
		tx.Rollback()
		return fmt.Errorf("failed to create customer: %v", err)
	}

	//// health record

	rec := entity.HealthRecord{
		CustomerID:         createdCustomer.ID,
		Height:             req.HealthRecord.Height,
		Weight:             req.HealthRecord.Weight,
		UnderlyingDiseases: req.HealthRecord.UnderlyingDiseases,
		SmokingStatus:      req.HealthRecord.SmokingStatus,
	}
	err = s.health.AddHealthRecord(rec)
	if err != nil {
		tx.Rollback()
		return err
	}

	// hospitalization history

	for _, hos := range req.HospitalizationHistory {
		history := entity.HospitalizationHistory{
			CustomerID:    createdCustomer.ID,
			HospitalName:  hos.HospitalName,
			AdmissionDate: hos.AdmissionDate.Time,
			DischargeDate: hos.DischargeDate.Time,
			Reason:        hos.Reason,
		}
		err = s.hosp.AddHospitalizationHistory(history)
		if err != nil {
			tx.Rollback()
			return err
		}
	}

	// Policy Plan
	policyPlan := entity.Policy{
		CustomerID:    createdCustomer.ID,
		PlanID:        req.PlanID,
		StartDate:     time.Now(),
		EndDate:       time.Now().AddDate(req.YearsOfCoverage, 0, 0), // policy for the specified number of years
		Status:        "Pending",
		PremiumAmount: req.PremiumAmount,
	}

	createdPolicyPlan, err := s.pol.AddPolicy(policyPlan)
	if err != nil {
		tx.Rollback()
		return err
	}

	// Beneficiaries
	var totalPercentage float64
	for _, ben := range req.Beneficiarys {
		if ben.Percentage < 0 || ben.Percentage > 100 {
			tx.Rollback()
			return fmt.Errorf("invalid percentage for beneficiary: %s %s", ben.FirstName, ben.LastName)
		}

		totalPercentage += ben.Percentage
		if totalPercentage > 100 {
			tx.Rollback()
			return fmt.Errorf("total percentage for beneficiaries exceeds 100")
		}

		beneficiary := entity.Beneficiary{
			PolicyID:     createdPolicyPlan.ID,
			FirstName:    ben.FirstName,
			LastName:     ben.LastName,
			Relationship: ben.Relationship,
			Percentage:   ben.Percentage,
		}

		err = s.benef.AddBeneficiary(beneficiary)
		if err != nil {
			tx.Rollback()
			return err
		}
	}
	tx.Commit()
	return nil
}

func (s InsuranceServiceImpl) GetInsuranceByCustomerID(id_card string) (request.CustomerResponse, error) {
	customer, err := s.cust.GetCustomerByID(id_card)
	if err != nil {
		return request.CustomerResponse{}, fmt.Errorf("failed to get customer: %v", err)
	}

	beneficiaries, err := s.benef.GetBeneficiariesByCustomerID(customer.ID)
	if err != nil {
		return request.CustomerResponse{}, fmt.Errorf("failed to get beneficiaries: %v", err)
	}

	healthRecord, err := s.health.GetHealthRecordByID(customer.ID)
	if err != nil {
		return request.CustomerResponse{}, fmt.Errorf("failed to get health record: %v", err)
	}

	hospitalizationHistory, err := s.hosp.GetHospitalizationHistoryByID(customer.ID)
	if err != nil {
		return request.CustomerResponse{}, fmt.Errorf("failed to get hospitalization history: %v", err)
	}

	poly, err := s.pol.GetPolicyByID(customer.ID)
	if err != nil {
		return request.CustomerResponse{}, fmt.Errorf("failed to get policy: %v", err)
	}

	response := request.CustomerResponse{
		FirstName:              customer.FirstName,
		LastName:               customer.LastName,
		Gender:                 customer.Gender,
		DateOfBirth:            customer.DateOfBirth,
		Email:                  customer.Email,
		Phone:                  customer.Phone,
		IdCard:                 customer.IdCard,
		PlanID:                 poly.PlanID,
		PremiumAmount:          poly.PremiumAmount,
		Beneficiarys:           convertBeneficiariesToRequest(beneficiaries),
		HospitalizationHistory: convertHospitalizationToRequest(hospitalizationHistory),
		HealthRecord:           convertHealthRecordToRequest(healthRecord),
		PolicyResponse:         convertPolicyToResponse(poly),
	}
	return response, nil
}

// Helper functions for type conversion
func convertBeneficiariesToRequest(beneficiaries []entity.Beneficiary) []request.BeneficiaryRequest {
	result := make([]request.BeneficiaryRequest, len(beneficiaries))
	for i, b := range beneficiaries {
		result[i] = request.BeneficiaryRequest{
			FirstName:    b.FirstName,
			LastName:     b.LastName,
			Relationship: b.Relationship,
			Percentage:   b.Percentage,
		}
	}
	return result
}

func convertHospitalizationToRequest(histories []entity.HospitalizationHistory) []request.HospitalizationHistoryRequest {
	result := make([]request.HospitalizationHistoryRequest, len(histories))
	for i, h := range histories {
		result[i] = request.HospitalizationHistoryRequest{
			HospitalName:  h.HospitalName,
			AdmissionDate: request.CustomTime{Time: h.AdmissionDate},
			DischargeDate: request.CustomTime{Time: h.DischargeDate},
			Reason:        h.Reason,
		}
	}
	return result
}

func convertHealthRecordToRequest(health entity.HealthRecord) request.HealthRecordRequest {
	return request.HealthRecordRequest{
		Height:             health.Height,
		Weight:             health.Weight,
		UnderlyingDiseases: health.UnderlyingDiseases,
		SmokingStatus:      health.SmokingStatus,
	}
}

func convertPolicyToResponse(policy entity.Policy) request.PolicyResponse {
	return request.PolicyResponse{
		PlanID:        policy.PlanID,
		StartDate:     policy.StartDate,
		EndDate:       policy.EndDate,
		Status:        policy.Status,
		PremiumAmount: policy.PremiumAmount,
	}
}
