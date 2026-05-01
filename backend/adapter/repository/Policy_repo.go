package repository

import (
	"backend/core/entity"
	"fmt"
	"strconv"
	"strings"
	"time"

	"github.com/google/uuid"
	"gorm.io/gorm"
)

type policyRepository struct {
	DB *gorm.DB
}

func NewPolicyPlanRepository(db *gorm.DB) *policyRepository {
	return &policyRepository{DB: db}
}

type Policy struct {
	ID            string `gorm:"primaryKey"`
	CustomerID    string
	PlanID        string
	Status        string
	StartDate     time.Time
	PolicyNumber  string
	EndDate       time.Time
	PremiumAmount float64
}

func entityToPolicyEntity(policy entity.Policy) Policy {
	return Policy{
		ID:            policy.ID,
		CustomerID:    policy.CustomerID,
		PlanID:        policy.PlanID,
		Status:        policy.Status,
		StartDate:     policy.StartDate,
		EndDate:       policy.EndDate,
		PremiumAmount: policy.PremiumAmount,
		PolicyNumber:  policy.PolicyNumber,
	}
}

func policyEntityToEntity(policy Policy) entity.Policy {
	return entity.Policy{
		ID:            policy.ID,
		CustomerID:    policy.CustomerID,
		PlanID:        policy.PlanID,
		Status:        policy.Status,
		StartDate:     policy.StartDate,
		EndDate:       policy.EndDate,
		PremiumAmount: policy.PremiumAmount,
		PolicyNumber:  policy.PolicyNumber,
	}
}

func (r *policyRepository) AddPolicy(policy entity.Policy) (entity.Policy, error) {
	policy.ID = uuid.New().String()
	policy.PolicyNumber = r.generatePolicyNumber()
	policyEntity := entityToPolicyEntity(policy)
	err := r.DB.Create(&policyEntity).Error
	if err != nil {
		return entity.Policy{}, err
	}
	return policyEntityToEntity(policyEntity), nil
}

func (r *policyRepository) GetPolicyByID(policyID string) (entity.Policy, error) {
	var policyEntity Policy
	err := r.DB.First(&policyEntity, "id = ? OR customer_id = ? OR policy_number = ?", policyID, policyID, policyID).Error
	if err != nil {
		return entity.Policy{}, err
	}
	return policyEntityToEntity(policyEntity), nil
}

func (r *policyRepository) UpdatePolicy(policy entity.Policy) error {
	policyEntity := entityToPolicyEntity(policy)
	return r.DB.Save(&policyEntity).Error
}

func (r *policyRepository) DeletePolicy(policyID string) error {
	return r.DB.Delete(&Policy{}, "id = ?", policyID).Error
}

func (r *policyRepository) generatePolicyNumber() string {
	var pol Policy
	seq := 1 // default start

	err := r.DB.Last(&pol).Error
	if err == nil && pol.PolicyNumber != "" {
		if strings.HasPrefix(pol.PolicyNumber, "POL-") {
			numStr := strings.TrimPrefix(pol.PolicyNumber, "POL-")
			if n, parseErr := strconv.Atoi(numStr); parseErr == nil {
				seq = n + 1
			}
		}
	}

	return fmt.Sprintf("POL-%06d", seq)
}

func (r *policyRepository) UpdatePolicyStatus(policyID string, status string) error {
	var policyEntity Policy
	err := r.DB.First(&policyEntity, "id = ? OR policy_number = ?", policyID, policyID).Error
	if err != nil {
		return err
	}
	err = r.DB.Model(&policyEntity).Update("status", status).Error
	return err
}
