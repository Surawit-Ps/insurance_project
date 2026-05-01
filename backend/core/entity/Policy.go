package entity

import "time"

type Policy struct {
	ID            string
	PolicyNumber  string
	CustomerID    string
	PlanID        string
	Status        string
	StartDate     time.Time
	EndDate       time.Time
	PremiumAmount float64
}