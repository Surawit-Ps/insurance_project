package port

import "backend/core/entity"

type PlanRepository interface {
	GetPlanByID(planID string) (entity.Plan, error)
	AddPlan(plan entity.Plan) error
	UpdatePlan(plan entity.Plan) error
	DeletePlan(planID string) error
	GetAllPlans() ([]entity.Plan, error)
}

type PlanService interface {
	GetPlanByID(planID string) (entity.Plan, error)
	UpdatePlan(plan entity.Plan) error
	AddPlan(plan entity.Plan) error
	DeletePlan(planID string) error
	GetRecommendedPlans(age int, sumInsured float64) ([]entity.Plan, error)
}

