
import {
    BrowserRouter,
    Routes,
    Route,
    Navigate,
} from 'react-router-dom'

// Layout
import AppLayout from './components/layout/AppLayout'

// Pages
import LandingPage from './pages/LandingPage'
import DashboardPage from './pages/DashboardPage'
import LostItemsPage from './pages/LostItemsPage'
import FoundItemsPage from './pages/FoundItemsPage'
import ReportItemPage from './pages/ReportItemPage'
import PotentialMatchesPage from './pages/PotentialMatchesPage'
import InvestigationPage from './pages/InvestigationPage'
import CampusMapPage from './pages/CampusMapPage'
import RecoveryTrackingPage from './pages/RecoveryTrackingPage'
import NotificationsPage from './pages/NotificationsPage'
import SettingsPage from './pages/SettingsPage'

function App() {
    return (
        <BrowserRouter>
            <Routes>

                {/* Public Landing Page */}
                <Route
                    path="/"
                    element={<LandingPage />}
                />

                {/* Main Application */}
                <Route
                    path="/app"
                    element={<AppLayout />}
                >
                    {/* Dashboard */}
                    <Route
                        index
                        element={<Navigate to="dashboard" replace />}
                    />

                    <Route
                        path="dashboard"
                        element={<DashboardPage />}
                    />

                    {/* Item Discovery */}
                    <Route
                        path="lost-items"
                        element={<LostItemsPage />}
                    />

                    <Route
                        path="found-items"
                        element={<FoundItemsPage />}
                    />

                    <Route
                        path="report"
                        element={<ReportItemPage />}
                    />

                    {/* AI Intelligence */}
                    <Route
                        path="matches"
                        element={<PotentialMatchesPage />}
                    />

                    <Route
                        path="investigation"
                        element={<InvestigationPage />}
                    />

                    {/* Location and Recovery */}
                    <Route
                        path="map"
                        element={<CampusMapPage />}
                    />

                    <Route
                        path="recovery"
                        element={<RecoveryTrackingPage />}
                    />

                    {/* General */}
                    <Route
                        path="notifications"
                        element={<NotificationsPage />}
                    />

                    <Route
                        path="settings"
                        element={<SettingsPage />}
                    />
                </Route>

                {/* Redirect invalid routes */}
                <Route
                    path="*"
                    element={<Navigate to="/" replace />}
                />

            </Routes>
        </BrowserRouter>
    )
}

export default App
