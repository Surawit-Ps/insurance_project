package port

import "backend/core/entity"

type HospitalizationHistoryRepository interface {
	GetHospitalizationHistoryByID(historyID string) ([]entity.HospitalizationHistory, error)
	AddHospitalizationHistory(history entity.HospitalizationHistory) error
}

type HospitalizationHistoryService interface {
	GetHospitalizationHistoryByID(historyID string) ([]entity.HospitalizationHistory, error)
	AddHospitalizationHistory(history entity.HospitalizationHistory) error
}