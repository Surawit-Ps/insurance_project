package port

import "backend/core/entity"

type PolicyPlanRepository interface {
	GetPolicyByID(string) (entity.Policy, error)
	AddPolicy(policyPlan entity.Policy) (entity.Policy, error)
	UpdatePolicy(policyPlan entity.Policy) error
	DeletePolicy(policyPlanID string) error
	UpdatePolicyStatus(policyID string, status string) error
}

type PolicyPlanService interface {
	GetPolicyByID(policyID string)(entity.Policy,error)
	UpdatePolicyStatus(policyID string, status string) error
	SuccessfulPolicy(policyID string) error
	CreatePolicy(policy entity.Policy) (entity.Policy, error)
}