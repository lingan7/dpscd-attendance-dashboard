# The Hub — My Students

## Running the application

Open `index.html` in Chrome or another modern browser. No internet connection, external libraries, or installation is required. The demonstration contains fictional Juniper Middle School data for 2025–26.

## Access rules

All student access logic resides in `getVisibleStudents(user)` in `access.js`.

Teachers see students in their active teaching sections, principals see students in their assigned schools, and district analysts see all available students. Unsupported roles return no students.

Separating authorization from rendering avoids duplicated rules, simplifies testing and makes future role additions easier. Both the student table and attendance chart receive student records exclusively through this function.

Client-side filtering is appropriate for this fictional demonstration. Production authorization must be enforced on the server using authenticated identities before returning student records.

## Validation

I tested the access function, rendered table rows, and chart attendance totals using Chrome Developer Tools.

| Test user | Expected | Actual | Result |
|---|---:|---:|---|
| Joseph Phillips | 158 | 158 | Pass |
| Anthony Cook | 0 | 0 | Pass |
| Peyton Wilson | 53 | 53 | Pass |
| Nora Ellis | 0 | 0 | Pass |
| Leah Simmons | 154 | 154 | Pass |
| Gregory Okafor | 563 | 563 | Pass |
| Yvonne Castillo | 0 | 0 | Pass |
| Priya Raman | 563 | 563 | Pass |

All eight chart-total checks also passed.

## Accessibility

Implemented semantic table headers, accessible dropdown labeling, improved contrast, visible keyboard focus, live student counts, textual chronic absence indicators, scrollable data regions, and empty-state messaging.

Chrome Lighthouse returned an accessibility score of 100/100 using a local Python HTTP server. Automated results alone do not establish full WCAG 2.1 AA compliance.