# Module Feature Manager Removal

## Status

`Module Feature Manager` has been removed from the active Hicom Retail runtime on `site1.local`.

Its legacy role was to temporarily hold cross-module feature toggles while module boundaries were still being finalized.

## Why It Existed

It allowed early UI guard implementations to move forward before every module had its own dedicated Feature Manager.

## Why It Was Removed

The architecture is now fully module-owned.

Keeping legacy module-level toggles would make ownership less clear and increase migration cost later.

## New Architecture

All feature toggles are now owned by module-specific managers:

- Selling Feature Manager
- Buying Feature Manager
- Stock Feature Manager
- Accounts Feature Manager
- Manufacturing Feature Manager
- CRM Feature Manager
- Projects Feature Manager
- Support Feature Manager
- Assets Feature Manager
- Maintenance Feature Manager

## Runtime Result

- No active UI guard reads `Module Feature Manager`
- No active workspace sync reads `Module Feature Manager`
- No helper runtime mapping points to `Module Feature Manager`
- Runtime ownership is now fully handled by module-specific managers

Frozen module behavior was preserved during the migration by moving runtime references first and deleting the doctype only after the runtime audit passed.
