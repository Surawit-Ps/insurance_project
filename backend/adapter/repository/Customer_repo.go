package repository

import (
	"backend/core/entity"
	"time"

	"github.com/google/uuid"
	"gorm.io/gorm"
)

type CustomerRepository struct {
	DB *gorm.DB
}

func NewCustomerRepository(db *gorm.DB) *CustomerRepository {
	return &CustomerRepository{DB: db}
}

type Customer struct {
	ID          string `gorm:"primaryKey"`
	IdCard      string
	FirstName   string
	LastName    string
	Gender      string
	DateOfBirth time.Time
	Phone       string
	Email       string
}

func EntityToCustomerEntity(customer entity.Customer) Customer {
	return Customer{
		ID:          customer.ID,
		IdCard:      customer.IdCard,
		FirstName:   customer.FirstName,
		LastName:    customer.LastName,
		Gender:      customer.Gender,
		DateOfBirth: customer.DateOfBirth,
		Phone:       customer.Phone,
		Email:       customer.Email,
	}
}

func CustomerEntityToEntity(customer Customer) entity.Customer {
	return entity.Customer{
		ID:          customer.ID,
		IdCard:      customer.IdCard,
		FirstName:   customer.FirstName,
		LastName:    customer.LastName,
		Gender:      customer.Gender,
		DateOfBirth: customer.DateOfBirth,
		Phone:       customer.Phone,
		Email:       customer.Email,
	}
}

func (r *CustomerRepository) AddCustomer(customer entity.Customer) (entity.Customer, error) {
	customer.ID = uuid.New().String()
	customerEntity := EntityToCustomerEntity(customer)
	err := r.DB.Create(&customerEntity).Error
	if err != nil {
		return entity.Customer{}, err
	}
	return CustomerEntityToEntity(customerEntity), nil
}

func (r *CustomerRepository) GetCustomerByID(customerID string) (entity.Customer, error) {
	var customerEntity Customer
	err := r.DB.First(&customerEntity, "id = ? OR id_card = ?", customerID, customerID).Error
	if err != nil {
		return entity.Customer{}, err
	}
	return CustomerEntityToEntity(customerEntity), nil
}

func (r *CustomerRepository) UpdateCustomer(customer entity.Customer) error {
	customerEntity := EntityToCustomerEntity(customer)
	return r.DB.Save(&customerEntity).Error
}

func (r *CustomerRepository) DeleteCustomer(customerID string) error {
	return r.DB.Delete(&Customer{}, "id = ? OR id_card = ?", customerID, customerID).Error
}

func (r *CustomerRepository) GetCustomerByIdCard(idCard string) (entity.Customer, error) {
	var customerEntity Customer
	err := r.DB.First(&customerEntity, "id_card = ?", idCard).Error
	if err != nil {
		return entity.Customer{}, err
	}
	return CustomerEntityToEntity(customerEntity), nil
}