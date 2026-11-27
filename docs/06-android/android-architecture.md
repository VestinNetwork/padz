# Android Architecture

## Proposed stack
Kotlin, Jetpack Compose, Coroutines/Flow, Retrofit or Ktor client, and a local persistence/cache layer selected during implementation.

## Layers
- UI: Compose screens and reusable design system.
- Presentation: ViewModels and immutable UI state.
- Domain: use cases and domain models.
- Data: repositories, API clients, DTO mapping, local cache.
- Platform: notifications, secure preferences for non-secret settings, connectivity.

## Screen groups
1. Home / market overview.
2. Discover / trending / search.
3. Token detail / charts / pools.
4. Wallet explorer (public address, read-only).
5. Risk detail and evidence.
6. Watchlists.
7. Alerts.
8. Research reports.
9. Settings and data-source status.

## UX requirements
Show loading, empty, partial, stale, and error states. Include chain/address context on every relevant screen. Make timestamps and units visible. Do not use color as the only risk indicator. Provide accessible labels and scalable text.

## Security
No seed phrase or private-key input. Do not embed provider API secrets. Use HTTPS, certificate/network security appropriate to deployment, and avoid logging wallet addresses unnecessarily.

## Testing
Unit-test ViewModels/use cases; screenshot-test key states; integration-test API mapping, pagination, and offline/error behavior.