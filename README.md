# OpenFlux ZMK Studio Keyboard Extension

OpenFlux SDK v1 standalone device extension for ZMK Studio wireless/split keyboards over WebSerial and BLE GATT.

## Extension Metadata (OpenFlux SDK v1)

- **Repository**: `OpenFlux-Hub/ext-zmk-keyboard`
- **Extension ID**: `zmk-keyboard`
- **Type**: `device`
- **Version**: `0.3.0`
- **SDK API Version**: `1`
- **Entry**: `./src/index.js`
- **Permissions**: `webserial`, `webbluetooth`, `storage`, `notify`


## Self-Contained Architecture

This repository is a standalone Git repository with zero parent-directory (`../../`) imports.
Shared host dependencies (`react`, `lucide-react`, and `@openflux/ui-kit`) are externalized by
`build-afext.mjs` and resolved at runtime via `globalThis.__ASTRAFLUX_HOST_SHARED__`.

## Build & Verify (Local)

From an OpenFlux-HUB workspace:

```bash
node source/tools/build-afext.mjs ../ext-repos/ext-zmk-keyboard
```

This compiles `src/index.js` into a single-file ESM `entry.mjs`, runs all 6 `verify-ext.mjs`
compliance gates, and packs a signed or unsigned `.afext` archive.
