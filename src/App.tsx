import { BrowserRouter, Route, Routes } from "react-router"
import Login from "./components/login/Login"
import Dashboard from "./components/dashboard/Dashboard"
import TestComponents from "./TEST_COMPONENTS/TestComponents"
function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/dashboard/:id" element={<Dashboard />} />
        {/* <Route path="/components" element={<TestComponents />} /> */}

        {/* routes exist in smartworld v1 */}
        <Route path="/settings" element={<div>Settings</div>} />
        <Route path="/dashboard/custom/:dashboardId" element={<div>Custom Dashboard</div>} />
        <Route path="/weather/" element={<div>Weather Dashboard</div>} />
        <Route path="/ambience/" element={<div>Ambience Dashboard</div>} />
        <Route path="/redirect/" element={<div>Redirect Dashboard</div>} />
        <Route path="/embed/" element={<div>Embed Dashboard</div>} />
        <Route path="/last_user_access/" element={<div>Last User Access Dashboard</div>} />
        <Route path="/module/" element={<div>Module Dashboard</div>} />
        <Route path="/users" element={<div>Users</div>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
