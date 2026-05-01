package repository



import (
	"backend/core/entity"
	"gorm.io/gorm"
	"github.com/google/uuid"
)

type HealthRecordRepository struct {
	DB *gorm.DB
}

func NewHealthRecordRepository(db *gorm.DB) *HealthRecordRepository {
	return &HealthRecordRepository{DB: db}
}

type HealthRecord struct {
	ID         string   
	CustomerID string
	Height     float64
	Weight     float64
	UnderlyingDiseases string
	SmokingStatus bool
}

func entityToHealthRecordEntity(record entity.HealthRecord) HealthRecord {
	return HealthRecord{
		ID: record.ID,
		CustomerID: record.CustomerID,
		Height: record.Height,
		Weight: record.Weight,
		UnderlyingDiseases: record.UnderlyingDiseases,
		SmokingStatus: record.SmokingStatus,
	}
}

func healthRecordEntityToEntity(record HealthRecord) entity.HealthRecord {
	return entity.HealthRecord{
		ID: record.ID,
		CustomerID: record.CustomerID,
		Height: record.Height,
		Weight: record.Weight,
		UnderlyingDiseases: record.UnderlyingDiseases,
		SmokingStatus: record.SmokingStatus,
	}
}

func (r *HealthRecordRepository) AddHealthRecord(record entity.HealthRecord) error {
	record.ID = uuid.New().String()
	recordEntity := entityToHealthRecordEntity(record)
	return r.DB.Create(&recordEntity).Error
}

func (r *HealthRecordRepository) GetHealthRecordByID(recordID string) (entity.HealthRecord, error) {
	var recordEntity HealthRecord
	err := r.DB.First(&recordEntity, "id = ? OR customer_id = ?", recordID, recordID).Error
	if err != nil {
		return entity.HealthRecord{}, err
	}
	return healthRecordEntityToEntity(recordEntity), nil
}

func (r *HealthRecordRepository) UpdateHealthRecord(record entity.HealthRecord) error {
	recordEntity := entityToHealthRecordEntity(record)
	return r.DB.Save(&recordEntity).Error
}

func (r *HealthRecordRepository) DeleteHealthRecord(recordID string) error {
	return r.DB.Delete(&HealthRecord{}, "id = ?", recordID).Error
}



