# Kavalir Labs analytics

The site uses Basic Consent Mode v2 with GTM container `GTM-MGLMDN9G` and the existing GA4 web stream `G-0XNRQQCLPZ`. The website supplies sanitised page context and one business event, `generate_lead`, after Formspree confirms a successful submission. GA4 Enhanced Measurement handles supported interactions. [Google’s Basic Consent Mode instructions](https://developers.google.com/tag-platform/security/guides/consent?consentmode=basic)

Google supports direct `gtag.js` installation after the Google tag upgrade. For this stream, the direct URL serves the same published configuration as the GTM loader. A direct installation test missed the initial page view and duplicated an explicitly routed lead, with the old event tag falling back to the raw URL and referrer. Keep the existing GTM snippet as the sole installation and use the same property and stream to preserve historical data. [Google tag upgrade](https://support.google.com/tagmanager/answer/17079602) · [Direct installation](https://support.google.com/analytics/answer/17231523)

## Migration

1. In GTM, record the published version for rollback. Keep the Google destination tag for `G-0XNRQQCLPZ` triggered once per page by `kavalir_analytics_ready`, with default page views enabled. Keep the GA4 event tag for `generate_lead` triggered once per matching custom event. Both tags require `analytics_storage` and use the version 2 Data Layer Variables `DLV - page_location` and `DLV - page_referrer` for their corresponding parameters. Confirm that GA4 still marks `generate_lead` as a key event.
2. Pause the `consultation_click` tag and any `email_click`, `service_click`, `video_start`, `video_progress` and `video_complete` tags that exist in the workspace. Publish that version before enabling standard outbound clicks. After validation, retire those tags and their custom-event triggers. Delete `DLV - cta_location`, `DLV - service_slug`, `DLV - video_id` and `DLV - video_percent` wherever they exist and have no remaining references.
3. In GA4, open **Admin → Data streams → kavalirlabs.com → Enhanced measurement**. Enable **Enhanced measurement**, **Scrolls**, **Outbound clicks** and **File downloads**. Keep **Page views** on and turn off page changes based on browser history because the site loads a new document for each page. Keep **Site search**, **Form interactions** and **Video engagement** off. The site has no search, counts confirmed submissions separately and uses native HTML video. Filter the standard `click` event by link domain `calendly.com` to report consultation link clicks. [Enhanced Measurement events](https://support.google.com/analytics/answer/9216061)
4. In the same stream, confirm email redaction is enabled and add known sensitive query names such as `email`, `name`, `phone` and `message`. Keep user-provided data collection, Google Signals, User-ID, cross-domain linking, URL passthrough, ads personalisation and Ads integrations disabled. Keep `allow_google_signals` and `allow_ad_personalization_signals` false on the destination tag. Map page context and lead parameters only from the two sanitised variables. Keep outbound links, download URLs and their labels public and free of personal information. [GA4 data redaction](https://support.google.com/analytics/answer/13544947)
5. Deploy the site and verify the checks below. The existing page-view and lead tags work with both site versions, so they can be kept throughout the rollout. For rollback, restore the previous site deploy and any GTM version and stream settings changed during the rollout.

## Campaign links

Use standard UTMs on public landing links. GA4 reads the values from the sanitised `page_location`. A link such as `https://kavalirlabs.com/?utm_source=linkedin&utm_medium=organic_social&utm_campaign=December-launch&utm_content=hero` needs no registration.

Use up to 100 ASCII letters, digits, hyphens or underscores per value and begin with a letter or digit. Values retain their case. The filter drops phone-like numeric strings, other query parameters, click IDs and fragments. Use shared campaign labels and exclude names, contact details and per-recipient identifiers. A label that looks like a public token can still contain personal information. The referrer carries only a recognised origin. [Campaign attribution](https://support.google.com/analytics/answer/11242841) · [Google’s guidance on personal information](https://support.google.com/analytics/answer/6366371)

## Verify the deployment

Use Tag Assistant, the Network panel and GA4 DebugView on the canonical deployment. Test with fabricated values and a fresh browser session.

- Before any choice and after rejection, expect no Google tag requests or analytics cookies. After acceptance, check the four denied defaults, the update granting only `analytics_storage`, one GTM installation and one initial `page_view`.
- Open a new landing session with a fresh campaign link. Confirm that the GA4 request’s `page_location` contains the public UTMs and that GA4 attributes the visit to them. Test fabricated email, phone, message, click-ID and fragment values, plus a referrer with a path and query. Verify those values are absent from the requests.
- Click a Calendly link and confirm one standard `click` with `link_domain=calendly.com` and the public link URL. Check a full-height scroll and any available file link. Test a failed and a successful Formspree submission. Expect exactly one `generate_lead` for the success, with no form fields in Google requests.
- Use Cookie Settings to withdraw consent. Check that GA4 stops collecting, accessible first-party analytics cookies are removed and the reloaded page has no GTM. Repeat in a second open tab to verify that withdrawal follows the saved choice.

[Consent debugging in Tag Assistant](https://developers.google.com/tag-platform/security/guides/consent-debugging)
