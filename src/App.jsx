
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

import Home from "./pages/Home";
import Services from "./pages/Services";
import ServiceDetails from "./pages/ServiceDetails";
import About from "./pages/About";
import Vets from "./pages/Vets";
import Contact from "./pages/Contact";
import BookAppointment from "./pages/BookAppointment";
import Blogs from "./pages/Blogs";
import BlogDetails from "./pages/BlogDetails";

// Admin pages
import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminLayout from "./components/admin/AdminLayout";
import AdminProtectedRoute from "./components/admin/AdminProtectedRoute";
import AdminAppointments from "./pages/admin/AdminAppointments";
import AdminServices from "./pages/admin/AdminServices";
import AdminVeterinarians from "./pages/admin/AdminVeterinarians";
import AdminBlogs from "./pages/admin/AdminBlogs";
import AdminSettings from "./pages/admin/AdminSettings";



function PublicLayout({ children }) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public website */}
        <Route
          path="/"
          element={<PublicLayout><Home /></PublicLayout>}
        />

        <Route
          path="/services"
          element={<PublicLayout><Services /></PublicLayout>}
        />

        <Route
          path="/services/:slug"
          element={<PublicLayout><ServiceDetails /></PublicLayout>}
        />

        <Route
          path="/about"
          element={<PublicLayout><About /></PublicLayout>}
        />

        <Route
          path="/contact"
          element={<PublicLayout><Contact /></PublicLayout>}
        />

        <Route
          path="/vets"
          element={<PublicLayout><Vets /></PublicLayout>}
        />
        <Route path="/blogs" element={<PublicLayout><Blogs /></PublicLayout>} />
        <Route path="/blogs/:id" element={<PublicLayout><BlogDetails /></PublicLayout>} />

        <Route
          path="/book-appointment"
          element={<PublicLayout><BookAppointment /></PublicLayout>}
        />

        {/* Admin authentication */}
        <Route path="/admin/login" element={<AdminLogin />} />

        <Route element={<AdminProtectedRoute />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="appointments" element={<AdminAppointments />} />
            <Route path="services" element={<AdminServices />} />
            <Route path="veterinarians" element={<AdminVeterinarians />} />
            <Route path="blogs" element={<AdminBlogs />} />
            <Route path="settings" element={<AdminSettings />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
