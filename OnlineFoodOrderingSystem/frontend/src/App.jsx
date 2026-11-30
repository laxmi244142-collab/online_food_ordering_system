import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

// customer pages
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import RestaurantDetail from "./pages/RestaurantDetail";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import MyOrders from "./pages/MyOrders";

// admin & portal pages
import AdminCategories from "./pages/AdminCategories";
import AdminFoods from "./pages/AdminFoods";
import AdminOrders from "./pages/AdminOrders";
import AdminUsers from "./pages/AdminUsers";
import AdminDashboard from "./pages/AdminDashboard";
import AdminRiders from "./pages/AdminRiders";
import RiderPortal from "./pages/RiderPortal";
import RiderSettings from "./pages/RiderSettings";
import RiderFlowPage from "./pages/RiderFlowPage";
import HotelPortal from "./pages/HotelPortal";
import KitchenDashboardPage from "./pages/KitchenDashboardPage";
import AdminPanelPage from "./pages/AdminPanelPage";
import FoodieCustomerApp from "./pages/FoodieCustomerApp";

function AppShell() {
  const location = useLocation();
  // Hide the old Navbar & Footer on the customer-facing app routes
  const hideShell = location.pathname === "/" || location.pathname.startsWith("/foodie");

  return (
    <div>
      {!hideShell && <Navbar />}

      <Routes>
        {/* Full-width Foodie Corner Desktop Customer Web App */}
        <Route path="/" element={<FoodieCustomerApp />} />
        <Route path="/foodie/*" element={<FoodieCustomerApp />} />
        <Route path="/menu" element={<Menu />} />

        {/* All other pages use container */}
        <Route
          path="/*"
          element={
            <div className="container">
              <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/restaurant/:id" element={<RestaurantDetail />} />

                {/* Customer pages */}
                <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
                <Route path="/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
                <Route path="/orders" element={<ProtectedRoute><MyOrders /></ProtectedRoute>} />

                {/* Rider Portal & Settings */}
                <Route path="/rider/orders" element={<ProtectedRoute><RiderPortal /></ProtectedRoute>} />
                <Route path="/rider/settings" element={<ProtectedRoute><RiderSettings /></ProtectedRoute>} />
                <Route path="/rider/flow" element={<ProtectedRoute><RiderFlowPage /></ProtectedRoute>} />
                <Route path="/hotel/portal" element={<ProtectedRoute><HotelPortal /></ProtectedRoute>} />
                <Route path="/hotel/dashboard" element={<ProtectedRoute><HotelPortal /></ProtectedRoute>} />
                <Route path="/hotel/kitchen" element={<ProtectedRoute><KitchenDashboardPage /></ProtectedRoute>} />

                {/* Main Admin Dashboard & Operations */}
                <Route path="/admin" element={<ProtectedRoute adminOnly={true}><AdminPanelPage /></ProtectedRoute>} />
                <Route path="/admin/dashboard" element={<ProtectedRoute adminOnly={true}><AdminPanelPage /></ProtectedRoute>} />
                <Route path="/admin/users" element={<ProtectedRoute adminOnly={true}><AdminUsers /></ProtectedRoute>} />
                <Route path="/admin/riders" element={<ProtectedRoute adminOnly={true}><AdminRiders /></ProtectedRoute>} />

                {/* Hotel & Admin Management */}
                <Route path="/admin/categories" element={<ProtectedRoute adminOnly={true}><AdminCategories /></ProtectedRoute>} />
                <Route path="/admin/foods" element={<ProtectedRoute adminOnly={true}><AdminFoods /></ProtectedRoute>} />
                <Route path="/admin/orders" element={<ProtectedRoute adminOnly={true}><AdminOrders /></ProtectedRoute>} />

                {/* 404 */}
                <Route path="*" element={<h2>404 - Page Not Found</h2>} />
              </Routes>
            </div>
          }
        />
      </Routes>

      {!hideShell && <Footer />}
    </div>
  );
}

function App() {
  return <AppShell />;
}

export default App;
