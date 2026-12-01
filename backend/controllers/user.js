const pool = require("../db");
const ExcelJS = require("exceljs");

exports.getAllEmployees = async (req, res) => {
    try {
        const [rows] = await pool.query(
            "SELECT * FROM employees"
        );
        console.log()

        res.status(200).json({
            success: true,
            employees: rows
        });
    } catch (error) {
        console.error("Failed to retrieve employees:", error.message);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}
exports.addEmployee = async (req, res) => {
    const {first_name, last_name, email} = req.body ||{}
    try {
        const [result] = await pool.query(
            `
            INSERT INTO employees( first_name, last_name, email )
            Values( ? , ?, ? )
            `,[first_name, last_name, email]
        );

        res.status(200).json({
            success: true,
            message: result
        });
    } catch (error) {
        console.error("Failed to add an employee:", error.message);

        res.status(500).json({
            success: false,
            message: "Failed to add employee"
        });
    }
}
exports.importEmployees = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "No file uploaded"
            });
        }

        const workbook = new ExcelJS.Workbook();
        await workbook.xlsx.load(req.file.buffer);
        const worksheet = workbook.getWorksheet(1);

        if (!worksheet) {
            return res.status(400).json({
                success: false,
                message: "Excel worksheet not found"
            });
        }

        const headers = {};
        //get headers
        worksheet.getRow(1).eachCell((cell, colNumber) => {
        headers[String(cell.value).trim()] = colNumber;
        });
        // console.log(headers);

        const requiredHeaders = [
        "employeeId",
        "firstName",
        "lastName",
        "email"
        ];
        const missingHeaders = requiredHeaders.filter(
        header => !headers[header]
        );
        if (missingHeaders.length > 0) {
        throw new Error(
            `Missing Excel columns: ${missingHeaders.join(", ")}`
        );
        }

        const employees = [];

        worksheet.eachRow((row, rowNumber) => {
            if (rowNumber === 1) return;

            const emailValue = row.getCell(headers.email).value;
            const email = typeof emailValue === "object" && emailValue !== null
            ? emailValue.text
            : emailValue;

            employees.push({
                employeeId: row.getCell(headers.employeeId).value,
                firstName: row.getCell(headers.firstName).value,
                lastName: row.getCell(headers.lastName).value,
                email: email
            });
        });

        //save the employees to the db
        const connection = await pool.getConnection(); 
        await connection.beginTransaction(); //begin session
        for (const employee of employees) {
            await connection.execute(
            `INSERT INTO employees
            (employee_id, first_name, last_name, email)
            VALUES (?, ?, ?, ?)`,
            [
                employee.employeeId,
                employee.firstName,
                employee.lastName,
                employee.email
            ]
            );
        }
        await connection.commit(); //close session

        return res.json({
            success: true,
            message: 'Employees successfully added'
        });
    } catch (error) {
        // console.error("Failed to add an employee:", error.message);

        res.status(400).json({
            success: false,
            message: `Failed to add employee ${error.message}`
        });
    }
}
exports.setEmployeeSalaryGradeNotch = async (req, res) => {
    const {gradeId, notchId, userId} = req.body ||{}
    try {
        const [result] = await pool.query(
            `
            UPDATE employees
            SET salaryGradeId = ?,
                notchId = ?
            WHERE id = ?;
            `,[gradeId, notchId, userId]
        );

        res.status(200).json({
            success: true,
            message: result
        });
    } catch (error) {
        console.error("Failed to set employee grade and notch:", error.message);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}