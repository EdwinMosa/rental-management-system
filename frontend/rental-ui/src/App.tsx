import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Properties from "./pages/Properties";
import Reports from "./pages/Reports";
import NotFoundPage from "./pages/NotFountPage";


const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/properties" element={<Properties />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/*" element={<NotFoundPage  />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
};

export default App;