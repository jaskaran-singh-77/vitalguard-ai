# Patient Context & Task Management Feature Guide

## Overview

This feature extends the healthcare monitoring system to support patients who don't require continuous vital monitoring. It enables care coordination through structured task management, medication tracking, and doctor instructions.

## Key Features

### 1. Two Patient Types

**Monitored Patients**
- Continuous vital sign monitoring
- Real-time AI risk assessment
- Live trend charts
- Critical alerts based on physiological data

**Context-Only Patients (Care Coordination)**
- Static clinical information storage
- Medication management
- Doctor instruction tracking
- Task-based care (no live vitals)

### 2. Add New Patients

Click the "Add Patient" button on the dashboard to create a new patient profile. Choose between:
- **Context Only**: For stable patients needing medication/care instructions
- **Monitored**: For patients requiring continuous vital monitoring

### 3. Upload Reports & Prescriptions

For context-only patients:
- Upload photos or scans of prescriptions and medical reports
- AI automatically extracts medications, dosages, and instructions
- Extracted data is stored as structured patient context
- Manual editing available for corrections

### 4. Medication Management

- Add medications with dosage, frequency, route, and timing
- Track all prescribed medications in one place
- Medications automatically generate nurse tasks
- Visual medication list with easy management

### 5. Doctor Instructions

Doctors can add care instructions such as:
- "Administer injection at 6 PM"
- "Give medication after food"
- "Monitor blood glucose before meals"

Instructions include:
- Priority level (High/Medium/Low)
- Due time (optional)
- Doctor name and timestamp

### 6. Nurse Task Notifications

Click "Show Tasks" on the dashboard to view all pending care actions:
- Tasks generated from doctor instructions
- Tasks generated from medication schedules
- Priority-based sorting
- Clear distinction from clinical risk alerts
- One-click task completion

### 7. Patient Cards

Patient cards now show:
- Patient type badge (Care Coordination vs Continuous Monitoring)
- For context-only: medication count, instruction count, diagnosis
- For monitored: latest vitals and AI analysis

## Usage Workflow

### Adding a Context-Only Patient

1. Click "Add Patient" on dashboard
2. Select "Context Only" patient type
3. Fill in basic information (name, age, gender, room, condition)
4. Add diagnosis and clinical notes
5. Click "Add Patient"

### Managing Patient Context

1. Click on a context-only patient card
2. Upload report images to extract medications automatically
3. Manually add medications using the "Add Medication" button
4. Add doctor instructions with priority and timing
5. All changes are saved automatically

### Viewing Nurse Tasks

1. Click "Show Tasks" button on dashboard
2. View all pending tasks sorted by priority
3. Tasks show patient name, description, due time, and priority
4. Click "Complete" to mark tasks as done
5. High priority tasks are highlighted

## Technical Notes

- Context-only patients have `patientType: 'CONTEXT_ONLY'`
- Monitored patients have `patientType: 'MONITORED'`
- AI extraction requires Gemini API key (falls back to manual entry)
- Tasks are informational only (not automated)
- No risk scoring for context-only patients unless explicitly designed

## Real Hospital Alignment

This feature reflects real hospital workflows where:
- Many patients are stable and don't need continuous monitoring
- Nurses primarily follow doctor orders for medications and care actions
- Care coordination is as important as vital monitoring
- Not every patient requires ICU-level surveillance

## Future Enhancements

- Task scheduling and reminders
- Medication administration tracking
- Report OCR accuracy improvements
- Integration with pharmacy systems
- Care plan templates
