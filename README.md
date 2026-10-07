# La Receta — Recipe Composition & Management System

> **Inter IIT Tech Meet 15.0 — Developers Selection Task**  
> **Submitted by:** Aditya Banerjee  
> **Roll No.:** 25NA10016  

---

## 🌟 Executive Summary

**La Receta** is a full-stack **Recipe Composition & Management System** designed around the core concept of **recipe reuse**. Unlike traditional recipe applications where dishes consist only of flat lists of raw ingredients, La Receta allows any recipe to use **previously defined recipes** as components (e.g. *Pizza Margherita* uses *Pizza Sauce* and *Pizza Dough*, which themselves consist of tomatoes, garlic, flour, yeast, and herbs).

The application features **arbitrary recursive nesting**, **automatic ingredient rollup & scaling**, **circular dependency prevention**, and a **custom Mediterranean culinary editorial interface** with a dual-mode interactive composition map.

---

## 📐 System Architecture

```mermaid
graph TD
    Client["Client Interface (Next.js 16 / React 19)"]
    API["Express REST API (Node.js Server)"]
    Auth["JWT Auth Middleware"]
    Engine["Recursive Expansion Engine (recipeExpansion.js)"]
    DB[("MongoDB Database (Mongoose ODM)")]

    Client -->|HTTP / JSON API| API
    API --> Auth
    API --> Engine
    Engine -->|DFS Rollup & BFS Cycle Check| DB
    API -->|CRUD & Aggregation| DB

    subgraph Backend Core
        API
        Auth
        Engine
    end

    subgraph Data Layer
        DB
    end
```

---

## ✨ Features Implemented

### 1. Arbitrary Recipe Composition & Nesting
- Support for recipes containing both **raw ingredients** and **sub-recipes** as sub-components.
- Unconstrained nesting depth without artificial level limits.

### 2. Recursive Ingredient Rollup & Scaling
- **Aggregated Raw Ingredient Calculation**: Automatically unwinds all nested sub-recipes to compute the net total raw ingredients required for any dish.
- **Serving Scaling**: Dynamically scales ingredient quantities proportionally based on desired serving sizes (`GET /api/recipes/:id/ingredients?servings=N`).
- **Deduplication**: Automatically groups identical ingredients by ID and unit across different branches of the composition graph.

### 3. Circular Dependency Prevention
- **Cycle Detection Algorithm**: Utilizes a Breadth-First Search (BFS) graph traversal (`wouldAddingRecipeCreateCycle`) to reject any attempt to add a sub-recipe that would create a closed loop (e.g. `Recipe A → Recipe B → Recipe C → Recipe A`).
- **Runtime Depth Safety**: Guarded Depth-First Search (DFS) traversal throws descriptive errors if cycle anomalies occur.

### 4. Interactive Recipe Explorer & Composition Map
- **Dual-Mode Visualization**:
  - **Composition Map (Visual Graph)**: Interactive tree displaying component relationships with food image thumbnails, quantity tags, and category highlights.
  - **Compact Tree (Hierarchical Tree)**: Lightweight collapsible view for deep compositions.
- Direct navigation into nested component sub-recipes.

### 5. Full Recipe & Pantry Management (CRUD)
- **Recipe Management**: Create, edit, and delete custom recipes with category, prep time, cook time, instructions, servings, and public/private visibility.
- **Dynamic Component Editor**: Add/remove raw ingredients or sub-recipes, modify quantities, and adjust units in real time.
- **Pantry Index**: Full catalog of raw ingredients categorized into Grains, Fresh Produce, Spices, Dairy, Oils, and Meat.

### 6. Authentication & User Workspaces
- **JWT-Based Authentication**: Secure User Registration, Login, and Session Persistence.
- **My Kitchen Workspace**: Filter user's created recipes, saved favorite recipes, and private drafts.
- **Role-Based Access Control**: Only recipe owners can modify or delete their recipes; public recipes are accessible to all users.

### 7. Full Dataset Seeding
- Pre-seeded dataset featuring **55 recipes** and **71 raw ingredients** from JSON datasets with complete recipe-to-recipe relational links (61 links) and high-resolution cover images.

---

## 🛠️ Technology Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend Framework** | Next.js 16 (App Router, Turbopack) & React 19 |
| **Styling & Aesthetics** | Tailwind CSS v4, Lucide React Icons, Cormorant Garamond & Plus Jakarta Sans fonts |
| **Backend Framework** | Node.js & Express.js |
| **Database & ODM** | MongoDB & Mongoose ODM |
| **Authentication** | JSON Web Tokens (`jsonwebtoken`) & `bcryptjs` password hashing |
| **Containerization** | Docker Compose |

---

## 📁 Project Structure

