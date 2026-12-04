import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Dashboard from "./Pages/Dashboard";
import Transaction from "./Pages/Transaction";
import Report from "./Pages/Report";
import Navbar from "./Components/Navbar";
import NotFound from "./Pages/NotFound";
import AddTransaction from "./Pages/AddTransaction";
import "./App.css";

// A separate component so we can use useLocation (needs to be inside BrowserRouter)
function AppRoutes() {
  const location = useLocation();
  return (
    // changing key on route change re-triggers the fade animation
    <div className="page-transition" key={location.pathname}>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/transaction" element={<Transaction />} />
        <Route path="/reports" element={<Report />} />
        <Route path="/add-transaction" element={<AddTransaction />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Navbar />
        <AppRoutes />
      </div>
    </BrowserRouter>
  );
}

export default App;

// React is a component-based modular structure.
// A component is a smaller, reusable piece of code in your application.
