package port

import "backend/core/entity"

type CustomerRepository interface {
	GetCustomerByID(customerID string) (entity.Customer, error)
	AddCustomer(customer entity.Customer) (entity.Customer, error)
	UpdateCustomer(customer entity.Customer) error
	DeleteCustomer(customerID string) error
	GetCustomerByIdCard(idCard string) (entity.Customer, error)
}

type CustomerService interface {
	GetCustomerByID(customerID string) (entity.Customer, error)
	CreateCustomer(customer entity.Customer) (entity.Customer, error)
	GetCustomerByIdCard(idCard string) (entity.Customer, error)
}
