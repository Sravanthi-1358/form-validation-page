// =====================================================
// FORM VALIDATION SCRIPT
// =====================================================

// Get DOM Elements - Personal Information
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');
const linkedinInput = document.getElementById('linkedin');

// Get DOM Elements - Position & Employment
const positionInput = document.getElementById('position');
const experienceInput = document.getElementById('experience');
const employmentTypeInputs = document.querySelectorAll('input[name="employmentType"]');
const startDateInput = document.getElementById('startDate');

// Get DOM Elements - Qualifications
const educationInput = document.getElementById('education');
const fieldOfStudyInput = document.getElementById('fieldOfStudy');
const skillsInput = document.getElementById('skills');

// Get DOM Elements - Work Information
const employmentStatusInput = document.getElementById('employmentStatus');
const currentCompanyInput = document.getElementById('currentCompany');
const noticePeriodInput = document.getElementById('noticePeriod');
const salaryInput = document.getElementById('salary');

// Get DOM Elements - Additional Information
const coverLetterInput = document.getElementById('coverLetter');
const portfolioInput = document.getElementById('portfolio');
const remotePreferenceInputs = document.querySelectorAll('input[name="remotePreference"]');
const relocationInputs = document.querySelectorAll('input[name="relocation"]');
const additionalInfoInput = document.getElementById('additionalInfo');

// Get DOM Elements - Terms & Conditions
const agreeTermsInput = document.getElementById('agreeTerms');
const agreePrivacyInput = document.getElementById('agreePrivacy');
const agreeDataInput = document.getElementById('agreeData');

// Get Form
const form = document.getElementById('applicationForm');
const successMessage = document.getElementById('successMessage');

// Get Error Message Elements
const errorElements = {
    name: document.getElementById('nameError'),
    email: document.getElementById('emailError'),
    phone: document.getElementById('phoneError'),
    linkedin: document.getElementById('linkedinError'),
    position: document.getElementById('positionError'),
    experience: document.getElementById('experienceError'),
    employmentType: document.getElementById('employmentTypeError'),
    startDate: document.getElementById('startDateError'),
    education: document.getElementById('educationError'),
    fieldOfStudy: document.getElementById('fieldOfStudyError'),
    skills: document.getElementById('skillsError'),
    employmentStatus: document.getElementById('employmentStatusError'),
    currentCompany: document.getElementById('currentCompanyError'),
    noticePeriod: document.getElementById('noticePeriodError'),
    salary: document.getElementById('salaryError'),
    coverLetter: document.getElementById('coverLetterError'),
    portfolio: document.getElementById('portfolioError'),
    remotePreference: document.getElementById('remotePreferenceError'),
    relocation: document.getElementById('relocationError'),
    additionalInfo: document.getElementById('additionalInfoError'),
    agreeTerms: document.getElementById('agreeTermsError'),
    agreePrivacy: document.getElementById('agreePrivacyError'),
    agreeData: document.getElementById('agreeDataError')
};

// Character Count
const charCount = document.getElementById('charCount');
const MAX_COVER_LETTER_LENGTH = 1000;
const MAX_SKILLS_LENGTH = 500;

// =====================================================
// VALIDATION PATTERNS
// =====================================================

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^[\d\s\-\+\(\)\.]{10,}$/;
const urlPattern = /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/;

// =====================================================
// UTILITY FUNCTIONS
// =====================================================

function showError(input, errorElement, message) {
    if (input.tagName === 'SELECT' || input.tagName === 'TEXTAREA' || input.type === 'text' || input.type === 'email' || input.type === 'tel' || input.type === 'url' || input.type === 'number' || input.type === 'date') {
        input.classList.remove('success');
        input.classList.add('error');
    }
    errorElement.textContent = message;
}

function showSuccess(input, errorElement) {
    if (input.tagName === 'SELECT' || input.tagName === 'TEXTAREA' || input.type === 'text' || input.type === 'email' || input.type === 'tel' || input.type === 'url' || input.type === 'number' || input.type === 'date') {
        input.classList.remove('error');
        input.classList.add('success');
    }
    errorElement.textContent = '';
}

function resetField(input, errorElement) {
    if (input.tagName === 'SELECT' || input.tagName === 'TEXTAREA' || input.type === 'text' || input.type === 'email' || input.type === 'tel' || input.type === 'url' || input.type === 'number' || input.type === 'date') {
        input.classList.remove('error', 'success');
    }
    errorElement.textContent = '';
}

