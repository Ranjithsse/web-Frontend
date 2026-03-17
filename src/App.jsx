import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import Home from './pages/Home';
import NewCase from './pages/NewCase';
import Prediction from './pages/Prediction';
import FinalReport from './pages/FinalReport';
import Profile from './pages/Profile';
import PatientOutcome from './pages/PatientOutcome';
import Search from './pages/Search';
import Cases from './pages/Cases';
import Reports from './pages/Reports';
import Statistics from './pages/Statistics';
import Recommendations from './pages/Recommendations';
import DownloadReport from './pages/DownloadReport';
import DownloadComplete from './pages/DownloadComplete';
import ExportShare from './pages/ExportShare';
import ProfileSettings from './pages/ProfileSettings';
import DeleteAccount from './pages/DeleteAccount';
import Notifications from './pages/Notifications';
import Achievements from './pages/Achievements';
import Legal from './pages/Legal';
import Support from './pages/Support';
import OneYearPrediction from './pages/OneYearPrediction';
import ThreeYearPrediction from './pages/ThreeYearPrediction';
import FiveYearPrediction from './pages/FiveYearPrediction';
import RiskScore from './pages/RiskScore';
import RiskFactors from './pages/RiskFactors';
import ModelConfidenceDetails from './pages/ModelConfidenceDetails';
import PredictionAccuracy from './pages/PredictionAccuracy';
import ClinicalRecommendations from './pages/ClinicalRecommendations';
import ProviderNotes from './pages/ProviderNotes';


function App() {
    return (
        <Router>
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<SignUp />} />
                <Route path="/home" element={<Home />} />
                <Route path="/new-case" element={<NewCase />} />
                <Route path="/prediction" element={<Prediction />} />
                <Route path="/one-year-prediction" element={<OneYearPrediction />} />
                <Route path="/three-year-prediction" element={<ThreeYearPrediction />} />
                <Route path="/five-year-prediction" element={<FiveYearPrediction />} />
                <Route path="/risk-score" element={<RiskScore />} />
                <Route path="/risk-factors" element={<RiskFactors />} />
                <Route path="/model-confidence" element={<ModelConfidenceDetails />} />
                <Route path="/prediction-accuracy" element={<PredictionAccuracy />} />
                <Route path="/clinical-recommendations" element={<ClinicalRecommendations />} />
                <Route path="/provider-notes" element={<ProviderNotes />} />
                <Route path="/report/:id" element={<FinalReport />} />
                <Route path="/patient-outcome" element={<PatientOutcome />} />
                <Route path="/search" element={<Search />} />
                <Route path="/cases" element={<Cases />} />
                <Route path="/reports" element={<Reports />} />
                <Route path="/recommendations" element={<Recommendations />} />
                <Route path="/statistics" element={<Statistics />} />
                <Route path="/download-report" element={<DownloadReport />} />
                <Route path="/download-complete" element={<DownloadComplete />} />
                <Route path="/export-share" element={<ExportShare />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/profile-settings" element={<ProfileSettings />} />
                <Route path="/delete-account" element={<DeleteAccount />} />
                <Route path="/notifications" element={<Notifications />} />
                <Route path="/achievements" element={<Achievements />} />
                <Route path="/legal" element={<Legal />} />
                <Route path="/support" element={<Support />} />
                <Route path="/" element={<Navigate to="/login" replace />} />
            </Routes>
        </Router>
    );
}

export default App;
