# Clueso.io Clone

A full-stack clone of Clueso.io built with React, Node.js, and deployed on AWS EKS.

## Architecture

- **Frontend**: React + Vite
- **Backend**: Express + PostgreSQL
- **AI Service**: Dedicated microservice for AI insights
- **Extension**: Chrome Extension for recording
- **Infrastructure**: AWS EKS, Nginx Ingress, Cert-Manager

## Local Development

1. **Install Dependencies**
   ```bash
   cd frontend && npm install
   cd ../backend && npm install
   cd ../ai-service && npm install
   cd ../extension && npm install
   ```

2. **Run Services**
   - Frontend: `npm run dev` (Port 3000)
   - Backend: `npm run dev` (Port 4000)
   - AI Service: `npm run dev` (Port 4001)

## Deployment (AWS EKS)

Use the manifests in `k8s/` directory.

1. **Build Docker specific images**
2. **Push to ECR**
3. **Apply manifests**
   ```bash
   kubectl apply -f k8s/
   ```

See `walkthrough.md` for detailed steps.