function trimValue(value) {
    return value.trim();
}

// =====================================================
// VALIDATION FUNCTIONS - PERSONAL INFORMATION
// =====================================================

function validateName() {
    const value = trimValue(nameInput.value);

    if (!value) {
        showError(nameInput, errorElements.name, '⚠️ Name is required');
        return false;
    }

    if (value.length < 2) {
        showError(nameInput, errorElements.name, '⚠️ Name must be at least 2 characters');
        return false;
    }

    if (value.length > 100) {
        showError(nameInput, errorElements.name, '⚠️ Name must not exceed 100 characters');
        return false;
    }

    if (!/^[a-zA-Z\s\-']+$/.test(value)) {
        showError(nameInput, errorElements.name, '⚠️ Name can only contain letters, spaces, and hyphens');
        return false;
    }

    showSuccess(nameInput, errorElements.name);
    return true;
}

function validateEmail() {
    const value = trimValue(emailInput.value);

    if (!value) {
        showError(emailInput, errorElements.email, '⚠️ Email is required');
        return false;
    }

    if (!emailPattern.test(value)) {
        showError(emailInput, errorElements.email, '⚠️ Please enter a valid email address');
        return false;
    }

    if (value.length > 254) {
        showError(emailInput, errorElements.email, '⚠️ Email address is too long');
        return false;
    }

    if (value.includes('..')) {
        showError(emailInput, errorElements.email, '⚠️ Email address is invalid');
        return false;
    }

    showSuccess(emailInput, errorElements.email);
    return true;
}

function validatePhone() {
    const value = trimValue(phoneInput.value);

    if (!value) {
        showError(phoneInput, errorElements.phone, '⚠️ Phone number is required');
        return false;
    }

    const digitsOnly = value.replace(/\D/g, '');

    if (digitsOnly.length < 10) {
        showError(phoneInput, errorElements.phone, '⚠️ Phone number must contain at least 10 digits');
        return false;
    }

    if (digitsOnly.length > 15) {
        showError(phoneInput, errorElements.phone, '⚠️ Phone number is too long');
        return false;
    }

    if (!phonePattern.test(value)) {
        showError(phoneInput, errorElements.phone, '⚠️ Phone number format is invalid');
        return false;
    }

    showSuccess(phoneInput, errorElements.phone);
    return true;
}

function validateLinkedIn() {
    const value = trimValue(linkedinInput.value);

    if (!value) {
        showError(linkedinInput, errorElements.linkedin, '⚠️ LinkedIn profile is required');
        return false;
    }

    if (!urlPattern.test(value)) {
        showError(linkedinInput, errorElements.linkedin, '⚠️ Please enter a valid LinkedIn URL');
        return false;
    }

    if (!value.includes('linkedin.com')) {
        showError(linkedinInput, errorElements.linkedin, '⚠️ Please enter a valid LinkedIn profile URL');
        return false;
    }

    showSuccess(linkedinInput, errorElements.linkedin);
    return true;
}

// =====================================================
// VALIDATION FUNCTIONS - POSITION & EMPLOYMENT
// =====================================================

function validatePosition() {
    const value = positionInput.value;

    if (!value) {
        showError(positionInput, errorElements.position, '⚠️ Position is required');
        return false;
    }

    showSuccess(positionInput, errorElements.position);
    return true;
}

function validateExperience() {
    const value = experienceInput.value;

    if (!value) {
        showError(experienceInput, errorElements.experience, '⚠️ Years of experience is required');
        return false;
    }

    showSuccess(experienceInput, errorElements.experience);
    return true;
}

function validateEmploymentType() {
    const selectedType = Array.from(employmentTypeInputs).some(input => input.checked);

    if (!selectedType) {
        showError(employmentTypeInputs[0], errorElements.employmentType, '⚠️ Please select an employment type');
        return false;
    }

    errorElements.employmentType.textContent = '';
    return true;
}

function validateStartDate() {
    const value = startDateInput.value;

    if (!value) {
        showError(startDateInput, errorElements.startDate, '⚠️ Start date is required');
        return false;
    }

    const selectedDate = new Date(value);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
        showError(startDateInput, errorElements.startDate, '⚠️ Start date must be in the future');
        return false;
    }

    showSuccess(startDateInput, errorElements.startDate);
    return true;
}

