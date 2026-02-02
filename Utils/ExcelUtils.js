import ExcelUtil from "exceljs"

class ExcelUtils {
    constructor(searchValue, updatePrice, filePath) {
        this.searchValue = searchValue;
        this.updatePrice = updatePrice;
        this.filePath = filePath;
    }

    async writeExcel() {
        console.log(this.searchValue, this.updatePrice,this.filePath);
        
        const workbook = new ExcelUtil.Workbook();
        await workbook.xlsx.readFile(this.filePath);
        const workSheet = workbook.getWorksheet('Sheet1');
        if (!workSheet) {
            throw new Error("Sheet not found");
        }
        const coordinates = this.readExcel(workSheet, this.searchValue);


        if (coordinates.row == -1 && coordinates.col == -1) {
            throw new Error("Cell Not found");
        }
        const cell = workSheet.getCell(coordinates.row, coordinates.col + 2);
        cell.value = this.updatePrice;

        await workbook.xlsx.writeFile(this.filePath);
    }


     readExcel(workSheet, searchValue) {
        const coordinates = { row: -1, col: -1 }
        workSheet.eachRow((row, rowNum) => {
            row.eachCell((cell, colNum) => {
                if (cell.value === searchValue) {
                    coordinates.row = rowNum;
                    coordinates.col = colNum;
                    return false;
                }
            })
            if (coordinates.row !== -1) return false;
        })

        return coordinates;

    }

}
module.exports = ExcelUtils;