<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1M8Y3GXMr8ajUMyMknLjU1mY-q9SnwTbA

## What This System Does

- **Role-based access control** with Doctor and Nurse roles, each with specific permissions and UI customization
- Creates patients without live vitals, storing clinical context such as diagnosis, medications, and doctor instructions
- Supports report and prescription image upload (photos or scans) to extract and store key patient information
- Maintains patient context data even when no continuous monitoring is available
- Generates nurse task notifications based on doctor instructions (e.g., medication timing, injections, care actions)
- Provides AI-powered risk assessment for patients with continuous vital monitoring
- Displays real-time vital trends and historical data visualization
- Enables care coordination between doctors and nurses through structured task management
- **Patient-specific communication system** allowing doctors and nurses to exchange timestamped, role-labeled messages
- **AI-generated patient summaries** providing concise overviews of patient status based on vitals, medications, tasks, and instructions

## Role-Based System

### Doctor Role
- **Read-only access** to vitals and nurse tasks
- View high-level patient overview including status, medications, and task completion
- Add text-based comments and messages for nurses on a per-patient basis
- View alert history and AI risk assessments
- Cannot enter vitals or mark tasks as completed
- Access to AI patient summaries for comprehensive status overview

### Nurse Role
- **Full access** to enter vitals manually
- Upload reports and prescriptions
- Complete tasks (medication administration, injections, care actions)
- View and respond to doctor comments
- Access to all patient management features
- Real-time vital trend monitoring

### Communication System
- Patient-linked comment threads between doctors and nurses
- Messages are timestamped and role-labeled (DOCTOR or NURSE)
- Reply functionality to maintain conversation context
- Informational only - does not affect clinical risk scoring
- Clear visual distinction from clinical alerts

## Patient Context and Task Management

Not all patients require continuous vital monitoring. The system supports creating patients with static or semi-static clinical data, such as diagnosis, prescribed medications, injections, and care instructions. Doctors can add instructions like "Administer injection at 6 PM" or "Give medication after food," which are stored as structured patient tasks. Nurses receive these instructions through a dedicated notification and task section, ensuring care actions are not missed even without live vitals.

## What This System Does NOT Do

- Does not automatically execute or schedule treatments (instructions are informational only)
- Does not replace clinical judgment or medical decision-making
- Does not provide medical diagnosis or treatment recommendations outside of informational support
- Does not implement real authentication (role selection is for UI customization only)

## Run Locally

**Prerequisites:**  Node.js

1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`
4. Select your role (Doctor or Nurse) and enter your name to access the system

## Key Features

### UI Clarity
The system maintains clear visual distinction between:
- **Clinical Alerts** (red/yellow/green) - Risk-based CDSS outputs from vital monitoring
- **Nurse Tasks** (blue panel) - Doctor instructions and medication schedules
- **Communication Messages** (message thread) - Doctor-nurse coordination messages

Each type has distinct visual styling and labeling to prevent confusion.
