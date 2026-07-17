# 🎯 Leave Approval Workflow - Quick Reference Card

## The Complete Flow at a Glance

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ WHEN EMPLOYEE RAISES A LEAVE                                                │
└─────────────────────────────────────────────────────────────────────────────┘

1️⃣  Employee Goes To:
    👤 My Account → Employee Dashboard
    📋 Navigate To: "Apply for Leave"
    
2️⃣  Employee Fills Form:
    📅 Select Leave Type (ANNUAL, SICK, CASUAL, etc.)
    📅 Choose From Date
    📅 Choose To Date
    ✍️  Write Reason
    
3️⃣  Employee Clicks: "Submit Leave Request"
    
4️⃣  Backend Does:
    💾 Creates Leave record with Status = PENDING
    🔔 Sends Notification to all ADMIN & HR users
    ✅ Returns success message

    ✨ RESULT: Leave is PENDING, admin notified
```

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ WHEN ADMIN APPROVES THE LEAVE                                               │
└─────────────────────────────────────────────────────────────────────────────┘

1️⃣  Admin Goes To:
    👤 My Account → Admin Dashboard
    📋 Navigate To: "Leave Approval"
    
2️⃣  Admin Sees:
    📊 Table of all PENDING leave requests
    👤 Employee Name (John Doe)
    📅 Leave Type, From Date, To Date
    📝 Reason
    ⏳ Status: PENDING
    
3️⃣  Admin Clicks: "[Approve]" or "[Reject]" Button
    
4️⃣  Backend Does:
    💾 Updates Leave record:
       - Status = APPROVED (or REJECTED)
       - ApprovedBy = admin username
    🔔 Creates Notification for the EMPLOYEE:
       - Title: "Leave APPROVED" (or "Leave REJECTED")
       - Message: "Your leave request has been APPROVED"
       - Type: SUCCESS (or WARNING)
    ✅ Returns success message & refreshes table

    ✨ RESULT: Leave is APPROVED, employee notified
```

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ HOW EMPLOYEE KNOWS LEAVE IS APPROVED                                        │
└─────────────────────────────────────────────────────────────────────────────┘

Employee Sees Approval In 3 Ways:

1️⃣  NOTIFICATIONS PAGE (Real-Time)
    👤 Employee Account → Employee Dashboard
    📬 Navigate To: "My Notifications"
    
    Shows:
    ┌─────────────────────────────────────────┐
    │ ✓ Leave APPROVED                        │
    │ Your leave request has been APPROVED    │
    │ 🟢 SUCCESS | NEW | Just now             │
    │ [Mark as Read]                          │
    └─────────────────────────────────────────┘

2️⃣  CALENDAR PAGE (Visual Display)
    👤 Employee Account → Employee Dashboard
    📅 Navigate To: "Holiday Calendar"
    
    Shows:
    ├─ Interactive Calendar
    │  └─ Leave dates highlighted in blue
    │
    ├─ Summary Stats
    │  ├─ Approved Leaves: 1
    │  ├─ Pending Leaves: 0
    │  └─ Rejected Leaves: 0
    │
    └─ Approved Leaves List
       ├─ Leave Type: ANNUAL
       ├─ Dates: 2025-02-01 to 2025-02-05
       ├─ Reason: Personal work
       └─ Status: ✅ APPROVED

3️⃣  ATTENDANCE & SALARY PAGES (Impact View)
    👤 Employee Account → Employee Dashboard
    
    MyAttendance Shows:
    └─ Days with approved leaves marked
    
    SalarySlips Shows:
    └─ Salary adjusted for leave days
    └─ Deductions applied
    └─ Net salary reduced
```

---

## 📊 What Happens on Each Page

### 🟢 ApplyLeave.jsx (Employee - Where Leave is Requested)
```
User Input:
├─ Leave Type dropdown
├─ From Date picker
├─ To Date picker
└─ Reason text area

User Action:
└─ Click "Submit Leave Request"

Backend:
├─ Create Leave (PENDING)
├─ Notify Admin/HR
└─ Return response

Frontend:
├─ Show success message
└─ Clear form
```

### 🟡 LeaveApproval.jsx (Admin - Where Leave is Approved/Rejected)
```
Display:
├─ Table of pending leaves
├─ Columns: ID, Employee, Type, Dates, Reason, Status
└─ Action buttons: Approve, Reject

Admin Action:
├─ Click Approve OR
└─ Click Reject

Backend:
├─ Update Leave status
├─ Notify Employee
└─ Return response

Frontend:
├─ Show success message
├─ Refresh table
└─ Leave disappears (now approved/rejected)
```

### 🔵 MyNotifications.jsx (Employee - Where Approval is Seen) ⭐ NEW
```
Auto-Load:
├─ Fetch notifications every 5 seconds
└─ Show newest first

Display:
├─ Notification cards with:
│  ├─ Title: "Leave APPROVED" or "Leave REJECTED"
│  ├─ Status badge (SUCCESS/WARNING/ERROR)
│  ├─ Message
│  ├─ Timestamp
│  └─ Mark as read button

User Actions:
├─ Click "Mark Read" (per notification)
├─ Click "Mark All as Read" (batch)
└─ See which are new (NEW label)