```text
mama-coco-laReceta/
├── README.md                      # Project documentation
├── docker-compose.yml             # Local MongoDB Docker orchestration
├── backend/                       # Node.js + Express REST API Server
│   ├── data/                      # Initial JSON seed datasets
│   │   ├── ingredients.json       # 71 raw ingredients catalog
│   │   └── recipes.json           # 55 nested recipe definitions
│   ├── scripts/
│   │   └── seed.js                # Database sync and seeding script
│   ├── src/
│   │   ├── config/                # Database connection setup
│   │   ├── controllers/           # API handlers (Recipe, Ingredient, Auth)
│   │   ├── middleware/            # JWT authentication middleware
│   │   ├── models/                # Mongoose schemas (User, Ingredient, Recipe)
│   │   ├── routes/                # Express router endpoints
│   │   └── utils/                 # Expansion, DFS rollup & BFS cycle detection logic
│   ├── package.json
│   └── .env.example               # Backend environment template
└── frontend/                      # Next.js 16 Web Application
    ├── app/                       # App router pages & layouts
    │   ├── create-recipe/         # Recipe creation & editor page
    │   ├── ingredients/           # Pantry index & ingredient details
    │   ├── my-kitchen/            # Personal recipes & saved collection
    │   ├── recipes/               # Recipe explorer, detail & edit pages
    │   ├── globals.css            # Global CSS variables & color system
    │   └── layout.js              # Root layout & living background wrapper
    ├── components/                # Reusable UI components
    │   ├── CompositionMap.jsx     # Interactive dual-mode visual tree component
    │   ├── RecipeCard.jsx         # Culinary card component with quick inspect modal
    │   ├── TotalIngredientsList.jsx # Scaled rollup ingredient table
    │   ├── Navbar.jsx             # Editorial warm light ivory navbar
    │   └── LivingBackground.jsx   # Parallax botanical background illustration
    ├── lib/                       # API client, recipe image registry, and helper utilities
    ├── package.json
    └── .env.example               # Frontend environment template
```

---

## 🚀 Setup & Installation Instructions

### Prerequisites
- **Node.js**: `v18.0.0` or higher
- **npm**: `v9.0.0` or higher
- **MongoDB**: Local MongoDB instance (`mongodb://localhost:27017`) OR Docker

---

### Step 1: Clone the Repository
```bash
git clone https://github.com/aditohates-bugs/mama-coco-laReceta.git
cd mama-coco-laReceta
```

---

### Step 2: Database Setup (Using Docker or Local MongoDB)

#### Option A: Using Docker Compose
```bash
docker compose up -d
```
*This starts a local MongoDB container running on port `27017`.*

#### Option B: Local MongoDB
Ensure your local MongoDB service is running on `mongodb://localhost:27017`.

---

### Step 3: Backend Setup & Data Seeding

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create the environment configuration file:
   ```bash
   cp .env.example .env
   ```

4. Seed the database with 55 recipes and 71 ingredients:
   ```bash
   npm run seed
   ```
   *Output:*
   ```text
   Connected to MongoDB. Syncing the complete library datasets...
   Synced 55 recipes and 71 ingredients.
   Preserved 61 recipe-to-recipe relationships.
   Existing recipe image mappings matched 55/55 recipes.
   ```

5. Start the backend dev server:
   ```bash
   npm run dev
   ```
   *Backend REST API running at `http://localhost:5000`.*

---

### Step 4: Frontend Setup

1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create the environment configuration file:
   ```bash
   cp .env.example .env.local
   ```

4. Start the frontend dev server:
   ```bash
   npm run dev
   ```
   *Frontend application running at `http://localhost:3000`.*

---

## 🔐 Environment Variables

### Backend (`backend/.env`)
| Variable | Default Value | Description |
| :--- | :--- | :--- |
| `PORT` | `5000` | Port for the Express backend server |
| `MONGO_URI` | `mongodb://localhost:27017/recipe_db` | MongoDB connection URI |
| `JWT_SECRET` | `sonion` | Secret key used for signing JWT authentication tokens |
| `JWT_EXPIRES_IN` | `5d` | Duration before JWT tokens expire |
| `CLIENT_URL` | `http://localhost:3000` | Allowed origin URL for CORS |

### Frontend (`frontend/.env.local`)
| Variable | Default Value | Description |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_API_URL` | `http://localhost:5000/api` | Base URL pointing to backend API |

---

## 📡 API Documentation

### 🔑 Authentication Endpoints
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Public | Register a new user account |
| `POST` | `/api/auth/login` | Public | Authenticate user & receive JWT token |
| `GET` | `/api/auth/me` | Private | Retrieve authenticated user profile |

---

