package entity

type Plan struct {
	ID          string   
	PlanId		string
	Name        string 
	Description string 
	MinAge	 int    
	MaxAge	 int    
	Coverage    string 
	SumInsured float64
	PremiumRate float64 
	ImageURL    string
}