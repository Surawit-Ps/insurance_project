package handler

import (
	"backend/core/port"
	request "backend/core/rq"
	"github.com/gofiber/fiber/v2"
)

type InsuranceHandler struct {
	InsuranceService port.InsuranceService
}

func (h *InsuranceHandler) AddInsurance(c *fiber.Ctx) error {
	var customerReq request.CustomerRequest
	if err := c.BodyParser(&customerReq); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "Invalid request body"})
	}

	err := h.InsuranceService.AddInsurance(customerReq)
	if err != nil {
		return handleError(c, err)
	}
	return newResponseSuccess(c, fiber.Map{"message": "Insurance added successfully"})
}

func (h *InsuranceHandler) GetInsuranceByCustomerID(c *fiber.Ctx) error {
	idCard := c.Params("id")
	customerResp, err := h.InsuranceService.GetInsuranceByCustomerID(idCard)
	if err != nil {
		return handleError(c, err)
	}
	return newResponseSuccess(c, customerResp)
}


