package repository

import (
	"backend/core/entity"

	"github.com/google/uuid"
	"gorm.io/gorm"
)

type BeneficiaryRepository struct {
	DB *gorm.DB
}

func NewBeneficiaryRepository(db *gorm.DB) *BeneficiaryRepository {
	return &BeneficiaryRepository{DB: db}
}

type Beneficiary struct {
	ID           string `gorm:"primaryKey"`
	PolicyID     string
	FirstName    string
	LastName     string
	Relationship string
	Percentage   float64
}

func entityToBeneficiaryEntity(beneficiary entity.Beneficiary) Beneficiary {
	return Beneficiary{
		ID:           beneficiary.ID,
		PolicyID:     beneficiary.PolicyID,
		FirstName:    beneficiary.FirstName,
		LastName:     beneficiary.LastName,
		Relationship: beneficiary.Relationship,
		Percentage:   beneficiary.Percentage,
	}
}

func beneficiaryEntityToEntity(beneficiary Beneficiary) entity.Beneficiary {
	return entity.Beneficiary{
		ID:           beneficiary.ID,
		PolicyID:     beneficiary.PolicyID,
		FirstName:    beneficiary.FirstName,
		LastName:     beneficiary.LastName,
		Relationship: beneficiary.Relationship,
		Percentage:   beneficiary.Percentage,
	}
}

func (r *BeneficiaryRepository) AddBeneficiary(beneficiary entity.Beneficiary) error {
	beneficiary.ID = uuid.New().String()
	beneficiaryEntity := entityToBeneficiaryEntity(beneficiary)
	return r.DB.Create(&beneficiaryEntity).Error
}

func (r *BeneficiaryRepository) GetBeneficiaryByID(beneficiaryID string) (entity.Beneficiary, error) {
	var beneficiaryEntity Beneficiary
	err := r.DB.First(&beneficiaryEntity, "id = ?", beneficiaryID).Error
	if err != nil {
		return entity.Beneficiary{}, err
	}
	return beneficiaryEntityToEntity(beneficiaryEntity), nil
}

func (r *BeneficiaryRepository) GetBeneficiariesByPolicyID(policyID string) ([]entity.Beneficiary, error) {
	var beneficiaryEntities []Beneficiary
	err := r.DB.Where("policy_id = ?", policyID).Find(&beneficiaryEntities).Error
	if err != nil {
		return nil, err
	}
	beneficiaries := make([]entity.Beneficiary, len(beneficiaryEntities))
	for i, beneficiaryEntity := range beneficiaryEntities {
		beneficiaries[i] = beneficiaryEntityToEntity(beneficiaryEntity)
	}
	return beneficiaries, nil
}



func (r *BeneficiaryRepository) UpdateBeneficiary(beneficiary entity.Beneficiary) error {
	beneficiaryEntity := entityToBeneficiaryEntity(beneficiary)
	return r.DB.Save(&beneficiaryEntity).Error
}

func (r *BeneficiaryRepository) DeleteBeneficiary(beneficiaryID string) error {
	return r.DB.Delete(&Beneficiary{}, "id = ?", beneficiaryID).Error
}

func (r *BeneficiaryRepository) GetBeneficiariesByCustomerID(customerID string) ([]entity.Beneficiary, error) {
	var beneficiaryEntities []Beneficiary
	err := r.DB.Joins("JOIN policies ON beneficiaries.policy_id = policies.id").Where("policies.customer_id = ?", customerID).Find(&beneficiaryEntities).Error
	if err != nil {
		return nil, err
	}
	beneficiaries := make([]entity.Beneficiary, len(beneficiaryEntities))
	for i, beneficiaryEntity := range beneficiaryEntities {
		beneficiaries[i] = beneficiaryEntityToEntity(beneficiaryEntity)
	}
	return beneficiaries, nil
}