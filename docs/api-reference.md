# GovProcure — API Reference

## Base URL

```
Development: http://localhost:5000/api
Production:  https://api.govprocure.in/api
```

## Authentication

All protected endpoints require a JWT token in the Authorization header:

```
Authorization: Bearer <access_token>
```

---

## Endpoints

### Auth

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/auth/register` | Register new user | ❌ |
| POST | `/auth/login` | Login | ❌ |
| POST | `/auth/refresh` | Refresh token | ❌ |
| POST | `/auth/verify-dpiit` | Verify DPIIT number | ✅ |
| POST | `/auth/logout` | Logout | ✅ |

### Startups

| Method | Endpoint | Description | Auth | Roles |
|--------|----------|-------------|------|-------|
| GET | `/startups` | List verified startups | ✅ | All |
| GET | `/startups/:id` | Get startup profile | ✅ | All |
| PUT | `/startups/:id` | Update profile | ✅ | Startup (own) |
| POST | `/startups/solutions` | List a new solution | ✅ | Startup |
| GET | `/startups/:id/solutions` | Get startup's solutions | ✅ | All |

### Challenges

| Method | Endpoint | Description | Auth | Roles |
|--------|----------|-------------|------|-------|
| GET | `/challenges` | List all challenges | ✅ | All |
| GET | `/challenges/:id` | Get challenge details | ✅ | All |
| POST | `/challenges` | Post new challenge | ✅ | Department |
| PUT | `/challenges/:id` | Update challenge | ✅ | Department (own) |
| DELETE | `/challenges/:id` | Close challenge | ✅ | Department (own) |

### Marketplace

| Method | Endpoint | Description | Auth | Roles |
|--------|----------|-------------|------|-------|
| GET | `/marketplace/search` | Search solutions/startups | ✅ | All |
| GET | `/marketplace/match/:challengeId` | AI-powered matching | ✅ | Department |
| GET | `/marketplace/recommend` | Recommendations | ✅ | All |

### Pilots

| Method | Endpoint | Description | Auth | Roles |
|--------|----------|-------------|------|-------|
| POST | `/pilots` | Initiate a pilot | ✅ | Department |
| GET | `/pilots/:id` | Get pilot details | ✅ | Startup, Department |
| PUT | `/pilots/:id/milestone` | Update milestone | ✅ | Startup |
| POST | `/pilots/:id/evaluate` | Submit evaluation | ✅ | Evaluator |
| GET | `/pilots/:id/report` | Generate report | ✅ | All |

### Procurement

| Method | Endpoint | Description | Auth | Roles |
|--------|----------|-------------|------|-------|
| POST | `/procurement` | Initiate procurement | ✅ | Department |
| GET | `/procurement/:id` | Get status | ✅ | All |
| PUT | `/procurement/:id/stage` | Advance stage | ✅ | Department, Finance |
| POST | `/procurement/:id/sign` | Digital signature | ✅ | Department |
| GET | `/procurement/:id/audit` | Blockchain audit trail | ✅ | All |

### Analytics

| Method | Endpoint | Description | Auth | Roles |
|--------|----------|-------------|------|-------|
| GET | `/analytics/dashboard` | Platform KPIs | ✅ | Admin |
| GET | `/analytics/dept/:id` | Department analytics | ✅ | Department, Admin |
| GET | `/analytics/startup/:id` | Startup analytics | ✅ | Startup, Admin |
| GET | `/analytics/heatmap` | Maharashtra heatmap | ✅ | All |

---

## Response Format

### Success
```json
{
  "success": true,
  "data": { ... },
  "message": "Success"
}
```

### Error
```json
{
  "success": false,
  "message": "Error description",
  "errors": { ... }
}
```

### Paginated
```json
{
  "success": true,
  "data": [ ... ],
  "pagination": {
    "total": 100,
    "page": 1,
    "limit": 20,
    "totalPages": 5,
    "hasMore": true
  }
}
```
