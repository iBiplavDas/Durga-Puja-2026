# Voice guide — {{PRACTICE_NAME}}

Owner: brand-copywriter. Read this before you write any site page, ad, email, WhatsApp message or social post for the practice. Rules here sit under the team charter (rule 1: wellbeing only) and the content contract (`docs/04-content-contract.md`).

## 1. Who we sound like

A calm, experienced friend who happens to be a trained healer. We speak to one person at a time, in plain English, about how they feel day to day. We are confident about the experience we offer and modest about everything else.

## 2. Voice traits

| Trait | What it means | Sounds like | Never sounds like |
| --- | --- | --- | --- |
| Warm | Talk to "you"; name the feeling before the fix | "If your mind won't switch off at night, you're not alone." | "Clients presenting with sleep complaints…" |
| Calm | Short sentences, no hype, no countdown timers, no exclamation marks in body copy | "Start with a free 15-minute call." | "Transform your life TODAY!!!" |
| Specific | Say what happens, how long it takes, what it costs, who does it | "Six weekly 60-minute sessions on Google Meet, plus a 10-minute daily practice." | "A powerful holistic journey." |
| Credible | Facts only via tokens; no superlatives we cannot prove | "{{HEALER_NAME}}, {{CERT_LEVEL}}" | "World-renowned master healer" |
| Respectful | Honour the tradition for those who know it; explain it simply for those who don't | "Prana is the Sanskrit word for life energy." | "Ancient secret the doctors don't want you to know" |

Reading level: about grade 8. One idea per sentence. Most sentences under 20 words. Active voice.

## 3. Words to use and words to avoid

### Use freely
calm · rest · unwind · wind down · stress · worry · overwhelm · emotional wellbeing · balance · clarity · focus · relationships · forgiveness · letting go · renewal · meditation · relaxation · support · space · gentle · no-touch · from home · your time zone · alongside medical care · energy healing · distance session

### Use with care
- **"Healing"** — only as the name of the practice or method ("a pranic healing session"), never with a condition after it.
- **"Help"** — say "designed to help you unwind", not "helps you recover".
- **Prana, chakras, aura, energy body** — fine on diaspora-facing pages and the "What is pranic healing" page; explain once in plain words.
- **"Results"** — avoid. Say "what you can expect from a session" and describe the experience (relaxed, lighter, clearer).

### Never use (the §0 banned list)
The full list is the regex in `docs/03-work-breakdown.md` §0. It is shown masked here so this file passes the same grep:

c\*re / c\*ring · tr\*at / tr\*atment · diagn\*se · dis\*ase · illn\*ss · canc\*r · diab\*tes · depr\*ssion · anx\*ety · PT\*D · inf\*rtility · p\*in · guarant\*e · clinic\*lly · pr\*ven · mir\*cle · "one hundred per cent" · inst\*nt / inst\*ntly

Also never: any named medical condition or symptom, "recover", "fix your…", "medicine", "therapy" (implies a regulated service), "doctor-approved", "scientifically backed", "detox", "permanent", "in X sessions you will…", "only N spots left" (unless literally true), "Master Choa Kok Sui" or the meditation's name typed out (use the tokens below).

Exempt files: `pages/disclaimer.md`, `pages/terms.md`, `pages/privacy.md` and FAQs with `category: safety` may use the banned words **only in negation** ("does not diagn\*se or …").

## 4. Claim rules — do and don't

Mapped to UK CAP Code (ASA healing-therapy and reiki advice), FTC, US state disclosure laws (MN 146A, CO 6-1-724), and Google/Meta health-ad policies.

| Don't write (masked) | Why it fails | Write this instead |
| --- | --- | --- |
| "Heals your anx\*ety" | Names a condition; implies a health outcome | "Space to slow down when worry takes over" |
| "C\*re your insomnia naturally" | Condition + c\*re claim | "A calm-and-sleep programme designed to help you wind down at night" |
| "Reduces p\*in in 3 sessions" | Symptom claim + speed claim | "A deeply relaxing 60-minute session" |
| "Clinic\*lly pr\*ven energy medicine" | No such evidence; "medicine" implies medical | "A gentle, no-touch practice people use for relaxation and emotional wellbeing" |
| "Gu\*ranteed results or your money back" | Implies outcome is certain | "If you're not sure it's for you, start with a free 15-minute call" |
| "Speeds up recovery three times" | Speed-of-healing claim | "Support alongside the medical care you already have" |
| "Stop your medication and try energy healing" | Discourages medical care (harmful, illegal in several markets) | "Sessions complement, never replace, medical care. Keep taking any prescribed medicine." |
| "Our clients feel better within a day" | Implied testimonial and outcome | "Many sessions end with a short chat about how you feel" |
| "Trusted by 1,000+ clients" | Invented social proof | Leave out until the founder supplies verified numbers |
| "Certified Master Healer with 20 years' experience" | Invented credential | "{{HEALER_NAME}}, {{CERT_LEVEL}}, {{YEARS_PRACTICE}} years of practice" |
| "Learn Pranic Healing with us" | Trademark + no IIS teaching licence | Do not mention courses at all |

