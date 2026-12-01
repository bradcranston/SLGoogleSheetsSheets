window.loadTable = (json) => {
    const sheets = JSON.parse(json);

    $(document).ready(function() {
        sheets.forEach(sheets => {
            $("#sheetsTable tbody").append(`
                <tr>
                    <td>${sheets.properties.title}</td>
                    <td>${sheets.properties.sheetId}</td>
                </tr>
            `);
        });

        // Store DataTable instance in a variable
        let table = $('#sheetsTable').DataTable({
            paging: false,
            fixedHeader: true,
            scrollCollapse: true,
            scrollY: "80vh"
        });

        // Use the stored DataTable instance inside the click event
        $("#sheetsTable").on("click", "tbody tr", function () {
            let build = {
                data: table.row(this).data(), // Use 'table' here
                mode: "selectSheet",
            };
            callFM(build);
        });

    });

    window.callFM = function (result) {
        FileMaker.PerformScript("Manage: Google API", JSON.stringify(result));
    };
};
