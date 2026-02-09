import { GoogleGenerativeAI } from '@google/generative-ai';

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(API_KEY);

export interface PatientData {
    age: number;
    sex: string;
    weight_kg?: number;
    height_cm?: number;
    chiefComplaint: string;
    medicalHistory: string[];
    vitals: {
        heart_rate: number;
        systolic_bp: number;
        diastolic_bp: number;
        temperature: number;
        spo2: number;
        respiratory_rate: number;
    };
    symptoms: Array<{
        symptom_name: string;
        onset_hours: number;
        severity: number;
    }>;
    medications: Array<{
        drug_name: string;
        dose: string;
        frequency: string;
    }>;
    allergies: Array<{
        substance_name: string;
        reaction_type: string;
        severity: string;
    }>;
    labs: Array<{
        test_name: string;
        value: number;
        unit: string;
        reference_low?: number;
        reference_high?: number;
    }>;
}

export interface DiagnosisPrediction {
    primaryDiagnosis: string;
    confidence: number;
    differentialDiagnoses: Array<{
        diagnosis: string;
        probability: number;
        reasoning: string;
    }>;
    recommendedTests: string[];
    treatmentSuggestions: string[];
    urgencyLevel: 'low' | 'moderate' | 'high' | 'critical';
    clinicalNotes: string;
}

export async function predictDisease(patientData: PatientData): Promise<DiagnosisPrediction> {
    try {
        const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

        const prompt = `You are an expert clinical decision support system. Analyze the following patient data and provide a structured medical assessment.

PATIENT INFORMATION:
- Age: ${patientData.age} years
- Sex: ${patientData.sex}
${patientData.weight_kg ? `- Weight: ${patientData.weight_kg} kg` : ''}
${patientData.height_cm ? `- Height: ${patientData.height_cm} cm` : ''}

CHIEF COMPLAINT:
${patientData.chiefComplaint}

MEDICAL HISTORY:
${patientData.medicalHistory.length > 0 ? patientData.medicalHistory.join(', ') : 'None reported'}

VITAL SIGNS:
- Heart Rate: ${patientData.vitals.heart_rate} bpm
- Blood Pressure: ${patientData.vitals.systolic_bp}/${patientData.vitals.diastolic_bp} mmHg
- Temperature: ${patientData.vitals.temperature}°C
- SpO2: ${patientData.vitals.spo2}%
- Respiratory Rate: ${patientData.vitals.respiratory_rate}/min

SYMPTOMS:
${patientData.symptoms.map(s => `- ${s.symptom_name} (onset: ${s.onset_hours}h ago, severity: ${s.severity}/10)`).join('\n')}

CURRENT MEDICATIONS:
${patientData.medications.length > 0 ? patientData.medications.map(m => `- ${m.drug_name} ${m.dose} ${m.frequency}`).join('\n') : 'None'}

ALLERGIES:
${patientData.allergies.length > 0 ? patientData.allergies.map(a => `- ${a.substance_name}: ${a.reaction_type} (${a.severity})`).join('\n') : 'None'}

LABORATORY RESULTS:
${patientData.labs.length > 0 ? patientData.labs.map(l => `- ${l.test_name}: ${l.value} ${l.unit}${l.reference_low && l.reference_high ? ` (ref: ${l.reference_low}-${l.reference_high})` : ''}`).join('\n') : 'None available'}

Please provide your analysis in the following JSON format:
{
  "primaryDiagnosis": "Most likely diagnosis",
  "confidence": 85,
  "differentialDiagnoses": [
    {
      "diagnosis": "Alternative diagnosis 1",
      "probability": 70,
      "reasoning": "Brief explanation"
    },
    {
      "diagnosis": "Alternative diagnosis 2",
      "probability": 50,
      "reasoning": "Brief explanation"
    }
  ],
  "recommendedTests": ["Test 1", "Test 2", "Test 3"],
  "treatmentSuggestions": ["Treatment 1", "Treatment 2", "Treatment 3"],
  "urgencyLevel": "moderate",
  "clinicalNotes": "Additional clinical observations and recommendations"
}

IMPORTANT: 
- Provide confidence as a percentage (0-100)
- List 2-4 differential diagnoses in order of likelihood
- Urgency levels: low, moderate, high, critical
- Be specific and evidence-based
- Consider all provided data in your assessment
- Return ONLY valid JSON, no additional text`;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        // Extract JSON from response (handle markdown code blocks)
        let jsonText = text.trim();
        if (jsonText.startsWith('```json')) {
            jsonText = jsonText.replace(/```json\n?/g, '').replace(/```\n?/g, '');
        } else if (jsonText.startsWith('```')) {
            jsonText = jsonText.replace(/```\n?/g, '');
        }

        const prediction: DiagnosisPrediction = JSON.parse(jsonText);
        return prediction;
    } catch (error) {
        console.error('Error predicting disease:', error);
        throw new Error('Failed to generate disease prediction. Please try again.');
    }
}
