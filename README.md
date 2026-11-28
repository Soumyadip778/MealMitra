# MealMitra — Predict surplus before it exists
Food demand forecasting and surplus redistribution. Team Code Alchemist · HackNation · Sustainability & Social Impact.

**Loop:** Log meals → Predict demand → List surplus (4-hour safety lock) → Verified NGOs claim → Track impact.

## Stack
React + Vite · Node + Express · MongoDB (Mongoose) · JWT auth

## Run locally
```bash
# 1. Backend
cd backend
npm install
cp .env.example .env          # set MONGO_URI and JWT_SECRET
npm run seed                  # demo users + 8 weeks of synthetic meal logs
npm run dev                   # http://localhost:5000/api/health

# 2. Frontend (new terminal)
cd frontend
npm install
npm run dev                   # http://localhost:5173
```
Demo logins (after seeding): `admin@mealmitra.test / admin123` · `kitchen@mealmitra.test / kitchen123` · `ngo@mealmitra.test / ngo12345`

## Demo script
1. Kitchen: see the forecast, log a meal, list surplus (countdown starts). Try listing food cooked 5 h ago: it is rejected.
2. NGO: claim the listing (atomic, re-checked against the safe window), then mark it picked up.
3. Register a new NGO: it cannot claim until the admin approves it.
4. Impact cards update from real claims.

## API (all under /api)
| Route | Who | Purpose |
|---|---|---|
| POST /auth/register, /auth/login · GET /auth/me | public / any | Accounts |
| GET /batches · GET /batches/mine · POST /batches · DELETE /batches/:id | ngo+admin / kitchen | Surplus listings |
| POST /claims/:id · GET /claims/mine · PATCH /claims/:id/picked-up | ngo (approved) | Claiming |
| GET/POST /meal-logs | kitchen | Prepared vs eaten |
| GET /forecast?mealType=&eventTag= | kitchen | Next-day forecast |
| GET /impact | any | Meals, cost, CO₂e |
| GET /admin/ngos/pending · PATCH /admin/ngos/:id/approve\|reject | admin | NGO verification |

## Honest notes (read before presenting)
- **Data is synthetic** (flagged `synthetic: true`). The forecast accuracy shown is a backtest on that data and is optimistic. It is not a real-world claim.
- **Forecast** = average of the last 4 same-weekday meals × an event adjustment. It is a simple, explainable statistical method, not machine learning.
- **4-hour window** is our configurable default in `backend/src/config/rules.config.js`. It is not an FSSAI-mandated number. Records captured per donation follow the fields in FSSAI's Surplus Food Regulations, 2019.
- **Assumptions to replace or cite:** ₹40/meal, 2.5 kg CO₂e/meal, event multipliers, 5% prep buffer.
- Landing page photos: add `hero.jpg` and `step-1.jpg`…`step-4.jpg` to `frontend/public/images/`.

## References
FSSAI (Recovery and Distribution of Surplus Food) Regulations, 2019 · FSSAI Save Food Share Food (sharefood.fssai.gov.in) · FAO; UNEP Food Waste Index 2024; SOFI.
