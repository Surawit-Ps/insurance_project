package port

import "backend/core/entity"

type BeneficiaryRepository interface {
	GetBeneficiaryByID(beneficiaryID string) (entity.Beneficiary, error)
	GetBeneficiariesByCustomerID(customerID string) ([]entity.Beneficiary, error)
	AddBeneficiary(beneficiary entity.Beneficiary) error
	UpdateBeneficiary(beneficiary entity.Beneficiary) error
	DeleteBeneficiary(beneficiaryID string) error
}

type BeneficiaryService interface {
	CreateBeneficiary(beneficiary []entity.Beneficiary) error
	GetBeneficiaryByID(beneficiaryID string) (entity.Beneficiary, error)
}
