package repository

import (
	"backend/core/entity"
	"gorm.io/gorm"
	"github.com/google/uuid"
	"time"
)

type HospitalizationHistoryRepository struct {
	DB *gorm.DB
}

func NewHospitalizationHistoryRepository(db *gorm.DB) *HospitalizationHistoryRepository {
	return &HospitalizationHistoryRepository{DB: db}
}

type HospitalizationHistory struct {
	ID           string `gorm:"primaryKey"`
	CustomerID   string
	HospitalName string
	AdmissionDate time.Time
	DischargeDate time.Time
	Reason        string
}

func entityToHospitalizationHistoryEntity(history entity.HospitalizationHistory) HospitalizationHistory {
	return HospitalizationHistory{
		ID:            history.ID,
		CustomerID:    history.CustomerID,
		HospitalName:  history.HospitalName,
		AdmissionDate: history.AdmissionDate,
		DischargeDate: history.DischargeDate,
		Reason:        history.Reason,
	}
}

func hospitalizationHistoryEntityToEntity(history HospitalizationHistory) entity.HospitalizationHistory {
	return entity.HospitalizationHistory{
		ID:            history.ID,
		CustomerID:    history.CustomerID,
		HospitalName:  history.HospitalName,
		AdmissionDate: history.AdmissionDate,
		DischargeDate: history.DischargeDate,
		Reason:        history.Reason,
	}
}

func (r *HospitalizationHistoryRepository) AddHospitalizationHistory(history entity.HospitalizationHistory) error {
	history.ID = uuid.New().String()
	historyEntity := entityToHospitalizationHistoryEntity(history)
	return r.DB.Create(&historyEntity).Error
}

func (r *HospitalizationHistoryRepository) GetHospitalizationHistoryByID(historyID string) ([]entity.HospitalizationHistory, error) {
	var historyEntities []HospitalizationHistory
	err := r.DB.Find(&historyEntities, "id = ? OR customer_id = ?", historyID,historyID).Error
	if err != nil {
		return nil, err
	}
	histories := make([]entity.HospitalizationHistory, len(historyEntities))
	for i, historyEntity := range historyEntities {
		histories[i] = hospitalizationHistoryEntityToEntity(historyEntity)
	}
	return histories, nil
}