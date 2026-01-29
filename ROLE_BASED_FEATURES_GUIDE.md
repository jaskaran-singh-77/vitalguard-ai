# Role-Based Features Guide

## Overview

The VitalGuard AI system now includes comprehensive role-based access control, patient communication, and AI-powered summaries. This guide explains all the new features and how they work together.

## Role Selection

### Initial Login
When you first access the system, you'll see a role selection screen where you:
1. Choose your role: **Doctor** or **Nurse**
2. Enter your name
3. Click "Continue" to access the system

**Note:** This is a demonstration system. No real authentication is required - role selection is for UI customization and permission control only.

### Role Indicators
- Your role and name are displayed in the top-right corner of the navigation bar
- Doctor role shows a stethoscope icon (blue)
- Nurse role shows a user icon (green)
- Click "Logout" to return to role selection

---

## Doctor Role Features

### Permissions
✅ **Can Do:**
- View all patient information (read-only)
- View vitals overview and trends
- View medications and doctor instructions
- Add comments and messages for nurses
- Generate AI patient summaries
- View nurse task completion status
- View alert history

❌ **Cannot Do:**
- Enter or modify vitals
- Complete nurse tasks
- Add or modify medications directly
- Upload reports (read-only access)

### Doctor Workflow

#### 1. Dashboard View
- View all patients with their current status
- See risk levels (Critical/Attention/Stable)
- Click "Show Tasks" to view nurse task status
- **Note:** "Add Patient" button is hidden for doctors

#### 2. Patient Detail View
For **Monitored Patients:**
- View vitals overview (read-only summary)
- See latest vital signs in card format
- View clinical alerts and AI risk assessments
- Blue info box indicates read-only access

For **Context-Only Patients:**
- View diagnosis, medications, and instructions (read-only)
- See all patient context information
- Blue info box explains read-only access

#### 3. Communication
- Add comments and instructions for nurses
- View nurse replies
- Reply to nurse messages
- Messages are labeled with role and timestamp

#### 4. AI Patient Summary
- Click "Generate Summary" to create comprehensive overview
- View overview, key points, recent changes, and care considerations
- Summary is assistive and descriptive, not diagnostic

---

## Nurse Role Features

### Permissions
✅ **Can Do:**
- Enter vitals manually
- Upload reports and prescriptions
- Complete tasks (medications, injections, care actions)
- Add and manage medications
- Add and manage doctor instructions
- View and respond to doctor comments
- Generate AI patient summaries
- Add new patients

❌ **Cannot Do:**
- Nothing - nurses have full access to all features

### Nurse Workflow

#### 1. Dashboard View
- View all patients with their current status
- Click "Show Tasks" to view and complete pending tasks
- Click "Add Patient" to create new patient profiles

#### 2. Patient Detail View
For **Monitored Patients:**
- Enter new vitals using the vitals form
- View real-time trend charts
- See AI risk assessments
- Monitor clinical alerts

For **Context-Only Patients:**
- Upload prescription/report images
- Add medications manually
- View and manage doctor instructions
- Complete care tasks

#### 3. Task Management
- View all pending tasks across patients
- Tasks sorted by priority (High/Medium/Low)
- Click "Complete" to mark tasks as done
- Tasks generated from medications and doctor instructions

#### 4. Communication
- View doctor comments and instructions
- Reply to doctor messages
- Add notes and updates
- Messages are labeled with role and timestamp

#### 5. AI Patient Summary
- Generate comprehensive patient overviews
- Use summaries to understand patient status quickly
- Share insights with doctors via communication thread

---

## Patient Communication System

### Features
- **Patient-specific threads** - Each patient has their own message thread
- **Role labeling** - Messages clearly show if from doctor or nurse
- **Timestamps** - All messages include date and time
- **Reply functionality** - Reply to specific messages to maintain context
- **Visual distinction** - Doctor messages (blue), Nurse messages (green)

### How to Use

#### Sending a Message
1. Navigate to patient detail page
2. Scroll to "Patient Communication" section
3. Type your message in the text area
4. Press Enter or click Send button

#### Replying to a Message
1. Find the message you want to reply to
2. Click the "Reply" button below the message
3. Type your reply
4. Press Enter or click Send button
5. Your reply will show the original message context

#### Message Types
- **Comments** - General messages or instructions
- **Replies** - Responses to specific messages

### Best Practices
- Use clear, professional language
- Reference specific medications or tasks when relevant
- Reply to messages to maintain conversation flow
- Remember: messages are informational only, not clinical alerts

---

## AI Patient Summary

### What It Does
Generates a comprehensive, human-readable overview of the patient's current condition based on:
- Recent vitals (if monitored patient)
- Active medications
- Doctor instructions
- Completed and pending tasks
- Clinical notes and diagnosis
- Alert history

### Summary Components

#### 1. Overview
A 2-3 sentence description of the patient's current status

#### 2. Key Points
3-5 bullet points highlighting important clinical information:
- Current risk level
- Monitoring status
- Medication count
- Recent changes

