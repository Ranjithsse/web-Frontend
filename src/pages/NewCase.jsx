import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
    Activity, ChevronLeft, ChevronRight, Upload, FileText, CheckCircle, Database,
    Plus, Clock, Shield, AlertTriangle, Search, Filter, MoreHorizontal,
    Image, MousePointer, Info, Check, Zap, ChevronDown, Calendar, UploadCloud, X, Brain, Loader2
} from 'lucide-react';
import caseService from '../services/CaseService';
import '../styles/NewCase.css';

const NewCase = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        ...caseService.getCaseData(),
        smokingStatus: caseService.getCaseData().smokingStatus || '',
        primarySystem: caseService.getCaseData().primarySystem || '',
        interventionType: caseService.getCaseData().interventionType || '',
        monitoringLevel: caseService.getCaseData().monitoringLevel || '',
        adjuvantTherapyRequired: caseService.getCaseData().adjuvantTherapyRequired === undefined ? null : caseService.getCaseData().adjuvantTherapyRequired,
    });

    React.useEffect(() => {
        if (!id) {
            caseService.reset();
            setFormData({
                ...caseService.getCaseData(),
                smokingStatus: '',
                primarySystem: '',
                interventionType: '',
                monitoringLevel: '',
                adjuvantTherapyRequired: null,
            });
        }
    }, [id]);
    const [showSmokingDropdown, setShowSmokingDropdown] = useState(false);
    const [showActivityDropdown, setShowActivityDropdown] = useState(false);
    const [showGlucoseDropdown, setShowGlucoseDropdown] = useState(false);
    const [showMedicationDropdown, setShowMedicationDropdown] = useState(false);
    const [showTypeDropdown, setShowTypeDropdown] = useState(false);

    const [loading, setLoading] = useState(false);
    const [statusMessage, setStatusMessage] = useState('');

    const handleRunPrediction = async () => {
        setLoading(true);
        setStatusMessage('Completing final assessment...');
        try {
            // Save final form data before prediction (handles steps 15-19)
            const savedCase = await caseService.saveCase();
            
            setStatusMessage('AI is analyzing case parameters...');
            // Ensure we have a valid ID (from Step 7 save or final save)
            const caseId = savedCase.id || formData.id || caseService.getCaseData().id;
            
            if (!caseId) {
                alert('Case ID not found. Please ensure step 7 was completed.');
                setLoading(false);
                return;
            }

            const results = await caseService.predict(caseId);
            
            // Update local service data with final results (backend returns {message, case, explainability})
            const caseData = results.case || results;
            caseService.update(caseData); 
            
            // Store explainability data if present
            if (results.explainability) {
                caseService.update({ explainability: results.explainability });
            }

            navigate('/prediction');
        } catch (error) {
            console.error('Failed to run prediction:', error);
            const errorMsg = error.response?.data?.error || error.message || 'Unknown error';
            alert(`Failed to run prediction: ${errorMsg}`);
        } finally {
            setLoading(false);
        }
    };

    const handleNext = async () => {
        // Validation logic
        if (step === 1) {
            if (!formData.patientName || !formData.date) {
                alert('Please provide Patient Name/ID and Date');
                return;
            }
        }
        if (step === 2) {
            if (!formData.age || !formData.gender || !formData.bloodGroup || !formData.smokingStatus || !formData.bmi) {
                alert('Please complete all patient demographic details');
                return;
            }
        }
        if (step === 5) {
            if (!formData.primarySystem) {
                alert('Please select a primary body system');
                return;
            }
        }

        caseService.update(formData); 
        
        // Critical Steps for Backend Integration
        if (step === 7) {
            setLoading(true);
            setStatusMessage('Saving patient assessment...');
            try {
                const savedCase = await caseService.saveCase();
                setFormData(prev => ({ ...prev, id: savedCase.id }));
            } catch (error) {
                console.error('Failed to create case:', error);
                const errorMsg = error.response?.data ? JSON.stringify(error.response.data) : (error.message || 'Unknown error');
                alert(`Failed to save assessment: ${errorMsg}`);
                setLoading(false);
                return;
            }
            setLoading(false);
        }

        if (step === 10) {
            setLoading(true);
            setStatusMessage('AI Extracting Tissue Data...');
            try {
                const results = await caseService.analyzeTissue(formData.id);
                // Update both service and local state with camelCase results from backend
                caseService.update(results);
                setFormData(caseService.getCaseData());
            } catch (error) {
                console.error('Tissue analysis failed:', error);
            }
            setLoading(false);
        }

        if (step === 12) {
            setStep(14); // Skip heatmap
            window.scrollTo(0, 0);
            return;
        }

        if (step === 15) {
            if (!formData.primaryMedication || !formData.treatmentType) {
                alert('Please select primary medication and treatment type');
                return;
            }
        }
        if (step === 16) {
            if (!formData.dosage || !formData.duration) {
                alert('Please specify dosage and duration');
                return;
            }
        }
        if (step === 17) {
            if (!formData.interventionType) {
                alert('Please select an intervention type');
                return;
            }
        }
        if (step === 18) {
            if (!formData.monitoringLevel) {
                alert('Please select a monitoring level');
                return;
            }
        }
        if (step === 19) {
            if (formData.adjuvantTherapyRequired === null) {
                alert('Please specify if adjuvant therapy is required');
                return;
            }
        }

        if (step === 20) {
            handleRunPrediction();
            return;
        }
        
        if (step < 20) {
            setStep(step + 1);
            window.scrollTo(0, 0);
        }
    };

    const handleBack = () => {
        if (step === 20) {
            setStep(7); // Jump back to edit from review
            return;
        }
        if (step > 1) {
            setStep(step - 1);
            window.scrollTo(0, 0);
        } else {
            navigate('/home');
        }
    };

    const updateField = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        if (field === 'smokingStatus') setShowSmokingDropdown(false);
        if (field === 'physicalActivity') setShowActivityDropdown(false);
    };

    const toggleCondition = (condition) => {
        setFormData(prev => ({
            ...prev,
            conditions: {
                ...prev.conditions,
                [condition]: !prev.conditions[condition]
            }
        }));
    };

    const renderStep = () => {
        switch (step) {
            case 1:
                return (
                    <div className="step-content">
                        <div className="info-card">
                            <h4 className="step-label">Step 1 of 20</h4>
                            <p className="step-instruction">Let's start by identifying the patient assessment.</p>
                        </div>
                        <div className="input-card">
                            <label className="field-label">Patient Name / ID</label>
                            <input
                                type="text"
                                className="step-input"
                                placeholder="Enter Name or ID"
                                value={formData.patientName}
                                onChange={(e) => updateField('patientName', e.target.value)}
                            />

                            <label className="field-label" style={{ marginTop: '20px' }}>Date</label>
                            <div className="date-picker-trigger" onClick={() => document.getElementById('date-picker').showPicker()}>
                                <input
                                    type="date"
                                    id="date-picker"
                                    className="step-input"
                                    value={formData.date}
                                    onChange={(e) => updateField('date', e.target.value)}
                                />
                                <Calendar size={20} className="input-icon" />
                            </div>
                        </div>
                    </div>
                );
            case 2:
                return (
                    <div className="step-content">
                        <div className="info-card">
                            <h4 className="step-label">Step 2 of 20</h4>
                            <p className="step-instruction">Patient details for risk assessment.</p>
                        </div>
                        <div className="input-card">
                            <label className="field-label">Age</label>
                            <input
                                type="number"
                                className="step-input-underlined"
                                placeholder="45"
                                value={formData.age}
                                onChange={(e) => updateField('age', e.target.value)}
                            />

                            <label className="field-label" style={{ marginTop: '20px' }}>Gender</label>
                            <div className="gender-container">
                                {['Male', 'Female'].map(g => (
                                    <div
                                        key={g}
                                        className={`gender-card ${formData.gender === g ? 'selected' : ''}`}
                                        onClick={() => updateField('gender', g)}
                                    >
                                        <span>{g}</span>
                                    </div>
                                ))}
                            </div>

                            <label className="field-label" style={{ marginTop: '20px' }}>Blood Group</label>
                            <div className="blood-group-grid">
                                {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(bg => (
                                    <div
                                        key={bg}
                                        className={`blood-card ${formData.bloodGroup === bg ? 'selected' : ''}`}
                                        onClick={() => updateField('bloodGroup', bg)}
                                    >
                                        {bg}
                                    </div>
                                ))}
                            </div>

                            <label className="field-label" style={{ marginTop: '20px' }}>Smoking Status</label>
                            <div className="dropdown-container">
                                <div className="dropdown-trigger" onClick={() => setShowSmokingDropdown(!showSmokingDropdown)}>
                                    <span>{formData.smokingStatus || 'Select Smoking Status'}</span>
                                    <ChevronDown size={20} color="#64748B" style={{ transform: showSmokingDropdown ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
                                </div>
                                {showSmokingDropdown && (
                                    <div className="dropdown-menu">
                                        {['Non-smoker', 'Light smoker (<10/day)', 'Heavy smoker (>10/day)', 'Former smoker'].map(option => (
                                            <div
                                                key={option}
                                                className={`dropdown-option ${formData.smokingStatus === option || (!formData.smokingStatus && option === 'Non-smoker') ? 'selected' : ''}`}
                                                onClick={() => {
                                                    updateField('smokingStatus', option);
                                                    setShowSmokingDropdown(false);
                                                }}
                                            >
                                                {option}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                            <div className="divider"></div>

                            <label className="field-label" style={{ marginTop: '20px' }}>BMI (Body Mass Index)</label>
                            <input
                                type="number"
                                step="0.1"
                                className="step-input-underlined"
                                placeholder="24.5"
                                value={formData.bmi}
                                onChange={(e) => updateField('bmi', e.target.value)}
                            />
                            <div className="divider"></div>
                        </div>
                    </div>
                );
            case 3:
                const conditionList = [
                    { id: 'diabetes', label: 'Type 2 Diabetes' },
                    { id: 'hypertension', label: 'Hypertension' },
                    { id: 'cardiovascular', label: 'Cardiovascular Disease' },
                    { id: 'kidney', label: 'Chronic Kidney Disease' },
                    { id: 'cancer', label: 'Family History of Cancer' },
                    { id: 'autoimmune', label: 'Autoimmune Disorder' }
                ];
                return (
                    <div className="step-content">
                        <div className="info-card">
                            <h4 className="step-label">Step 3 of 20</h4>
                            <p className="step-instruction">Select any existing medical conditions that may affect health outcomes.</p>
                        </div>
                        <div className="conditions-container">
                            {conditionList.map(cond => (
                                <div
                                    key={cond.id}
                                    className={`condition-card ${formData.conditions[cond.id] ? 'selected' : ''}`}
                                    onClick={() => toggleCondition(cond.id)}
                                >
                                    <div className={`checkbox ${formData.conditions[cond.id] ? 'checked' : ''}`}>
                                        {formData.conditions[cond.id] && <Check size={14} color="white" />}
                                    </div>
                                    <span className="condition-label">{cond.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                );
            case 4:
                return (
                    <div className="step-content">
                        <div className="info-card">
                            <h4 className="step-label">Step 4 of 20</h4>
                            <p className="step-instruction">Lifestyle factors and family history.</p>
                        </div>
                        <div className="conditions-container">
                            <div
                                className={`condition-card ${formData.heartHistory ? 'selected' : ''}`}
                                onClick={() => updateField('heartHistory', !formData.heartHistory)}
                            >
                                <div className={`checkbox ${formData.heartHistory ? 'checked' : ''}`}>
                                    {formData.heartHistory && <Check size={14} color="white" />}
                                </div>
                                <span className="condition-label">Family History of Heart Disease</span>
                            </div>
                            <div
                                className={`condition-card ${formData.diabetesHistory ? 'selected' : ''}`}
                                onClick={() => updateField('diabetesHistory', !formData.diabetesHistory)}
                            >
                                <div className={`checkbox ${formData.diabetesHistory ? 'checked' : ''}`}>
                                    {formData.diabetesHistory && <Check size={14} color="white" />}
                                </div>
                                <span className="condition-label">Family History of Diabetes</span>
                            </div>
                            <div
                                className={`condition-card ${formData.sedentaryLifestyle ? 'selected' : ''}`}
                                onClick={() => updateField('sedentaryLifestyle', !formData.sedentaryLifestyle)}
                            >
                                <div className={`checkbox ${formData.sedentaryLifestyle ? 'checked' : ''}`}>
                                    {formData.sedentaryLifestyle && <Check size={14} color="white" />}
                                </div>
                                <span className="condition-label">Sedentary Lifestyle</span>
                            </div>

                            <div style={{ marginTop: '24px', borderTop: '1px solid #F1F5F9', paddingTop: '24px' }}>
                                <label className="field-label">Physical Activity Level</label>
                                <div className="dropdown-container">
                                    <div className="dropdown-trigger" onClick={() => setShowActivityDropdown(!showActivityDropdown)}>
                                        <span>{formData.physicalActivity}</span>
                                        <ChevronDown size={20} color="#64748B" style={{ transform: showActivityDropdown ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
                                    </div>
                                    {showActivityDropdown && (
                                        <div className="dropdown-menu">
                                            {['Active', 'Moderate', 'Sedentary'].map(option => (
                                                <div
                                                    key={option}
                                                    className={`dropdown-option ${formData.physicalActivity === option ? 'selected' : ''}`}
                                                    onClick={() => {
                                                        updateField('physicalActivity', option);
                                                        setShowActivityDropdown(false);
                                                    }}
                                                >
                                                    {option}
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                );
            case 5:
                const systems = [
                    { id: 'Cardiovascular', icon: '❤️' },
                    { id: 'Respiratory', icon: '🫁' },
                    { id: 'Endocrine', icon: '🧪' },
                    { id: 'Renal', icon: '💧' },
                    { id: 'Neurological', icon: '🧠' },
                    { id: 'Musculoskeletal', icon: '🦴' },
                    { id: 'Gastrointestinal', icon: '🍎' },
                    { id: 'Oncology', icon: '🎗️' }
                ];
                return (
                    <div className="step-content">
                        <div className="info-card">
                            <h4 className="step-label">Step 5 of 20</h4>
                            <p className="step-instruction">Select the primary body system for analysis.</p>
                        </div>
                        <div className="systems-grid">
                            {systems.map(s => (
                                <div
                                    key={s.id}
                                    className={`system-card ${formData.primarySystem === s.id ? 'selected' : ''}`}
                                    onClick={() => updateField('primarySystem', s.id)}
                                >
                                    <span className="system-icon">{s.icon}</span>
                                    <span className="system-name">{s.id}</span>
                                </div>
                            ))}
                        </div>
                        <div className="selection-summary">
                            <span>Selected System:</span>
                            <span className="selected-value">{formData.primarySystem}</span>
                        </div>
                    </div>
                );
            case 6:
                return (
                    <div className="step-content">
                        <div className="info-card">
                            <h4 className="step-label">Step 6 of 20</h4>
                            <p className="step-instruction">Current vital signs and key biomarkers.</p>
                        </div>
                        <div className="input-card no-border-bg">
                            <label className="field-label">Blood Pressure Category</label>
                            <div className="bp-grid-new">
                                {['Normal', 'Elevated', 'Stage 1', 'Stage 2'].map(cat => (
                                    <div
                                        key={cat}
                                        className={`condition-card centered ${formData.bpCategory === cat ? 'selected' : ''}`}
                                        onClick={() => updateField('bpCategory', cat)}
                                    >
                                        <span className="condition-label">{cat}</span>
                                    </div>
                                ))}
                            </div>

                            <div style={{ marginTop: '24px', borderTop: '1px solid #F1F5F9', paddingTop: '24px' }}>
                                <label className="field-label">Fasting Glucose (mg/dL)</label>
                                <div className="dropdown-container">
                                    <div className="dropdown-trigger" onClick={() => setShowGlucoseDropdown(!showGlucoseDropdown)}>
                                        <span>{formData.fastingGlucose}</span>
                                        <ChevronDown size={20} color="#64748B" style={{ transform: showGlucoseDropdown ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
                                    </div>
                                    {showGlucoseDropdown && (
                                        <div className="dropdown-menu">
                                            {['Normal (<100)', 'Prediabetes (100-125)', 'Diabetes (126+)'].map(option => (
                                                <div
                                                    key={option}
                                                    className={`dropdown-option ${formData.fastingGlucose === option ? 'selected' : ''}`}
                                                    onClick={() => {
                                                        updateField('fastingGlucose', option);
                                                        setShowGlucoseDropdown(false);
                                                    }}
                                                >
                                                    {option}
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                                <div className="divider"></div>
                            </div>

                            <div
                                className={`condition-card ${formData.geneticMarkers ? 'selected' : ''}`}
                                style={{ marginTop: '24px' }}
                                onClick={() => updateField('geneticMarkers', !formData.geneticMarkers)}
                            >
                                <div className={`checkbox ${formData.geneticMarkers ? 'checked' : ''}`}>
                                    {formData.geneticMarkers && <Check size={14} color="white" />}
                                </div>
                                <span className="condition-label">Include Genetic Markers</span>
                            </div>
                        </div>
                    </div>
                );
            case 7: {
                const selectedConditions = [];
                if (formData.conditions.diabetes) selectedConditions.push('Type 2 Diabetes');
                if (formData.conditions.hypertension) selectedConditions.push('Hypertension');
                if (formData.conditions.cardiovascular) selectedConditions.push('Cardiovascular Disease');
                if (formData.conditions.kidney) selectedConditions.push('Chronic Kidney Disease');
                if (formData.conditions.cancer) selectedConditions.push('Family History of Cancer');
                if (formData.conditions.autoimmune) selectedConditions.push('Autoimmune Disorder');

                const medicalHistory = selectedConditions.length > 0 ? selectedConditions.join(', ') : 'None';
                const demographics = `${formData.age}, ${formData.gender}, ${formData.smokingStatus}`;
                const vitals = `${formData.bpCategory} BP, ${formData.fastingGlucose}`;

                return (
                    <div className="step-content">
                        <div className="info-card">
                            <h4 className="step-label">Step 7 of 20</h4>
                            <p className="step-instruction">Review Assessment Data</p>
                            <p className="step-subinstruction">Confirm details before imaging upload</p>
                        </div>
                        <div className="review-card-container">
                            <div className="review-card-header">
                                <h3>Patient Summary</h3>
                            </div>
                            <div className="review-card-body">
                                <div className="review-item">
                                    <span className="review-label">Patient Name</span>
                                    <span className="review-value">{formData.patientName || 'Not specified'}</span>
                                </div>
                                <div className="review-divider"></div>
                                <div className="review-item">
                                    <span className="review-label">Demographics</span>
                                    <span className="review-value">{demographics}</span>
                                </div>
                                <div className="review-divider"></div>
                                <div className="review-item">
                                    <span className="review-label">Medical History</span>
                                    <span className="review-value">{medicalHistory}</span>
                                </div>
                                <div className="review-divider"></div>
                                <div className="review-item">
                                    <span className="review-label">Primary System</span>
                                    <span className="review-value">{formData.primarySystem}</span>
                                </div>
                                <div className="review-divider"></div>
                                <div className="review-item">
                                    <span className="review-label">Vitals</span>
                                    <span className="review-value">{vitals}</span>
                                </div>
                            </div>
                        </div>

                        <div className="acceptable-range-card">
                            <div className="check-circle-icon">
                                <Check size={20} color="#16A34A" />
                            </div>
                            <p>All clinical parameters are within acceptable range for AI analysis.</p>
                        </div>
                    </div>
                );
            }
            case 8:
                return (
                    <div className="step-content">
                        <div className="info-card">
                            <h4 className="step-label">Step 8 of 20</h4>
                            <p className="step-instruction">Upload Medical Imaging</p>
                            <p className="step-subinstruction">Supported formats: DICOM (.dcm), MRI, CT, X-Ray</p>
                        </div>
                        <div className="upload-area-dashed" onClick={() => document.getElementById('imaging-upload-new').click()}>
                            <input
                                type="file"
                                id="imaging-upload-new"
                                hidden
                                onChange={(e) => {
                                    const file = e.target.files[0];
                                    if (file) {
                                        updateField('imagingFile', file.name);
                                        const size = file.size;
                                        const formattedSize = size > 1024 * 1024 
                                            ? `${(size / (1024 * 1024)).toFixed(1)} MB` 
                                            : `${(size / 1024).toFixed(1)} KB`;
                                        updateField('fileSize', formattedSize);
                                        const url = URL.createObjectURL(file);
                                        updateField('previewUrl', url);
                                        updateField('files', [file]); // Add to files array for step 20
                                    }
                                }}
                            />
                            <div className="upload-area-content">
                                <div className="upload-icon-wrapper">
                                    <UploadCloud size={32} color="#2563EB" />
                                </div>
                                <h3 className="upload-title">{formData.imagingFile || 'Tap to browse files'}</h3>
                                <p className="upload-subtitle">or drag and drop here</p>
                            </div>
                        </div>
                    </div>
                );
            case 9:
                return (
                    <div className="step-content">
                        <div className="info-card">
                            <h4 className="step-label">Step 9 of 20</h4>
                            <p className="step-instruction">Upload Medical Imaging</p>
                            <p className="step-subinstruction">Supported formats: DICOM (.dcm), MRI, CT, X-Ray</p>
                        </div>

                        <div className="uploaded-file-card">
                            <div className="file-icon-container">
                                <FileText size={24} color="#2563EB" />
                            </div>
                            <div className="file-info-main">
                                <span className="filename-text">{formData.imagingFile || 'scan_data.zip'}</span>
                                <span className="file-details-text">{formData.fileSize || '245 MB'} • Ready to upload</span>
                            </div>
                            <button className="card-close-btn" onClick={() => {
                                updateField('imagingFile', '');
                                updateField('files', []); // Clear files array
                                setStep(8);
                            }}>
                                <X size={20} color="#64748B" />
                            </button>
                        </div>
                    </div>
                );
            case 10:
                return (
                    <div className="step-content no-padding">
                        <div className="viewer-control-bar">
                            <span className="viewer-title">{`Medical Imaging Viewer (${formData.viewMode})`}</span>
                        </div>

                        <div className="viewer-area-black">
                            {formData.previewUrl && (
                                <img
                                    src={formData.previewUrl}
                                    alt="Preview"
                                    className="viewer-image"
                                    style={{ transform: `scale(${1 + (formData.sliceIndex / 50)})` }}
                                />
                            )}
                            <div className="focus-overlay">
                                <div className="focus-circle">
                                    <div className="crosshair-h"></div>
                                    <div className="crosshair-v"></div>
                                    <span className="dicom-render-text">DICOM Render</span>
                                </div>
                            </div>

                            <div className="pill-slider-container">
                                <div className="pill-slider-track">
                                    <div
                                        className="pill-slider-thumb"
                                        style={{ top: `${formData.sliceIndex}%` }}
                                        onMouseDown={(e) => {
                                            const track = e.currentTarget.parentElement;
                                            const handleMouseMove = (moveEvent) => {
                                                const rect = track.getBoundingClientRect();
                                                const y = moveEvent.clientY - rect.top;
                                                const percent = Math.max(0, Math.min(100, (y / rect.height) * 100));
                                                updateField('sliceIndex', Math.round(percent));
                                            };
                                            const handleMouseUp = () => {
                                                document.removeEventListener('mousemove', handleMouseMove);
                                                document.removeEventListener('mouseup', handleMouseUp);
                                            };
                                            document.addEventListener('mousemove', handleMouseMove);
                                            document.addEventListener('mouseup', handleMouseUp);
                                        }}
                                    ></div>
                                </div>
                            </div>
                        </div>

                        <div className="viewer-tabs-dark">
                            {['Axial', 'Sagittal', 'Coronal'].map(mode => (
                                <button
                                    key={mode}
                                    className={`tab-btn-dark ${formData.viewMode === mode ? 'active' : ''}`}
                                    onClick={() => updateField('viewMode', mode)}
                                >
                                    {mode}
                                </button>
                            ))}
                        </div>

                        <div className="bottom-action-white">
                            <h4 className="step-label" style={{ color: '#64748B', padding: '0 24px', marginTop: '16px' }}>Step 10 of 20</h4>
                        </div>
                    </div>
                );
            case 11:
                return (
                    <div className="step-content">
                        <div className="analysis-header">
                            <h2 className="analysis-title">AI Tissue Analysis</h2>
                            <p className="analysis-subtitle">Automated extraction from Imaging</p>
                        </div>

                        <div className="summary-cards-row">
                            <div className="summary-card-mini">
                                <FileText size={32} className="card-icon-blue" />
                                <span className="card-label-small">Tissue Density</span>
                                <span className="card-value-large">{formData.tissueDensity || 'High'}</span>
                                <span className={`status-badge ${formData.tissueDensity?.toLowerCase() === 'normal' || !formData.tissueDensity ? 'green' : 'orange'}`}>
                                    {formData.tissueDensity?.toLowerCase() === 'normal' || !formData.tissueDensity ? 'Normal' : 'Elevated'}
                                </span>
                            </div>
                            <div className="summary-card-mini">
                                <Plus size={32} className="card-icon-blue" />
                                <span className="card-label-small">Calcification</span>
                                <span className="card-value-large">{formData.calcification || 'Minimal'}</span>
                                <span className={`status-badge ${formData.calcification?.toLowerCase() === 'minimal' || !formData.calcification ? 'blue' : 'orange'}`}>
                                    {formData.calcification?.toLowerCase() === 'minimal' || !formData.calcification ? 'Optimal' : 'Caution'}
                                </span>
                            </div>
                        </div>

                        <div className="composition-card">
                            <h3 className="composition-card-title">Tissue Composition</h3>
                            <div className="progress-group">
                                <div className="progress-info">
                                    <span className="progress-label">Healthy Tissue</span>
                                    <span className="progress-value">{formData.healthyTissuePct || 85}%</span>
                                </div>
                                <div className="progress-bar-container">
                                    <div className="progress-bar-fill green" style={{ width: `${formData.healthyTissuePct || 85}%` }}></div>
                                </div>
                            </div>
                            <div className="progress-group">
                                <div className="progress-info">
                                    <span className="progress-label">Fibrous Tissue</span>
                                    <span className="progress-value">{formData.fibrousTissuePct || 10}%</span>
                                </div>
                                <div className="progress-bar-container">
                                    <div className="progress-bar-fill blue" style={{ width: `${formData.fibrousTissuePct || 10}%` }}></div>
                                </div>
                            </div>
                            <div className="progress-group">
                                <div className="progress-info">
                                    <span className="progress-label">Inflamed Tissue</span>
                                    <span className="progress-value">{formData.inflamedTissuePct || 5}%</span>
                                </div>
                                <div className="progress-bar-container">
                                    <div className="progress-bar-fill orange" style={{ width: `${formData.inflamedTissuePct || 5}%` }}></div>
                                </div>
                            </div>
                        </div>
                    </div>
                );
            case 12:
                return (
                    <div className="step-content">
                        <div className="analysis-header">
                            <h2 className="analysis-title">Micro-Structure / Cell Analysis</h2>
                        </div>

                        <div className="summary-cards-row">
                            <div className="summary-card-mini">
                                <Plus size={32} className="card-icon-blue" />
                                <span className="card-label-small" style={{ color: '#1E293B', fontWeight: 'bold', fontSize: '16px' }}>Cellularity</span>
                                <span className="card-value-large text-blue">{formData.cellularity || 'Normal'}</span>
                                <span className="text-muted-small">Density</span>
                            </div>
                            <div className="summary-card-mini" style={{ borderColor: '#F1F5F9' }}>
                                <Check size={32} style={{ color: '#9333EA', marginBottom: '12px' }} />
                                <span className="card-label-small" style={{ color: '#1E293B', fontWeight: 'bold', fontSize: '16px' }}>Vascularity</span>
                                <span className="card-value-large text-purple">{formData.vascularityPerfusion || 'Good'}</span>
                                <span className="text-muted-small">Perfusion</span>
                            </div>
                        </div>

                        <div className="composition-card">
                            <h3 className="composition-card-title">Cell Type Distribution</h3>
                            <div className="progress-group">
                                <div className="progress-info">
                                    <span className="progress-label">Type A Cells</span>
                                    <span className="progress-value">{formData.typeACellsPct || 15}%</span>
                                </div>
                                <div className="progress-bar-container">
                                    <div className="progress-bar-fill dark" style={{ width: `${formData.typeACellsPct || 15}%` }}></div>
                                </div>
                            </div>
                            <div className="progress-group">
                                <div className="progress-info">
                                    <span className="progress-label">Type B Cells</span>
                                    <span className="progress-value">{formData.typeBCellsPct || 60}%</span>
                                </div>
                                <div className="progress-bar-container">
                                    <div className="progress-bar-fill blue" style={{ width: `${formData.typeBCellsPct || 60}%` }}></div>
                                </div>
                            </div>
                            <div className="progress-group">
                                <div className="progress-info">
                                    <span className="progress-label">Type C Cells</span>
                                    <span className="progress-value">{formData.typeCCellsPct || 25}%</span>
                                </div>
                                <div className="progress-bar-container">
                                    <div className="progress-bar-fill yellow" style={{ width: `${formData.typeCCellsPct || 25}%` }}></div>
                                </div>
                            </div>
                        </div>
                    </div>
                );
            case 13:
                return null;
            case 14:
                return (
                    <div className="step-content">
                        <div className="success-banner-card">
                            <div className="success-icon-container">
                                <CheckCircle size={32} />
                            </div>
                            <div className="success-content">
                                <h3 className="success-title">Imaging Analysis Complete</h3>
                                <p className="success-description">Medical imaging data successfully processed.</p>
                            </div>
                        </div>

                        <div className="parameters-grid-card">
                            <h3 className="parameters-grid-title">Extracted Parameters</h3>
                            <div className="parameters-grid-container">
                                <div className="parameter-item-card">
                                    <span className="parameter-label">Tissue Density</span>
                                    <span className="parameter-value">{formData.tissueDensity || 'Normal'}</span>
                                </div>
                                <div className="parameter-item-card">
                                    <span className="parameter-label">Calcification</span>
                                    <span className="parameter-value">{formData.calcification || 'Minimal'}</span>
                                </div>
                                <div className="parameter-item-card">
                                    <span className="parameter-label">Vascularity</span>
                                    <span className="parameter-value">{formData.vascularityPerfusion || 'Good'}</span>
                                </div>
                                <div className="parameter-item-card">
                                    <span className="parameter-label">Inflammation</span>
                                    <span className="parameter-value">{formData.inflamedTissuePct > 10 ? 'Elevated' : 'None'}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                );
            case 15:
                return (
                    <div className="step-content">
                        <div className="progress-card-blue">
                            <span className="progress-step-text">Step 1 of 6</span>
                            <span className="progress-subtext">Select treatment protocol.</span>
                        </div>

                        <div className="treatment-form-card">
                            <div className="form-field-group">
                                <label className="field-label" style={{ fontWeight: 'bold' }}>Primary Medication / Therapy</label>
                                <div className="dropdown-container">
                                    <div className="dropdown-trigger" onClick={() => setShowMedicationDropdown(!showMedicationDropdown)}>
                                        <span>{formData.primaryMedication || 'Select Medication'}</span>
                                        <ChevronDown size={20} color="#0F172A" />
                                    </div>
                                    {showMedicationDropdown && (
                                        <div className="dropdown-menu">
                                            {['ACE Inhibitors', 'Beta Blockers', 'Statins', 'Anticoagulants'].map(option => (
                                                <div
                                                    key={option}
                                                    className="dropdown-option"
                                                    onClick={() => {
                                                        updateField('primaryMedication', option);
                                                        setShowMedicationDropdown(false);
                                                    }}
                                                >
                                                    {option}
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="form-field-group">
                                <label className="field-label" style={{ fontWeight: 'bold' }}>Treatment Type</label>
                                <div className="dropdown-container">
                                    <div className="dropdown-trigger" onClick={() => setShowTypeDropdown(!showTypeDropdown)}>
                                        <span>{formData.treatmentType || 'Select Treatment Type'}</span>
                                        <ChevronDown size={20} color="#0F172A" />
                                    </div>
                                    {showTypeDropdown && (
                                        <div className="dropdown-menu">
                                            {['Preventative', 'Curative', 'Palliative', 'Supportive'].map(option => (
                                                <div
                                                    key={option}
                                                    className="dropdown-option"
                                                    onClick={() => {
                                                        updateField('treatmentType', option);
                                                        setShowTypeDropdown(false);
                                                    }}
                                                >
                                                    {option}
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                );
            case 16:
                return (
                    <div className="step-content">
                        <div className="progress-card-blue">
                            <span className="progress-step-text">Step 2 of 6</span>
                            <span className="progress-subtext">Specify dosage and duration.</span>
                        </div>

                        <div className="treatment-form-card">
                            <div className="form-field-group">
                                <label className="field-label" style={{ fontWeight: 'bold' }}>Dosage (mg)</label>
                                <input
                                    type="number"
                                    className="step-input"
                                    placeholder="10"
                                    value={formData.dosage || ''}
                                    onChange={(e) => updateField('dosage', e.target.value)}
                                />
                            </div>

                            <div className="form-field-group">
                                <label className="field-label" style={{ fontWeight: 'bold' }}>Duration (weeks)</label>
                                <input
                                    type="number"
                                    className="step-input"
                                    placeholder="12"
                                    value={formData.duration || ''}
                                    onChange={(e) => updateField('duration', e.target.value)}
                                />
                            </div>

                            <div className="note-card-amber">
                                <p className="note-text-amber">
                                    Note: Based on renal function analysis, recommended max dosage should be adjusted to avoid toxicity.
                                </p>
                            </div>
                        </div>
                    </div>
                );
            case 17:
                return (
                    <div className="step-content">
                        <div className="progress-card-blue">
                            <span className="progress-step-text">Step 3 of 6</span>
                            <span className="progress-subtext">Select intervention type.</span>
                        </div>

                        <div
                            className={`intervention-option-card ${formData.interventionType === 'Non-Invasive' ? 'selected' : ''}`}
                            onClick={() => updateField('interventionType', 'Non-Invasive')}
                        >
                            <h3 className="intervention-title">Non-Invasive</h3>
                            <p className="intervention-description">Lifestyle changes and medication only.</p>
                        </div>

                        <div
                            className={`intervention-option-card ${formData.interventionType === 'Surgical' ? 'selected' : ''}`}
                            style={{ marginTop: '16px' }}
                            onClick={() => updateField('interventionType', 'Surgical')}
                        >
                            <h3 className="intervention-title">Surgical Intervention</h3>
                            <p className="intervention-description">Requires operative procedure.</p>
                        </div>
                    </div>
                );
            case 18:
                return (
                    <div className="step-content">
                        <div className="progress-card-blue">
                            <span className="progress-step-text">Step 4 of 6</span>
                            <span className="progress-subtext">Select monitoring schedule.</span>
                        </div>

                        <div
                            className={`intervention-option-card ${formData.monitoringLevel === 'Intensive' ? 'selected' : ''}`}
                            onClick={() => updateField('monitoringLevel', 'Intensive')}
                        >
                            <h3 className="intervention-title">Intensive Monitoring</h3>
                            <p className="intervention-description">Daily check-ins and weekly labs.</p>
                        </div>

                        <div
                            className={`intervention-option-card ${formData.monitoringLevel === 'Standard' ? 'selected' : ''}`}
                            style={{ marginTop: '16px' }}
                            onClick={() => updateField('monitoringLevel', 'Standard')}
                        >
                            <h3 className="intervention-title">Standard Monitoring</h3>
                            <p className="intervention-description">Monthly check-ins and quarterly labs.</p>
                        </div>
                    </div>
                );
            case 19:
                return (
                    <div className="step-content">
                        <div className="progress-card-blue">
                            <span className="progress-step-text">Step 5 of 6</span>
                            <span className="progress-subtext">Is adjuvant therapy required?</span>
                        </div>

                        <div
                            className={`intervention-option-card ${formData.adjuvantTherapyRequired === true ? 'selected' : ''}`}
                            onClick={() => updateField('adjuvantTherapyRequired', true)}
                        >
                            <h3 className="intervention-title">Yes, Therapy Required</h3>
                            <p className="intervention-description">Physical therapy or dietary counseling needed.</p>
                        </div>

                        <div
                            className={`intervention-option-card ${formData.adjuvantTherapyRequired === false ? 'selected' : ''}`}
                            style={{ marginTop: '16px' }}
                            onClick={() => updateField('adjuvantTherapyRequired', false)}
                        >
                            <h3 className="intervention-title">No Additional Therapy</h3>
                            <p className="intervention-description">Standard protocol is sufficient.</p>
                        </div>
                    </div>
                );
            case 20:
                return (
                    <div className="step-content">
                        <div className="progress-card-blue">
                            <span className="progress-step-text">Step 6 of 6</span>
                            <span className="progress-subtext">Final review before AI analysis.</span>
                        </div>

                        <h2 className="ready-title">Ready for Prediction</h2>
                        <p className="ready-subtitle">AI will analyze all parameters and files</p>

                        <div className="summary-details-card">
                            <div className="summary-header">Summary of Details</div>

                            <div className="summary-row">
                                <span className="summary-label">PATIENT</span>
                                <span className="summary-value">
                                    {formData.patientName || 'Not specified'} (ID: {formData.patientId || 'New Assessment'})
                                </span>
                            </div>

                            <div className="summary-row">
                                <span className="summary-label">VITALS & DEMOGRAPHICS</span>
                                <span className="summary-value">
                                    {formData.bpCategory || 'Normal'}, {formData.gender || 'Male'}, Age: {formData.age || '45'}, {formData.bloodGroup || 'O+'}
                                </span>
                            </div>

                            <div className="summary-row">
                                <span className="summary-label">PRIMARY SYSTEM</span>
                                <span className="summary-value">{formData.primarySystem || 'Cardiovascular'}</span>
                            </div>

                            <div className="summary-row">
                                <span className="summary-label">UPLOADED FILES</span>
                                <span className="summary-value file">
                                    {formData.files && formData.files.length > 0
                                        ? formData.files.map(f => f.name).join(', ')
                                        : (formData.imagingFile || 'patient_mri_scans.dicom')}
                                </span>
                            </div>

                            <div className="summary-row">
                                <span className="summary-label">TREATMENT PLAN</span>
                                <span className="summary-value">
                                    {formData.primaryMedication || 'ACE Inhibitors'} 
                                    {formData.dosage ? ` (${formData.dosage}mg)` : ''} 
                                    {formData.duration ? ` for ${formData.duration} weeks` : ''}
                                    <br />
                                    {formData.treatmentType || 'Preventative'}, {formData.interventionType || 'Non-Invasive'}, {formData.monitoringLevel || 'Standard'} Monitoring
                                    {formData.adjuvantTherapyRequired ? ', Adjuvant Required' : ''}
                                </span>
                            </div>
                        </div>

                        <button className="prediction-btn" onClick={handleRunPrediction}>
                            <Brain size={24} />
                            Run AI Prediction
                        </button>

                        <button className="back-to-edit-btn" onClick={() => setStep(7)}>
                            Back to Edit
                        </button>
                    </div>
                );
            default:
                return null;
        }
    };

    // Hide standard footer for Step 20
    const showFooter = step !== 20;

    return (
        <div className="new-case-root">
            {loading && (
                <div className="loading-overlay">
                    <div className="loader-spinner"></div>
                    <p className="loading-message">{statusMessage}</p>
                    <p className="loading-submessage">This may take a few moments...</p>
                </div>
            )}
            {/* Header Toolbar */}
            <header className="step-header">
                <div className="toolbar-left" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <button className="back-btn" onClick={handleBack} style={{ background: 'transparent', border: 'none', color: 'white', padding: 0, cursor: 'pointer' }}>
                        <ChevronLeft size={24} />
                    </button>
                    <h1 className="toolbar-title" style={{ fontSize: '18px', margin: 0 }}>
                        {step === 20 ? 'Case Review' : (step >= 15 ? 'Treatment Planning' : 'Analysis Overview')}
                    </h1>
                </div>
            </header>

            {/* Step Content */}
            <main className="step-main">
                {renderStep()}
            </main>

            {/* Bottom buttons Area */}
            {showFooter && (
                <footer className="step-footer">
                    <button
                        className={`footer-btn secondary ${step === 7 ? 'edit-btn' : ''}`}
                        onClick={step === 7 ? () => setStep(1) : handleBack}
                    >
                        {step === 7 ? 'Edit Assessment' : (step === 12 ? 'Back to Overview' : 'Back')}
                    </button>
                    <button className="footer-btn primary" onClick={handleNext} style={step === 7 ? { flex: 2 } : {}}>
                        {step === 7 ? 'Save & Continue to Imaging' : (step === 8 || step === 9 ? 'Upload & Analyze' : (step === 10 ? 'Extract Tissue Data' : (step === 11 ? 'View Micro-Structure Analysis' : (step === 12 ? 'Confirm Analysis' : (step === 14 ? 'Proceed to Treatment Planning' : (step === 15 ? 'Next: Dosage & Duration' : (step === 16 ? 'Next: Intervention Type' : (step === 17 ? 'Next: Monitoring Schedule' : (step === 18 ? 'Next: Adjuvant Therapy' : (step === 19 ? 'Review Case' : 'Next'))))))))))}
                    </button>
                </footer>
            )}
        </div>
    );
};

export default NewCase;
