# Handoff notes for the Northgate Attendance model and the Hub

Written by the previous BI developer on their last day, June 2026.

## Where things stand

The Northgate Attendance model covers the three schools piloting the Hub: Juniper Middle
School, Kestrel Middle School, and Harbor View High School. It loads 2025-26 attendance by
month from the SIS export. Teachers, principals, and the central data office use the report.
The report has three pages: Overview, School detail, and Student list. The model has three
roles. Teacher users should see only the students in the sections they teach now. Principals
see the schools they lead. District analysts see everything.

Two staffing changes in January affect access. Ms. Ellis went on leave in January. A long-term
sub, Ms. Simmons, has her sections. Ms. Ellis should see no students after January 9, and
Ms. Simmons should see every student in those six sections. Juniper's principal retired in December, and Gregory Okafor
now leads Juniper as interim principal while he stays at Kestrel.

I started a "My students" page for the Hub so teachers can see the same numbers there. It
works for the demo but is not finished. See hub_starter/README.md.

## Open tickets

1. **Access is wrong.** Joseph Phillips, a Math 7 teacher at Juniper, signed in with his test
   account. He says the Student list shows students he has never taught. Gregory Okafor's test
   account shows errors instead of numbers.
2. **Attendance rate looks low.** Mr. Okafor says the report's attendance rate for Juniper is
   about two points below the SIS year-end report.
3. **Student count looks high.** The Students card shows more students than the enrollment
   office says the three schools served last year.

I did not get to the bottom of any of these.
