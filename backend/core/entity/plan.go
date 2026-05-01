package entity

type Plan struct {
	ID          string   
	PlanId		string
	Name        string 
	Description string 
	MinAge	 int    
	MaxAge	 int    
	Coverage    string 
	PremiumRate float64 
	ImageURL    string
}