# ReachInbox Onebox – Mock Backend

This is the **mock backend server** for the ReachInbox Onebox assignment.  
It simulates multiple email accounts, real-time email data, and supports filtering and categorization.

---

## 🚀 Tech Stack
- **Node.js** (v18+)
- **Express.js**
- **CORS** for frontend access
- **UUID** for unique email IDs
- (Optional) **Docker setup** for Elasticsearch and Qdrant

---

## ⚙️ Setup Instructions

### 🧩 1️⃣ Clone Repository
```bash
git clone https://github.com/<your-username>/reachinbox-onebox-backend.git
cd reachinbox-onebox-backend

⚙️ 2️⃣ Install Dependencies 
npm install 

▶️ 3️⃣ Run the Server 
npm start 

The server runs on:
👉 http://localhost:5000
You can change the port or other configs inside .env (if needed).

🧠 4️⃣ (Optional) Run Docker Services
If you want to simulate full backend AI/search capabilities, start Docker:
docker-compose up -d 
This starts:
Elasticsearch → http://localhost:9200
Qdrant → http://localhost:6333
(You can ignore this step if only using mock data.)

🌐 API Endpoints
Method	Endpoint	Description
GET	/api/accounts	Get all email accounts
GET	/api/emails	Get all emails
GET	/api/emails?accountId=acc1	Filter emails by account
GET	/api/emails/:id	Get single email details 

🧪 Example Response 
{
  "id": "3c2f23da-b7a4-4d5a-b3cf-62ff927c8b29",
  "accountId": "acc1",
  "folder": "INBOX",
  "subject": "Interested in a demo",
  "body": "Hi — we would like a product demo next week.",
  "from": "alice@company.com",
  "aiCategory": "Interested"
}

🧰 Environment Variables (.env)
Create a .env file in the backend/ directory and add:
PORT=5000 

🌍 Deployment
The backend is deployed on Render:
🔗 https://reachindoxbackend.onrender.com/api/emails 

👥 Author & Access

Author: Samba Raju
GitHub: samba38

Access granted to:

Mitrajit

Sarvagya-Chaudhary