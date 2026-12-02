
import csv
from pathlib import Path
from collections import defaultdict

# Locate the data folder.
DATA = Path(__file__).resolve().parent / "data"


def load_csv(filename):
    with open(DATA / filename, encoding="utf-8-sig") as file:
        return list(csv.DictReader(file))


# Load the original CSV files.
students = load_csv("students.csv")
attendance = load_csv("attendance_monthly.csv")
teachers = load_csv("teachers.csv")
teacher_roster = load_csv("teacher_roster.csv")
roster = load_csv("roster.csv")
staff_schools = load_csv("staff_schools.csv")
users = load_csv("users.csv")


# TEST 1: Attendance rate
juniper = [
    a for a in attendance
    if a["school_id"] == "104"
]

enrolled = sum(int(a["days_enrolled"]) for a in juniper)
present = sum(int(a["days_present"]) for a in juniper)

enrollment_totals = defaultdict(lambda: [0, 0])

for a in juniper:
    totals = enrollment_totals[a["enrollment_id"]]
    totals[0] += int(a["days_enrolled"])
    totals[1] += int(a["days_present"])

rates = [
    p / e for e, p in enrollment_totals.values()
    if e > 0
]

old_rate = sum(rates) / len(rates)
new_rate = present / enrolled

print("\nTEST 1: JUNIPER ATTENDANCE RATE")
print("-" * 45)
print("Days enrolled:", enrolled)
print("Days present:", present)
print(f"Before: {old_rate:.2%}")
print(f"After:  {new_rate:.2%}")


# TEST 2: Student count
unique_students = {s["student_id"] for s in students}

print("\nTEST 2: DISTRICT STUDENT COUNT")
print("-" * 45)
print("Before:", len(students))
print("After: ", len(unique_students))


# TEST 3: Row-Level Security
def get_visible_students(user):
    role = user["role"].lower().replace(" ", "_")

    if role == "teacher":
        teacher_ids = {
            t["teacher_id"]
            for t in teachers
            if t["upn"] == user["upn"]
        }

        active_sections = {
            t["section_id"]
            for t in teacher_roster
            if t["teacher_id"] in teacher_ids
            and t["is_active"] == "1"
        }

        allowed_enrollments = {
            r["enrollment_id"]
            for r in roster
            if r["section_id"] in active_sections
        }

        return [
            s for s in students
            if s["enrollment_id"] in allowed_enrollments
        ]

    elif role == "principal":
        allowed_schools = {
            s["school_id"]
            for s in staff_schools
            if s["upn"] == user["upn"]
        }

        return [
            s for s in students
            if s["school_id"] in allowed_schools
        ]

    elif role == "district_analyst":
        return students

    return []


expected = {
    "Joseph Phillips": 158,
    "Anthony Cook": 142,
    "Peyton Wilson": 209,
    "Nora Ellis": 0,
    "Leah Simmons": 154,
    "Gregory Okafor": 989,
    "Yvonne Castillo": 596,
    "Priya Raman": 1585
}

print("\nTEST 3: ROW-LEVEL SECURITY")
print("-" * 65)

passed = 0

for user in users:
    name = user["display_name"]
    visible = get_visible_students(user)

    actual = len({
        s["student_id"] for s in visible
    })

    target = expected[name]
    result = "PASS" if actual == target else "FAIL"

    if actual == target:
        passed += 1

    print(
        f"{name:20} Expected: {target:4} "
        f"Actual: {actual:4} {result}"
    )

print(f"\nAccess tests passed: {passed}/{len(users)}")


# TEST 4: Chronic absence
by_enrollment = defaultdict(lambda: [0, 0])
by_student = defaultdict(lambda: [0, 0])

for a in attendance:
    enrolled = int(a["days_enrolled"])
    present = int(a["days_present"])

    for group, key in [
        (by_enrollment, a["enrollment_id"]),
        (by_student, a["student_id"])
    ]:
        group[key][0] += enrolled
        group[key][1] += present


def chronic_count(group):
    return sum(
        e > 0 and (e - p) * 10 >= e
        for e, p in group.values()
    )


old_chronic = chronic_count(by_enrollment)
new_chronic = chronic_count(by_student)

print("\nTEST 4: CHRONIC ABSENCE")
print("-" * 45)
print("Before:", old_chronic)
print("After: ", new_chronic)
print(f"Old rate: {old_chronic / len(students):.2%}")
print(f"New rate: {new_chronic / len(unique_students):.2%}")

print("\nCSV validation complete.")
print("Power BI runtime validation is still required.")
