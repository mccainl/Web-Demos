# Confirmed VAT-inclusive taxi calculators — 27 December 2026

The owner supplied the customer's final confirmation: all stated amounts include VAT. Six local brands use €4.50 start + €1.75/km. Groepsvervoer24 and Uitgaansbusje use €8.70 start + €3.00/km; the final €3 correction supersedes the initial €2 message. This resolves the tariff/VAT gate recorded on 26 December. The private screenshots are not published in the repository.

## Implementation

- docs/taxi-fare-settings.json maps all eight sites to exactly one confirmed tariff group. All figures include VAT; no additional VAT is added and no VAT percentage is inferred.
- docs/taxi_customer_updates.py supplies the site-specific markup and integer-cent rate attributes. The calculator appears on the homepage, tariff page and booking page; the trip form shows its rate and a calculator link. Existing brand palettes, layouts, unique media, partnership pages, no-arrow rule and MCCAI credit remain intact.
- docs/taxi-fare-calculator.js validates a visitor-entered one-way distance (positive, up to 2,000 km, maximum three decimals, comma or decimal point). Integer metre arithmetic rounds the distance charge once to the nearest cent, then adds the start fare. It reads rates from generated configuration and fails closed on invalid/missing rates; there is no hardcoded standard-rate fallback.
- Output gives an inclusive-VAT estimate and breakdown. Input changes clear stale results and request links; errors are accessible and safe text rendering is used. A normalised distance can carry to the booking-page calculator via a local query parameter. No request is sent, no storage/API is used and no payment or invoice is created. Native form submission remains blocked by the existing CSP; controls enable only after listeners and a valid tariff attach.

## Boundary that remains

This is a **kilometre-entry calculator**, not automatic address-to-driving-distance routing. The label explicitly tells the visitor to enter their own distance. That separate integration remains unimplemented. Price and availability are personally confirmed. Return journeys, waiting, stops and vehicle requirements are not assigned invented prices or availability promises.

## Verification and release

Unit and DOM fixtures cover both groups (10 km: €22.00 / €38.70), decimal comma, cent rounding, bounds, invalid tariff, native-submit prevention, prefill, safe errors and stale-result/link clearing. Page checks cover the right configuration and inclusive-VAT wording on all 24 calculator surfaces. Existing trip-request fixtures are retained. Production deployments, source/rollback IDs, live-file and browser results will be recorded after publication. Physical-device testing, field performance and owner aesthetic approval are not established by these checks.
