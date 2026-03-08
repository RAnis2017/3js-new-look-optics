# 3JS Optical Shop Project Plan

## Summary

- Build a production web app with React + TypeScript + React Three Fiber for a 3D optical store and Node + PostgreSQL for catalog, list/cart, COD checkout, and admin operations.
- Visual style: modern futuristic monochrome (white/black/grey), cinematic lighting, responsive desktop/mobile controls.
- Primary customer flow: enter 3D store, browse shelf categories, inspect frame cards, add to list/cart, place COD order, walk to mirror hotspot, open camera try-on with face tracking.
- Delivery model: strict incremental phases with small focused commits, CI checks on each push, and release tags per phase.

## Phased Implementation

### Phase 0: Repo and engineering baseline

1. Initialize git in this folder, create/push new public GitHub repo, set `main` branch.
2. Scaffold web + api workspaces.
3. Add lint/format/typecheck/test scripts.
4. Add CI pipeline.

Target commit slices:

- `chore: initialize git + base README`
- `chore: scaffold web/app/api workspaces`
- `chore: add lint/format/typecheck and pre-commit hooks`
- `ci: add github actions for build/test/lint`

### Phase 1: 3D store shell

1. Create base 3D store scene (room, shelves, lighting, postprocessing).
2. Add camera-only movement (desktop + mobile), collision bounds.
3. Add responsive HUD (categories, list badge, mirror prompt).
4. Add quality presets and fallback controls.

Target commit slices:

- `feat(scene): add base store environment and lighting`
- `feat(nav): add camera controls with collision bounds`
- `feat(ui): add responsive HUD and interaction prompts`
- `perf(scene): add quality presets for mobile/desktop parity`

### Phase 2: Catalog engine + modular frame rendering

1. Define product framework for image-driven frames with metadata.
2. Render shelf collection dynamically by category.
3. Add catalog DB schema + API endpoints + seed data.
4. Add product details overlays.

Target commit slices:

- `feat(data): add product/category schema and seed script`
- `feat(api): add catalog endpoints with filtering`
- `feat(3d): render shelf products from live catalog`
- `feat(ui): category filters and product info panel`

### Phase 3: List/cart + COD checkout

1. Implement add/remove/update list/cart with session persistence.
2. Build COD checkout form and order confirmation flow.
3. Add backend order lifecycle and admin visibility.

Target commit slices:

- `feat(cart): add list/cart state and persistence`
- `feat(api): add order and cart endpoints`
- `feat(checkout): build COD flow and validations`
- `feat(admin): add basic order management view`

### Phase 4: Mirror zone + AR try-on

1. Add mirror hotspot in 3D scene with transition.
2. Integrate browser camera + MediaPipe face landmarks.
3. Overlay selected frame with smoothing/calibration controls.
4. Handle permission/errors/no-face fallback UX.

Target commit slices:

- `feat(mirror): add in-store mirror trigger and transition`
- `feat(ar): integrate face tracking and frame overlay`
- `feat(ar): add tracking stabilization and calibration controls`
- `feat(ar): add fallback/permission/error UX`

### Phase 5: Built-in admin for catalog ops

1. Add secure admin auth + role guard.
2. Add product/category CRUD.
3. Add frame image upload and metadata editor.
4. Add publish/unpublish and stock workflow.

Target commit slices:

- `feat(admin-auth): secure admin login and role guard`
- `feat(admin-products): product/category CRUD`
- `feat(admin-assets): upload + metadata editor`
- `feat(admin-workflow): publish/unpublish and stock controls`

### Phase 6: Production hardening and launch

1. Harden security (validation, rate limits, CORS, headers, audit logs).
2. Add observability (logs, metrics, error tracking).
3. Add launch runbook, release process, and backup/migration strategy.

Target commit slices:

- `chore(security): harden API and admin endpoints`
- `chore(obs): add logging, metrics, and error tracking`
- `docs(launch): operational runbook and rollout checklist`
- `release: v1.0.0`

## Key Data Contracts

- `Product`: id, slug, name, brand, categoryId, price, currency, imageFront, imageSide, imageThumb, stock, published, tryOnConfig.
- `TryOnConfig`: landmarkPreset, scale, xOffset, yOffset, rotationOffset, smoothing.
- `Category`: id, name, slug, displayOrder, active.
- `Cart`: sessionId, items[{productId, qty}], subtotal.
- `OrderCOD`: id, customerName, phone, address, city, notes, items, total, status, createdAt.

Initial API surface:

- `GET /api/v1/categories`
- `GET /api/v1/products`
- `POST /api/v1/cart/items`
- `DELETE /api/v1/cart/items/:productId`
- `POST /api/v1/orders/cod`
- `GET /api/v1/admin/orders`
- `POST /api/v1/admin/products`
- `PATCH /api/v1/admin/products/:id`

## Acceptance Criteria

- 3D navigation works on desktop and mobile with collision limits.
- Category filtering and shelf rendering behave correctly for seed and admin-added products.
- Cart/list persists across refresh; COD order is validated and stored.
- Mirror flow opens only at hotspot; camera permissions and no-face conditions are handled.
- Admin CRUD updates storefront data without redeploy.
- CI blocks merges on lint, typecheck, tests, and key E2E path.

## Assumptions

- COD is the only payment method in v1.
- Guest checkout in v1; account system deferred.
- Camera video processing is client-side.
- Region/currency starts single-market and is configurable.
- Deployment baseline: static frontend + containerized API + managed PostgreSQL.

## Execution Log

- [x] Plan documented.
- [ ] Phase 0 completed.
- [ ] Phase 1 completed.
- [ ] Phase 2 completed.
- [ ] Phase 3 completed.
- [ ] Phase 4 completed.
- [ ] Phase 5 completed.
- [ ] Phase 6 completed.
