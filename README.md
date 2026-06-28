# Sales Saathi

**Sales Saathi** is an AI-powered sales execution platform and co-pilot designed for modern, data-driven revenue teams. It injects intelligence directly into your workflow, helping sales representatives prepare faster, personalize conversations, automate follow-ups, and close more deals.

## 🚀 Key Features

*   **AI Pre-Meeting Briefs:** Automatic dossiers aggregating CRM history, 10-K filings, and recent news minutes before every call.
*   **Smart Ice-Breakers:** Build immediate rapport using hyper-personalized hooks generated from prospect LinkedIn activity.
*   **Live AI Meeting Coach:** Real-time transcriptions analyze sentiment and surface battlecards instantly when prospects raise objections.
*   **AI Meeting Summaries:** Automated structured notes, MEDDPICC parsing, and action items pushed directly to your CRM.
*   **Follow-Up Automation:** Draft hyper-relevant next-step emails while you're still on the call, ready to hit send.
*   **AI Deal Risk Predictor:** Forecast pipeline health by parsing stakeholder engagement levels and historical BANT data.
*   **Relationship Intelligence:** Visualize power dynamics and unearth hidden mutual connections to multithread deals effectively.

## 🛠️ Technology Stack

*   **Frontend:** HTML5, Alpine.js (for reactive UI components and state management), Tailwind CSS (via CDN for styling), and Vanilla JavaScript.
*   **Backend & Database:** Supabase (PostgreSQL, Authentication, Row Level Security).
*   **Theme Management:** Custom dark/light mode engine (`theme-manager.js`).
*   **Authentication:** Supabase Auth with secure Email OTP flow and protected routes.

## 📁 Project Structure

Here is a quick breakdown of all the key files and directories in the project:

### 🌐 Core Frontend Pages (HTML)
*   **`index.html`**: The main landing page / hero section of the application.
*   **`dashboard.html`**: The core command center where reps see upcoming meetings, tasks, and pipeline health.
*   **`auth.html`**: The main authentication portal (Login / Sign Up flows).
*   **`features.html`**: Marketing page detailing the AI agentic features (Briefs, CRM sync, etc.).
*   **`pricing.html`**: The tiered pricing page with monthly/yearly toggles.
*   **`solutions.html`**: Landing page tailored to specific use-cases or industries.
*   **`ai-autopilot.html`**: Dedicated page showcasing the automated AI follow-up and CRM orchestration.
*   **`deal-risk-tracking.html`**: Dashboard view specifically for tracking pipeline health and AI risk scores.
*   **`resources.html`**: The blog, guides, and customer success resources hub.
*   **`contact.html`**: The enterprise sales contact form.
*   **`payment.html`**: The checkout/subscription upgrade page.
*   **`settings.html`**: User profile, workspace configuration, and integration settings.
*   **`verify.html`**: The email OTP (One Time Password) verification screen.
*   **`header.html` / `social-proof.html`**: Reusable component files used to inject the navbar and logos across multiple pages.

### 🧠 JavaScript Logic & Functionality
*   **`/js/` & `/src/`**: Contains the core logic for the application (e.g., `theme-manager.js` for dark mode, UI state handlers).
*   **`ai-autopilot.js`**: Specifically handles the interactions and mock data for the AI Autopilot features.
*   **`signup.js`**: Handles form validation and state transitions during the user onboarding process.
*   **`inject.js`**: A utility script used to dynamically load the header/footer components into the static HTML pages.

### ⚙️ Architecture & Backend
*   **`/supabase/`**: Contains the `.sql` migration files and documentation for your database schema.
*   **`supabase_schema.json`**: A JSON representation of your database table structures.
*   **`.env`**: Stores your private API keys (like `SUPABASE_URL` and `SUPABASE_ANON_KEY`).
*   **`package.json`**: Lists your Node.js dependencies and custom npm scripts.

### 🛠️ Utility & Build Scripts (`.cjs` & `.mjs`)
*   **`fix-*.cjs`**: Node.js scripts used to inject consistent styling, fix CSS bugs, or standardize Alpine.js logic across multiple HTML files at once.
*   **`update-demo-links.cjs`**: Script to ensure all navigation links point to the correct local or production URLs.
*   **`verify_supabase.mjs`**: A quick test script to ping your Supabase database and verify the connection is live.

## ⚙️ Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed to run any local server or build scripts, and a [Supabase](https://supabase.com/) project set up.

### Setup

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/salessaathi.git
    cd salessaathi
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Environment Variables:**
    Create a `.env` file in the root directory and add your Supabase credentials:
    ```env
    SUPABASE_URL=your_supabase_project_url
    SUPABASE_ANON_KEY=your_supabase_anon_key
    ```

4.  **Run Locally:**
    You can use any local web server to serve the HTML files. For example, using `npx`:
    ```bash
    npx serve .
    ```
    This will start a local server. You can view the application in your browser at `http://localhost:3000` (or the port specified by the server). Alternatively, if using an extension like Live Server in VS Code, simply open `index.html` and start the server.

## 🗄️ Supabase Details & How It Works

Sales Saathi relies on [Supabase](https://supabase.com/) for its backend infrastructure, specifically utilizing its PostgreSQL database, Authentication, and Row Level Security (RLS) features.

### Authentication Flow
Sales Saathi uses a centralized authentication architecture via Supabase Auth:
*   **Email OTP:** Users authenticate seamlessly via Email One-Time Passwords (OTP).
*   **Protected Routes:** Key application pages (like `dashboard.html`, `deal-risk-tracking.html`) require an active user session.
*   **Client-side SDK:** The Supabase JavaScript client (`@supabase/supabase-js`) is used across the frontend to interact with the database and manage user sessions securely.

### Database Schema
The database is structured to store user-specific application data. The following core tables are defined (see the `/supabase` folder for raw SQL scripts):

1.  **`meetings`**: Stores scheduled meetings, including `title`, `meeting_date`, and `attendees`.
2.  **`meeting_briefs`**: Stores AI-generated dossiers about prospects, including `prospect_name`, `company_name`, `role`, and JSON-structured `brief_content`.
3.  **`outreach_assets`**: Stores generated follow-up emails and campaigns, including `target_account`, `campaign_type`, and `asset_content`.
4.  **`tasks`**: Tracks user tasks with `company_name`, `task_title`, `task_description`, and `status`.
5.  **`enterprise_leads`**: Captures inbound enterprise inquiries, tracking `company_name`, `work_email`, `team_size`, `requirements`, and `status`.

### Row Level Security (RLS)
Security is enforced directly at the database layer using PostgreSQL's Row Level Security. Every table has policies that ensure:
*   **Data Isolation:** A user can only `SELECT`, `INSERT`, `UPDATE`, or `DELETE` rows where the `user_id` column matches their authenticated `auth.uid()`.
*   **Unauthorized Access Prevention:** If a user is not logged in or attempts to query data belonging to someone else, Supabase automatically rejects the operation and returns an empty set or error.

To apply the schema to your own Supabase project, execute the `.sql` scripts found in the `/supabase` directory within your Supabase SQL Editor.

### 🧪 Mock Mode (Local Development)
Sales Saathi includes a built-in "Mock Mode" for testing and demonstration purposes without requiring a live Supabase connection. When running locally or when backend services are unreachable, the UI seamlessly falls back to mock data flows (such as mock meeting schedules and generated AI briefs), ensuring stakeholders can evaluate the frontend interactions perfectly in a sandboxed environment.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome. Feel free to check the issues page if you want to contribute.

## 📄 License

This project is licensed under the ISC License.
