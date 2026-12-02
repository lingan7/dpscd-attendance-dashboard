
function getVisibleStudents(user) {
    const data = window.HUB_DATA;

    if (!user) {
        return [];
    }

    let allowedIds = new Set();

    // Teacher access: active teaching sections only.
    if (user.role === "teacher") {

        const activeSections = new Set(
            data.section_teachers
                .filter(t =>
                    t.teacher_id === user.teacher_id &&
                    t.active === true
                )
                .map(t => t.section_id)
        );

        allowedIds = new Set(
            data.rosters
                .filter(r =>
                    activeSections.has(r.section_id)
                )
                .map(r => r.student_id)
        );
    }

    // Principal access: assigned schools.
    else if (user.role === "principal") {

        const leadsSchool = data.staff_schools.some(
            s => s.upn === user.upn &&
                 s.school_id === data.school.school_id
        );

        if (leadsSchool) {
            allowedIds = new Set(
                data.students.map(s => s.student_id)
            );
        }
    }

    // District analyst access: all available students.
    else if (user.role === "district_analyst") {

        allowedIds = new Set(
            data.students.map(s => s.student_id)
        );
    }

    // Return authorized students and their attendance.
    return data.students
        .filter(s => allowedIds.has(s.student_id))
        .map(s => ({
            ...s,
            attendance: data.attendance.filter(
                a => a.student_id === s.student_id
            )
        }));
}
