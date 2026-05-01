package errs

import "errors"

var (
	ErrInvalidInput         = errors.New("invalid input")
	ErrInternalServer       = errors.New("internal server error")
	ErrUnauthorized         = errors.New("unauthorized")
	ErrConflict             = errors.New("conflict")
	ErrBadRequest           = errors.New("bad request")
	ErrAgeRequirementNotMet = errors.New("customer does not meet the age requirements for the selected plan")
)
