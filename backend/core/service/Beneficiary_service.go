package service

import (
	"backend/core/entity"
	"backend/core/port"
)

type beneficiaryService struct {
	beneficiaryRepo port.BeneficiaryRepository
}

func NewBeneficiaryService(beneficiaryRepo port.BeneficiaryRepository) beneficiaryService {
	return beneficiaryService{beneficiaryRepo: beneficiaryRepo}
}

func (s beneficiaryService) GetBeneficiaryByID(beneficiaryID string) (entity.Beneficiary, error) {
	return s.beneficiaryRepo.GetBeneficiaryByID(beneficiaryID)
}

func (s beneficiaryService) CreateBeneficiary(beneficiary []entity.Beneficiary) error {
	for _, b := range beneficiary {
		err := s.beneficiaryRepo.AddBeneficiary(b)
		if err != nil {
			return err
		}
	}
	return nil
}

func (s beneficiaryService) UpdateBeneficiary(beneficiary entity.Beneficiary) error {
	return s.beneficiaryRepo.UpdateBeneficiary(beneficiary)
}

func (s beneficiaryService) DeleteBeneficiary(beneficiaryID string) error {
	return s.beneficiaryRepo.DeleteBeneficiary(beneficiaryID)
}

