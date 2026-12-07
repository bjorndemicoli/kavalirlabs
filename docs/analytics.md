# Kavalir Labs analytics setup

The site uses Basic Consent Mode v2 with GTM container `GTM-MGLMDN9G` and GA4 web stream `G-0XNRQQCLPZ`. The website publishes the data layer. The container controls what reaches GA4.

## What the site does

- On the canonical site, a visitor’s saved or new analytics opt-in queues the four denied defaults, the update granting only `analytics_storage`, and the GTM startup and `kavalir_analytics_ready` events in that order. The site then requests GTM once for the document. Before opt-in, the website has no analytics data layer, tracking listeners, Google requests or event backlog.
- Cookie Settings reopens the two equal choices. Withdrawal disables the GA4 destination immediately, removes tracking listeners and clears accessible first-party GA cookies. Where the browser saved the new choice, a reload removes the already loaded runtime. Open tabs respond to the saved preference change. Without local storage, the choice applies to the current document.
- Development, preview hosts, WebDriver sessions and pages without a canonical URL are excluded. The website stores one first-party preference in local storage. All advertising consent remains denied.
- `page_location` uses the site’s canonical URL and explicitly approved campaign values. All other query values, click IDs and fragments are discarded. `page_referrer` is a recognised origin or an empty string. The Google loader also suppresses the HTTP referrer.

## Campaign links

Use `facebook`, `linkedin`, `whatsapp`, `email` or `google` for `utm_source` and `organic_social`, `paid_social`, `messaging`, `email`, `referral` or `cpc` for `utm_medium`. The site also accepts the existing source and medium values in the allowlist.

