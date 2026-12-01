const express = require('express');
const router = express.Router();
const userController = require('../controllers/user');
const uploadExcel = require('../utils/uploadExcel')

//get all employees
router.get("/employees", userController.getAllEmployees );
//add an employee
router.post("/add/employee", userController.addEmployee);
//import an employees
router.post("/import/employees", uploadExcel.single('file'), userController.importEmployees);
//set employees salary grade and notch
router.put("/set/gradeNotch", userController.setEmployeeSalaryGradeNotch);


module.exports = router;
