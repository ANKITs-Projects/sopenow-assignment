const router = require("express").Router();

const { getReportData } = require("../controllers/reportController");



router.get("/report/:reportname",getReportData)




module.exports = router