#### 3. Recent Changes
Trends or changes in:
- Vital signs
- Task completion
- Medication adjustments
- Clinical status

#### 4. Care Considerations
Assistive observations about:
- Care coordination needs
- Medication schedules
- Monitoring requirements
- Follow-up actions

### How to Generate
1. Navigate to patient detail page
2. Find "AI Patient Summary" section
3. Click "Generate Summary" button
4. Wait for AI to analyze patient data
5. Review the structured summary

### Important Notes
- Summaries are **assistive and descriptive**, not diagnostic or prescriptive
- They help understand patient status, not make medical decisions
- Generated using Gemini AI (requires API key)
- Fallback to basic summary if API unavailable
- Timestamp shows when summary was generated

---

## UI Clarity and Visual Distinction

### Clinical Alerts (Risk-Based)
- **Location:** Left column in patient detail
- **Colors:** Red (Critical), Yellow (Attention), Green (Stable)
- **Icon:** Alert triangle or checkmark
- **Label:** "Clinical Alert: [RISK LEVEL]"
- **Purpose:** AI-generated risk assessment from vital monitoring

### Nurse Tasks (Care Coordination)
- **Location:** Dashboard task panel
- **Colors:** Red (High), Yellow (Medium), Blue (Low priority)
- **Icon:** Bell icon
- **Label:** "Nurse Tasks & Notifications"
- **Purpose:** Doctor instructions and medication schedules

### Communication Messages
- **Location:** Patient detail page, dedicated section
- **Colors:** Blue (Doctor), Green (Nurse)
- **Icon:** Message square
- **Label:** "Patient Communication"
- **Purpose:** Doctor-nurse coordination and notes

### Visual Cues
- **Borders:** Different border colors for each type
- **Icons:** Unique icons for each category
- **Labels:** Clear section headers
- **Info boxes:** Explanatory text for each section

---

## Workflow Examples

### Example 1: Doctor Reviews Patient
1. Login as Doctor
2. View dashboard, see patient with "Attention" status
3. Click patient card to view details
4. Review vitals overview (read-only)
5. Generate AI summary for comprehensive view
6. Add comment: "Please monitor blood pressure closely and report any changes"
7. Return to dashboard

### Example 2: Nurse Completes Tasks
1. Login as Nurse
2. Click "Show Tasks" on dashboard
3. See high-priority task: "Administer injection at 6 PM"
4. Navigate to patient detail
5. Complete the injection
6. Click "Complete" on the task
7. Add reply to doctor's comment: "Injection administered at 6:05 PM, no adverse reactions"

### Example 3: Adding Context-Only Patient
1. Login as Nurse
2. Click "Add Patient" on dashboard
3. Select "Context Only" patient type
4. Fill in patient information
5. Add diagnosis and notes
6. Click "Add Patient"
7. Navigate to patient detail
8. Upload prescription image
9. AI extracts medications automatically
10. Add doctor instructions manually

### Example 4: Doctor-Nurse Communication
1. Doctor adds comment: "Patient may need medication adjustment"
2. Nurse sees comment in patient detail
3. Nurse clicks "Reply"
4. Nurse responds: "Noted. Will monitor response to current dosage and report findings"
5. Doctor sees reply with context
6. Conversation continues as needed

---

## Technical Notes

### Data Storage
- All data is stored in browser memory (demo mode)
- Messages are stored in patient context
- Task completion tracked with timestamps
- Role information included in all actions

### API Requirements
- Gemini API key required for:
  - AI risk assessment
  - Report extraction
  - Patient summaries
- Graceful fallback when API unavailable
- Mock data provided for testing

### Permissions Enforcement
- UI elements hidden/disabled based on role
- Buttons show tooltips explaining restrictions
- Read-only views clearly labeled
- Form submissions validated by role

---

## Troubleshooting

### "Only nurses can complete tasks"
- You're logged in as a Doctor
- Doctors have read-only access to tasks
- Logout and login as Nurse to complete tasks

### "Doctor view is read-only"
- This is expected behavior
- Doctors cannot modify vitals or patient context
- Use communication thread to instruct nurses

### AI Summary not generating
- Check if Gemini API key is configured
- System will show fallback summary if API unavailable
- Check browser console for error messages

### Messages not appearing
- Ensure you're on the patient detail page
- Messages are patient-specific
- Check that you've scrolled to communication section

---

## Best Practices

### For Doctors
1. Use AI summaries to get quick patient overviews
2. Communicate clearly with nurses via message thread
3. Review task completion status regularly
4. Add specific, actionable instructions
5. Reply to nurse updates to maintain communication

### For Nurses
1. Complete tasks promptly and mark them done
2. Reply to doctor comments with status updates
3. Enter vitals accurately and regularly
4. Use communication thread for questions or concerns
5. Generate AI summaries before shift handoffs

### For Both Roles
1. Keep messages professional and clear
2. Use patient communication, not external channels
3. Review AI summaries for comprehensive understanding
4. Distinguish between alerts, tasks, and messages
5. Maintain clear documentation of all actions