// =====================================================
// VALIDATION FUNCTIONS - QUALIFICATIONS
// =====================================================

function validateEducation() {
    const value = educationInput.value;

    if (!value) {
        showError(educationInput, errorElements.education, '⚠️ Education level is required');
        return false;
    }

    showSuccess(educationInput, errorElements.education);
    return true;
}

function validateFieldOfStudy() {
    const value = trimValue(fieldOfStudyInput.value);

    if (!value) {
        showError(fieldOfStudyInput, errorElements.fieldOfStudy, '⚠️ Field of study is required');
        return false;
    }

    if (value.length < 2) {
        showError(fieldOfStudyInput, errorElements.fieldOfStudy, '⚠️ Field of study must be at least 2 characters');
        return false;
    }

    showSuccess(fieldOfStudyInput, errorElements.fieldOfStudy);
    return true;
}

function validateSkills() {
    const value = trimValue(skillsInput.value);

    if (!value) {
        showError(skillsInput, errorElements.skills, '⚠️ Skills are required');
        return false;
    }

    if (value.length < 5) {
        showError(skillsInput, errorElements.skills, '⚠️ Please list some key skills (at least 5 characters)');
        return false;
    }

    showSuccess(skillsInput, errorElements.skills);
    return true;
}

// =====================================================
// VALIDATION FUNCTIONS - WORK INFORMATION
// =====================================================

function validateEmploymentStatus() {
    const value = employmentStatusInput.value;

    if (!value) {
        showError(employmentStatusInput, errorElements.employmentStatus, '⚠️ Employment status is required');
        return false;
    }

    showSuccess(employmentStatusInput, errorElements.employmentStatus);
    return true;
}

function validateCurrentCompany() {
    const value = trimValue(currentCompanyInput.value);
    
    // Optional field, but validate if filled
    if (value && value.length < 2) {
        showError(currentCompanyInput, errorElements.currentCompany, '⚠️ Company name must be at least 2 characters');
        return false;
    }

    resetField(currentCompanyInput, errorElements.currentCompany);
    return true;
}

function validateNoticePeriod() {
    const value = noticePeriodInput.value;

    if (!value) {
        showError(noticePeriodInput, errorElements.noticePeriod, '⚠️ Notice period is required');
        return false;
    }

    showSuccess(noticePeriodInput, errorElements.noticePeriod);
    return true;
}

function validateSalary() {
    const value = salaryInput.value;

    if (!value) {
        showError(salaryInput, errorElements.salary, '⚠️ Salary expectation is required');
        return false;
    }

    const salaryNum = parseInt(value);

    if (isNaN(salaryNum) || salaryNum < 0) {
        showError(salaryInput, errorElements.salary, '⚠️ Please enter a valid salary amount');
        return false;
    }

    if (salaryNum > 10000000) {
        showError(salaryInput, errorElements.salary, '⚠️ Please enter a realistic salary amount');
        return false;
    }

    showSuccess(salaryInput, errorElements.salary);
    return true;
}

// =====================================================
// VALIDATION FUNCTIONS - ADDITIONAL INFORMATION
// =====================================================

function validateCoverLetter() {
    const value = trimValue(coverLetterInput.value);

    if (!value) {
        showError(coverLetterInput, errorElements.coverLetter, '⚠️ Cover letter is required');
        return false;
    }

    if (value.length < 20) {
        showError(coverLetterInput, errorElements.coverLetter, '⚠️ Cover letter must be at least 20 characters');
        return false;
    }

    if (value.length > MAX_COVER_LETTER_LENGTH) {
        showError(coverLetterInput, errorElements.coverLetter, `⚠️ Cover letter must not exceed ${MAX_COVER_LETTER_LENGTH} characters`);
        return false;
    }

    showSuccess(coverLetterInput, errorElements.coverLetter);
    return true;
}

function validatePortfolio() {
    const value = trimValue(portfolioInput.value);

    // Optional field
    if (!value) {
        resetField(portfolioInput, errorElements.portfolio);
        return true;
    }

    if (!urlPattern.test(value)) {
        showError(portfolioInput, errorElements.portfolio, '⚠️ Please enter a valid portfolio URL');
        return false;
    }

    showSuccess(portfolioInput, errorElements.portfolio);
    return true;
}

