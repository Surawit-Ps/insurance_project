package service

import (
	"backend/core/entity"
	"backend/core/port"
)

type HealthRecordService struct {
	healthRecordRepo port.HealthRecordRepository
}

func NewHealthRecordService(healthRecordRepo port.HealthRecordRepository) HealthRecordService {
	return HealthRecordService{healthRecordRepo: healthRecordRepo}
}

func (s HealthRecordService) GetHealthRecordByID(recordID string) (entity.HealthRecord, error) {
	return s.healthRecordRepo.GetHealthRecordByID(recordID)
}

func (s HealthRecordService) AddHealthRecord(record entity.HealthRecord) error {
	return s.healthRecordRepo.AddHealthRecord(record)
}

func (s HealthRecordService) UpdateHealthRecord(record entity.HealthRecord) error {
	return s.healthRecordRepo.UpdateHealthRecord(record)
}

func (s HealthRecordService) DeleteHealthRecord(recordID string) error {
	return s.healthRecordRepo.DeleteHealthRecord(recordID)
}
