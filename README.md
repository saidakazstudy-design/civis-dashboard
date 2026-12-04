# NYC 311 Civic Infrastructure Analytics

> A full-stack web application designed to analyze municipal service response times and request volumes across Manhattan districts using open urban data.

---

## 📌 Overview
**NYC 311 Civic Infrastructure Analytics** is a data-driven dashboard built to evaluate how municipal services respond to civilian requests in New York City. By processing and visualizing urban metrics across districts such as *Morningside Heights*, *Harlem*, *Financial District*, and *Upper West Side*, this tool highlights infrastructural bottlenecks and response efficiency. 

This project reflects a commitment to applying modern software engineering and data visualization to solve urban challenges, aligning with the principles of civic technology and data-informed governance.

---

## 🚀 Tech Stack

### Backend
* **Python / FastAPI:** High-performance RESTful API endpoints with automatic data serialization and built-in CORS middleware.
* **Uvicorn:** Lightning-fast ASGI server implementation.

### Frontend
* **React & Vite:** Modern, component-driven user interface with blazing-fast HMR (Hot Module Replacement).
* **Recharts:** Declarative charting library for rendering interactive, responsive data visualizations.
* **CSS3:** Custom responsive grid layout and clean typography tailored for analytical dashboards.

---

## 📊 Key Features
* **Real-Time KPI Aggregation:** Automatically calculates total service requests, average response hours across districts, and sample size metrics.
* **Interactive Data Visualizations:** Dynamic bar charts tracking service request volumes and mean resolution times per Manhattan neighborhood.
* **Full-Stack Integration:** Seamless data flow from Python backend models through REST endpoints to dynamic React frontend components.

---

## ⚙️ Local Installation & Running Guide

Follow these steps to run the project locally on your machine:

### 1. Clone the Repository
```bash
git clone [https://github.com/saidakazstudy-design/civis-dashboard.git](https://github.com/saidakazstudy-design/civis-dashboard.git)
cd civis-dashboard
cd backend
python3 -m uvicorn main:app --reload
cd frontend
npm install
npm run dev

---

## 🚀 Future Roadmap

- **Predictive Analytics (ML Integration):** Implement time-series forecasting models (e.g., Prophet or ARIMA) to predict spikes in municipal service requests across Manhattan neighborhoods based on seasonal trends.
- **Geospatial Heatmaps:** Integrate interactive mapping libraries (Leaflet.js / Mapbox) to visualize incident density and response bottlenecks geographically alongside bar charts.
- **Automated Live Data Pipeline:** Connect directly to the NYC Open Data Socrata API for scheduled, real-time ingestion of new 311 service records.