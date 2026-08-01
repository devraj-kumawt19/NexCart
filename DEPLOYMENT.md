# Buyora Production Deployment Guide

This guide details step-by-step procedures for deploying the **Buyora E-Commerce Platform** to production infrastructure.

---

## 1. Containerized Deployment (Docker Compose & Nginx)

The recommended way to deploy Buyora on a VPS (DigitalOcean, AWS EC2, Linode) is using Docker Compose with multi-stage Nginx builds.

### Prerequisites
* Docker Desktop / Docker Engine (v20.10+)
* Docker Compose (v2.0+)

### Step-by-Step Instructions
1. Clone the repository to your production server:
   ```bash
   git clone https://github.com/Asiff07/Buyora.git
   cd Buyora
   ```
2. Create production `.env` configuration files in `backend/.env`, `frontend/.env`, and `admin/.env` (use [.env.example](file:///D:/WebDevelopment/Projects/E-Commerce/backend/.env.example) templates).
3. Build and launch all services in detached mode:
   ```bash
   docker compose up --build -d
   ```
4. Verify active container health:
   ```bash
   docker compose ps
   ```

### Exposed Service Endpoints
* **Storefront (Nginx):** `http://<SERVER_IP>:5173`
* **Admin Dashboard:** `http://<SERVER_IP>:5174`
* **Backend API (Proxied):** `http://<SERVER_IP>:4000`

---

## 2. Cloud Hosting Deployment

### A. Backend API on Render
1. Create a new **Web Service** on [Render.com](https://render.com).
2. Connect your GitHub repository and select the `backend` directory.
3. Configure settings:
   * **Environment:** Node
   * **Build Command:** `npm install`
   * **Start Command:** `node server.js`
4. Populate Environment Variables:
   * `MONGODB_URI`, `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`
   * `CLOUDINARY_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_SECRET_KEY`
   * `STRIPE_SECRET_KEY`, `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`
   * `REDIS_URL`

### B. Frontend Storefront on Vercel / Netlify
1. Create a new project on [Vercel](https://vercel.com).
2. Select the `frontend` root directory.
3. Configure build settings:
   * **Framework Preset:** Vite
   * **Build Command:** `npm run build`
   * **Output Directory:** `dist`
4. Set Environment Variables:
   * `VITE_BACKEND_URL=https://your-backend.onrender.com`
   * `VITE_RAZORPAY_KEY_ID=rzp_live_...`
5. Deploy project.

---

## 3. Database & External Cloud Services

### MongoDB Atlas Setup
1. Create a MERN database cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Under **Network Access**, add `0.0.0.0/0` (or your Render static IP).
3. Create a Database User and copy the connection URI into `MONGODB_URI`.

### Cloudinary Media Storage
1. Log into [Cloudinary Console](https://cloudinary.com).
2. Copy `Cloud Name`, `API Key`, and `API Secret` into backend `.env`.

### Payment Gateways Configuration
* **Stripe:** Copy your Secret Key (`sk_live_...` or `sk_test_...`) into backend `STRIPE_SECRET_KEY`.
* **Razorpay:** Copy `Key ID` and `Key Secret` into backend `.env`, and `VITE_RAZORPAY_KEY_ID` into frontend `.env`.
