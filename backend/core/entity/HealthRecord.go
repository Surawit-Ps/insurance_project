package entity

type HealthRecord struct {
	ID         string   
	CustomerID string
	Height     float64
	Weight     float64
	UnderlyingDiseases string
	SmokingStatus bool
}

