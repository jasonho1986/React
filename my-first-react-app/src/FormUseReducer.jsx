// We'll use it to manage complex form state logic in one centralized place
import { useReducer } from 'react'

// Step 1: Define all possible "actions" for the form
// These are like commands telling the reducer what to do
const FORM_ACTIONS = {
  UPDATE_FIELD: 'UPDATE_FIELD', // When a user types into a field
  SET_ERRORS: 'SET_ERRORS',     // When validation errors are found
  NEXT_STEP: 'NEXT_STEP',       // Go to the next page of the form
  PREV_STEP: 'PREV_STEP',       // Go back to the previous page
  SUBMIT_FORM: 'SUBMIT_FORM',   // When user clicks "Submit"
  RESET_FORM: 'RESET_FORM',     // Reset the entire form to its initial state
}

// Step 2: Define the starting (initial) state of the form
const initialFormState = {
  currentStep: 1, // Start from step 1
  totalSteps: 3,  // The form has 3 total steps
  data: {         // All the input fields for each step
    // Step 1: Personal Info
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    // Step 2: Address
    street: '',
    city: '',
    state: '',
    zipCode: '',
    // Step 3: Payment
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    nameOnCard: '',
  },
  errors: {},     // To store validation messages for each field
  isSubmitting: false, // To show loading when submitting
  isComplete: false, // To track if the form is finished (not used in logic, but good practice)
}

// Step 3: Create the reducer function
// It decides "how" the state changes depending on the received action
function formReducer(state, action) {
  switch (action.type) {
    // ✍️ UPDATE FIELD
    case FORM_ACTIONS.UPDATE_FIELD:
      return {
        ...state,
        data: {
          ...state.data,
          // Update only the changed field using computed property names
          [action.payload.field]: action.payload.value,
        },
        // Clear the error message for the field being updated
        errors: { ...state.errors, [action.payload.field]: null },
      }

    // ⚠️ SET ERRORS
    case FORM_ACTIONS.SET_ERRORS:
      // Clear all errors and set new ones from the payload
      return { ...state, errors: action.payload }

    // ➡️ NEXT STEP
    case FORM_ACTIONS.NEXT_STEP:
      // Ensure we don't go past the total number of steps
      if (state.currentStep < state.totalSteps) {
        return { ...state, currentStep: state.currentStep + 1 }
      }
      return state

    // ⬅️ PREVIOUS STEP
    case FORM_ACTIONS.PREV_STEP:
      // Ensure we don't go below step 1
      if (state.currentStep > 1) {
        return { ...state, currentStep: state.currentStep - 1 }
      }
      return state

    // 💾 SUBMIT FORM
    case FORM_ACTIONS.SUBMIT_FORM:
      // action.payload is expected to be a boolean (true/false)
      // to toggle the isSubmitting state
      return { ...state, isSubmitting: action.payload }

    // 🔄 RESET FORM
    case FORM_ACTIONS.RESET_FORM:
      // Reset isSubmitting to false just in case
      return { ...initialFormState, isSubmitting: false }

    // 🛑 DEFAULT CASE (MUST be inside the switch block)
    default:
      return state
  }
}