function validateRemotePreference() {
    const selectedPreference = Array.from(remotePreferenceInputs).some(input => input.checked);

    if (!selectedPreference) {
        showError(remotePreferenceInputs[0], errorElements.remotePreference, '⚠️ Please select a remote work preference');
        return false;
    }

    errorElements.remotePreference.textContent = '';
    return true;
}

function validateRelocation() {
    const selectedOption = Array.from(relocationInputs).some(input => input.checked);

    if (!selectedOption) {
        showError(relocationInputs[0], errorElements.relocation, '⚠️ Please select a relocation preference');
        return false;
    }

    errorElements.relocation.textContent = '';
    return true;
}

function validateAdditionalInfo() {
    const value = trimValue(additionalInfoInput.value);

    // Optional field - no validation required
    resetField(additionalInfoInput, errorElements.additionalInfo);
    return true;
}

// =====================================================
// VALIDATION FUNCTIONS - TERMS & CONDITIONS
// =====================================================

function validateTerms() {
    if (!agreeTermsInput.checked) {
        errorElements.agreeTerms.textContent = '⚠️ You must agree to the Terms and Conditions';
        return false;
    }
    errorElements.agreeTerms.textContent = '';
    return true;
}

function validatePrivacy() {
    if (!agreePrivacyInput.checked) {
        errorElements.agreePrivacy.textContent = '⚠️ You must agree to the Privacy Policy';
        return false;
    }
    errorElements.agreePrivacy.textContent = '';
    return true;
}

function validateDataConsent() {
    if (!agreeDataInput.checked) {
        errorElements.agreeData.textContent = '⚠️ You must consent to data processing';
        return false;
    }
    errorElements.agreeData.textContent = '';
    return true;
}

// =====================================================
// VALIDATE ENTIRE FORM
// =====================================================

function validateForm() {
    const validations = [
        // Personal Information
        validateName(),
        validateEmail(),
        validatePhone(),
        validateLinkedIn(),
        // Position & Employment
        validatePosition(),
        validateExperience(),
        validateEmploymentType(),
        validateStartDate(),
        // Qualifications
        validateEducation(),
        validateFieldOfStudy(),
        validateSkills(),
        // Work Information
        validateEmploymentStatus(),
        validateCurrentCompany(),
        validateNoticePeriod(),
        validateSalary(),
        // Additional Information
        validateCoverLetter(),
        validatePortfolio(),
        validateRemotePreference(),
        validateRelocation(),
        validateAdditionalInfo(),
        // Terms & Conditions
        validateTerms(),
        validatePrivacy(),
        validateDataConsent()
    ];

    return validations.every(result => result === true);
}

// =====================================================
// EVENT LISTENERS - REAL-TIME VALIDATION
// =====================================================

// Personal Information
nameInput.addEventListener('input', function () {
    if (this.classList.contains('error')) validateName();
});
nameInput.addEventListener('blur', validateName);

emailInput.addEventListener('input', function () {
    if (this.classList.contains('error')) validateEmail();
});
emailInput.addEventListener('blur', validateEmail);

phoneInput.addEventListener('input', function () {
    if (this.classList.contains('error')) validatePhone();
});
phoneInput.addEventListener('blur', validatePhone);

linkedinInput.addEventListener('input', function () {
    if (this.classList.contains('error')) validateLinkedIn();
});
linkedinInput.addEventListener('blur', validateLinkedIn);

// Position & Employment
positionInput.addEventListener('change', validatePosition);
experienceInput.addEventListener('change', validateExperience);
employmentTypeInputs.forEach(input => input.addEventListener('change', validateEmploymentType));
startDateInput.addEventListener('change', validateStartDate);

// Qualifications
educationInput.addEventListener('change', validateEducation);
fieldOfStudyInput.addEventListener('input', function () {
    if (this.classList.contains('error')) validateFieldOfStudy();
});
fieldOfStudyInput.addEventListener('blur', validateFieldOfStudy);

skillsInput.addEventListener('input', function () {
    if (this.classList.contains('error')) validateSkills();
});
skillsInput.addEventListener('blur', validateSkills);

