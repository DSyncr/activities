# DSyncr Activities

Official activity definitions for [Syncr](https://github.com/Clawb1t/Syncr) — scraper rules, metadata, logos, and Discord presence formatters.

The Firefox extension and native host fetch activity files from this repository at runtime. You do not need a new extension release to add or update most activities.

## Repository layout

```
extension/activities/
  registry.json          # master list of activity IDs
  {id}/
    metadata.json        # name, logo, URL patterns, settings schema
    scraper.json         # declarative scraper rules (Scraper Engine v2)
    logo.png             # Discord large image (also used in the popup)

native-host/activities/
  {id}/
    presence.js          # Discord Rich Presence formatter (Activity SDK)
  _template/
    presence.js          # copy-paste starter for new activities
```

## Contributing

1. Add your activity ID to `extension/activities/registry.json`.
2. Add `metadata.json`, `scraper.json`, and a logo under `extension/activities/{id}/`.
3. Add `native-host/activities/{id}/presence.js` using the Activity SDK.
4. Open a pull request against this repository.

See the [Syncr docs](https://github.com/Clawb1t/Syncr/blob/main/docs/activities.md) and [Activity SDK](https://github.com/Clawb1t/Syncr/blob/main/native-host/ACTIVITY_SDK.md) in the main extension repo for schema details.

## Validation

From the main Syncr repo (with this repo cloned as a sibling at `../GitHub/activities`, or with `SYNCR_ACTIVITIES_EXT` set):

```bash
node scripts/validate-scraper.js
node scripts/verify-resolve.js
```

## Raw URLs

After merging to `main`, files are available at:

`https://raw.githubusercontent.com/DSyncr/activities/main/extension/activities/...`

`https://raw.githubusercontent.com/DSyncr/activities/main/native-host/activities/...`
