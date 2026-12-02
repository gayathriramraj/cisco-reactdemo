# CommerceHub — React + Django training repository

A complete local classroom project with two modes. Start with React alone; then enable Django to demonstrate persistence. No database server, API key or account is required.

## 1. Open in VS Code

Extract the ZIP. In VS Code choose File > Open Folder and select CommerceHub (the folder containing inventory-ui and inventory-backend). Open Terminal > New Terminal. Commands below assume that you start in the CommerceHub folder. Install Node.js 22 LTS (22.12+ recommended), npm and Python 3.10–3.13 first. Check `node --version`, `npm --version`, `python --version` (or `python3 --version`).

## 2. React-only mode

```
cd inventory-ui
npm install
npm run dev
```

Open http://localhost:5173/ in a browser. The supplied .env has VITE_DATA_MODE=local. If your extractor hides the file, copy .env.example to .env. Try adding Mouse (1200, 20), searching, changing quantities and checking Dashboard. Refresh: changes disappear. No Django needed.

## 3. Start Django (second terminal)

Open a new terminal from the repository root, keeping React running.

```
cd inventory-backend
python -m venv .venv
```

On macOS/Linux: `source .venv/bin/activate` (use python3 instead of python to create the venv if required). On Windows PowerShell: `.venv\Scripts\Activate.ps1`. If script execution is blocked, use the venv interpreter directly (`.venv\Scripts\python.exe`) for the following Python commands.

```
python -m pip install -r requirements.txt
python manage.py migrate
python manage.py seed_products
python manage.py runserver
```

Open http://localhost:8000/api/products/ to see the browsable REST API. The migrations and all Django source files are already included; do not run startproject again.

## 4. Connect React

Edit inventory-ui/.env in VS Code:

```
VITE_DATA_MODE=api
VITE_API_BASE_URL=http://localhost:8000/api
```

Save. Stop the React server using Ctrl+C in its terminal, then run `npm run dev` again. Open http://localhost:5173/. The header now says Django API mode. Add a product, update stock and refresh: the changes remain in inventory-backend/db.sqlite3.

## 5. URLs

| URL | Purpose |
|---|---|
| http://localhost:5173/ | Dashboard |
| http://localhost:5173/products | Product search and stock |
| http://localhost:5173/add-product | Add product |
| http://localhost:8000/api/ | API root |
| http://localhost:8000/api/products/ | GET list / POST create |
| http://localhost:8000/api/products/1/ | GET / PATCH / PUT / DELETE product 1 (if it exists) |
| http://localhost:8000/api/products/1/adjust_stock/ | POST adjustment with {"change": 1} or {"change": -1} |

## 6. Teaching sequence

1. main.jsx mounts App inside BrowserRouter; index.html provides the root element.
2. ProductCard.jsx receives props from ProductsPage.jsx. Buttons call callback props.
3. App.jsx owns shared products state; setProducts creates a new array. Search uses useState and filter.
4. ProductForm.jsx uses controlled inputs, validation and onSave(product). App adds the new item. Navigate to Products to see it.
5. App.jsx declares routes; Dashboard derives counts from shared state.
6. Switch to API mode: useEffect retrieves data, productService.js sends HTTP requests, Django validates and persists records, React updates state from JSON.

### Read flow

Browser -> App/useEffect -> productService/getProducts -> GET /api/products/ -> Django router -> ProductViewSet -> ORM/SQLite -> ProductSerializer (services.is_in_stock) -> JSON -> setProducts -> page and cards.

### Write flow

ProductForm/onSubmit -> onSave -> App/addProduct -> POST /api/products/ -> serializer validation -> ORM INSERT -> 201 JSON -> setProducts -> UI. Stock buttons use POST /adjust_stock/ so the backend owns stock arithmetic; standard PATCH is also available for teaching HTTP updates, but the UI intentionally does not use absolute PATCH stock updates.

### Observe the API

Open browser Developer Tools (F12 or menu > Developer Tools) > Network > Fetch/XHR. Reload for GET; save for POST; click Add Stock for POST adjust_stock. OPTIONS preflight may appear. Inspect payload and response. Stop Django and reload React to observe error handling; restart Django and click Reload products.

## 7. Tests and troubleshooting

Backend, with the venv active: `python manage.py test`. Frontend, in inventory-ui: `npm run build`. These commands are provided for verification on your machine.

- npm not found: install Node.js and reopen VS Code.
- npm cannot find package.json: change to inventory-ui.
- manage.py not found: change to inventory-backend.
- No module named django: activate venv and install requirements.
- No such table: run migrate.
- CORS: use the exact http://localhost:5173 origin; both localhost and 127.0.0.1 on port 5173 are allowed. If port 5173 is busy, stop its other process before starting Vite.
- Failed to fetch: check Django URL, .env and both terminals; restart Vite after editing .env.
- Restart later: no need to install packages or seed again; activate the venv, run Django and Vite. SQLite persists unless you delete it.
- To switch back to React-only mode, set VITE_DATA_MODE=local and restart Vite. Django data stays intact.

## 8. Scope

Local training only. APIs are deliberately anonymous, DEBUG is enabled and the development secret is not secure. Do not expose this project to the internet. Authentication and authorization are separate advanced labs. No deployment configuration is included. Dependencies use bounded version ranges, not a generated lockfile. Stock adjustment uses database-side conditional arithmetic. General CRUD is available for demonstration, not hardened for production.
