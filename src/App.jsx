import { Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import Register from "./components/Register";
import Dashboard from "./Admin/Dashboard";
import Reception from "./Admin/Reception";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Layout Route */}
      <Route path="/dashboard" element={<Dashboard />}>
        
        {/* Default page when /dashboard open */}
        <Route index element={<h2>Welcome to Dashboard</h2>} />

        {/* Child Route */}
        <Route path="reception" element={<Reception />} />

      </Route>
    </Routes>
  );
}

export default App;
