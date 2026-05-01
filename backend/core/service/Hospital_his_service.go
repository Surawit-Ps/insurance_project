package service

import (
	"backend/core/entity"
	"backend/core/port"
)

type HospitalizationHistoryService struct {
	historyRepo port.HospitalizationHistoryRepository
}

func NewHospitalizationHistoryService(historyRepo port.HospitalizationHistoryRepository) HospitalizationHistoryService {
	return HospitalizationHistoryService{historyRepo: historyRepo}
}

func (s HospitalizationHistoryService) GetHospitalizationHistoryByID(historyID string) ([]entity.HospitalizationHistory, error) {
	return s.historyRepo.GetHospitalizationHistoryByID(historyID)
}




