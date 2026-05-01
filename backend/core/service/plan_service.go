package service

import (
	"backend/core/entity"
	"backend/core/port"
)

type PlanServiceImpl struct {
	planRepo port.PlanRepository
}

func NewPlanService(planRepo port.PlanRepository) PlanServiceImpl {
	return PlanServiceImpl{planRepo: planRepo}
}

func (s PlanServiceImpl) GetPlanByID(planID string) (entity.Plan, error) {
	return s.planRepo.GetPlanByID(planID)
}

func (s PlanServiceImpl) AddPlan(plan entity.Plan) error {
	return s.planRepo.AddPlan(plan)
}

func (s PlanServiceImpl) UpdatePlan(plan entity.Plan) error {
	return s.planRepo.UpdatePlan(plan)
}

func (s PlanServiceImpl) DeletePlan(planID string) error {
	return s.planRepo.DeletePlan(planID)
}

func (s PlanServiceImpl) GetRecommendedPlans(age int, sumInsured float64) ([]entity.Plan, error) {
	plans, err := s.planRepo.GetAllPlans()
	if err != nil {
		return nil, err
	}

	var filteredPlans []entity.Plan
	for _, plan := range plans {
		ageMatch := age <= 0 || (plan.MinAge <= age && plan.MaxAge >= age)
		SumInsuredMatch := sumInsured <= 0 || plan.SumInsured <= sumInsured

		if ageMatch && SumInsuredMatch {
			filteredPlans = append(filteredPlans, plan)
		}
	}

	return filteredPlans, nil
}