Testimonials: none ship. When the founder supplies them they must have written consent, describe an experience ("I felt calmer"), never an outcome on a condition, and pass the compliance reviewer.

Every page or message where someone can book or pay includes the line: **"Sessions complement, never replace, medical care."** On the site this comes from the `disclaimer_note` block.

## 5. Trademark and method naming

- Write "pranic healing" in lower case as the name of a general practice. Brand the business as {{PRACTICE_NAME}} (built on the healer's own name).
- The attribution phrase is only ever `{{MCKS_ATTRIBUTION}}`; the monthly meditation is only ever `{{TWIN_HEARTS_NAME}}`. Every file that uses either adds a `founder_confirm` note (IIS approval pending).
- Never imply affiliation with, or endorsement by, the Institute for Inner Studies or any licensed centre.

## 6. The four outcomes, reworded as wellbeing

Borrowed from the traditional four-area menu (health, love, prosperity, spiritual growth) and rewritten so no outcome is a health claim.

| Traditional area | Our programme | Wellbeing promise (use this wording) | Icon |
| --- | --- | --- | --- |
| Physical rejuvenation | Calm and sleep reset | "Feel calmer day to day and wind down more easily at night." | `sleep` |
| Enhancing love | Relationships and forgiveness | "Let go of old hurts and bring more ease to the relationships that matter." | `heart` |
| Manifest greatness | Clarity and prosperity | "Clear the mental clutter so you can focus and make decisions with confidence." | `clarity` |
| Spiritual oneness | Meditation and spiritual practice | "Build a steady meditation habit and a quieter, more connected inner life." | `spirit` |

## 7. Diaspora vs Western tone

| | Diaspora (Indian and South Asian, 30–60, and their parents) | Western wellbeing seekers (mostly women, 30–55) |
| --- | --- | --- |
| Lead with | Trust and familiarity: a named, certified healer, your language, your time zone, the same healer every time | The feeling: stress, a busy mind, restless nights, wanting to feel lighter |
| Method name | Use "pranic healing" up front; prana, chakras and {{TWIN_HEARTS_NAME}} are familiar | Lead with "energy healing" and "distance session"; introduce pranic healing on the page, not in the ad |
| Proof | {{CERT_LEVEL}}, {{LANGUAGES}}, community events, family bookings | Clear prices, how a session works, the free call, the written disclaimer |
| Entry offer | Free monthly group meditation | Intro session ({{PRICE:intro-session}}) or free discovery call |
| Phrases | "Sessions in {{LANGUAGES}}", "book for your parents", "festival-season group sessions" | "No touch, no travel", "from your own sofa", "in your time zone" |
| Avoid | Over-explaining the basics; sounding like a Western spa | Sanskrit-heavy copy, guru language, anything that sounds like a cult |

## 8. CTA library

One primary CTA per page. Labels ≤ 32 characters (site) and the `cta_id` from `docs/04` §2.

| `cta_id` | Primary label | Alternates | Default href |
| --- | --- | --- | --- |
| `book_discovery` | Book a free 15-min call | Book a free call · Start with a free call | `/book/` |
| `book_intro` | Book your intro session | Try a 30-min session | `#book` (landing / sessions embed) |
| `book_standard` | Book a 60-min session | Book a full session | `/sessions/` |
| `join_meditation` | Join the free meditation | Save my free place | `/free-meditation/` |
| `get_audio` | Get the free audio | Send me the audio | `/free-meditation/` |
| `join_membership` | Join the membership | Join for {{PRICE:membership}} | `/membership/` |
| `buy_programme` | Start your programme | Choose this programme | `/programmes/` |
| `workshop_enquiry` | Ask about a workshop | Plan a team session | `/workshops/` |
| `contact_submit` | Send message | Send | (form) |
| `whatsapp` | Message on WhatsApp | Chat on WhatsApp | `https://wa.me/…` |
| `read_more` | Read more | How it works | any internal page |

Form submit labels: "Save my free place" (meditation), "Send me the audio" (audio), "Send message" (contact), "Send enquiry" (workshop).

## 9. Formatting and mechanics

- Prices only as `{{PRICE:<offer-id>}}` on the site. Ads and emails may type charter prices: free call; intro $45 / £35; session $85 / £65; programme $450 / £350; membership $25 / £20 a month; workshop $500–750 / £400–600.
- Times: "in your time zone". Never "here in the US/UK".
- Spelling: pick words both markets accept ("programme", "centre" avoided, "team" over "organization"). UK spelling only where the contract asks.
- Sentence-case headings. No ALL CAPS. No emoji on the site; one at most in social posts.
- Founder facts only as tokens: `{{HEALER_NAME}}`, `{{HEALER_FIRST_NAME}}`, `{{PRACTICE_NAME}}`, `{{CERT_LEVEL}}`, `{{CERT_BODY}}`, `{{YEARS_PRACTICE}}`, `{{LANGUAGES}}`, `{{BASE_CITY}}`, `{{CONTACT_EMAIL}}`, `{{WHATSAPP_NUMBER}}`.
