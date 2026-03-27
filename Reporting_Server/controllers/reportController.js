const fs = require("fs");
const path = require("path");

const getReportData = (req, res) => {
  try {
    const {reportname} = req.params;
    const filePath = path.join(__dirname, "../data/management.json");

    const jsonData = fs.readFileSync(filePath, "utf-8");
    const dataObj = JSON.parse(jsonData);
    const data = dataObj[reportname]

    if(!data) throw new Error("Invailid Report Key...")

    res.status(200).json({
      success: true,
      data_name: reportname,
      data: data,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error reading JSON file",
    });
  }
};

module.exports = { getReportData };