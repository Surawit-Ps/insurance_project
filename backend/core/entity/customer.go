package entity

import "time"

type Customer struct {
	ID          string      
	IdCard	  string    
	FirstName   string    
	LastName    string    
	Gender      string    
	DateOfBirth time.Time 
	Phone       string    
	Email	   string    
}