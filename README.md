# Clinical Decision Support System (CDSS)

AI-powered diagnostic support platform for healthcare professionals.

## Overview

The CDSS is a web-based application that assists clinicians in differential diagnosis, diagnostic test recommendations, and safety alerting. It analyzes patient data including medical history, symptoms, vitals, medications, allergies, and laboratory results to provide evidence-based decision support.

**⚠️ IMPORTANT: This is a decision-support tool for clinician use only. It is not a substitute for clinical judgment. All recommendations must be evaluated and confirmed by a qualified healthcare provider.**

## Features

- **Structured Patient Data Intake**: Comprehensive forms for demographics, vitals, medications, allergies, symptoms, and lab results
- **Rule-Based Differential Diagnosis**: Ranks top 5-10 conditions with confidence levels
- **Test Recommendations**: Suggests next diagnostic tests based on clinical guidelines
- **Safety Alerts**: Real-time detection of critical labs, drug interactions, and contraindications
- **Audit Trail**: Complete logging of all actions for HIPAA compliance
- **Role-Based Access Control**: Doctor, Nurse, Admin, and Patient Viewer roles

## Technology Stack

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS
- **Backend**: Supabase (PostgreSQL, Authentication, Row Level Security)
- **Database**: PostgreSQL with 13 tables and comprehensive RLS policies
- **Authentication**: JWT-based with role-based access control

## Database Schema

### Core Tables
- `user_profiles` - User authentication and roles
- `patients` - Patient demographics
- `encounters` - Clinical encounter sessions
- `encounter_vitals` - Vital signs
- `encounter_medications` - Current medications
- `encounter_allergies` - Patient allergies
- `encounter_symptoms` - Presenting symptoms
- `encounter_labs` - Laboratory results
- `recommendations` - System outputs (differential, tests, alerts)
- `audit_log` - Complete audit trail
- `feedback` - Clinician feedback
- `conditions` - Master condition library (10 initial conditions)
- `diagnostic_tests` - Test recommendation rules (12 initial tests)

### Initial Conditions
1. Acute Coronary Syndrome (ACS)
2. Pulmonary Embolism (PE)
3. Pneumonia
4. Sepsis
5. Acute Kidney Injury (AKI)
6. Diabetic Ketoacidosis (DKA)
7. Heart Failure Exacerbation
8. COPD Exacerbation
9. Stroke/TIA
10. Aortic Dissection

## Setup Instructions

### Prerequisites
- Node.js 18+ and npm
- Supabase account (already configured)

### Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd c:\Users\biggr\Downloads\disease-predictor
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment variables are already configured**
   - `.env` file contains Supabase credentials
   - Do not commit `.env` to version control

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Access the application**
   - Open browser to `http://localhost:3000`

### Database Setup

The database has been automatically configured with:
- ✅ 13 tables with proper relationships
- ✅ Row Level Security (RLS) policies
- ✅ Database functions (eGFR, BMI calculations)
- ✅ 10 clinical conditions with scoring weights
- ✅ 12 diagnostic test recommendations

## User Roles

### Doctor
- Full access to encounter creation and analysis
- View audit logs
- Provide feedback on recommendations

### Nurse
- Create and update encounters
- View analysis results (read-only)
- Triage support

### Admin
- User management
- System configuration
- Audit log export
- Rule/guideline updates

### Patient Viewer (V2)
- Read-only access to own encounters
- View care summaries

## Security & Compliance

### HIPAA Considerations
- ✅ Encryption at rest (AES-256)
- ✅ Encryption in transit (HTTPS/TLS 1.2+)
- ✅ Role-based access control (RLS policies)
- ✅ Complete audit logging
- ✅ Session management (30-min inactivity timeout)
- ⚠️ **Required for production**: Business Associate Agreement (BAA) with Supabase
- ⚠️ **Required for production**: Formal security audit

### Data Privacy
- All patient data is treated as ePHI (Electronic Protected Health Information)
- Access logs maintained for all data reads/writes
- Soft-delete for data retention (7-year HIPAA requirement)

## Clinical Safety

### Disclaimers
All system outputs include prominent disclaimers:
> "This is a decision-support tool for clinician use only. It is not a substitute for clinical judgment. All recommendations must be evaluated and confirmed by a qualified healthcare provider."

### Validation
- Input validation against clinical plausibility ranges
- Confidence bands for differential diagnoses (High/Medium/Low)
- Explainability layer showing reasoning for each recommendation

## Development

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## Architecture

```
┌────────────────────┐
│ Frontend (React)   │
│ - Intake Form      │
│ - Results View     │
│ - Audit Log View   │
└────────┬───────────┘
         │ (HTTPS)
┌────────▼────────────────────────────┐
│ Supabase Backend                    │
│ - PostgreSQL Database               │
│ - Authentication & RBAC             │
│ - Row Level Security                │
│ - Edge Functions (future)           │
└─────────────────────────────────────┘
```

## Future Enhancements (V2+)

1. **ML Integration**: Train classifier on MIMIC-IV dataset
2. **NLP Processing**: Analyze free-text clinical notes
3. **EHR Integration**: HL7/FHIR connectors
4. **Patient Portal**: Patient-facing encounter summaries
5. **Predictive Outcomes**: Mortality, readmission risk scores
6. **Mobile App**: Native iOS/Android applications

## Support

For issues or questions, please refer to the implementation plan and SRS documentation.

## License

ISC

---

**Version**: 1.0.0 (MVP)  
**Last Updated**: January 4, 2026
