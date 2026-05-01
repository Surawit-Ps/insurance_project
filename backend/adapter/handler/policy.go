package handler

import (
	// "backend/core/entity"
	"backend/core/port"
	// "time"

	"github.com/gofiber/fiber/v2"
)

type PolicyHandler struct {
	PolicyService port.PolicyPlanService
}

func NewPolicyHandler(policyService port.PolicyPlanService) *PolicyHandler {
	return &PolicyHandler{PolicyService: policyService}
}

func (h *PolicyHandler) GetPolicyByID(c *fiber.Ctx) error {
	policyID := c.Params("id")
	policy, err := h.PolicyService.GetPolicyByID(policyID)
	if err != nil {
		return c.Status(fiber.StatusNotFound).JSON(fiber.Map{"error": "Policy not found"})
	}
	return c.Status(fiber.StatusOK).JSON(policy)
}

func (h *PolicyHandler) UpdatePolicyStatus(c *fiber.Ctx) error {
	policyID := c.Params("id")
	status := c.Query("status")
	err := h.PolicyService.UpdatePolicyStatus(policyID, status)
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": err.Error()})
	}
	return c.Status(fiber.StatusOK).JSON(fiber.Map{"message": "Policy status updated successfully"})
}

func (h *PolicyHandler) SuccessfulPolicy(c *fiber.Ctx) error {
	policyID := c.Params("id")
	err := h.PolicyService.SuccessfulPolicy(policyID)
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": err.Error()})
	}

	return c.Status(fiber.StatusOK).JSON(fiber.Map{"message": "Policy marked as successful"})
}



func (h *PolicyHandler) CreatePolicy(c *fiber.Ctx) error {
	type CreatePolicyRequest struct {
		CustomerID string  `json:"customerID"`
		PlanID     string  `json:"planID"`
		StartDate  string  `json:"startDate"`
		EndDate    string  `json:"endDate"`
		Premium    float64 `json:"premium"`
	}

	var req CreatePolicyRequest
	if err := c.BodyParser(&req); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "Invalid request body"})
	}

	// Call service to create policy
	// This needs to be implemented in the service layer
	return c.Status(fiber.StatusOK).JSON(fiber.Map{"message": "Policy created", "data": req})
}