// Work Information
employmentStatusInput.addEventListener('change', validateEmploymentStatus);
currentCompanyInput.addEventListener('blur', validateCurrentCompany);
noticePeriodInput.addEventListener('change', validateNoticePeriod);
salaryInput.addEventListener('input', function () {
    if (this.classList.contains('error')) validateSalary();
});
salaryInput.addEventListener('blur', validateSalary);

// Additional Information
coverLetterInput.addEventListener('input', function () {
    const currentLength = this.value.length;
    charCount.textContent = currentLength;

    if (currentLength > MAX_COVER_LETTER_LENGTH * 0.9) {
        charCount.parentElement.style.color = '#dc2626';
    } else {
        charCount.parentElement.style.color = 'var(--text-light)';
    }

    if (currentLength > MAX_COVER_LETTER_LENGTH) {
        this.value = this.value.substring(0, MAX_COVER_LETTER_LENGTH);
        charCount.textContent = MAX_COVER_LETTER_LENGTH;
    }

    if (this.classList.contains('error')) validateCoverLetter();
});
coverLetterInput.addEventListener('blur', validateCoverLetter);

portfolioInput.addEventListener('blur', validatePortfolio);
remotePreferenceInputs.forEach(input => input.addEventListener('change', validateRemotePreference));
relocationInputs.forEach(input => input.addEventListener('change', validateRelocation));

// =====================================================
// FORM SUBMISSION
// =====================================================

form.addEventListener('submit', function (event) {
    event.preventDefault();

    successMessage.classList.remove('show');

    if (!validateForm()) {
        form.classList.add('validation-failed');
        setTimeout(() => {
            form.classList.remove('validation-failed');
        }, 500);
        
        // Scroll to first error
        const firstError = document.querySelector('.form-input.error, .form-select.error, .form-textarea.error');
        if (firstError) {
            firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        return;
    }

    // Collect form data
    const formData = {
        // Personal Information
        name: trimValue(nameInput.value),
        email: trimValue(emailInput.value),
        phone: trimValue(phoneInput.value),
        linkedin: trimValue(linkedinInput.value),
        
        // Position & Employment
        position: positionInput.value,
        experience: experienceInput.value,
        employmentType: Array.from(employmentTypeInputs).find(input => input.checked).value,
        startDate: startDateInput.value,
        
        // Qualifications
        education: educationInput.value,
        fieldOfStudy: trimValue(fieldOfStudyInput.value),
        skills: trimValue(skillsInput.value),
        
        // Work Information
        employmentStatus: employmentStatusInput.value,
        currentCompany: trimValue(currentCompanyInput.value),
        noticePeriod: noticePeriodInput.value,
        salary: salaryInput.value,
        
        // Additional Information
        coverLetter: trimValue(coverLetterInput.value),
        portfolio: trimValue(portfolioInput.value),
        remotePreference: Array.from(remotePreferenceInputs).find(input => input.checked).value,
        relocation: Array.from(relocationInputs).find(input => input.checked).value,
        additionalInfo: trimValue(additionalInfoInput.value),
        
        // Terms
        agreedToTerms: agreeTermsInput.checked,
        agreedToPrivacy: agreePrivacyInput.checked,
        agreedToDataConsent: agreeDataInput.checked,
        
        timestamp: new Date().toISOString()
    };

    console.log('✅ Application Submitted Successfully!');
    console.log('Form Data:', formData);

    successMessage.classList.add('show');

    setTimeout(() => {
        form.reset();
        charCount.textContent = '0';

        // Reset all fields
        document.querySelectorAll('.form-input, .form-select, .form-textarea').forEach(input => {
            resetField(input, errorElements[input.id] || {textContent: ''});
        });

        setTimeout(() => {
            successMessage.classList.remove('show');
        }, 5000);
    }, 1500);
});

// =====================================================
// FORM RESET
// =====================================================

form.addEventListener('reset', function () {
    document.querySelectorAll('.form-input, .form-select, .form-textarea').forEach(input => {
        resetField(input, errorElements[input.id] || {textContent: ''});
    });

    charCount.textContent = '0';
    charCount.parentElement.style.color = 'var(--text-light)';
    successMessage.classList.remove('show');
});

// =====================================================
// INITIALIZATION
// =====================================================

document.addEventListener('DOMContentLoaded', function () {
    console.log('✅ Professional Job Application Form Initialized');
    nameInput.focus();
});
