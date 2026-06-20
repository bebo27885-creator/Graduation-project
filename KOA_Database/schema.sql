CREATE TABLE users (
    id BIGSERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL CHECK (role IN ('Doctor', 'Patient', 'Admin')),
    created_at TIMESTAMP DEFAULT NOW(),
    
    -- Constraints
    CONSTRAINT password_min_length CHECK (LENGTH(password) >= 8),
    CONSTRAINT password_must_have_letter_and_number CHECK (password ~ '[A-Za-z]' AND password ~ '[0-9]'),
    CONSTRAINT email_format CHECK (email ~* '^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$'),
    CONSTRAINT email_lowercase_only CHECK (email = LOWER(email))
);

CREATE TABLE patients (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT REFERENCES users(id) ON DELETE CASCADE,
    full_name VARCHAR(255) NOT NULL,
    age INTEGER,
    gender VARCHAR(10) CHECK (gender IN ('Male', 'Female')),
    phone VARCHAR(20),
    created_at TIMESTAMP DEFAULT NOW(),
    
    -- Constraints
    CONSTRAINT age_range CHECK (age >= 1 AND age <= 120),
    CONSTRAINT phone_digits_only CHECK (phone ~ '^[0-9]{11}$')
);

CREATE TABLE doctors (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT REFERENCES users(id) ON DELETE CASCADE,
    full_name VARCHAR(255) NOT NULL,
    gender VARCHAR(10) CHECK (gender IN ('Male', 'Female')),
    specialization VARCHAR(255),
    license_number VARCHAR(100),
    created_at TIMESTAMP DEFAULT NOW(),
    
    -- Constraints
    CONSTRAINT license_number_digits_only CHECK (license_number ~ '^[0-9]+$')
);

CREATE TABLE analysis_history (
    id BIGSERIAL PRIMARY KEY,
    patient_id BIGINT REFERENCES patients(id) ON DELETE CASCADE,
    doctor_id BIGINT REFERENCES doctors(id) ON DELETE SET NULL,
    image_path VARCHAR(500),
    result INTEGER CHECK (result BETWEEN 0 AND 4),
    confidence DECIMAL(5,2),
    analysis_date TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_patients_user_id ON patients(user_id);
CREATE INDEX idx_doctors_user_id ON doctors(user_id);
CREATE INDEX idx_analysis_patient_id ON analysis_history(patient_id);
CREATE INDEX idx_analysis_doctor_id ON analysis_history(doctor_id);


ALTER TABLE patients 
ADD COLUMN IF NOT EXISTS gender VARCHAR(10);

ALTER TABLE patients DROP CONSTRAINT IF EXISTS patients_gender_check;
ALTER TABLE patients DROP CONSTRAINT IF EXISTS phone_digits_only;
ALTER TABLE patients DROP CONSTRAINT IF EXISTS age_range;
ALTER TABLE patients DROP CONSTRAINT IF EXISTS unique_patient_per_user;

ALTER TABLE patients 
ADD CONSTRAINT patients_gender_check 
    CHECK (gender IN ('Male', 'Female'));

ALTER TABLE patients 
ADD CONSTRAINT phone_digits_only 
    CHECK (phone ~ '^[0-9]{11}$');

ALTER TABLE patients 
ADD CONSTRAINT age_range 
    CHECK (age >= 1 AND age <= 120);

ALTER TABLE patients
ADD CONSTRAINT unique_patient_per_user 
    UNIQUE (user_id);




ALTER TABLE doctors 
ADD COLUMN IF NOT EXISTS gender VARCHAR(10);

ALTER TABLE doctors DROP CONSTRAINT IF EXISTS doctors_gender_check;
ALTER TABLE doctors DROP CONSTRAINT IF EXISTS license_number_digits_only;
ALTER TABLE doctors DROP CONSTRAINT IF EXISTS unique_doctor_name;
ALTER TABLE doctors DROP CONSTRAINT IF EXISTS unique_doctor_per_user;

ALTER TABLE doctors 
ADD CONSTRAINT doctors_gender_check 
    CHECK (gender IN ('Male', 'Female'));

ALTER TABLE doctors 
ADD CONSTRAINT license_number_digits_only 
    CHECK (license_number ~ '^[0-9]+$');

ALTER TABLE doctors
ADD CONSTRAINT unique_doctor_name 
    UNIQUE (full_name);

ALTER TABLE doctors
ADD CONSTRAINT unique_doctor_per_user 
    UNIQUE (user_id);




ALTER TABLE users DROP CONSTRAINT IF EXISTS password_min_length;
ALTER TABLE users DROP CONSTRAINT IF EXISTS password_must_have_letter_and_number;
ALTER TABLE users DROP CONSTRAINT IF EXISTS email_format;
ALTER TABLE users DROP CONSTRAINT IF EXISTS email_lowercase_only;

ALTER TABLE users 
ADD CONSTRAINT password_min_length 
    CHECK (LENGTH(password) >= 8);

ALTER TABLE users 
ADD CONSTRAINT password_must_have_letter_and_number 
    CHECK (password ~ '[A-Za-z]' AND password ~ '[0-9]');

ALTER TABLE users 
ADD CONSTRAINT email_format 
    CHECK (email ~* '^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$');

ALTER TABLE users 
ADD CONSTRAINT email_lowercase_only 
    CHECK (email = LOWER(email));




ALTER TABLE analysis_history DROP CONSTRAINT IF EXISTS analysis_history_result_check;

ALTER TABLE analysis_history 
ADD CONSTRAINT analysis_history_result_check 
    CHECK (result BETWEEN 0 AND 4);




CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_patients_user_id ON patients(user_id);
CREATE INDEX IF NOT EXISTS idx_doctors_user_id ON doctors(user_id);
CREATE INDEX IF NOT EXISTS idx_analysis_patient_id ON analysis_history(patient_id);
CREATE INDEX IF NOT EXISTS idx_analysis_doctor_id ON analysis_history(doctor_id);


NOTIFY pgrst, 'reload schema';