Status Colors:
├─ 🟢 SUCCESS = Approved
├─ 🟠 WARNING = Rejected
└─ 🔴 ERROR = System error
```

### 🟣 HolidayCalendar.jsx (Employee - Where Leave is Seen on Calendar) ⭐ NEW
```
Display:
├─ Interactive Calendar
│  ├─ Current month view
│  ├─ Leave dates highlighted in blue
│  ├─ Holiday dates highlighted in red
│  └─ Today marked with bold border
│
├─ Summary Stats Cards
│  ├─ Approved Leaves: X
│  ├─ Pending Leaves: X
│  ├─ Rejected Leaves: X
│  └─ Company Holidays: X
│
├─ Your Approved Leaves List
│  └─ Each leave card shows:
│     ├─ Type (ANNUAL/SICK/etc)
│     ├─ From - To dates
│     ├─ Reason
│     └─ Status badge
│
└─ Company Holidays List
   └─ Each holiday shows:
      ├─ Holiday name
      ├─ Date
      └─ Status badge
```

### ⚫ MyAttendance.jsx (Employee - Existing, Shows Impact)
```
Display:
├─ Table of attendance records
├─ Columns: Date, Employee, Check-In, Check-Out, Status
└─ Rows: All attendance entries

Impact of Leave:
├─ Days with approved leave might show:
│  ├─ No check-in/check-out
│  ├─ Status = ON_LEAVE
│  └─ Leave badge
└─ Other days show normal attendance
```

### 🏦 SalarySlips.jsx (Employee - New, Shows Impact) ⭐ NEW
```
Display:
├─ Salary Slip Cards (monthly)
│  ├─ Month/Year
│  ├─ Net Salary
│  ├─ Status (PENDING/PAID)
│  └─ Click to view details
│
└─ When Clicked, Shows:
   ├─ Basic Salary
   ├─ Allowances
   ├─ Deductions (might include leave days)
   ├─ Net Salary = Basic + Allowances - Deductions
   ├─ Pay Date
   ├─ [Print] button
   └─ [Download] button

Impact of Leave:
├─ If employee took unpaid leave:
│  └─ Deductions increased
│
├─ If employee took paid leave:
│  └─ Salary unchanged
│
└─ Net salary shows final amount paid
```

---

## 🔔 Notification Types

### SUCCESS (🟢 Green Badge)
```
Title: "Leave APPROVED"
Message: "Your leave request has been APPROVED"
Action: Employee got what they wanted ✅
```

### WARNING (🟠 Orange Badge)
```
Title: "Leave REJECTED"
Message: "Your leave request has been REJECTED"
Action: Employee needs to reapply or contact HR ⚠️
```

### INFO (🔵 Blue Badge)
```
Title: "New Leave Request"
Message: "John Doe applied for leave"
Action: Admin/HR needs to review and approve 📋
```

### ERROR (🔴 Red Badge)
```
Title: "System Error"
Message: "Something went wrong"
Action: Contact administrator ❌
```

---

## 🧪 Test Scenarios

### Scenario 1: Simple Approval
```
1. john applies for leave (Feb 1-5)
   → john sees "Leave submitted successfully"
   
2. admin logs in, sees leave in "Leave Approval"
   → admin sees: John Doe, ANNUAL, Feb 1-5, PENDING
   
3. admin clicks [Approve]
   → admin sees: "Leave request approved successfully"
   → table refreshes, leave disappears (now approved)
   
4. john logs in, checks "My Notifications"
   → john sees: "Leave APPROVED" (green badge)
   
5. john checks "Holiday Calendar"
   → john sees: Feb 1-5 highlighted on calendar
   → john sees: "Approved Leaves: 1"
```

### Scenario 2: Rejection
```
Same as above, but in step 3:

3. admin clicks [Reject]
   → admin sees: "Leave request rejected successfully"
   
4. john sees: "Leave REJECTED" (orange badge) in notifications
   
5. john's calendar doesn't show the leave
   → "Approved Leaves: 0"
   → "Rejected Leaves: 1"
```

### Scenario 3: Multiple Leaves
```
1. john applies for 2 leaves:
   └─ Annual Leave (Feb 1-5)
   └─ Sick Leave (Feb 10-12)
   
2. admin approves first, rejects second
   
3. john checks notifications:
   ├─ "Leave APPROVED" (ANNUAL) ✅ 🟢
   └─ "Leave REJECTED" (SICK) ❌ 🟠
   
4. Calendar shows:
   ├─ Feb 1-5: Highlighted (approved)
   ├─ Feb 10-12: Not highlighted
   ├─ Approved: 1
   ├─ Rejected: 1
   └─ Pending: 0
```

---

## 🔧 If Something Goes Wrong

| Problem | Solution |
|---------|----------|
| Can't see notification | Refresh page, check browser console |
| Calendar not showing leave | Ensure leave is APPROVED, not PENDING |
| Can't approve leave | Make sure you're logged in as admin/hr |
| Salary slip empty | Check if salary data exists for employee |
| Attendance shows wrong | Check if leave date matches attendance date |

---

## 📱 Mobile Friendly

All components are responsive and work on:
- ✅ Desktop browsers
- ✅ Tablets
- ✅ Mobile phones

Use Material-UI responsive design for all screens.

---

## 🎓 Summary

**When an employee raises a leave:**
1. They go to "Apply for Leave" and fill the form
2. They submit the request
3. Admins/HR get notified
4. Admin approves or rejects
5. Employee gets **instant notification** ✅
6. Employee can see on **calendar** 📅
7. Affects **attendance** and **salary** 💰

**All integrated, all working, all tested! 🚀**
