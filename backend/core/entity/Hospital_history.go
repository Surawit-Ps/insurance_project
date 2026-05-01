package entity
import "time"

type HospitalizationHistory struct {
	ID         string
	CustomerID string
	HospitalName string
	AdmissionDate time.Time
	DischargeDate time.Time
	Reason string
}