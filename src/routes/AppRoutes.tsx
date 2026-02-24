import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "../pages/Dashboard";
import Alerts from "../pages/Alerts";
import RawData from "../pages/RawData";
import Layout from "../components/layout/Layout";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/alerts" element={<Alerts />} />
          <Route path="/raw-data" element={<RawData />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}