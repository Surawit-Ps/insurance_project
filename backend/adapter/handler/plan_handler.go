package handler

import (
	"backend/core/entity"
	"backend/core/port"
	"github.com/gofiber/fiber/v2"
	pkgErrors "backend/pkg/errs"
)

type PlanHandler struct {
	PlanService port.PlanService
}

func (h *PlanHandler) GetPlanByID(c *fiber.Ctx) error {
	planID := c.Params("id")
	plan, err := h.PlanService.GetPlanByID(planID)
	if err != nil {
		return handleError(c, err)
	}
	return newResponseSuccess(c, plan)
}

func (h *PlanHandler) AddPlan(c *fiber.Ctx) error {
	var plan entity.Plan
	if err := c.BodyParser(&plan); err != nil {
		return handleError(c, pkgErrors.ErrInvalidInput)
	}
	err := h.PlanService.AddPlan(plan)
	if err != nil {
		return handleError(c, err)
	}
	return newResponseSuccessMessage(c, "Plan added successfully")
}

func (h *PlanHandler) UpdatePlan(c *fiber.Ctx) error {
	var plan entity.Plan
	if err := c.BodyParser(&plan); err != nil {
		return handleError(c, pkgErrors.ErrInvalidInput)
	}
	err := h.PlanService.UpdatePlan(plan)
	if err != nil {
		return handleError(c, err)
	}
	return newResponseSuccessMessage(c, "Plan updated successfully")
}

func (h *PlanHandler) DeletePlan(c *fiber.Ctx) error {
	planID := c.Params("id")
	err := h.PlanService.DeletePlan(planID)
	if err != nil {
		return handleError(c, err)
	}
	return newResponseSuccessMessage(c, "Plan deleted successfully")
}

func (h *PlanHandler) GetRecommendedPlans(c *fiber.Ctx) error {
	age := c.QueryInt("age", -1)
	sumInsured := c.QueryFloat("sum_insured", -1)
	plans, err := h.PlanService.GetRecommendedPlans(age, sumInsured)
	if err != nil {
		return handleError(c, err)
	}
	return newResponseSuccess(c, plans)
}