import { Routes, Route, Navigate } from 'react-router-dom';

import ProtectedRoute from './ProtectedRoute';
import RoleRoute from './RoleRoute';

// Layouts
import AdminLayout from '../layouts/AdminLayout';
import HRLayout from '../layouts/HRLayout';
import EmployeeLayout from '../layouts/EmployeeLayout';

// Public Pages
import LoginPage from '../pages/LoginPage';
import NotFoundPage from '../pages/NotFoundPage';
import UnauthorizedPage from '../pages/UnauthorizedPage';

// Admin Pages
import AdminDashboard from '../pages/admin/AdminDashboard';
import EmployeeManagement from '../pages/admin/EmployeeManagement';
import DepartmentManagement from '../pages/admin/DepartmentManagement';
import RoleManagement from '../pages/admin/RoleManagement';
import SalaryManagement from '../pages/admin/SalaryManagement';
import LeaveApproval from '../pages/admin/LeaveApproval';
import AttendanceAdmin from '../pages/admin/AttendanceAdmin';
import Reports from '../pages/admin/Reports';
import Analytics from '../pages/admin/Analytics';

// HR Pages
import Recruitment from '../pages/hr/Recruitment';
import Onboarding from '../pages/hr/Onboarding';
import EmployeeRecords from '../pages/hr/EmployeeRecords';
import PerformanceReviews from '../pages/hr/PerformanceReviews';
import Payroll from '../pages/hr/Payroll';
import Promotions from '../pages/hr/Promotions';

// Employee Pages
import EmployeeDashboard from '../pages/employee/EmployeeDashboard';
import UpdateProfile from '../pages/employee/UpdateProfile';
import MyAttendance from '../pages/employee/MyAttendance';
import ApplyLeave from '../pages/employee/ApplyLeave';
import SalarySlips from '../pages/employee/SalarySlips';
import HolidayCalendar from '../pages/employee/HolidayCalendar';
import MyNotifications from '../pages/employee/MyNotifications';

const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/unauthorized" element={<UnauthorizedPage />} />

      {/* Admin Routes */}
      <Route element={<ProtectedRoute />}>
        <Route element={<RoleRoute requiredRole="ADMIN" />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="employees" element={<EmployeeManagement />} />
            <Route path="departments" element={<DepartmentManagement />} />
            <Route path="roles" element={<RoleManagement />} />
            <Route path="salary" element={<SalaryManagement />} />
            <Route path="leave" element={<LeaveApproval />} />
            <Route path="attendance" element={<AttendanceAdmin />} />
            <Route path="reports" element={<Reports />} />
            <Route path="analytics" element={<Analytics />} />
          </Route>
        </Route>
      </Route>

      {/* HR Routes */}
      <Route element={<ProtectedRoute />}>
        <Route element={<RoleRoute requiredRole="HR" />}>
          <Route path="/hr" element={<HRLayout />}>
            <Route index element={<Navigate to="/hr/records" replace />} />
            <Route path="recruitment" element={<Recruitment />} />
            <Route path="onboarding" element={<Onboarding />} />
            <Route path="records" element={<EmployeeRecords />} />
            <Route path="performance" element={<PerformanceReviews />} />
            <Route path="payroll" element={<Payroll />} />
            <Route path="promotions" element={<Promotions />} />
          </Route>
        </Route>
      </Route>

      {/* Employee Routes */}
      <Route element={<ProtectedRoute />}>
        <Route element={<RoleRoute requiredRole="EMPLOYEE" />}>
          <Route path="/employee" element={<EmployeeLayout />}>
            <Route index element={<EmployeeDashboard />} />
            <Route path="profile" element={<UpdateProfile />} />
            <Route path="attendance" element={<MyAttendance />} />
            <Route path="leave" element={<ApplyLeave />} />
            <Route path="salary" element={<SalarySlips />} />
            <Route path="holidays" element={<HolidayCalendar />} />
            <Route path="notifications" element={<MyNotifications />} />
          </Route>
        </Route>
      </Route>

      {/* Fallback */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};

export default AppRouter;
