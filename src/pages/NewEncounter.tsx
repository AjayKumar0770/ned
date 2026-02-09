import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';

interface PatientData {
    age: number | '';
    sex: 'M' | 'F' | 'Other' | '';
    weight_kg: number | '';
    height_cm: number | '';
}

interface VitalsData {
    heart_rate: number | '';
    systolic_bp: number | '';
    diastolic_bp: number | '';
    temperature: number | '';
    spo2: number | '';
    respiratory_rate: number | '';
}

interface Medication {
    drug_name: string;
    dose: string;
    frequency: string;
}

interface Allergy {
    substance_name: string;
    reaction_type: string;
    severity: 'mild' | 'moderate' | 'severe' | '';
}

interface Symptom {
    symptom_name: string;
    onset_hours: number | '';
    severity: number | '';
}

interface LabResult {
    test_name: string;
    value: number | '';
    unit: string;
    reference_low: number | '';
    reference_high: number | '';
}

const MEDICAL_HISTORY_OPTIONS = [
    'Hypertension',
    'Diabetes Type 2',
    'Diabetes Type 1',
    'Asthma',
    'COPD',
    'Coronary Artery Disease',
    'Chronic Kidney Disease',
    'Heart Failure',
    'Atrial Fibrillation',
    'Stroke/TIA',
    'Cancer',
    'HIV/AIDS',
    'Immunosuppression',
];