### 📖 Recipe Endpoints
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/recipes` | Public | Fetch recipes (supports `search`, `category`, `owner`, `saved`) |
| `GET` | `/api/recipes/:id` | Public | Fetch detailed recipe by ID with populated components |
| `POST` | `/api/recipes` | Private | Create a new recipe |
| `PUT` | `/api/recipes/:id` | Private (Owner) | Update an existing recipe |
| `DELETE` | `/api/recipes/:id` | Private (Owner) | Delete a recipe |
| `POST` | `/api/recipes/:id/save` | Private | Toggle save/bookmark recipe |

---

### 🌳 Composition & Recursive Endpoints
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/recipes/:id/tree` | Public | Returns recursive hierarchical component tree for visualization |
| `GET` | `/api/recipes/:id/ingredients` | Public | Calculates consolidated & scaled raw ingredients list (`?servings=N`) |
| `POST` | `/api/recipes/:id/components` | Private (Owner) | Append a new ingredient or sub-recipe component (with cycle check) |
| `DELETE` | `/api/recipes/:id/components/:componentId` | Private (Owner) | Remove a component from a recipe |

---

### 🥬 Ingredient Endpoints
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/ingredients` | Public | List all pantry raw ingredients |
| `GET` | `/api/ingredients/:id` | Public | Fetch raw ingredient details & usage across recipes |
| `POST` | `/api/ingredients` | Private | Add a new raw ingredient to the pantry catalog |

---

## 🗄️ Database Schema & Design

MongoDB was selected for its native document structure, allowing clean representation of polymorphic component arrays within recipes.

### 1. `Recipe` Schema
```js
const componentSchema = new Schema({
  type: { type: String, enum: ['ingredient', 'recipe'], required: true },
  ingredient: { type: Schema.Types.ObjectId, ref: 'Ingredient' },
  recipe: { type: Schema.Types.ObjectId, ref: 'Recipe' },
  quantity: { type: Number, required: true },
  unit: { type: String, required: true }
});

const recipeSchema = new Schema({
  sourceId: { type: String, default: null },
  name: { type: String, required: true },
  description: String,
  servings: { type: Number, default: 1 },
  category: { type: String, default: 'Main Course' },
  prepTime: { type: Number, default: 15 },
  cookTime: { type: Number, default: 20 },
  image: String,
  owner: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  visibility: { type: String, enum: ['public', 'private'], default: 'public' },
  components: [componentSchema],
  instructions: [String],
  savedBy: [{ type: Schema.Types.ObjectId, ref: 'User' }]
}, { timestamps: true });
```

### 2. `Ingredient` Schema
```js
const ingredientSchema = new Schema({
  sourceId: { type: String, default: null },
  name: { type: String, required: true, unique: true },
  category: { type: String, default: 'Pantry Extras' },
  defaultUnit: { type: String, default: 'g' },
  createdBy: { type: Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });
```

### 3. `User` Schema
```js
const userSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  bio: String
}, { timestamps: true });
```

---

## 🎨 Design Decisions & Identity

1. **Warm Golden-Yellow Editorial Aesthetics**:
   - Designed around a **digital culinary library** concept rather than a generic SaaS dashboard.
   - Body Background: `#F5E8B2` warm golden yellow.
   - Navbar Surface: `#F7F1E3` light warm ivory cream.
   - Cards & Modals: `#FBF7E9` soft ivory with `#D9CC9E` borders.
   - Accents: `#C96E4D` terracotta primary and `#69785A` olive secondary.

2. **Cycle Prevention at Mutation Time**:
   - Cycle detection runs before saving sub-recipe modifications (`wouldAddingRecipeCreateCycle`), returning an instant HTTP 400 error if adding a sub-recipe would form a loop.

3. **Dual-Mode Composition Map**:
   - Seamlessly switches between a visual branching map for compact dishes and a compact collapsible tree for deeply nested compositions (>15 nodes or >3 levels depth).

---

## 💡 Assumptions Made

1. **Unit Compatibility & Scaling**:
   - Serving scaling is assumed to be linear relative to requested portions.
   - Identical raw ingredients with identical units are summed together during recursive rollup.

2. **Access Control**:
   - Unauthenticated visitors have read access to public recipes, pantry ingredients, and visual composition maps.
   - Authenticated users can create, edit, delete, and save recipes.

---

## 🚢 Deployment Instructions

### Production Docker Build
To package and run the entire stack in production mode:
```bash
docker compose up -d --build
```

### Manual Cloud Hosting (e.g. Vercel + Render / AWS)
- **Backend**: Deploy Node.js server to Render / Railway with environment variables (`MONGO_URI`, `JWT_SECRET`, `CLIENT_URL`).
- **Database**: Host MongoDB database instance on MongoDB Atlas.
- **Frontend**: Deploy Next.js frontend to Vercel with environment variable `NEXT_PUBLIC_API_URL`.

---

## 👤 Author Information

- **Name:** Aditya Banerjee  
- **Roll No.:** 25NA10016  
- **Event:** Inter IIT Tech Meet 15.0 — Developers Selection Task  
