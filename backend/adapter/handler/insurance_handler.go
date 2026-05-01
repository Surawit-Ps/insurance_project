package handler

import (
	"backend/core/port"
	request "backend/core/rq"
	"log"

	"github.com/gofiber/fiber/v2"
)

type InsuranceHandler struct {
	InsuranceService port.InsuranceService
}

func (h *InsuranceHandler) AddInsurance(c *fiber.Ctx) error {
	var customerReq request.CustomerRequest

	log.Printf("📨 Raw request body: %s", string(c.Body()))

	if err := c.BodyParser(&customerReq); err != nil {
		log.Printf("❌ BodyParser error: %v", err)
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{
			"error":   "Invalid request body",
			"details": err.Error(),
		})
	}

	log.Printf("  Successfully parsed request")
	log.Printf("  FirstName: %s", customerReq.FirstName)
	log.Printf("  LastName: %s", customerReq.LastName)
	log.Printf("  IdCard: %s", customerReq.IdCard)
	log.Printf("  DateOfBirth: %v", customerReq.DateOfBirth.Time)
	log.Printf("  Beneficiaries: %d", len(customerReq.Beneficiarys))
	log.Printf("  HospitalizationHistory: %d", len(customerReq.HospitalizationHistory))

	err := h.InsuranceService.AddInsurance(customerReq)
	if err != nil {
		log.Printf("❌ Service error: %v", err)
		return handleError(c, err)
	}

	log.Printf("Insurance added successfully")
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