const NewEncounter: React.FC = () => {
    const navigate = useNavigate();

    const [chiefComplaint, setChiefComplaint] = useState('');
    const [medicalHistory, setMedicalHistory] = useState<string[]>([]);
    const [patientData, setPatientData] = useState<PatientData>({
        age: '',
        sex: '',
        weight_kg: '',
        height_cm: '',
    });
    const [vitals, setVitals] = useState<VitalsData>({
        heart_rate: '',
        systolic_bp: '',
        diastolic_bp: '',
        temperature: '',
        spo2: '',
        respiratory_rate: '',
    });
    const [medications, setMedications] = useState<Medication[]>([{ drug_name: '', dose: '', frequency: '' }]);
    const [allergies, setAllergies] = useState<Allergy[]>([{ substance_name: '', reaction_type: '', severity: '' }]);
    const [symptoms, setSymptoms] = useState<Symptom[]>([{ symptom_name: '', onset_hours: '', severity: '' }]);
    const [labs, setLabs] = useState<LabResult[]>([{ test_name: '', value: '', unit: '', reference_low: '', reference_high: '' }]);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleMedicalHistoryToggle = (condition: string) => {
        setMedicalHistory((prev) =>
            prev.includes(condition) ? prev.filter((c) => c !== condition) : [...prev, condition]
        );
    };

    const addMedication = () => {
        if (medications.length < 20) {
            setMedications([...medications, { drug_name: '', dose: '', frequency: '' }]);
        }
    };

    const removeMedication = (index: number) => {
        setMedications(medications.filter((_, i) => i !== index));
    };

    const addAllergy = () => {
        if (allergies.length < 10) {
            setAllergies([...allergies, { substance_name: '', reaction_type: '', severity: '' }]);
        }
    };

    const removeAllergy = (index: number) => {
        setAllergies(allergies.filter((_, i) => i !== index));
    };

    const addSymptom = () => {
        if (symptoms.length < 20) {
            setSymptoms([...symptoms, { symptom_name: '', onset_hours: '', severity: '' }]);
        }
    };

    const removeSymptom = (index: number) => {
        setSymptoms(symptoms.filter((_, i) => i !== index));
    };

    const addLab = () => {
        if (labs.length < 30) {
            setLabs([...labs, { test_name: '', value: '', unit: '', reference_low: '', reference_high: '' }]);
        }
    };

    const removeLab = (index: number) => {
        setLabs(labs.filter((_, i) => i !== index));
    };

    const calculateBMI = () => {
        if (patientData.weight_kg && patientData.height_cm) {
            const bmi = Number(patientData.weight_kg) / Math.pow(Number(patientData.height_cm) / 100, 2);
            return bmi.toFixed(1);
        }
        return null;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            // Create patient
            const { data: patientRecord, error: patientError } = await supabase
                .from('patients')
                .insert({
                    age: Number(patientData.age),
                    sex: patientData.sex,
                    weight_kg: patientData.weight_kg ? Number(patientData.weight_kg) : null,
                    height_cm: patientData.height_cm ? Number(patientData.height_cm) : null,
                })
                .select()
                .single();

            if (patientError) throw patientError;

            // Create encounter
            const { data: encounterRecord, error: encounterError } = await supabase
                .from('encounters')
                .insert({
                    patient_id: patientRecord.id,
                    created_by_user_id: null, // No authentication
                    chief_complaint: chiefComplaint,
                    medical_history: medicalHistory,
                    status: 'draft',
                })
                .select()
                .single();

            if (encounterError) throw encounterError;

            // Insert vitals
            const { error: vitalsError } = await supabase.from('encounter_vitals').insert({
                encounter_id: encounterRecord.id,
                heart_rate: Number(vitals.heart_rate),
                systolic_bp: Number(vitals.systolic_bp),
                diastolic_bp: Number(vitals.diastolic_bp),
                temperature: Number(vitals.temperature),
                spo2: Number(vitals.spo2),
                respiratory_rate: Number(vitals.respiratory_rate),
            });

            if (vitalsError) throw vitalsError;

            // Insert medications (filter out empty ones)
            const validMedications = medications.filter((m) => m.drug_name.trim());
            if (validMedications.length > 0) {
                const { error: medsError } = await supabase.from('encounter_medications').insert(
                    validMedications.map((m) => ({
                        encounter_id: encounterRecord.id,
                        drug_name: m.drug_name,
                        dose: m.dose,
                        frequency: m.frequency,
                    }))
                );
                if (medsError) throw medsError;
            }

            // Insert allergies (filter out empty ones)
            const validAllergies = allergies.filter((a) => a.substance_name.trim());
            if (validAllergies.length > 0) {
                const { error: allergiesError } = await supabase.from('encounter_allergies').insert(
                    validAllergies.map((a) => ({
                        encounter_id: encounterRecord.id,
                        substance_name: a.substance_name,
                        reaction_type: a.reaction_type,
                        severity: a.severity || null,
                    }))
                );
                if (allergiesError) throw allergiesError;
            }

            // Insert symptoms (filter out empty ones)
            const validSymptoms = symptoms.filter((s) => s.symptom_name.trim());
            if (validSymptoms.length > 0) {
                const { error: symptomsError } = await supabase.from('encounter_symptoms').insert(
                    validSymptoms.map((s) => ({
                        encounter_id: encounterRecord.id,
                        symptom_name: s.symptom_name,
                        onset_hours: Number(s.onset_hours),
                        severity: Number(s.severity),
                    }))
                );
                if (symptomsError) throw symptomsError;
            }

            // Insert labs (filter out empty ones)
            const validLabs = labs.filter((l) => l.test_name.trim() && l.value);
            if (validLabs.length > 0) {
                const { error: labsError } = await supabase.from('encounter_labs').insert(
                    validLabs.map((l) => ({
                        encounter_id: encounterRecord.id,
                        test_name: l.test_name,
                        value: Number(l.value),
                        unit: l.unit,
                        reference_low: l.reference_low ? Number(l.reference_low) : null,
                        reference_high: l.reference_high ? Number(l.reference_high) : null,
                    }))
                );
                if (labsError) throw labsError;
            }

            // Navigate to encounter details
            navigate(`/encounter/${encounterRecord.id}`);
        } catch (err: any) {
            console.error('Error creating encounter:', err);
            setError(err.message || 'Failed to create encounter');
        } finally {
            setLoading(false);
        }
    };

    const bmi = calculateBMI();

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
            <header className="bg-white border-b border-gray-200 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <div className="flex justify-between items-center">
                        <h1 className="text-2xl font-bold text-medical-blue">New Patient Encounter</h1>
                        <Link to="/dashboard" className="btn-secondary">
                            Cancel
                        </Link>
                    </div>
                </div>
            </header>

            <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Demographics */}
                    <div className="glass-card p-6">
                        <h2 className="text-xl font-semibold text-gray-900 mb-4">Patient Demographics</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Age <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="number"
                                    min="0"
                                    max="150"
                                    value={patientData.age}
                                    onChange={(e) => setPatientData({ ...patientData, age: e.target.value ? Number(e.target.value) : '' })}
                                    className="input-field"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Sex <span className="text-red-500">*</span>
                                </label>
                                <select
                                    value={patientData.sex}
                                    onChange={(e) => setPatientData({ ...patientData, sex: e.target.value as any })}
                                    className="input-field"
                                    required
                                >
                                    <option value="">Select...</option>
                                    <option value="M">Male</option>
                                    <option value="F">Female</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Weight (kg)</label>
                                <input
                                    type="number"
                                    step="0.1"
                                    value={patientData.weight_kg}
                                    onChange={(e) => setPatientData({ ...patientData, weight_kg: e.target.value ? Number(e.target.value) : '' })}
                                    className="input-field"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Height (cm)</label>
                                <input
                                    type="number"
                                    step="0.1"
                                    value={patientData.height_cm}
                                    onChange={(e) => setPatientData({ ...patientData, height_cm: e.target.value ? Number(e.target.value) : '' })}
                                    className="input-field"
                                />
                            </div>
                        </div>
                        {bmi && (
                            <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                                <p className="text-sm text-gray-700">
                                    <strong>Calculated BMI:</strong> {bmi} kg/m²
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Chief Complaint */}
                    <div className="glass-card p-6">
                        <h2 className="text-xl font-semibold text-gray-900 mb-4">Chief Complaint</h2>
                        <textarea
                            value={chiefComplaint}
                            onChange={(e) => setChiefComplaint(e.target.value)}
                            maxLength={500}
                            rows={3}
                            className="input-field"
                            placeholder="Brief description of the main reason for visit..."
                            required
                        />
                        <p className="text-xs text-gray-500 mt-1">{chiefComplaint.length}/500 characters</p>
                    </div>

                    {/* Medical History */}
                    <div className="glass-card p-6">
                        <h2 className="text-xl font-semibold text-gray-900 mb-4">Medical History</h2>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                            {MEDICAL_HISTORY_OPTIONS.map((condition) => (
                                <label key={condition} className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={medicalHistory.includes(condition)}
                                        onChange={() => handleMedicalHistoryToggle(condition)}
                                        className="w-4 h-4 text-medical-blue rounded focus:ring-medical-blue"
                                    />
                                    <span className="text-sm text-gray-700">{condition}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Vitals */}
                    <div className="glass-card p-6">
                        <h2 className="text-xl font-semibold text-gray-900 mb-4">
                            Vital Signs <span className="text-red-500">*</span>
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Heart Rate (bpm)</label>
                                <input
                                    type="number"
                                    min="30"
                                    max="250"
                                    value={vitals.heart_rate}
                                    onChange={(e) => setVitals({ ...vitals, heart_rate: e.target.value ? Number(e.target.value) : '' })}
                                    className="input-field"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Systolic BP (mmHg)</label>
                                <input
                                    type="number"
                                    min="50"
                                    max="300"
                                    value={vitals.systolic_bp}
                                    onChange={(e) => setVitals({ ...vitals, systolic_bp: e.target.value ? Number(e.target.value) : '' })}
                                    className="input-field"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Diastolic BP (mmHg)</label>
                                <input
                                    type="number"
                                    min="30"
                                    max="200"
                                    value={vitals.diastolic_bp}
                                    onChange={(e) => setVitals({ ...vitals, diastolic_bp: e.target.value ? Number(e.target.value) : '' })}
                                    className="input-field"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Temperature (°C)</label>
                                <input
                                    type="number"
                                    step="0.1"
                                    min="30"
                                    max="45"
                                    value={vitals.temperature}
                                    onChange={(e) => setVitals({ ...vitals, temperature: e.target.value ? Number(e.target.value) : '' })}
                                    className="input-field"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">SpO2 (%)</label>
                                <input
                                    type="number"
                                    min="0"
                                    max="100"
                                    value={vitals.spo2}
                                    onChange={(e) => setVitals({ ...vitals, spo2: e.target.value ? Number(e.target.value) : '' })}
                                    className="input-field"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Respiratory Rate (/min)</label>
                                <input
                                    type="number"
                                    min="5"
                                    max="60"
                                    value={vitals.respiratory_rate}
                                    onChange={(e) => setVitals({ ...vitals, respiratory_rate: e.target.value ? Number(e.target.value) : '' })}
                                    className="input-field"
                                    required
                                />
                            </div>
                        </div>
                    </div>

                    {/* Medications */}
                    <div className="glass-card p-6">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-semibold text-gray-900">Current Medications</h2>
                            <button
                                type="button"
                                onClick={addMedication}
                                disabled={medications.length >= 20}
                                className="btn-secondary text-sm disabled:opacity-50"
                            >
                                + Add Medication
                            </button>
                        </div>
                        <div className="space-y-3">
                            {medications.map((med, index) => (
                                <div key={index} className="grid grid-cols-1 md:grid-cols-4 gap-3 items-end">
                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Drug Name</label>
                                        <input
                                            type="text"
                                            value={med.drug_name}
                                            onChange={(e) => {
                                                const newMeds = [...medications];
                                                newMeds[index].drug_name = e.target.value;
                                                setMedications(newMeds);
                                            }}
                                            className="input-field"
                                            placeholder="e.g., Metformin"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Dose</label>
                                        <input
                                            type="text"
                                            value={med.dose}
                                            onChange={(e) => {
                                                const newMeds = [...medications];
                                                newMeds[index].dose = e.target.value;
                                                setMedications(newMeds);
                                            }}
                                            className="input-field"
                                            placeholder="e.g., 500mg"
                                        />
                                    </div>
                                    <div className="flex gap-2">
                                        <div className="flex-1">
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Frequency</label>
                                            <input
                                                type="text"
                                                value={med.frequency}
                                                onChange={(e) => {
                                                    const newMeds = [...medications];
                                                    newMeds[index].frequency = e.target.value;
                                                    setMedications(newMeds);
                                                }}
                                                className="input-field"
                                                placeholder="e.g., BID"
                                            />
                                        </div>
                                        {medications.length > 1 && (
                                            <button
                                                type="button"
                                                onClick={() => removeMedication(index)}
                                                className="px-3 py-2 bg-red-100 hover:bg-red-200 text-red-700 rounded-lg transition-colors"
                                            >
                                                ×
                                            </button>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Allergies */}
                    <div className="glass-card p-6">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-semibold text-gray-900">Allergies</h2>
                            <button
                                type="button"
                                onClick={addAllergy}
                                disabled={allergies.length >= 10}
                                className="btn-secondary text-sm disabled:opacity-50"
                            >
                                + Add Allergy
                            </button>
                        </div>
                        <div className="space-y-3">
                            {allergies.map((allergy, index) => (
                                <div key={index} className="grid grid-cols-1 md:grid-cols-4 gap-3 items-end">
                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Substance</label>
                                        <input
                                            type="text"
                                            value={allergy.substance_name}
                                            onChange={(e) => {
                                                const newAllergies = [...allergies];
                                                newAllergies[index].substance_name = e.target.value;
                                                setAllergies(newAllergies);
                                            }}
                                            className="input-field"
                                            placeholder="e.g., Penicillin"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Reaction</label>
                                        <input
                                            type="text"
                                            value={allergy.reaction_type}
                                            onChange={(e) => {
                                                const newAllergies = [...allergies];
                                                newAllergies[index].reaction_type = e.target.value;
                                                setAllergies(newAllergies);
                                            }}
                                            className="input-field"
                                            placeholder="e.g., Rash"
                                        />
                                    </div>
                                    <div className="flex gap-2">
                                        <div className="flex-1">
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Severity</label>
                                            <select
                                                value={allergy.severity}
                                                onChange={(e) => {
                                                    const newAllergies = [...allergies];
                                                    newAllergies[index].severity = e.target.value as any;
                                                    setAllergies(newAllergies);
                                                }}
                                                className="input-field"
                                            >
                                                <option value="">Select...</option>
                                                <option value="mild">Mild</option>
                                                <option value="moderate">Moderate</option>
                                                <option value="severe">Severe</option>
                                            </select>
                                        </div>
                                        {allergies.length > 1 && (
                                            <button
                                                type="button"
                                                onClick={() => removeAllergy(index)}
                                                className="px-3 py-2 bg-red-100 hover:bg-red-200 text-red-700 rounded-lg transition-colors"
                                            >
                                                ×
                                            </button>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Symptoms */}
                    <div className="glass-card p-6">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-semibold text-gray-900">Symptoms</h2>
                            <button
                                type="button"
                                onClick={addSymptom}
                                disabled={symptoms.length >= 20}
                                className="btn-secondary text-sm disabled:opacity-50"
                            >
                                + Add Symptom
                            </button>
                        </div>
                        <div className="space-y-3">
                            {symptoms.map((symptom, index) => (
                                <div key={index} className="grid grid-cols-1 md:grid-cols-4 gap-3 items-end">
                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Symptom Name</label>
                                        <input
                                            type="text"
                                            value={symptom.symptom_name}
                                            onChange={(e) => {
                                                const newSymptoms = [...symptoms];
                                                newSymptoms[index].symptom_name = e.target.value;
                                                setSymptoms(newSymptoms);
                                            }}
                                            className="input-field"
                                            placeholder="e.g., Chest pain"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Onset (hours)</label>
                                        <input
                                            type="number"
                                            min="0"
                                            value={symptom.onset_hours}
                                            onChange={(e) => {
                                                const newSymptoms = [...symptoms];
                                                newSymptoms[index].onset_hours = e.target.value ? Number(e.target.value) : '';
                                                setSymptoms(newSymptoms);
                                            }}
                                            className="input-field"
                                            placeholder="e.g., 2"
                                        />
                                    </div>
                                    <div className="flex gap-2">
                                        <div className="flex-1">
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Severity (1-10)</label>
                                            <input
                                                type="number"
                                                min="1"
                                                max="10"
                                                value={symptom.severity}
                                                onChange={(e) => {
                                                    const newSymptoms = [...symptoms];
                                                    newSymptoms[index].severity = e.target.value ? Number(e.target.value) : '';
                                                    setSymptoms(newSymptoms);
                                                }}
                                                className="input-field"
                                                placeholder="1-10"
                                            />
                                        </div>
                                        {symptoms.length > 1 && (
                                            <button
                                                type="button"
                                                onClick={() => removeSymptom(index)}
                                                className="px-3 py-2 bg-red-100 hover:bg-red-200 text-red-700 rounded-lg transition-colors"
                                            >
                                                ×
                                            </button>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Laboratory Results */}
                    <div className="glass-card p-6">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-semibold text-gray-900">Laboratory Results</h2>
                            <button
                                type="button"
                                onClick={addLab}
                                disabled={labs.length >= 30}
                                className="btn-secondary text-sm disabled:opacity-50"
                            >
                                + Add Lab
                            </button>
                        </div>
                        <div className="space-y-3">
                            {labs.map((lab, index) => (
                                <div key={index} className="grid grid-cols-1 md:grid-cols-6 gap-3 items-end">
                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Test Name</label>
                                        <input
                                            type="text"
                                            value={lab.test_name}
                                            onChange={(e) => {
                                                const newLabs = [...labs];
                                                newLabs[index].test_name = e.target.value;
                                                setLabs(newLabs);
                                            }}
                                            className="input-field"
                                            placeholder="e.g., Troponin I"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Value</label>
                                        <input
                                            type="number"
                                            step="0.01"
                                            value={lab.value}
                                            onChange={(e) => {
                                                const newLabs = [...labs];
                                                newLabs[index].value = e.target.value ? Number(e.target.value) : '';
                                                setLabs(newLabs);
                                            }}
                                            className="input-field"
                                            placeholder="0.09"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Unit</label>
                                        <input
                                            type="text"
                                            value={lab.unit}
                                            onChange={(e) => {
                                                const newLabs = [...labs];
                                                newLabs[index].unit = e.target.value;
                                                setLabs(newLabs);
                                            }}
                                            className="input-field"
                                            placeholder="ng/mL"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Ref Low</label>
                                        <input
                                            type="number"
                                            step="0.01"
                                            value={lab.reference_low}
                                            onChange={(e) => {
                                                const newLabs = [...labs];
                                                newLabs[index].reference_low = e.target.value ? Number(e.target.value) : '';
                                                setLabs(newLabs);
                                            }}
                                            className="input-field"
                                            placeholder="0"
                                        />
                                    </div>
                                    <div className="flex gap-2">
                                        <div className="flex-1">
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Ref High</label>
                                            <input
                                                type="number"
                                                step="0.01"
                                                value={lab.reference_high}
                                                onChange={(e) => {
                                                    const newLabs = [...labs];
                                                    newLabs[index].reference_high = e.target.value ? Number(e.target.value) : '';
                                                    setLabs(newLabs);
                                                }}
                                                className="input-field"
                                                placeholder="0.04"
                                            />
                                        </div>
                                        {labs.length > 1 && (
                                            <button
                                                type="button"
                                                onClick={() => removeLab(index)}
                                                className="px-3 py-2 bg-red-100 hover:bg-red-200 text-red-700 rounded-lg transition-colors"
                                            >
                                                ×
                                            </button>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Error Display */}
                    {error && (
                        <div className="alert-critical">
                            <p className="text-sm text-medical-red font-medium">{error}</p>
                        </div>
                    )}

                    {/* Submit Button */}
                    <div className="flex justify-end gap-4">
                        <Link to="/dashboard" className="btn-secondary">
                            Cancel
                        </Link>
                        <button type="submit" disabled={loading} className="btn-primary disabled:opacity-50">
                            {loading ? 'Creating Encounter...' : 'Create Encounter'}
                        </button>
                    </div>
                </form>
            </main>
        </div>
    );
};

export default NewEncounter;
