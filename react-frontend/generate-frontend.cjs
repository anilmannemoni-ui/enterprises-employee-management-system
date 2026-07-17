const fs = require('fs');
const path = require('path');

const dirs = [
  'src/layouts',
  'src/pages/admin',
  'src/pages/employee',
  'src/pages/hr',
  'src/components/common',
  'src/components/charts'
];

const files = [
  'src/layouts/AdminLayout.jsx',
  'src/layouts/HRLayout.jsx',
  'src/layouts/EmployeeLayout.jsx',
  
  'src/pages/LoginPage.jsx',
  'src/pages/NotFoundPage.jsx',
  'src/pages/UnauthorizedPage.jsx',

  'src/pages/admin/AdminDashboard.jsx',
  'src/pages/admin/EmployeeManagement.jsx',
  'src/pages/admin/DepartmentManagement.jsx',
  'src/pages/admin/RoleManagement.jsx',
  'src/pages/admin/SalaryManagement.jsx',
  'src/pages/admin/LeaveApproval.jsx',
  'src/pages/admin/AttendanceAdmin.jsx',
  'src/pages/admin/Reports.jsx',
  'src/pages/admin/Analytics.jsx',

  'src/pages/employee/EmployeeDashboard.jsx',
  'src/pages/employee/UpdateProfile.jsx',
  'src/pages/employee/MyAttendance.jsx',
  'src/pages/employee/ApplyLeave.jsx',
  'src/pages/employee/SalarySlips.jsx',
  'src/pages/employee/HolidayCalendar.jsx',
  'src/pages/employee/MyNotifications.jsx',

  'src/pages/hr/Recruitment.jsx',
  'src/pages/hr/Onboarding.jsx',
  'src/pages/hr/EmployeeRecords.jsx',
  'src/pages/hr/PerformanceReviews.jsx',
  'src/pages/hr/Payroll.jsx',
  'src/pages/hr/Promotions.jsx'
];

dirs.forEach(dir => {
  if (!fs.existsSync(dir)){
    fs.mkdirSync(dir, { recursive: true });
  }
});

files.forEach(file => {
  if (!fs.existsSync(file)){
    const componentName = path.basename(file, '.jsx');
    const content = `import React from 'react';
import { Box, Typography } from '@mui/material';

const ${componentName} = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4">${componentName}</Typography>
    </Box>
  );
};

export default ${componentName};
`;
    fs.writeFileSync(file, content);
  }
});

console.log("Scaffolding completed successfully.");
