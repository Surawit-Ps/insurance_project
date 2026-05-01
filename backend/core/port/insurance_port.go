package port

import (
	request "backend/core/rq"
)

type InsuranceService interface {
	AddInsurance(request request.CustomerRequest) error
	GetInsuranceByCustomerID(id_card string) (request.CustomerResponse, error)
}