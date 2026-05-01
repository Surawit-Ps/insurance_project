package repository

import (
	"backend/core/entity"
	"fmt"
	"strconv"
	"strings"

	"github.com/google/uuid"
	"gorm.io/gorm"
)

type planRepository struct {
	DB *gorm.DB
}

func NewPlanRepository(db *gorm.DB) *planRepository {
	return &planRepository{DB: db}
}

type Plan struct {
	ID          string `gorm:"primaryKey"`
	PlanId      string
	Name        string
	Description string
	MinAge      int
	MaxAge      int
	Coverage    string
	SumInsured  float64
	PremiumRate float64
	ImageURL    string
}

func entityToPlanEntity(plan entity.Plan) Plan {
	return Plan{
		ID:          plan.ID,
		Name:        plan.Name,
		PlanId:      plan.PlanId,
		Description: plan.Description,
		MinAge:      plan.MinAge,
		MaxAge:      plan.MaxAge,
		Coverage:    plan.Coverage,
		SumInsured:  plan.SumInsured,
		PremiumRate: plan.PremiumRate,
		ImageURL:    plan.ImageURL,
	}
}

func planEntityToEntity(plan Plan) entity.Plan {
	return entity.Plan{
		ID:          plan.ID,
		Name:        plan.Name,
		PlanId:      plan.PlanId,
		Description: plan.Description,
		MinAge:      plan.MinAge,
		MaxAge:      plan.MaxAge,
		Coverage:    plan.Coverage,
		SumInsured:  plan.SumInsured,
		PremiumRate: plan.PremiumRate,
		ImageURL:    plan.ImageURL,
	}
}

func (r *planRepository) AddPlan(plan entity.Plan) error {
	plan.ID = uuid.New().String()
	plan.PlanId = r.GeneratePlanID()
	planEntity := entityToPlanEntity(plan)
	return r.DB.Create(&planEntity).Error
}

func (r *planRepository) GetPlanByID(planID string) (entity.Plan, error) {
	var planEntity Plan
	err := r.DB.First(&planEntity, "id = ? OR plan_id = ?", planID, planID).Error
	if err != nil {
		return entity.Plan{}, err
	}
	return planEntityToEntity(planEntity), nil
}

func (r *planRepository) UpdatePlan(plan entity.Plan) error {
	planEntity := entityToPlanEntity(plan)
	return r.DB.Save(&planEntity).Error
}

func (r *planRepository) DeletePlan(planID string) error {
	return r.DB.Delete(&Plan{}, "id = ?", planID).Error
}

func (r *planRepository) GetAllPlans() ([]entity.Plan, error) {
	var planEntities []Plan
	err := r.DB.Find(&planEntities).Error
	if err != nil {
		return nil, err
	}
	plans := make([]entity.Plan, len(planEntities))
	for i, planEntity := range planEntities {
		plans[i] = planEntityToEntity(planEntity)
	}
	return plans, nil
}

func (r *planRepository) GeneratePlanID() string {
	var pl Plan
	seq := 1 // default start

	err := r.DB.Last(&pl).Error
	if err == nil && pl.PlanId != "" {
		if strings.HasPrefix(pl.PlanId, "PL-") {
			numStr := strings.TrimPrefix(pl.PlanId, "PL-")
			if n, parseErr := strconv.Atoi(numStr); parseErr == nil {
				seq = n + 1
			}
		}
	}

	return fmt.Sprintf("PL-%06d", seq)
}
