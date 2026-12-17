# farmerssonresort.com cutover

Use the tested GitHub main release. Keep the current farmerssonresort.in preview build in preview mode until the exchange. The launch build is a fresh build with the values below, scoped to the app serving the primary domain. If both hosts will continue serving Next.js, keep separate launch and preview builds.

## Build environment for .com

```dotenv
SITE_INDEXABLE=true
NEXT_PUBLIC_GA4_ID=G-21G0CQWB3N,G-9VM6WEBNRL,G-DJMMRPX0XE
NEXT_PUBLIC_GOOGLE_ADS_ID=AW-959457746
NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=0OKUxnVntmd-KQ4Fv02ZG393chGR5Sws45W3Jbc-jek
NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL=
```

The Google verification value is the public meta tag already served by WordPress. It remains launch-only in Next.js. Leave the email-related keys unset until the deferred email integration is enabled. Preserve .com ownership and mail records.

## Exchange sequence

1. Before the exchange, record the working WordPress rollback destination and the GitHub release revision. Keep the independently hosted .in preview at `SITE_INDEXABLE=false` with its production analytics variables unset.
2. In the launch build environment for the existing Next.js app that will serve .com, apply the values above. Use the existing GitHub deployment flow to make a fresh build. Changing a value on an already-built artifact is insufficient because Next.js embeds public values at build time and generates robots and sitemap statically.
3. When the owner completes the exchange, verify the live .com homepage and sample pages resolve, use self-canonicals and publish .com structured data and image URLs. Verify the root document has no noindex header or robots meta, robots.txt allows crawling and points to https://farmerssonresort.com/sitemap.xml, and that sitemap contains 107 unique .com URLs. Check www canonicalizes to .com and the .in preview remains noindex with an empty sitemap if it continues serving the app.
4. Spot-check the existing accommodation, /aboutus, /blog/, /gallery and /prices-and-offers/ redirects. Keep gclid, gbraid, wbraid and UTM parameters. Add or confirm the .com sitemap in the existing Search Console property only after the live checks pass. Restore the previous deployment if a launch indexing or redirect gate fails.

## Measurement continuity

WordPress publishes the first two GA4 measurement IDs and the Ads base ID above. Its Site Kit Google tag GT-KVJKHMF resolves to the third GA4 destination, G-DJMMRPX0XE. WordPress also loads GTM-PXH5Z7N7. The retrieved public GTM container returned zero published tags, triggers or rules. Next.js configures each existing GA4 measurement destination and the existing Ads base tag once, after analytics consent on the primary host only. The existing Google-hosted rules for the G-9VM6WEBNRL destination include its `whatsapp_click` rule. Keep those rules in Google rather than duplicating a matching conversion event in the app.

Google Ads reporting identified `Calls from ads` as an enabled primary `AD_CALL` / `CALL_FROM_ADS` action. The resort campaign attributed `Conversation started` to `CLICK_TO_MESSAGE_THIRD_PARTY_CLICK` and `CLICK_TO_MESSAGE_LANDING_PAGE_CLICK`. Google's ClickType descriptions identify these as the messaging button on an ad and an ad surface linking to a Google-hosted messaging landing page. Preserve the existing ad-side conversion actions by leaving the Ads account and campaign configuration unchanged. A Next.js phone or WhatsApp link click remains a GA4 intent event, separate from a connected ad call or a started conversation. Leave the website Ads email conversion label unset while email is deferred.

Validate the consent gate and event routing with blocked Google requests or a mock tag. After the exchange, compare normal incoming GA4 events and Ads attribution against the existing properties without clicking ads or creating test conversions in production.

## Historical URL disposition

Keep the verified legacy mappings and archived-media redirects. All 12 accommodation redirect destinations were verified, including the room-card fragments. The prior Search Console sample showed zero recorded clicks for those 12 sources. Existing Ads landing reports had no overlap with those sources or the 31 intentional 404s. Keep the previously approved retirement decisions. If authenticated Links or origin data later show a useful page or referring destination missed by the inventory, add a specific relevant redirect. Do not redirect spam and empty archives to the homepage.

[Approved URL dispositions](migration-gap-decisions.json) · [Google Ads ClickType definition](https://github.com/googleapis/googleapis/blob/master/google/ads/googleads/v23/enums/click_type.proto)