1. Choose a public, lowercase campaign name and, where needed, a content identifier for each creative or link placement. Use the same values across visitors. Exclude names of people, email addresses, contact details and per-recipient identifiers.
2. Add each exact value to its corresponding `utm_campaign` or `utm_content` array in `campaignValues`. If the link uses `utm_id`, register the public campaign ID in the `utm_id` array. [analytics.ts](../src/lib/analytics.ts)
3. Deploy the allowlist update before distributing tagged links. In a fresh browser session, accept analytics and check that the GA4 `page_view` request’s `dl` (`page_location`) contains the approved `utm_source`, `utm_medium`, `utm_campaign` and `utm_content` values from the link. Try an unlisted campaign or content value and confirm it is dropped. GA4 reads the approved values from `page_location` for manual attribution. [Campaigns and traffic sources](https://support.google.com/analytics/answer/11242841)

## 1. Prepare the web stream in GA4

1. In **Admin → Data streams**, confirm that the web stream for `https://kavalirlabs.com` has measurement ID `G-0XNRQQCLPZ`. Confirm that this is the only destination of the Google tag.
2. Turn off **Enhanced measurement** on that stream. This keeps automatic outbound, form, video and history-change events out of the setup. The Google tag still sends the initial page view.
3. Keep Google Signals, user-provided data collection, User-ID, cross-domain linking, ads personalisation and Ads integrations disabled. Keep URL passthrough disabled. Review existing settings and connected destinations before using the container.
4. In the web stream’s **Redact data** settings, keep email redaction enabled and add any known sensitive query names as a second line of defence, such as `email`, `name`, `phone` and `message`. The website’s URL allowlist applies before the data layer.
5. In **Admin → Data collection and modification → Data retention**, confirm the owner’s retention period and the **Reset user data on new activity** setting. A minimised starting point is **2 months** with reset disabled. Record the chosen setting and confirm the cookie lifetime and terms covering Google’s processing and transfers before releasing the policy.

[GA4 enhanced measurement](https://support.google.com/analytics/answer/9216061) · [Data redaction](https://support.google.com/analytics/answer/13544947) · [Data retention](https://support.google.com/analytics/answer/7667196)

## 2. Create GTM variables and the Google tag

In the **Web** container `GTM-MGLMDN9G`, create one **Data Layer Variable**, version 2, for each key below. Use the exact key as the Data Layer Variable Name.

| GTM variable name | Data layer key |
|---|---|
| DLV - page_location | `page_location` |
| DLV - page_referrer | `page_referrer` |
| DLV - cta_location | `cta_location` |
| DLV - service_slug | `service_slug` |
| DLV - video_id | `video_id` |
| DLV - video_percent | `video_percent` |

1. Create a **Custom Event** trigger with the exact event name `kavalir_analytics_ready`. Keep regex matching off.
2. Create one **Google Tag** named **Google Tag - Kavalir Labs** with Tag ID `G-0XNRQQCLPZ`. Set `page_location` to `{{DLV - page_location}}` and `page_referrer` to `{{DLV - page_referrer}}` in **Configuration settings**. Set `allow_google_signals` and `allow_ad_personalization_signals` to `false`.
3. Use the default `send_page_view` behaviour. Use only the `kavalir_analytics_ready` trigger for this Google tag and set **Tag firing options → Once per page**. This produces one initial page view for a newly consenting visit and one per document on subsequent accepted visits.
4. Under **Advanced Settings → Consent Settings**, select **Require additional consent for tag to fire** and add `analytics_storage`. Use the same additional consent check on every GA4 event tag.
5. Pause or remove any existing inconsistent, duplicate or default All Pages tags before approving the container. Site code provides consent defaults and updates. Leave any separate CMP or Consent Initialization tag that would overwrite these values disabled. Exclude ads, third-party pixels, Custom HTML and automatic GTM interaction tags from this setup.

[Google Tag in GTM](https://support.google.com/tagmanager/answer/9442095) · [Consent checks](https://support.google.com/analytics/answer/10718549) · [Page views](https://developers.google.com/analytics/devguides/collection/ga4/views)

## 3. Create the event tags

For each row, create one **Custom Event** trigger with the exact event name and regex matching off. Attach it to a **Google Analytics: GA4 Event** tag with the same Event Name, Measurement ID `G-0XNRQQCLPZ`, and **Once per event**. In each tag’s **Event Parameters**, also map `page_location` and `page_referrer` to their corresponding DLVs. Map only the additional fields listed for that event.

| Event Name and trigger | Additional parameter mappings | Counted interaction |
|---|---|---|
| `generate_lead` | None | Formspree success callback |
| `consultation_click` | `cta_location` → `{{DLV - cta_location}}` | Direct Calendly link in the homepage contact section |
| `service_click` | `service_slug` → `{{DLV - service_slug}}` | A homepage service-card link |
| `video_start` | `video_id` → `{{DLV - video_id}}` | First actual playback per video on the document |
| `video_progress` | `video_id` → `{{DLV - video_id}}`, `video_percent` → `{{DLV - video_percent}}` | 25, 50 and 75 percent of distinct video time played after consent |
| `video_complete` | `video_id` → `{{DLV - video_id}}` | Native end of playback after playing the end of the video |
| `email_click` | None | A business email link click |

Use the allowlisted variables above. Avoid built-in raw Page URL, Referrer, Click URL, form fields, DOM text and contact or invitee values in any tag or variable that supplies measurement data.

For reporting, register event-scoped custom dimensions for `cta_location`, `service_slug`, `video_id` and, if needed, `video_percent`. Mark `generate_lead` as a key event. Keep `consultation_click` as an interaction metric. Calendly bookings are outside this implementation.

[GA4 Event tags in GTM](https://support.google.com/tagmanager/answer/13034206)

## 4. Review in Tag Assistant before publishing

1. Review the container in Preview with a regular browser on the canonical deployment when it is authorised. Start with a fresh site profile. The container should become reachable after accepting analytics.
2. In Tag Assistant, verify the denied default, the analytics-only grant, and one Google Tag fire from `kavalir_analytics_ready`. Check the Network panel for one `page_view`, then use GA4 DebugView to confirm the seven events and their mappings.
3. Repeat with rejected consent and then with withdrawal from an accepted visit. Use Preserve log and check that Google requests cease from the moment of withdrawal, accessible analytics cookies disappear, and a fresh page has no GTM. Also test page and referrer inputs with fabricated query values to confirm that the vendor payload contains only the approved context.
4. Confirm the owner’s retention and processing settings, remove any debugging overrides, and review the tested workspace before publishing the container.

No container export was used. The steps above specify the workspace changes without assuming a published version, its tag inventory or an import schema.

[Consent debugging in Tag Assistant](https://developers.google.com/tag-platform/security/guides/consent-debugging)
