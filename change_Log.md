# Northgate Attendance — Part 1 Change Log

## Ticket 1: Incorrect access permissions

**Cause:** The Teacher role restricted access by home school instead of active teaching assignments. The Principal role used `LOOKUPVALUE`, which failed when a principal had multiple school assignments.

**Fix:** Updated `roles/Teacher.tmdl` to filter by signed-in UPN and active teaching assignments. Enabled bidirectional security filtering between Roster and Student in `relationships.tmdl`, allowing restrictions to reach student and attendance records through enrollment IDs.

Updated `roles/Principal.tmdl` to use `FILTER`, `SELECTCOLUMNS`, and `IN` to support multiple assigned schools.

Nora Ellis loses access because her assignments are inactive. Leah Simmons gains access through her six active sections. Gregory Okafor receives access to Juniper and Kestrel. Cross-school teaching assignments are supported without relying on home school.

## Ticket 2: Incorrect attendance rate

**Cause:** `AVERAGEX` gave equal weight to enrollment-level attendance percentages regardless of days enrolled.

**Fix:** Replaced the calculation in `Attendance.tmdl` with total days present divided by total days enrolled.

Juniper's attendance rate increases from 87.92% to 89.67% (80,915 present days / 90,239 enrolled days), a difference of 1.75 percentage points.

## Ticket 3: Inflated student count

**Cause:** `COUNTROWS(Student)` counted enrollments rather than unique students.

**Fix:** Replaced it with `DISTINCTCOUNT(Student[student_id])`, using `COALESCE` to return zero for empty results. The district count decreases from 1,632 to 1,585.

As a related consistency improvement, chronic absence now counts distinct students with positive enrolled days and attendance at or below 90%. The full-year count decreases from 761 to 730, and the rate decreases from 46.63% to 46.06%.

## Access validation

| Test user | Original count | Expected | CSV result |
|---|---:|---:|---:|
| Joseph Phillips | 563 | 158 | 158 |
| Anthony Cook | 596 | 142 | 142 |
| Peyton Wilson | 473 | 209 | 209 |
| Nora Ellis | 563 | 0 | 0 |
| Leah Simmons | 563 | 154 | 154 |
| Gregory Okafor | Error | 989 | 989 |
| Yvonne Castillo | 596 | 596 | 596 |
| Priya Raman | 1,632 | 1,585 | 1,585 |

## Testing methodology and limitations

I ran `validate_model.py` on macOS to reproduce attendance calculations, distinct student counts, and role-based permissions from the source CSVs. Teacher access was checked through active sections and enrollment rosters; principal access through school assignments. All eight count checks passed.

Power BI Desktop was unavailable on macOS. Runtime validation remains outstanding. In Desktop, I would refresh the project, use Modeling → View as → Other user for each test UPN and corresponding role, and compare student identities, counts, attendance totals, and drill-through results against the CSV-derived authorized records.