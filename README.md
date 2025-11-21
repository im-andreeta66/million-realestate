
# Million Real Estate

Million Real Estate is a small full-stack project to list and search properties.  

- **Backend:** .NET 8 Web API + MongoDB  
- **Frontend:** Next.js 16 (App Router) + React + Tailwind CSS  
- **Database:** MongoDB (Docker)

---

## 1. Project Structure

```
.
├── million-realestate-service/           # Backend (.NET + MongoDB)
│   ├── Million.RealEstate.Service.sln
│   ├── src
│   │   ├── Million.RealEstate.Domain          # Entities (Property, Owner, PropertyImage, etc.)
│   │   ├── Million.RealEstate.Application     # DTOs, Services, Interfaces, Mapping
│   │   ├── Million.RealEstate.Infrastructure  # Mongo Repositories, Persistence, Settings
│   │   └── Million.RealEstate.Api             # ASP.NET API (Controllers, DI, Program)
│   └── test
│       └── Million.RealEstate.Api.Tests       # NUnit tests for Application layer
└── million-realestate-web/               # Frontend (Next.js)
    ├── app
    │   ├── page.tsx                        # Home (filters + list)
    │   ├── properties/[id]/page.tsx        # Property details
    │   ├── loading.tsx                     # Skeleton loader
    │   └── error.tsx                       # Global error UI
    ├── components
    │   ├── filters/PropertyFilters.tsx
    │   ├── properties/PropertyCard.tsx
    │   ├── properties/Pagination.tsx
    │   └── ui/Loader.tsx
    ├── lib
    │   ├── api.ts                          # API client
    │   └── __tests__/api.test.ts           # Jest API tests
    └── components/properties/__tests__/PropertyCard.test.tsx
```

---

## 2. Backend Setup (.NET)

### Requirements

- .NET 8 SDK  
- Docker  
- MongoDB running locally


```
docker run -d --name mongo   -p 27017:27017   mongo
```

### Run API

```
cd million-realestate-service
dotnet restore
dotnet build
dotnet run --project src/Million.RealEstate.Api/Million.RealEstate.Api.csproj

http://localhost:5059/api/Properties
```

---

## 3. API Usage

### Filter properties

```
curl "http://localhost:5059/api/Properties?name=beach&minPrice=200000&page=1&pageSize=5"
```

### Get property by ID

```
curl "http://localhost:5059/api/Properties/123abc"
```

### Query parameters

| Parameter | Type | Description |
|----------|------|-------------|
| name | string | Find by partial name |
| address | string | Find by partial address |
| minPrice | decimal | Minimum price |
| maxPrice | decimal | Maximum price |
| page | int | Page number (default 1) |
| pageSize | int | Items per page (default 10, max 50) |

---

## 4. Frontend Setup (Next.js)

### Requirements

- Node.js 18+
- npm

### Run frontend

```
cd million-realestate-web
npm install
npm run dev

http://localhost:3000
```

---

## 5. Tests

### Backend Tests (.NET)

```
cd million-realestate-service
dotnet test
```

### Frontend Tests (Jest)

```
cd million-realestate-web
npm test
```



