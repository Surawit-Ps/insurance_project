package handler

import (

	"backend/core/port"
	"github.com/gofiber/fiber/v2"
)

type CustomerHandler struct {
	CustomerService port.CustomerService
}

func (h *CustomerHandler) GetCustomerByID(c *fiber.Ctx) error {
	customerID := c.Params("id")
	customer, err := h.CustomerService.GetCustomerByID(customerID)	
	if err != nil {
		return handleError(c, err)
	}
	return newResponseSuccess(c, customer)
}