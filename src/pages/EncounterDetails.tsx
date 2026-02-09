import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { predictDisease, type DiagnosisPrediction, type PatientData } from '../services/aiService';

interface Encounter {
    id: string;
    patient_id: string;
    chief_complaint: string;
    medical_history: string[];
    status: string;
    created_at: string;
}

const EncounterDetails: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const [encounter, setEncounter] = useState<Encounter | null>(null);
    const [patient, setPatient] = useState<any>(null);
    const [vitals, setVitals] = useState<any>(null);
    const [symptoms, setSymptoms] = useState<any[]>([]);
    const [medications, setMedications] = useState<any[]>([]);
    const [allergies, setAllergies] = useState<any[]>([]);
    const [labs, setLabs] = useState<any[]>([]);
    const [prediction, setPrediction] = useState<DiagnosisPrediction | null>(null);
    const [loading, setLoading] = useState(true);
    const [analyzing, setAnalyzing] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchEncounterData();
    }, [id]);

    const fetchEncounterData = async () => {
        try {
            setLoading(true);

            // Fetch encounter
            const { data: encounterData, error: encounterError } = await supabase
                .from('encounters')
                .select('*')
                .eq('id', id)
                .single();

            if (encounterError) throw encounterError;
            setEncounter(encounterData);

            // Fetch patient
            const { data: patientData, error: patientError } = await supabase
                .from('patients')
                .select('*')
                .eq('id', encounterData.patient_id)
                .single();

            if (patientError) throw patientError;
            setPatient(patientData);

            // Fetch vitals
            const { data: vitalsData } = await supabase
                .from('encounter_vitals')
                .select('*')
                .eq('encounter_id', id)
                .single();
            setVitals(vitalsData);

            // Fetch symptoms
            const { data: symptomsData } = await supabase
                .from('encounter_symptoms')
                .select('*')
                .eq('encounter_id', id);
            setSymptoms(symptomsData || []);

            // Fetch medications
            const { data: medicationsData } = await supabase
                .from('encounter_medications')
                .select('*')
                .eq('encounter_id', id);
            setMedications(medicationsData || []);

            // Fetch allergies
            const { data: allergiesData } = await supabase
                .from('encounter_allergies')
                .select('*')
                .eq('encounter_id', id);
            setAllergies(allergiesData || []);

            // Fetch labs
            const { data: labsData } = await supabase
                .from('encounter_labs')
                .select('*')
                .eq('encounter_id', id);
            setLabs(labsData || []);

        } catch (err: any) {
            console.error('Error fetching encounter:', err);
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleAnalyze = async () => {
        if (!encounter || !patient || !vitals) {
            setError('Missing required patient data');
            return;
        }

        try {
            setAnalyzing(true);
            setError('');

            const patientData: PatientData = {
                age: patient.age,
                sex: patient.sex,
                weight_kg: patient.weight_kg,
                height_cm: patient.height_cm,
                chiefComplaint: encounter.chief_complaint,
                medicalHistory: encounter.medical_history || [],
                vitals: {
                    heart_rate: vitals.heart_rate,
                    systolic_bp: vitals.systolic_bp,
                    diastolic_bp: vitals.diastolic_bp,
                    temperature: vitals.temperature,
                    spo2: vitals.spo2,
                    respiratory_rate: vitals.respiratory_rate,
                },
                symptoms: symptoms.map(s => ({
                    symptom_name: s.symptom_name,
                    onset_hours: s.onset_hours,
                    severity: s.severity,
                })),
                medications: medications.map(m => ({
                    drug_name: m.drug_name,
                    dose: m.dose,
                    frequency: m.frequency,
                })),
                allergies: allergies.map(a => ({
                    substance_name: a.substance_name,
                    reaction_type: a.reaction_type,
                    severity: a.severity,
                })),
                labs: labs.map(l => ({
                    test_name: l.test_name,
                    value: l.value,
                    unit: l.unit,
                    reference_low: l.reference_low,
                    reference_high: l.reference_high,
                })),
            };

            const result = await predictDisease(patientData);
            setPrediction(result);
        } catch (err: any) {
            console.error('Error analyzing:', err);
            setError(err.message || 'Failed to analyze patient data');
        } finally {
            setAnalyzing(false);
        }
    };

    const getUrgencyColor = (level: string) => {
        switch (level) {
            case 'critical': return 'bg-red-100 text-red-800 border-red-300';
            case 'high': return 'bg-orange-100 text-orange-800 border-orange-300';
            case 'moderate': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
            case 'low': return 'bg-green-100 text-green-800 border-green-300';
            default: return 'bg-gray-100 text-gray-800 border-gray-300';
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="spinner"></div>
            </div>
        );
    }

    if (!encounter || !patient) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <p className="text-red-600 font-semibold">Encounter not found</p>
                    <Link to="/dashboard" className="btn-secondary mt-4 inline-block">
                        Back to Dashboard
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen">
            <header className="bg-white border-b border-gray-200 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <div className="flex justify-between items-center">
                        <h1 className="text-2xl font-bold text-medical-blue">Encounter Details</h1>
                        <div className="flex gap-3">
                            <button
                                onClick={handleAnalyze}
                                disabled={analyzing}
                                className="btn-submit flex items-center gap-2"
                            >
                                {analyzing ? (
                                    <>
                                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                        Analyzing...
                                    </>
                                ) : (
                                    <>
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                                        </svg>
                                        Analyze with AI
                                    </>
                                )}
                            </button>
                            <Link to="/dashboard" className="btn-secondary">
                                Back to Dashboard
                            </Link>
                        </div>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
                {error && (
                    <div className="alert-critical">
                        <p className="text-sm text-medical-red font-medium">{error}</p>
                    </div>
                )}

                {/* Patient Information */}
                <div className="glass-card">
                    <h2 className="text-xl font-bold text-gray-900 mb-4">Patient Information</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div>
                            <p className="text-sm text-gray-600">Age</p>
                            <p className="font-semibold">{patient.age} years</p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">Sex</p>
                            <p className="font-semibold">{patient.sex}</p>
                        </div>
                        {patient.weight_kg && (
                            <div>
                                <p className="text-sm text-gray-600">Weight</p>
                                <p className="font-semibold">{patient.weight_kg} kg</p>
                            </div>
                        )}
                        {patient.height_cm && (
                            <div>
                                <p className="text-sm text-gray-600">Height</p>
                                <p className="font-semibold">{patient.height_cm} cm</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Chief Complaint */}
                <div className="glass-card">
                    <h2 className="text-xl font-bold text-gray-900 mb-4">Chief Complaint</h2>
                    <p className="text-gray-700">{encounter.chief_complaint}</p>
                </div>

                {/* Medical History */}
                {encounter.medical_history && encounter.medical_history.length > 0 && (
                    <div className="glass-card">
                        <h2 className="text-xl font-bold text-gray-900 mb-4">Medical History</h2>
                        <div className="flex flex-wrap gap-2">
                            {encounter.medical_history.map((condition, index) => (
                                <span key={index} className="badge badge-warning">
                                    {condition}
                                </span>
                            ))}
                        </div>
                    </div>
                )}

                {/* Vital Signs */}
                {vitals && (
                    <div className="glass-card">
                        <h2 className="text-xl font-bold text-gray-900 mb-4">Vital Signs</h2>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            <div>
                                <p className="text-sm text-gray-600">Heart Rate</p>
                                <p className="font-semibold">{vitals.heart_rate} bpm</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-600">Blood Pressure</p>
                                <p className="font-semibold">{vitals.systolic_bp}/{vitals.diastolic_bp} mmHg</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-600">Temperature</p>
                                <p className="font-semibold">{vitals.temperature}°C</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-600">SpO2</p>
                                <p className="font-semibold">{vitals.spo2}%</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-600">Respiratory Rate</p>
                                <p className="font-semibold">{vitals.respiratory_rate}/min</p>
                            </div>
                        </div>
                    </div>
                )}

                {/* Symptoms */}
                {symptoms.length > 0 && (
                    <div className="glass-card">
                        <h2 className="text-xl font-bold text-gray-900 mb-4">Symptoms</h2>
                        <div className="space-y-2">
                            {symptoms.map((symptom, index) => (
                                <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                                    <span className="font-medium">{symptom.symptom_name}</span>
                                    <div className="flex gap-4 text-sm text-gray-600">
                                        <span>Onset: {symptom.onset_hours}h ago</span>
                                        <span>Severity: {symptom.severity}/10</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* AI Prediction Results */}
                {prediction && (
                    <div className="glass-card border-2 border-blue-200">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                                </svg>
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold text-gradient">AI Analysis Results</h2>
                                <p className="text-sm text-gray-600">Powered by Google Gemini AI</p>
                            </div>
                        </div>

                        {/* Primary Diagnosis */}
                        <div className="mb-6">
                            <h3 className="text-lg font-bold text-gray-900 mb-3">Primary Diagnosis</h3>
                            <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-xl border border-blue-200">
                                <div className="flex justify-between items-start mb-2">
                                    <p className="text-xl font-bold text-gray-900">{prediction.primaryDiagnosis}</p>
                                    <span className={`px-3 py-1 rounded-full text-sm font-bold ${getUrgencyColor(prediction.urgencyLevel)}`}>
                                        {prediction.urgencyLevel.toUpperCase()}
                                    </span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                                        <div
                                            className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full"
                                            style={{ width: `${prediction.confidence}%` }}
                                        ></div>
                                    </div>
                                    <span className="text-sm font-semibold text-gray-700">{prediction.confidence}% confidence</span>
                                </div>
                            </div>
                        </div>

                        {/* Differential Diagnoses */}
                        <div className="mb-6">
                            <h3 className="text-lg font-bold text-gray-900 mb-3">Differential Diagnoses</h3>
                            <div className="space-y-3">
                                {prediction.differentialDiagnoses.map((diff, index) => (
                                    <div key={index} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                                        <div className="flex justify-between items-start mb-2">
                                            <p className="font-semibold text-gray-900">{diff.diagnosis}</p>
                                            <span className="text-sm font-semibold text-gray-600">{diff.probability}%</span>
                                        </div>
                                        <p className="text-sm text-gray-600">{diff.reasoning}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Recommended Tests */}
                        <div className="mb-6">
                            <h3 className="text-lg font-bold text-gray-900 mb-3">Recommended Tests</h3>
                            <ul className="space-y-2">
                                {prediction.recommendedTests.map((test, index) => (
                                    <li key={index} className="flex items-center gap-2">
                                        <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                                        </svg>
                                        <span>{test}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Treatment Suggestions */}
                        <div className="mb-6">
                            <h3 className="text-lg font-bold text-gray-900 mb-3">Treatment Suggestions</h3>
                            <ul className="space-y-2">
                                {prediction.treatmentSuggestions.map((treatment, index) => (
                                    <li key={index} className="flex items-center gap-2">
                                        <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        <span>{treatment}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Clinical Notes */}
                        <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                            <h3 className="text-sm font-bold text-blue-900 mb-2">Clinical Notes</h3>
                            <p className="text-sm text-blue-800">{prediction.clinicalNotes}</p>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
};

export default EncounterDetails;
