export interface UserProfile {
    id: string;
    email: string;
    role: 'doctor' | 'nurse' | 'admin' | 'patient_viewer';
    full_name?: string;
    is_active: boolean;
    created_at: string;
    updated_at: string;
}

export interface Patient {
    id: string;
    external_id?: string;
    age: number;
    sex: 'M' | 'F' | 'Other';
    weight_kg?: number;
    height_cm?: number;
    created_at: string;
}

export interface Encounter {
    id: string;
    patient_id: string;
    created_by_user_id: string;
    chief_complaint: string;
    medical_history: string[];
    status: 'draft' | 'finalized';
    created_at: string;
    updated_at: string;
}

export interface EncounterVitals {
    id: string;
    encounter_id: string;
    heart_rate: number;
    systolic_bp: number;
    diastolic_bp: number;
    temperature: number;
    spo2: number;
    respiratory_rate: number;
    recorded_at: string;
}

export interface EncounterMedication {
    id: string;
    encounter_id: string;
    drug_name: string;
    dose?: string;
    frequency?: string;
}

export interface EncounterAllergy {
    id: string;
    encounter_id: string;
    substance_name: string;
    reaction_type?: string;
    severity?: 'mild' | 'moderate' | 'severe';
}

export interface EncounterSymptom {
    id: string;
    encounter_id: string;
    symptom_name: string;
    onset_hours: number;
    severity: number; // 1-10
}

export interface EncounterLab {
    id: string;
    encounter_id: string;
    test_name: string;
    loinc_code?: string;
    value: number;
    unit: string;
    reference_low?: number;
    reference_high?: number;
    is_abnormal?: boolean;
}

export interface DifferentialDiagnosis {
    rank: number;
    condition: string;
    icd10?: string;
    confidence: 'high' | 'medium' | 'low';
    score: number;
    keyFactors: {
        factor: string;
        contribution: 'positive' | 'negative' | 'neutral';
        value: string;
    }[];
}

export interface TestRecommendation {
    test: string;
    loincCode?: string;
    urgency: 'stat' | 'urgent' | 'routine';
    rationale: string;
}

export interface SafetyAlert {
    alertType: string;
    severity: 'critical' | 'warning' | 'info';
    message: string;
    recommendedAction?: string;
}

export interface AnalysisResult {
    encounterId: string;
    analysisTimestamp: string;
    modelVersion: string;
    differential: DifferentialDiagnosis[];
    recommendedTests: TestRecommendation[];
    alerts: SafetyAlert[];
    disclaimer: string;
}

export interface Condition {
    id: string;
    condition_id: string;
    name: string;
    icd10?: string;
    scoring_weights: {
        symptoms: Record<string, number>;
        labs: Record<string, number>;
        vitals: Record<string, number>;
        history: Record<string, number>;
    };
    thresholds: {
        high: number;
        medium: number;
        low: number;
    };
    guideline_references?: Array<{
        source: string;
        url: string;
    }>;
    is_active: boolean;
    version: number;
}
