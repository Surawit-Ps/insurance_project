package main

import (
	"backend/adapter/handler"
	"backend/adapter/repository"
	"backend/core/entity"
	"backend/core/service"
	"log"

	"github.com/gofiber/fiber/v2"
	"github.com/gofiber/fiber/v2/middleware/cors"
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

	// CORS middleware
	app.Use(cors.New(cors.Config{
		AllowOrigins:     "http://localhost:3000",
		AllowMethods:     "GET,POST,PUT,DELETE,OPTIONS",
		AllowHeaders:     "Origin,Content-Type,Accept,Authorization",
		AllowCredentials: true,
	}))

	registerRoutes(app, insuranceHandler, planHandler, policyHandler)

	// Start server
	log.Fatal(app.Listen(":8080"))
}


func registerRoutes(app *fiber.App, insuranceHandler *handler.InsuranceHandler, planHandler *handler.PlanHandler, policyHandler *handler.PolicyHandler) {
	// Plan routes
	app.Get("/api/plans", planHandler.GetRecommendedPlans)
	app.Get("/api/plans/:id", planHandler.GetPlanByID)
	app.Post("/api/plans", planHandler.AddPlan)
	app.Put("/api/plans/:id", planHandler.UpdatePlan)
	app.Delete("/api/plans/:id", planHandler.DeletePlan)

	// Insurance/Customer routes
	app.Post("/api/insurance", insuranceHandler.AddInsurance)
	app.Get("/api/insurance/:id", insuranceHandler.GetInsuranceByCustomerID)

	// Policy routes
	app.Get("/api/policies/:id", policyHandler.GetPolicyByID)
	app.Put("/api/policies/:id/status", policyHandler.UpdatePolicyStatus)
	app.Post("/api/policies/:id/success", policyHandler.SuccessfulPolicy)
	app.Post("/api/policies", policyHandler.CreatePolicy)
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
			ImageURL:    "https://res.cloudinary.com/db3qabfze/image/upload/v1777629952/Gemini_Generated_Image_hzhjp7hzhjp7hzhj_1_emxdie.png",
		},
		{
			Name:        "แผนคุ้มครองครอบครัว (Family Shield)",
			Description: "ความคุ้มครองสำหรับครอบครัวและผู้อยู่ในอุปการะ",
			MinAge:      18,
			MaxAge:      60,
			Coverage:    "ค่ารักษาพยาบาลสำหรับครอบครัวและการดูแลผู้ป่วยฉุกเฉิน",
			PremiumRate: 250.0,
			ImageURL:    "https://res.cloudinary.com/db3qabfze/image/upload/v1777629918/Gemini_Generated_Image_mt4tffmt4tffmt4t_wvk6xv.png",
		},
		{
			Name:        "แผนคุ้มครองผู้สูงวัย (Senior Care)",
			Description: "ความคุ้มครองเฉพาะทางออกแบบมาสำหรับผู้สูงอายุ",
			MinAge:      45,
			MaxAge:      70,
			Coverage:    "ความคุ้มครองกลุ่มโรคเรื้อรังและการเข้ารับการรักษาในโรงพยาบาล",
			PremiumRate: 320.0,
			ImageURL:    "https://res.cloudinary.com/db3qabfze/image/upload/v1777630140/Screenshot_2026-05-01_170832_sw0uov.png",
		},
	}

	for _, plan := range plans {
		if err := planSvc.AddPlan(plan); err != nil {
			return err
		}
	}
	return nil
}
