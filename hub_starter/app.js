// My students page for the Hub. The previous developer started this page and did not finish it.
// data.js sets window.HUB_DATA and users.js sets window.HUB_USERS before this file runs.


(function () {

    const users = window.HUB_USERS;

    const select = document.getElementById("user-select");
    const rows = document.getElementById("student-rows");
    const count = document.getElementById("count");
    const chartArea = document.getElementById("chart");

    // Populate the user dropdown.
    users.forEach((user, index) => {
        const option = document.createElement("option");

        option.value = String(index);

        option.textContent =
            user.display_name + " (" + user.role + ")";

        select.appendChild(option);
    });

    // Create a table cell safely.
    function addCell(row, value, isHeader = false) {
        const cell = document.createElement(
            isHeader ? "th" : "td"
        );

        if (isHeader) {
            cell.scope = "row";
        }

        cell.textContent = value;
        row.appendChild(cell);
    }

    // Display the selected user's students.
    function render() {

        const user = users[Number(select.value)];

        // Get student data only through the access function.
        const students = getVisibleStudents(user);

        // Remove the previous user's table rows.
        rows.textContent = "";

        students.forEach(student => {

            let enrolled = 0;
            let present = 0;

            // Calculate attendance totals.
            student.attendance.forEach(a => {
                enrolled += a.days_enrolled;
                present += a.days_present;
            });

            const rate = enrolled > 0
                ? present / enrolled
                : null;

            // Chronic absence: at least 10% of days missed.
            const chronic = enrolled === 0
                ? "No data"
                : (enrolled - present) * 10 >= enrolled
                    ? "Yes"
                    : "No";

            const row = document.createElement("tr");

            addCell(
                row,
                student.last_name + ", " + student.first_name,
                true
            );

            addCell(row, student.grade);
            addCell(row, enrolled);
            addCell(row, present);

            addCell(
                row,
                rate === null
                    ? "No data"
                    : (rate * 100).toFixed(1) + "%"
            );

            addCell(row, chronic);

            rows.appendChild(row);
        });

        // Update the visible student count.
        count.textContent = students.length + " students";

        // Display an empty-state message when available.
        const empty = document.getElementById("empty");

        if (empty) {
            empty.hidden = students.length !== 0;
        }

        // Pass only authorized students to the existing chart.
        window.renderAttendanceChart(
            chartArea,
            students,
            window.HUB_DATA.months
        );
    }

    // Refresh the page contents when the selected user changes.
    select.addEventListener("change", render);

    // Display the initial user.
    render();

})();
