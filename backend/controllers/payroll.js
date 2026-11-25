const pool = require("../db");
const runPayroll = require('../utils/runPAYROLL')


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