package service

import (
	"backend/core/entity"
	"backend/core/port"
)

type PolicyPlanService struct {
	policyRepo port.PolicyPlanRepository
}

func NewPolicyPlanService(policyRepo port.PolicyPlanRepository) PolicyPlanService {
	return PolicyPlanService{policyRepo: policyRepo}
}

func (s PolicyPlanService) GetPolicyByID(policyID string) (entity.Policy, error) {
	return s.policyRepo.GetPolicyByID(policyID)
}

func (s PolicyPlanService) AddPolicyPlan(policyPlan entity.Policy) (entity.Policy, error) {
	return s.policyRepo.AddPolicy(policyPlan)
}

func (s PolicyPlanService) UpdatePolicyPlan(policyPlan entity.Policy) error {
	return s.policyRepo.UpdatePolicy(policyPlan)
}

func (s PolicyPlanService) DeletePolicyPlan(policyID string) error {
	return s.policyRepo.DeletePolicy(policyID)
}

func (s PolicyPlanService) UpdatePolicyStatus(policyID string, status string) error {
	return s.policyRepo.UpdatePolicyStatus(policyID, status)
}

func (s PolicyPlanService) SuccessfulPolicy(policyID string) error {
	return s.policyRepo.UpdatePolicyStatus(policyID, "Active")
}

func (s PolicyPlanService) CreatePolicy(policy entity.Policy) (entity.Policy, error) {
	return s.policyRepo.AddPolicy(policy)
}