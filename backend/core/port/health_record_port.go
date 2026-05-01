package port

import "backend/core/entity"

type HealthRecordRepository interface {
	GetHealthRecordByID(recordID string) (entity.HealthRecord, error)
	AddHealthRecord(record entity.HealthRecord) error
	UpdateHealthRecord(record entity.HealthRecord) error
	DeleteHealthRecord(recordID string) error
}

type HealthRecordService interface {
	GetHealthRecordByID(ID string) (entity.HealthRecord, error)
}