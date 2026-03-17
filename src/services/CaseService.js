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
            smokingStatus: 'Non-smoker',
            bmi: '',
            conditions: {
                diabetes: false,
                hypertension: false,
                cardiovascular: true,
                kidney: false,
                cancer: false,
                autoimmune: false
            },
            // Lifestyle & Family History
            heartHistory: false,
            diabetesHistory: false,
            sedentaryLifestyle: false,
            physicalActivity: 'Active',

            // Clinical Vitals
            primarySystem: 'Cardiovascular',
            bpCategory: 'Normal',
            fastingGlucose: 'Normal (<100)',
            geneticMarkers: false,

            // Imaging & Analysis
            imagingFile: null,
            imagingType: 'MRI',
            viewMode: 'Axial',
            sliceIndex: 50,
            hasTissueData: false,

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
        // Simulate API call
        return new Promise((resolve) => setTimeout(() => resolve({ success: true, id: Date.now() }), 1000));
    }
}

export default new CaseService();
