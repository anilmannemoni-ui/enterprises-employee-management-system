# 📋 Complete Leave Approval Workflow Guide

## System Overview

This document explains the complete leave approval workflow in the EEMS (Employee Enterprise Management System) and how to test each component.

**System Status:**
- ✅ Backend: Running on `http://localhost:8081`
- ✅ Frontend: Running on `http://localhost:5173`
- ✅ Database: H2 in-memory with file persistence at `./data/eemsdb`

---

## 🔄 Complete Workflow Diagram

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                    LEAVE APPROVAL WORKFLOW                                  │
└─────────────────────────────────────────────────────────────────────────────┘

STEP 1: Employee Applies for Leave
┌──────────────────────────────┐
│ Employee Login               │
│ (john/jane)                  │
└────────────┬─────────────────┘
             │
             ▼
┌──────────────────────────────┐      POST /api/leaves
│ ApplyLeave.jsx               │ ──────────────────────> Backend: LeaveService.apply()
│ - Select leave type          │                         ├─ Create Leave (PENDING)
│ - Choose dates               │                         ├─ Save to database
│ - Enter reason               │                         └─ Notify ADMIN/HR users
│ - Submit form                │
└──────────────────────────────┘

     Result: Leave request submitted with status = PENDING
     Notification created for: admin, hr users


STEP 2: Admin/HR Reviews Pending Leaves
┌──────────────────────────────┐
│ Admin/HR Login               │
│ (admin/hr)                   │
└────────────┬─────────────────┘
             │
             ▼
┌──────────────────────────────┐      GET /api/leaves?status=PENDING
│ LeaveApproval.jsx            │ ──────────────────────>
│ - View pending requests      │                         Returns: List of pending leaves
│ - Employee name              │
│ - Leave dates                │
│ - Reason                     │
│ - Status badge               │
└──────────────────────────────┘


STEP 3: Admin/HR Approves/Rejects Leave
┌──────────────────────────────┐
│ Admin clicks button:          │
│ [Approve] or [Reject]         │
└────────────┬─────────────────┘
             │
             ▼
┌──────────────────────────────┐      PATCH /api/leaves/{id}/status
│ Backend: LeaveService        │ ──────────────────────>
│ .updateStatus()              │
│                              │
│ ├─ Update Leave.status       │
│ ├─ Set Leave.approvedBy      │
│ ├─ Save to database          │
│ └─ Create Notification for   │
│    Employee (APPROVED/       │
│    REJECTED)                 │
└──────────────────────────────┘


STEP 4: Employee Receives Notification
┌──────────────────────────────┐
│ MyNotifications.jsx          │
│ - Shows notification list    │      GET /api/notifications/my
│ - Status badge (SUCCESS/     │ ──────────────────────>
│   WARNING)                   │
│ - Timestamp                  │      Returns: List of notifications
│ - Message: "Your leave has   │      for current user
│   been APPROVED/REJECTED"    │
│ - Mark as read               │
└──────────────────────────────┘


