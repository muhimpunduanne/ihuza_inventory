import Sidebar from "./components/Sidebar.jsx";
import Header from "./components/Header.jsx";
import DashboardContent from "./components/DashboardContent.jsx";


export default function App() {
    return (
        <div className="bg-gray-50">
            <Sidebar />
            <Header />
            <DashboardContent />
        </div>
    )
}
