package service

import (
	"backend/core/entity"
	"backend/core/port"
)

type customerService struct {
	customerRepo port.CustomerRepository
}

func NewCustomerService(customerRepo port.CustomerRepository) customerService {
	return customerService{customerRepo: customerRepo}
}

func (s customerService) GetCustomerByID(customerID string) (entity.Customer, error) {
	return s.customerRepo.GetCustomerByID(customerID)
}

func (s customerService) CreateCustomer(customer entity.Customer) (entity.Customer, error) {
	return s.customerRepo.AddCustomer(customer)
}

func (s customerService) UpdateCustomer(customer entity.Customer) error {
	return s.customerRepo.UpdateCustomer(customer)
}

func (s customerService) DeleteCustomer(customerID string) error {
	return s.customerRepo.DeleteCustomer(customerID)
}

func (s customerService) GetCustomerByIdCard(idCard string) (entity.Customer, error) {
	return s.customerRepo.GetCustomerByIdCard(idCard)
}