// Step 4: Create the main component
export default function FormWizard() {
  // useReducer returns two things:
  // 1. state - holds the current form state
  // 2. dispatch - a function to send actions to the reducer
  const [state, dispatch] = useReducer(formReducer, initialFormState)

  // Destructure for easier access
  const { currentStep, data, errors, totalSteps, isSubmitting } = state

  // Step 5: Validation logic for each step
  const validateStep = (step) => {
    const stepErrors = {}
    const { data } = state // Destructure 'data' from the state object

    if (step === 1) {
      if (!data.firstName) stepErrors.firstName = 'First name is required'
      if (!data.lastName) stepErrors.lastName = 'Last name is required'
      if (!data.email) stepErrors.email = 'Email is required'

      // Simple email format check - **FIXED REGEX**
      // The original regex `/S+@S+.S+/` was incorrect in JavaScript.
      if (data.email && !/\S+@\S+\.\S+/.test(data.email)) {
        stepErrors.email = 'Invalid email format'
      }
    }

    if (step === 2) {
      if (!data.street) stepErrors.street = 'Street is required'
      if (!data.city) stepErrors.city = 'City is required'
      // Added a small validation for state, since it's in the initial state
      if (!data.state) stepErrors.state = 'State is required' 
      if (!data.zipCode) stepErrors.zipCode = 'Zip code is required'
    }

    if (step === 3) {
      if (!data.cardNumber) stepErrors.cardNumber = 'Card number is required'
      if (!data.expiryDate) stepErrors.expiryDate = 'Expiry date is required'
      if (!data.cvv) stepErrors.cvv = 'CVV is required'
      if (!data.nameOnCard) stepErrors.nameOnCard = 'Name on Card is required'
    }

    return stepErrors
  }

  // Step 6: Handle clicking the "Next" button
  const handleNext = () => {
    const stepErrors = validateStep(currentStep)

    // If no validation errors, move to the next step
    if (Object.keys(stepErrors).length === 0) {
      dispatch({ type: FORM_ACTIONS.NEXT_STEP })
    } else {
      // Otherwise, display the error messages
      dispatch({ type: FORM_ACTIONS.SET_ERRORS, payload: stepErrors })
    }
  }

  // Step 7: Handle submitting the final form (step 3)
  const handleSubmit = async () => {
    const stepErrors = validateStep(3)

    if (Object.keys(stepErrors).length === 0) {
      dispatch({ type: FORM_ACTIONS.SUBMIT_FORM, payload: true }) // show loading state

      try {
        // Simulate API call delay (2 seconds)
        await new Promise((resolve) => setTimeout(resolve, 2000))

        alert('Form submitted successfully!')
        
        // Reset everything after successful submit
        dispatch({ type: FORM_ACTIONS.RESET_FORM })
      } catch (error) {
        alert('Form submission failed.')
        dispatch({ type: FORM_ACTIONS.SUBMIT_FORM, payload: false }) // Hide loading on failure
      }

    } else {
      // Show any remaining validation errors
      dispatch({ type: FORM_ACTIONS.SET_ERRORS, payload: stepErrors })
    }
  }

  // Step 8: Helper to update any field
  const updateField = (field, value) => {
    dispatch({ type: FORM_ACTIONS.UPDATE_FIELD, payload: { field, value } })
  }

  // Step 9: Display form fields depending on which step the user is on
  const renderStep = () => {
    // STEP 1: Personal Information
    if (currentStep === 1) {
      return (
        <div className="form-step">
          <h2>Personal Information</h2>

          <input
            placeholder="First Name"
            value={data.firstName}
            onChange={(e) => updateField('firstName', e.target.value)}
          />
          {errors.firstName && (
            <span className="error">{errors.firstName}</span>
          )}

          <input
            placeholder="Last Name"
            value={data.lastName}
            onChange={(e) => updateField('lastName', e.target.value)}
          />
          {errors.lastName && (
            <span className="error">{errors.lastName}</span>
          )}

          <input
            placeholder="Email"
            value={data.email}
            onChange={(e) => updateField('email', e.target.value)}
          />
          {errors.email && <span className="error">{errors.email}</span>}
          
          <input
            placeholder="Phone (Optional)"
            value={data.phone}
            onChange={(e) => updateField('phone', e.target.value)}
          />
        </div>
      )
    }

    // STEP 2: Address Information
    if (currentStep === 2) {
      return (
        <div className="form-step">
          <h2>Address Information</h2>

          <input
            placeholder="Street"
            value={data.street}
            onChange={(e) => updateField('street', e.target.value)}
          />
          {errors.street && <span className="error">{errors.street}</span>}

          <input
            placeholder="City"
            value={data.city}
            onChange={(e) => updateField('city', e.target.value)}
          />
          {errors.city && <span className="error">{errors.city}</span>}
          
          <input
            placeholder="State"
            value={data.state}
            onChange={(e) => updateField('state', e.target.value)}
          />
          {errors.state && <span className="error">{errors.state}</span>}

          <input
            placeholder="Zip Code"
            value={data.zipCode}
            onChange={(e) => updateField('zipCode', e.target.value)}
          />
          {errors.zipCode && <span className="error">{errors.zipCode}</span>}
        </div>
      )
    }

    // STEP 3: Payment Information
    if (currentStep === 3) {
      return (
        <div className="form-step">
          <h2>Payment Information</h2>

          <input
            placeholder="Card Number"
            value={data.cardNumber}
            onChange={(e) => updateField('cardNumber', e.target.value)}
          />
          {errors.cardNumber && (
            <span className="error">{errors.cardNumber}</span>
          )}

          <input
            placeholder="MM/YY (Expiry Date)"
            value={data.expiryDate}
            onChange={(e) => updateField('expiryDate', e.target.value)}
          />
          {errors.expiryDate && (
            <span className="error">{errors.expiryDate}</span>
          )}

          <input
            placeholder="CVV"
            value={data.cvv}
            onChange={(e) => updateField('cvv', e.target.value)}
          />
          {errors.cvv && <span className="error">{errors.cvv}</span>}

          <input
            placeholder="Name on Card"
            value={data.nameOnCard}
            onChange={(e) => updateField('nameOnCard', e.target.value)}
          />
          {errors.nameOnCard && (
            <span className="error">{errors.nameOnCard}</span>
          )}
        </div>
      )
    }

    // Fallback in case of an invalid step number
    return <div>Step not found</div>
  }

  // Step 10: Return the full form layout
  return (
    <div className="form-wizard">
      <h1>Multi-Step Form Wizard (useReducer)</h1>
      
      {/* Progress bar showing completion percentage */}
      <div className="progress-bar">
        <div
          className="progress"
          style={{ width: `${(currentStep / totalSteps) * 100}%` }}
        />
      </div>

      {/* Display current step indicator */}
      <div className="step-indicator">
        Step {currentStep} of {totalSteps}
      </div>

      {/* Render the inputs for the current step */}
      {renderStep()}

      {/* Navigation buttons */}
      <div className="form-actions">
        {/* Show 'Previous' button only if not on step 1 */}
        {currentStep > 1 && (
          <button onClick={() => dispatch({ type: FORM_ACTIONS.PREV_STEP })}>
            Previous
          </button>
        )}

        {/* If not on the last step, show 'Next'; otherwise show 'Submit' */}
        {currentStep < totalSteps ? (
          <button onClick={handleNext}>Next</button>
        ) : (
          <button onClick={handleSubmit} disabled={isSubmitting}>
            {isSubmitting ? 'Submitting...' : 'Submit'}
          </button>
        )}
      </div>
    </div>
  )
}