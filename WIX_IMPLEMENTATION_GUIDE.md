# Sesson Strategic Solutions LLC — Wix Front-End & Design System Guide

## 1. Design System Summary

### Color Palette & Contrast Verification (WCAG 2.1 AA)
| Token | Hex | Usage | Contrast Pairing |
| :--- | :--- | :--- | :--- |
| **Primary Navy** | `#0B1F3A` | Hero backgrounds, headings, footer, primary text | `#FFFFFF` on `#0B1F3A` = **16.1:1** (AAA) |
| **Federal Blue** | `#004E92` | Primary buttons, eyebrow labels, card top borders, links | `#FFFFFF` on `#004E92` = **8.3:1** (AAA) |
| **Accent Gold** | `#C89B3C` | Primary CTA buttons, section rules, focus rings | `#0B1F3A` on `#C89B3C` = **6.8:1** (AA+) |
| **Light Gray** | `#F3F5F7` | Alternating section backgrounds, sub-navigation | `#0B1F3A` on `#F3F5F7` = **14.8:1** (AAA) |
| **White** | `#FFFFFF` | Page background, cards, header | `#0B1F3A` on `#FFFFFF` = **16.1:1** (AAA) |

### Typography (Wix-Available Fonts)
- **Heading Font:** `Montserrat` (Bold 700 / ExtraBold 800)
- **Body Font:** `Open Sans` (Regular 400 / SemiBold 600)
- **Type Scale:**
  - `H1`: 32px–48px (`clamp(2rem, 3.5vw, 3rem)`), line-height `1.22`
  - `H2`: 26px–36px (`clamp(1.625rem, 2.5vw, 2.25rem)`), line-height `1.22`
  - `H3`: 20px–24px (`clamp(1.25rem, 1.8vw, 1.5rem)`), line-height `1.25`
  - `H4`: 18px (`1.125rem`)
  - `Body`: 16px (`1rem`), line-height `1.65`
  - `Caption / Eyebrow`: 13px–14px (`0.8125rem`–`0.875rem`)

### Buttons & Spacing
- **Minimum Touch Target:** `44px` height on all buttons, nav links, and form controls.
- **Gold CTA (`btn--gold`):** `#C89B3C` background, `#0B1F3A` text, `4px` radius.
- **Primary (`btn--primary`):** `#004E92` background, `#FFFFFF` text, `4px` radius.
- **Section Padding:** `64px`–`88px` vertical, `1200px` max container width.
- **Breakpoints:** Desktop (`1440px`), Tablet (`1024px` / `768px`), Mobile (`375px`).

---

## 2. Wix Editor & Editability Architecture
- **Master Page:** Place the sticky header (`#siteHeader`), navigation menu (`#mainNav`), gold CTA button (`#btnHeaderConsult`), mobile hamburger (`#mobileMenuToggle`), and footer (`#siteFooter`) on the Wix Master Page so edits propagate site-wide.
- **Site-Wide Styles:** Save the 5 brand colors in **Site Design > Color Theme** and the H1–H4 + Body styles in **Site Design > Text Theme**.
- **Repeaters:** Use native Wix Repeaters for the Home Services Overview cards, About Core Values, and Services lists so non-developers can add/edit items without touching code.
- **Performance:** Export all photography as **WebP** sized to container dimensions, and enable **lazy-loading** for all below-the-fold images.

---

## 3. Wix Velo Contact Form Element IDs (`contact.js`)
Wire your Wix Velo backend submission handler to these exact element IDs on the **Contact** page:
- `#inputName` — Full Name (Text Input, Required)
- `#inputOrg` — Organization / Agency (Text Input, Required)
- `#inputEmail` — Work Email (Email Input, Required)
- `#inputPhone` — Phone Number (Phone Input, Optional)
- `#dropdownService` — Service Interest (Dropdown, Required)
- `#inputMessage` — Project / Inquiry Details (Text Box, Required)
- `#checkboxConsent` — Consent Checkbox (Checkbox, Required)
- `#btnSubmitConsultation` — "Request Consultation" Submit Button
- `#formStatusBanner` — Success / Error Status Banner (`role="status"`, `aria-live="polite"`)

---

## 4. Client Placeholders to Replace
### Copy Placeholders
1. **Global Footer & Contact Sidebar:** `[PLACEHOLDER: info@sessonstrategic.com]`, `[PLACEHOLDER: (000) 000-0000]`, `[PLACEHOLDER: City, State]`, and `[PLACEHOLDER: Insert UEI & CAGE Code]`.
2. **Home — Capability Statement:** Upload PDF to Wix Media Manager and link to the "Download Capability Statement (PDF)" button.
3. **About Page:**
   - Formal Mission Statement
   - Veteran-Owned Heritage / Founder Story
   - Executive Bio, Certifications (e.g., Section 508 Trusted Tester, PMP), and Past Performance summaries.

### Imagery Placeholders (Art-Directed)
1. **Home Hero (`4:3`):** Senior leaders and defense/government professionals in a modern briefing room reviewing operational plans. Clean, natural lighting; no camouflage or stock clichés.
2. **About Page (`4:3`):** Founder or leadership team in a modern, well-lit conference room. Business professional attire.
3. **Services — Military Training (`16:9`):** Command staff conducting a structured operational planning briefing.
4. **Services — Section 508 Compliance (`16:9`):** Accessibility specialist reviewing a web interface and audit checklist on a modern workstation.
5. **Services — Professional Seminars (`16:9`):** Facilitator leading an engaged professional workshop in a bright, modern training room.

---

## 5. Section 508 / WCAG 2.1 AA Checklist
- [x] Semantic landmarks (`header`, `nav`, `main`, `footer`) and strict `H1`–`H3` heading hierarchy.
- [x] Skip-to-main-content link (`.skip-link`) visible on keyboard focus.
- [x] `3px` high-contrast Gold (`#C89B3C`) focus-visible rings on all interactive elements.
- [x] `prefers-reduced-motion` media query disables transitions/animations.
- [x] Explicit `<label>` associations, `aria-invalid`, and `aria-describedby` error messages on all form fields.
