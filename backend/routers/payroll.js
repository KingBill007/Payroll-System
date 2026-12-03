const express = require('express');
const router = express.Router();
const payrollController = require('../controllers/payroll');

//add a payroll period
router.post("/add/period", payrollController.addPayrollPeriod);
//Run payroll
router.get("/runpayroll/:periodId", payrollController.RunPayroll);
//get payroll periods
router.get("/payrollperiods", payrollController.getpayrollPeriods);
//get the payroll for a payroll period
router.get("/payrollRuns/:periodId", payrollController.getPayrollRun);
//get the payroll records for a payroll Run
router.get("/payrollRecords/:payrollRunId", payrollController.getPayrollRecords);
//Generate Excel Payroll Report for payroll records
router.get("/exportRecords/:payrollRunId", payrollController.exportRecords);


module.exports = router;
