package main

import (
	"backend/adapter/handler"
	"backend/adapter/repository"
	"backend/core/entity"
	"backend/core/service"
	"log"

	"github.com/gofiber/fiber/v2"
	"gorm.io/driver/sqlite"
	"gorm.io/gorm"
)

func main() {
	// Database connection
	dsn := "nexila.db" // SQLite database file
	db, err := gorm.Open(sqlite.Open(dsn), &gorm.Config{})
	if err != nil {
		log.Fatal("Failed to connect to database:", err)
	}

	// Auto migrate entities
	err = db.AutoMigrate(
		&repository.Customer{},
		&repository.HealthRecord{},
		&repository.HospitalizationHistory{},
		&repository.Plan{},
		&repository.Policy{},
		&repository.Beneficiary{},
	)
	if err != nil {
		log.Fatal("Failed to migrate database:", err)
	}

	// Initialize repositories
	customerRepo := repository.NewCustomerRepository(db)
	benefRepo := repository.NewBeneficiaryRepository(db)
	healthRepo := repository.NewHealthRecordRepository(db)
	planRepo := repository.NewPlanRepository(db)
	hospRepo := repository.NewHospitalizationHistoryRepository(db)
	polRepo := repository.NewPolicyPlanRepository(db)

	// Initialize services
	insuranceSvc := service.NewInsuranceService(customerRepo, benefRepo, healthRepo, planRepo, hospRepo, polRepo, db)
	planSvc := service.NewPlanService(planRepo)
	policySvc := service.NewPolicyPlanService(polRepo)

	// Seed default data
	if err := setupData(db, planSvc); err != nil {
		log.Fatal("Failed to seed data:", err)
	}

	// Initialize handlers
	insuranceHandler := &handler.InsuranceHandler{InsuranceService: insuranceSvc}
	planHandler := &handler.PlanHandler{PlanService: planSvc}
	policyHandler := handler.NewPolicyHandler(policySvc)

	// Fiber app
	app := fiber.New()
	registerRoutes(app, insuranceHandler, planHandler, policyHandler)

	// Start server
	log.Fatal(app.Listen(":8080"))
}

func registerRoutes(app *fiber.App, insuranceHandler *handler.InsuranceHandler, planHandler *handler.PlanHandler, policyHandler *handler.PolicyHandler) {
	app.Post("/insurance", insuranceHandler.AddInsurance)
	app.Get("/plans", planHandler.GetRecommendedPlans)
	app.Get("/plans/:id", planHandler.GetPlanByID)
	app.Post("/plans", planHandler.AddPlan)
	app.Put("/plans/:id", planHandler.UpdatePlan)
	app.Delete("/plans/:id", planHandler.DeletePlan)
	app.Get("/insurance/:id", insuranceHandler.GetInsuranceByCustomerID)

	app.Get("/policies/:id", policyHandler.GetPolicyByID)
	app.Put("/policies/:id/status", policyHandler.UpdatePolicyStatus)
	app.Post("/policies/:id/success", policyHandler.SuccessfulPolicy)
}

func setupData(db *gorm.DB, planSvc service.PlanServiceImpl) error {
	var count int64
	if err := db.Model(&repository.Plan{}).Count(&count).Error; err != nil {
		return err
	}
	if count > 0 {
		return nil
	}

	plans := []entity.Plan{
		{
			Name:        "แผนคุ้มครองพื้นฐาน (Basic Care)",
			Description: "ความคุ้มครองระดับเริ่มต้นสำหรับวัยทำงานตอนต้น",
			MinAge:      18,
			MaxAge:      40,
			Coverage:    "การรักษาพยาบาลแบบผู้ป่วยนอก (OPD) และผู้ป่วยใน (IPD)",
			PremiumRate: 150.0,
			ImageURL:    "blob:https://gemini.google.com/43b08e6c-3ed8-4f8f-845e-8d1df38c9e16",
		},
		{
			Name:        "แผนคุ้มครองครอบครัว (Family Shield)",
			Description: "ความคุ้มครองสำหรับครอบครัวและผู้อยู่ในอุปการะ",
			MinAge:      18,
			MaxAge:      60,
			Coverage:    "ค่ารักษาพยาบาลสำหรับครอบครัวและการดูแลผู้ป่วยฉุกเฉิน",
			PremiumRate: 250.0,
			ImageURL:    "blob:https://gemini.google.com/e234a451-8a77-4387-8b19-c5b1f192bf13",
		},
		{
			Name:        "แผนคุ้มครองผู้สูงวัย (Senior Care)",
			Description: "ความคุ้มครองเฉพาะทางออกแบบมาสำหรับผู้สูงอายุ",
			MinAge:      45,
			MaxAge:      70,
			Coverage:    "ความคุ้มครองกลุ่มโรคเรื้อรังและการเข้ารับการรักษาในโรงพยาบาล",
			PremiumRate: 320.0,
			ImageURL:    "blob:https://gemini.google.com/fd36bf5d-7a7c-4969-aab6-164ce1a37641",
		},
	}

	for _, plan := range plans {
		if err := planSvc.AddPlan(plan); err != nil {
			return err
		}
	}
	return nil
}
