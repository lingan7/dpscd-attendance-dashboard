# Northgate hiring task materials

Northgate Public Schools is a fictional district. Every name and number in these files is
invented, so you may share any of it with an AI tool.

## Contents

- Handoff_Notes.md: notes from the previous developer, with three open tickets.
- powerbi/: the Northgate Attendance model as a Power BI project (PBIP) in text form.
- data/: the CSV files the model reads, and a list of test users.
- hub_starter/: the half-built "My students" page for the Hub. Its README explains the files.

## The Power BI project

- Northgate Attendance.pbip: the project file. Power BI Desktop opens it.
- Northgate Attendance.SemanticModel/definition/: the model in TMDL, as plain text.
  tables/ holds one file per table, with its columns, measures, and Power Query source.
  relationships.tmdl holds the relationships. roles/ holds the row-level security roles.
  expressions.tmdl holds the DataFolder parameter.
- Northgate Attendance.Report/: a three-page report. Overview has cards, a monthly trend, a bar
  chart by school, and slicers for school, grade, month, and metric. School detail and Student
  list are drill-through pages: right-click a school bar on Overview and choose Drill through.
  StaticResources/RegisteredResources/ holds the report theme. report.json is indented, but
  each visual's settings are stored in it as one escaped JSON string. Power BI's older report
  format (the one this project uses) requires that.

You can do Part 1 in any text editor. Power BI Desktop is free but runs only on Windows.
Power BI reads files only from a full path, so the model points to C:\Northgate\data\ until you change it.
To load the data in Desktop, do one of these:

1. Unzip the materials so the data folder is at C:\Northgate\data\. Open the .pbip file and select Refresh.
2. Or open the .pbip file, select Transform data, then Edit parameters. Set DataFolder to the full path of
   your data folder, ending with a backslash (for example, C:\Users\you\Downloads\materials\data\).
   Select Close & Apply, then Refresh.

The report shows load errors until the data loads. The errors do not mean the model is broken.

## The data

| File | One row per | Columns |
|---|---|---|
| schools.csv | school | school_id, school_name, school_level, grade_low, grade_high, principal_name |
| students.csv | student at a school | enrollment_id, student_id, school_id, first_name, last_name, grade, entry_date, exit_date |
| teachers.csv | teacher | teacher_id, first_name, last_name, upn, home_school_id |
| sections.csv | class section | section_id, school_id, course_code, course_name, grade, period |
| teacher_roster.csv | teacher assigned to a section | section_id, teacher_id, start_date, end_date, is_active |
| roster.csv | student in a section | section_id, enrollment_id, student_id |
| staff_schools.csv | principal assigned to a school | upn, school_id, assignment |
| attendance_monthly.csv | enrollment per month | enrollment_id, student_id, school_id, month_start, days_enrolled, days_present |
| months.csv | month | month_start, month_name, month_short, school_year, month_order, instructional_days |
| users.csv | test user | upn, display_name, role, school_id, teacher_id, description |

- student_id identifies a student across the district. enrollment_id identifies one
  student's enrollment at one school.
- exit_date is blank for students who stayed until the last day, June 10, 2026.
- upn is the sign-in name. Row-level security compares it with USERPRINCIPALNAME().
- The 2025-26 school year had 180 instructional days, from September 2, 2025 to June 10, 2026.
- The grade column in sections.csv is blank for electives, which mix grades.
- is_active in teacher_roster.csv is 1 when the teacher still teaches the section on June 10,
  2026, and 0 when the assignment ended earlier. A section can have more than one teacher row.
- staff_schools.csv lists each principal's schools. A principal can lead more than one school.
- A teacher sees every student who was on the roster of a section they teach now at any time in
  2025-26, including students who later left the school. A teacher whose assignment ended sees
  none of that section's students.

## Northgate's metric definitions

- Attendance rate: total days present divided by total days enrolled.
- Chronically absent: a student who missed 10% or more of the days they were enrolled.
- Student count: the number of distinct students.
