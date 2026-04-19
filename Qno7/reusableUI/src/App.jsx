import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./pages/Dashboard";
import "./index.css";

export default function App() {
  return (
    <div className="layout">
      <Sidebar />

      <div className="main">
        <Header />
        <Dashboard />
      </div>
    </div>
  );
}