STEP 5: Employee Views Approved Leaves
┌──────────────────────────────┐
│ HolidayCalendar.jsx          │      GET /api/leaves (user's leaves)
│                              │      GET /api/holidays
│ - Calendar view of month     │ ──────────────────────>
│ - Approved leaves marked     │
│ - Holidays marked            │
│ - Summary stats              │      Returns: Leaves + Holidays
│ - Leave details list         │
└──────────────────────────────┘


STEP 6: Employee Views Attendance Impact
┌──────────────────────────────┐
│ MyAttendance.jsx             │      GET /api/attendance/employee/{empId}
│                              │ ──────────────────────>
│ - Attendance records         │
│ - Check-in/Check-out times   │      Returns: Attendance records
│ - Status                     │
└──────────────────────────────┘


STEP 7: Employee Views Salary Impact
┌──────────────────────────────┐
│ SalarySlips.jsx              │      GET /api/salaries/employee/{empId}
│                              │ ──────────────────────>
│ - Monthly salary slip        │
│ - Basic salary               │      Returns: List of salary slips
│ - Allowances                 │
│ - Deductions                 │
│ - Net salary                 │
└──────────────────────────────┘
```

---

## 👥 Available User Accounts

### Employee Accounts
| Username | Password | Role | Department | Position |
|----------|----------|------|------------|----------|
| john | john123 | EMPLOYEE | Engineering | Senior Software Engineer |
| jane | jane123 | EMPLOYEE | Human Resources | HR Manager |

### Admin/HR Accounts
| Username | Password | Role |
|----------|----------|------|
| admin | admin123 | ADMIN |
| hr | hr123 | HR |

---

## 🧪 Step-by-Step Testing Guide

### Test Case 1: Complete Leave Approval Workflow

**Objective:** Test the entire leave approval flow from request to notification

#### Step 1.1: Employee Applies for Leave
1. Go to http://localhost:5173
2. Login as: `john` / `john123`
3. Navigate to **Employee > Apply for Leave**
4. Fill the form:
   - Leave Type: **Annual Leave**
   - From Date: **Select any date in next 7 days**
   - To Date: **Select a date 3 days after From Date**
   - Reason: **Personal reasons**
5. Click **Submit Leave Request**
6. Verify success message: "Leave request submitted successfully"

**Expected Result:**
- ✅ Leave created with status = PENDING
- ✅ Notification sent to admin@example.com and hr@example.com
- ✅ Employee sees confirmation message

#### Step 1.2: Admin Reviews Pending Leaves
1. Open new tab, go to http://localhost:5173
2. Login as: `admin` / `admin123`
3. Navigate to **Admin > Leave Approval**
4. Verify the leave from "john" appears in the table:
   - Employee Name: John Doe
   - Leave Type: Annual Leave
   - From/To dates match
   - Reason shown
   - Status: PENDING

**Expected Result:**
- ✅ Pending leave request visible in table
- ✅ Employee details correct
- ✅ Action buttons visible: [Approve] [Reject]

#### Step 1.3: Admin Approves Leave
1. In the Leave Approval page
2. Click the **[Approve]** button for John's leave request
3. Verify success message appears

**Expected Result:**
- ✅ Leave status changes to APPROVED
- ✅ Table refreshes
- ✅ Notification created for John with message: "Your leave request has been APPROVED"

#### Step 1.4: Employee Sees Notification
1. Switch to the John employee tab (or login again if needed)
2. Navigate to **Employee > My Notifications**
3. Verify notification appears:
   - Title: **Leave APPROVED**
   - Message: **Your leave request has been APPROVED**
   - Type badge: **SUCCESS** (green)
   - NEW label present
   - Timestamp shown

**Expected Result:**
- ✅ Notification visible
- ✅ Correct status type (SUCCESS)
- ✅ Employee knows leave is approved

#### Step 1.5: Employee Views Holiday Calendar
1. From John's account, navigate to **Employee > Holiday Calendar**
2. Verify the leave appears:
   - Calendar shows dates highlighted
   - Approved leaves listed below
   - Summary stats show:
     - Approved Leaves: **1**
     - Pending Leaves: **0**
   - Leave details shown with dates and type

**Expected Result:**
- ✅ Leave visible on calendar
- ✅ Correct date range highlighted
- ✅ Leave type shown
- ✅ Summary statistics correct

#### Step 1.6: Employee Checks Other Pages
1. Navigate to **Employee > My Attendance**
   - Should show attendance records
   
2. Navigate to **Employee > Salary Slips**
   - Should show salary information
   - Net salary calculated

**Expected Result:**
- ✅ All pages functional
- ✅ Data displays correctly
- ✅ No errors

---

### Test Case 2: Leave Rejection Workflow

**Objective:** Test rejection path

#### Steps:
1. Employee (jane) applies for leave via **Apply for Leave**
2. Admin logs in and goes to **Leave Approval**
3. Click **[Reject]** button for Jane's leave
4. Jane logs in and checks **My Notifications**
5. Verify notification shows:
   - Title: **Leave REJECTED**
   - Type: **WARNING** (orange)
   - Message: **Your leave request has been REJECTED**

**Expected Result:**
- ✅ Leave marked as REJECTED
- ✅ Notification sent to employee
- ✅ Leave NOT shown in HolidayCalendar approved list

---

### Test Case 3: Multiple Leaves & Notifications

**Objective:** Test with multiple leave requests

#### Steps:
1. Employee john applies for 2 different leaves:
   - Annual Leave (dates A)
   - Sick Leave (dates B)
2. Admin approves first, rejects second
3. Check notifications:
   - 2 notifications appear
   - Different types (SUCCESS + WARNING)
4. Check HolidayCalendar:
   - Only approved leave shown
   - Summary shows 1 approved, 1 rejected

**Expected Result:**
- ✅ Multiple notifications work
- ✅ Calendar shows only approved
- ✅ Statistics accurate

---

## 🔌 API Endpoints Reference

### Leave APIs
```
GET  /api/leaves                          - Get all leaves (filtered by role)
GET  /api/leaves?status=PENDING           - Get pending leaves only
POST /api/leaves                          - Apply for leave
PATCH /api/leaves/{id}/status             - Approve/Reject leave
```

### Notification APIs
```
GET  /api/notifications/my                - Get current user's notifications
GET  /api/notifications/unread-count      - Get unread notification count
PUT  /api/notifications/{id}/read         - Mark notification as read
PUT  /api/notifications/read-all          - Mark all as read
```

### Supporting APIs
```
GET  /api/holidays                        - Get all holidays
GET  /api/salaries/employee/{empId}       - Get employee salary slips
GET  /api/attendance/employee/{empId}     - Get employee attendance
```

---

## 📊 Data Model

### Leave Entity
```java
{
  id: Long,
  employee: Employee,
  leaveType: String (ANNUAL, SICK, CASUAL, MATERNITY, PATERNITY, UNPAID),
  fromDate: LocalDate,
  toDate: LocalDate,
  reason: String,
  status: String (PENDING, APPROVED, REJECTED),
  approvedBy: String (username of approver),
  createdAt: LocalDateTime
}
```

### Notification Entity
```java
{
  id: Long,
  recipient: User,
  title: String,
  message: String,
  type: String (INFO, SUCCESS, WARNING, ERROR),
  isRead: Boolean,
  createdAt: LocalDateTime
}
```

---

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| "Leave request submitted" but admin doesn't see it | Backend service may have restarted. Refresh page. |
| Notification doesn't appear for employee | Check browser console for errors. Verify `/api/notifications/my` returns data. |
| Calendar not showing leaves | Ensure leaves have status = APPROVED. Try refreshing page. |
| "Access denied" when approving | Verify admin/hr account is used, not employee. |
| Salary slips empty | Check that salary data exists for the employee in database. |

---

## 🔐 Security & Authorization

### Leave Request
- ✅ Any logged-in user can view their own leaves
- ✅ Admin/HR can view all leaves
- ✅ Only ADMIN/HR can approve/reject leaves
- ✅ Employee can only apply for their own leaves

### Notifications
- ✅ Employees see only their notifications
- ✅ Admin/HR see their notifications
- ✅ JWT token required for all endpoints

---

## 📝 Summary

The complete leave approval workflow is now **fully functional** with:

| Component | Status | Features |
|-----------|--------|----------|
| **Leave Request** | ✅ Working | Employee can apply for leaves |
| **Leave Review** | ✅ Working | Admin/HR can review pending leaves |
| **Leave Approval** | ✅ Working | Admin/HR can approve/reject |
| **Notifications** | ✅ Implemented | Employees get approval notifications |
| **Holiday Calendar** | ✅ Implemented | Shows approved leaves + holidays |
| **Attendance** | ✅ Functional | Shows attendance records |
| **Salary Slips** | ✅ Implemented | Shows salary impact |

---

## 📱 Frontend Components

### Newly Implemented Components
1. **MyNotifications.jsx** - Shows all notifications with status badges
2. **HolidayCalendar.jsx** - Calendar view of leaves and holidays
3. **SalarySlips.jsx** - View and download salary slips

### Existing Components
- **ApplyLeave.jsx** - Employee leave request form
- **LeaveApproval.jsx** - Admin leave review and approval
- **MyAttendance.jsx** - Attendance records view

---

## 🚀 Next Steps

1. **Test the workflow** using the test cases provided above
2. **Verify all pages** are rendering correctly
3. **Check database** via H2 Console at http://localhost:8081/h2-console
4. **Monitor logs** for any errors in browser console or backend terminal

**Happy testing! 🎉**
