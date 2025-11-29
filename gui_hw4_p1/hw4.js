// github.com/llamabyday

/*var hMinBox = document.getElementById('horizontalMin');
var hMaxBox = document.getElementById('horizontalMax');
var vMinBox = document.getElementById('verticalMin');
var vMaxBox = document.getElementById('verticalMax');
var submitButton = document.getElementById('submitButton');
var hError = document.getElementById('horizontalError');
var vError = document.getElementById('verticalError');*/
var multTable = document.getElementById('multTable');
var tableScroll = document.getElementById('tableScroll');


$( "#rangeForm" ).on( "submit", function( event ) {
        var rangeArray = $(this).serializeArray();
        var hMin = parseInt(rangeArray[0].value);
        var hMax = parseInt(rangeArray[1].value);
        var vMin = parseInt(rangeArray[2].value);
        var vMax = parseInt(rangeArray[3].value);
        
        //var valid = numberValidation(hMin, hMax, vMin, vMax);
        var valid = $("#rangeForm").valid();

        if (valid) {
            var temp; 
            if (hMin > hMax) {
                temp = hMax;
                hMax = hMin;
                hMin = temp;
            }
            if (vMin > vMax) {
                temp = vMax;
                vMax = vMin;
                vMin = temp;
            }
            createTable(hMin, hMax, vMin, vMax);
        }
        event.preventDefault();
    } );

function createTable(hMin, hMax, vMin, vMax) {
    const hValues = [];
    const vValues = [];
    for (let i = hMin; i <= hMax; i++) {
        hValues.push(i);
    }
    for (let i = vMin; i <= vMax; i++) {
        vValues.push(i);
    }

    tableStructure = [];
    createTableStructure(tableStructure, hValues, vValues);

    var tableHTML = createTableHTML(tableStructure);
    multTable.innerHTML = tableHTML;
    tableScroll.className = "tableScroll";
}

function createTableStructure(table, hValues, vValues) {

    let firstRow = []; //Uniquely define first row
    firstRow.push("");
        for (let j = 0; j < hValues.length; j++) {
            firstRow.push(hValues[j]);
        }
    table.push(firstRow);

    for (let i = 0; i < vValues.length; i++) { //Generally define all following rows
        let row = []; 

        row.push(vValues[i]) //Uniquely define first element of each row

        for (let j = 0; j < hValues.length; j++) { //Generally define all following elements
            row.push(vValues[i]*hValues[j]);
        }
        table.push(row);
    }
}

function createTableHTML(table) {
    var html = "";
    for (let i = 0; i < table.length; i++) {
        html += "<tr>\n";
        for (let j = 0; j < table[i].length; j++) {
            html += "<td>";
            html += table[i][j];
            html += "</td>\n";
        }
        html += "</tr>\n";
    }
    return html;
}