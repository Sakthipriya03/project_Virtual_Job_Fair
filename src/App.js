import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import UserDashboard from "./pages/UserDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import CompanyList from "./pages/CompanyList";
import AppliedJobs from "./pages/AppliedJobs";
import Interview from "./pages/Interview";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<UserDashboard />} />
      <Route path="/admin-dashboard" element={<AdminDashboard />} />
      <Route path="/companies" element={<CompanyList />} />
      <Route path="/applied-jobs" element={<AppliedJobs />} />
      <Route path="/interview" element={<Interview />} />
    </Routes>
  );
}

export default App;
