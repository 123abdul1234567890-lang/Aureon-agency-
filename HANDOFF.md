# Aureon website handoff

## Page checklist

| Header group or entry | Menu label | Direct URL |
| --- | --- | --- |
| Logo | Aureon | / |
| Growth Marketing | SEO Services | /seo-services/ |
| Growth Marketing | Social Media Management | /social-media-management/ |
| Growth Marketing | Performance Marketing | /performance-marketing/ |
| Web & App Development | Web Development | /web-development/ |
| Web & App Development | Shopify App Development | /shopify-app-development/ |
| Custom Solutions | CRM Integration | /crm-integration/ |
| Company | About Us | /about-us/ |
| Company | FAQ's | /faqs/ |
| Company | Case Studies | /case-studies/ |
| Company | Marketing Insights | /marketing-insights/ |
| Primary action | Contact Us / Start a Project | /contact-us/ |
| Footer | Privacy & site terms | /privacy/ |
| Unknown address | Page not found | Custom HTTP 404 |

Each service opens with the menu label above its own headline, followed by the approach, capability tabs, example deliverables, workflow, FAQs, related services and a project CTA. Service inquiry links preselect the service. The collection templates generate detail pages when approved entries are added.

## Checks performed

- Ran the production build and opened the generated site in Chromium.
- Used browser automation at 360, 390, 768, 1024 and 1440 CSS pixels. At each size opened all ten menu destinations, refreshed each destination, checked its title and visible heading, selected every service tab, opened the service and company FAQ disclosures and followed the logo home.
- Checked horizontal document overflow on every menu destination, open group, selected service tab and expanded FAQ at those widths. Checked the inner-page Contact Us button and all internal footer destinations.
- Exercised desktop keyboard opening, focus transfer, Escape and outside dismissal. Checked the unknown-route 404 status.
- From Social Media Management, followed the CTA to the preselected service. Submitted an empty form to check required fields, then intercepted a valid WhatsApp navigation to inspect the destination number and message. No real inquiry was sent.
- Tested the optional direct-submission UI with simulated 503 and 202 responses, including preserved input on failure and a cleared form on acceptance. Actual receiver delivery requires a configured endpoint.
- Checked approval filtering and both detail templates with temporary sample records. No sample client results ship in the collections.

## Business details and release decisions

WhatsApp, Facebook and Instagram use the supplied destinations. Email and booking can be added once the addresses are confirmed. Approve case-study text, project imagery, measurable results and articles before enabling those records. Set the final domain in SITE_URL when deploying. Review the site terms against your actual data practices, especially if you add analytics or a form provider.

The wordmarks and symbol are editable vector reconstructions of the supplied designs. See README.md for the source locations, commands, form configuration and deployment steps. See REFERENCE.md for the inspected public pages and visual verification limits.

