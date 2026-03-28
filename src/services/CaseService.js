import api from './api';

class CaseService {
    constructor() {
        this.currentCase = this.getInitialState();
    }

    getInitialState() {
        return {
            patientId: '',
            patientName: '',
            date: new Date().toISOString().split('T')[0],
            age: '',
            gender: '',
            bloodGroup: '',
            smokingStatus: '',
            bmi: '',
            conditions: {
                diabetes: false,
                hypertension: false,
                cardiovascular: false,
                kidney: false,
                cancer: false,
                autoimmune: false
            },
            // Lifestyle & Family History
            heartHistory: false,
            diabetesHistory: false,
            sedentaryLifestyle: false,
            physicalActivity: '',

            // Clinical Vitals
            primarySystem: '',
            bpCategory: '',
            fastingGlucose: '',
            geneticMarkers: false,

            // Imaging & Analysis
            imagingFile: null,
            imagingType: 'MRI',
            viewMode: 'Axial',
            sliceIndex: 50,
            hasTissueData: false,
            tissueDensity: 'Normal',
            calcification: 'Minimal',
            vascularity: 'Good',
            inflammation: 'None',

            // Treatment Plan
            primaryMedication: 'ACE Inhibitors',
            treatmentType: 'Preventative',
            interventionType: 'Non-Invasive',
            dosage: '',
            duration: '',
            monitoringLevel: 'Standard Monitoring',
            adjuvantTherapyRequired: null,

            // Post-Assessment
            actualOutcome: 'Successful Recovery',
            followUpDate: '',
            complications: '',
            providerNotes: '',

            // Results (populated by AI)
            riskScore: 0,
            riskLevel: 'Low',
            accuracy: 0
        };
    }

    reset() {
        this.currentCase = this.getInitialState();
    }

    update(data) {
        this.currentCase = { ...this.currentCase, ...data };
    }

    updateCondition(condition, value) {
        this.currentCase.conditions[condition] = value;
    }

    getCaseData() {
        return this.currentCase;
    }

    async saveCase() {
        console.log('Saving case to server:', this.currentCase);
        try {
            // Map camelCase to snake_case for backend compatibility
            // Although CaseSerializer handles this, explicit mapping ensures consistency
            const payload = {
                patient_id: this.currentCase.patientId || this.currentCase.patient_id,
                patient_name: this.currentCase.patientName || this.currentCase.patient_name,
                date: this.currentCase.date,
                age: this.currentCase.age,
                gender: this.currentCase.gender,
                blood_group: this.currentCase.bloodGroup,
                smoking_status: this.currentCase.smokingStatus,
                physical_activity: this.currentCase.physicalActivity,
                primary_system: this.currentCase.primarySystem,
                blood_pressure: this.currentCase.bpCategory || this.currentCase.bloodPressure,
                glucose_level: this.currentCase.fastingGlucose || this.currentCase.glucoseLevel,
                tissue_density: this.currentCase.tissueDensity,
                calcification: this.currentCase.calcification,
                vascularity: this.currentCase.vascularity,
                inflammation: this.currentCase.inflammation,
                primary_medication: this.currentCase.primaryMedication,
                dosage: this.currentCase.dosage,
                duration: this.currentCase.duration,
                treatment_type: this.currentCase.treatmentType,
                intervention_type: this.currentCase.interventionType === 'Surgical' ? 'Surgical Intervention' : this.currentCase.interventionType,
                monitoring_level: this.currentCase.monitoringLevel === 'Standard' ? 'Standard Monitoring' : (this.currentCase.monitoringLevel === 'Intensive' ? 'Intensive Monitoring' : this.currentCase.monitoringLevel),
                adjuvant_therapy_required: this.currentCase.adjuvantTherapyRequired,
                provider_notes: this.currentCase.providerNotes
            };

            if (this.currentCase.conditions) {
                payload.medical_conditions = Object.keys(this.currentCase.conditions).filter(k => this.currentCase.conditions[k]);
            }
            
            let response;
            if (this.currentCase.id) {
                // Update existing case
                response = await api.patch(`cases/${this.currentCase.id}/`, payload);
            } else {
                // Create new case
                response = await api.post('cases/', payload);
            }
            
            // Merge response (which is already camelCased by serializer) into current state
            this.currentCase = { ...this.currentCase, ...response.data };
            return response.data;
        } catch (error) {
            console.error('Error saving case:', error);
            throw error;
        }
    }

    async analyzeTissue(caseId) {
        try {
            const response = await api.post(`cases/${caseId}/tissue-analysis/`);
            return response.data;
        } catch (error) {
            console.error('Error analyzing tissue:', error);
            throw error;
        }
    }

    async predict(caseId) {
        try {
            const response = await api.post(`cases/${caseId}/predict/`);
            return response.data;
        } catch (error) {
            console.error('Error running prediction:', error);
            throw error;
        }
    }

    async fetchCases() {
        try {
            const response = await api.get('cases/');
            return response.data;
        } catch (error) {
            console.error('Error fetching cases:', error);
            throw error;
        }
    }

    async fetchCaseById(id) {
        try {
            const response = await api.get(`cases/${id}/`);
            return response.data;
        } catch (error) {
            console.error('Error fetching case by ID:', error);
            throw error;
        }
    }

    async deleteCase(id) {
        try {
            const response = await api.delete(`cases/${id}/`);
            return response.data;
        } catch (error) {
            console.error('Error deleting case:', error);
            throw error;
        }
    }
}

export default new CaseService();
