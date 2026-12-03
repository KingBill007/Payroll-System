const pool = require("../db");
const runPayroll = require('../utils/runPAYROLL')
const ExcelJS = require("exceljs");


//add a payroll period
exports.addPayrollPeriod = async (req, res) => {
    const {name, startDate, endDate} = req.body
    try{
        const status = 'Open'
        await pool.query(
            `
            insert into payroll_periods(
            name, startDate, endDate, status
            )
            values(?,?,?,?)
            `,[name, startDate, endDate, status]
        )
        res.status(200).json({
            success: true,
            message: "Period Sucessfully Added"
        })
    }catch(err){
        res.status(500).json({
            success: false,
            message: err.message
        })
    }
}
//run payroll
exports.RunPayroll = async (req, res) => {
    //check the payroll period status to see if its been run before
    //if its not run and change status to done
    const periodId = req.params.periodId
    try{
        const result = await runPayroll(periodId)
        if (result.sucess === false){
            return res.status(401).json({
            success: false,
            message: result.message
        })
        }
        res.status(200).json({
            success: true,
            message: result
        })
    }catch(err){
        res.status(500).json({
            success: false,
            message: err.message
        })
    }
}
//get all payrollperiods
exports.getpayrollPeriods = async (req, res) => {
    try{
        const [result] = await pool.query(
            `
            select * from payroll_periods
            `
        )
        res.status(200).json({
            success: true,
            message: result
        })
    }catch(err){
        res.status(500).json({
            success: false,
            message: err.message
        })
    }
}
//get the payroll for a payroll period
exports.getPayrollRun = async (req, res) => {
    const periodId = req.params.periodId
    try{
        const [result] = await pool.query(
            `
            select * from payroll_runs
            where payrollPeriodId = ?
            `,[periodId]
        )
        res.status(200).json({
            success: true,
            message: result
        })
    }catch(err){
        res.status(500).json({
            success: false,
            message: err.message
        })
    }
}
//get the payroll records for a payroll Run
exports.getPayrollRecords = async (req, res) => {
    const payrollRunId = req.params.payrollRunId
    try{
        const [result] = await pool.query(
            `
            select * from payroll_records
            where payrollRunId = ?
            `,[payrollRunId]
        )
        res.status(200).json({
            success: true,
            message: result
        })
    }catch(err){
        res.status(500).json({
            success: false,
            message: err.message
        })
    }
}
//export Payroll records for a payroll run
exports.exportRecords = async (req, res) => {
    const payrollRunId = req.params.payrollRunId
    try{
        const [records] = await pool.query(
            `
            select * from payroll_records
            where payrollRunId = ?
            `,[payrollRunId]
        )
        if (records.length < 1){
            return res.status(404).json({
                success: false,
                message: 'There are no payroll records'
            })
        }

        // 2. Create an Excel workbook
        const workbook = new ExcelJS.Workbook();
        const worksheet = workbook.addWorksheet("Payroll Records");
        worksheet.columns = [
            { header: "Employee ID", key: "employeeId", width: 15 }, //gotta fix the employeeID
            { header: "First Name", key: "first_name", width: 18 },
            { header: "Last Name", key: "last_name", width: 18 },
            { header: "Basic Salary", key: "salary", width: 18 },
            { header: "Allowances", key: "allowance", width: 18 },
            { header: "Deductions", key: "deductions", width: 18 },
            { header: "Provident Fund", key: "userprovidentFund", width: 18 },
            { header: "Tax Relief", key: "usertaxRelief", width: 15 },
            { header: "PAYE Tax", key: "PAYE", width: 15 },
            { header: "Chargeable Income", key: "chargeableIncome", width: 18 },
            { header: "Net Salary", key: "NetPay", width: 18 }
        ];
        records.forEach(record => 
            worksheet.addRow({
                ...record,
                salary: Number(record.salary),
                allowance: Number(record.allowance),
                deductions: Number(record.deductions),
                userprovidentFund: Number(record.userprovidentFund),
                usertaxRelief: Number(record.usertaxRelief),
                PAYE: Number(record.PAYE),
                chargeableIncome: Number(record.chargeableIncome),
                NetPay: Number(record.NetPay)
            })
        )

        //totals row
        const totalRowNumber = worksheet.rowCount + 1;
        const totalRow = worksheet.addRow({
            employeeId: "TOTALS",
            salary: { formula: `SUM(D2:D${totalRowNumber - 1})` },
            allowance: { formula: `SUM(E2:E${totalRowNumber - 1})` },
            deductions: { formula: `SUM(F2:F${totalRowNumber - 1})` },
            userprovidentFund: { formula: `SUM(G2:G${totalRowNumber - 1})` },
            usertaxRelief: { formula: `SUM(H2:H${totalRowNumber - 1})` },
            PAYE: { formula: `SUM(I2:I${totalRowNumber - 1})` },
            chargeableIncome: { formula: `SUM(J2:J${totalRowNumber - 1})` },
            NetPay: { formula: `SUM(K2:K${totalRowNumber - 1})` }
        });
        totalRow.font = {
            bold: true
        };

        // 7. Set download headers
        res.setHeader(
        "Content-Type",
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        );

        res.setHeader(
        "Content-Disposition",
        `attachment; filename="payroll-${payrollRunId}.xlsx"` 
        );

        // 8. Generate and send the Excel file
        await workbook.xlsx.write(res);

        res.end();

        // res.status(200).json({
        //     success: true,
        //     message: records
        // })
    }catch(err){
        res.status(500).json({
            success: false,
            message: err.message
        })
    }
}