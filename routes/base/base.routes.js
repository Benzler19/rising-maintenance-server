const { authJwt } = require("../../middlewares")
const { upload } = require("../../utils/uploads/upload-file")
const fs = require("fs")
const {
  DeviceController,
  DeviceHistoryController,
  MaintenanceController,
  CustomerController,
  BranchController,
  ProvincesController,
  DistrictsController,
  SubDistrictsController,
  CasesCodeController,
  MeasuringPointController,
  AttachmentController,
  BomController,
  DeviceTypeController,
  PlanController,
} = require("../../controllers")

module.exports = function (app) {
  //Device
  app.post("/device/getDeviceBy", authJwt.verifyToken, DeviceController.getDeviceBy)
  app.post("/device/getDeviceById", authJwt.verifyToken, DeviceController.getDeviceById)
  app.post("/device/getDeviceHistoryById", authJwt.verifyToken, DeviceController.getDeviceHistoryById)
  app.post("/device/insertDevice", authJwt.verifyToken, DeviceController.insertDevice)
  app.post("/device/updateDeviceById", authJwt.verifyToken, DeviceController.updateDeviceById)
  app.post("/device/deleteDeviceById", authJwt.verifyToken, DeviceController.deleteDeviceById)
  //deviceHistory
  app.post("/device-history/getDeviceHistoryBy", authJwt.verifyToken, DeviceHistoryController.getDeviceHistoryBy)
  app.post("/device-history/getDeviceHistoryById", authJwt.verifyToken, DeviceHistoryController.getDeviceHistoryById)
  app.post("/device-history/insertDeviceHistory", authJwt.verifyToken, DeviceHistoryController.insertDeviceHistory)
  app.post("/device-history/updateDeviceHistoryById", authJwt.verifyToken, DeviceHistoryController.updateDeviceHistoryById)
  app.post("/device-history/deleteDeviceHistoryById", authJwt.verifyToken, DeviceHistoryController.deleteDeviceHistoryById)
  //Maintenance
  app.post("/maintenance/getMaintenanceBy", authJwt.verifyToken, MaintenanceController.getMaintenanceBy)
  app.post("/maintenance/getMaintenanceById", authJwt.verifyToken, MaintenanceController.getMaintenanceById)
  app.post("/maintenance/getMaintenanceByPlanId", authJwt.verifyToken, MaintenanceController.getMaintenanceByPlanId)
  app.post("/maintenance/insertMaintenance", authJwt.verifyToken, MaintenanceController.insertMaintenance)
  app.post("/maintenance/updateMaintenanceById", authJwt.verifyToken, MaintenanceController.updateMaintenanceById)
  app.post("/maintenance/updateMaintenanceListBy", authJwt.verifyToken, MaintenanceController.updateMaintenanceListBy)
  app.post("/maintenance/deleteMaintenanceById", authJwt.verifyToken, MaintenanceController.deleteMaintenanceById)
  //Customer
  app.post("/customer/getCustomerBy", authJwt.verifyToken, CustomerController.getCustomerBy)
  app.post("/customer/getCustomerById", authJwt.verifyToken, CustomerController.getCustomerById)
  app.post("/customer/insertCustomer", authJwt.verifyToken, CustomerController.insertCustomer)
  app.post("/customer/updateCustomerById", authJwt.verifyToken, CustomerController.updateCustomerById)
  app.post("/customer/deleteCustomerById", authJwt.verifyToken, CustomerController.deleteCustomerById)
  //Branch
  app.post("/branch/getBranchBy", authJwt.verifyToken, BranchController.getBranchBy)
  app.post("/branch/getBranchById", authJwt.verifyToken, BranchController.getBranchById)
  app.post("/branch/insertBranch", authJwt.verifyToken, BranchController.insertBranch)
  app.post("/branch/updateBranchById", authJwt.verifyToken, BranchController.updateBranchById)
  app.post("/branch/deleteBranchById", authJwt.verifyToken, BranchController.deleteBranchById)
  app.post("/branch/getCountBy", authJwt.verifyToken, BranchController.getCountBy)

  app.post("/provinces/getProvincesBy", authJwt.verifyToken, ProvincesController.getProvincesBy)
  app.post("/provinces/getProvincesById", authJwt.verifyToken, ProvincesController.getProvincesById)
  app.post("/provinces/insertProvinces", authJwt.verifyToken, ProvincesController.insertProvinces)
  app.post("/provinces/updateProvincesById", authJwt.verifyToken, ProvincesController.updateProvincesById)
  app.post("/provinces/deleteProvincesById", authJwt.verifyToken, ProvincesController.deleteProvincesById)

  app.post("/districts/getDistrictsBy", authJwt.verifyToken, DistrictsController.getDistrictsBy)
  app.post("/districts/getDistrictsById", authJwt.verifyToken, DistrictsController.getDistrictsById)
  app.post("/districts/getDistrictsByProvinceId", authJwt.verifyToken, DistrictsController.getDistrictsByProvinceId)
  app.post("/districts/insertDistricts", authJwt.verifyToken, DistrictsController.insertDistricts)
  app.post("/districts/updateDistrictsById", authJwt.verifyToken, DistrictsController.updateDistrictsById)
  app.post("/districts/deleteDistrictsById", authJwt.verifyToken, DistrictsController.deleteDistrictsById)

  app.post("/subdistricts/getSubDistrictsBy", authJwt.verifyToken, SubDistrictsController.getSubDistrictsBy)
  app.post("/subdistricts/getSubDistrictsById", authJwt.verifyToken, SubDistrictsController.getSubDistrictsById)
  app.post("/subdistricts/getSubDistrictsByDistrictId", authJwt.verifyToken, SubDistrictsController.getSubDistrictsByDistrictId)
  app.post("/subdistricts/insertSubDistricts", authJwt.verifyToken, SubDistrictsController.insertSubDistricts)
  app.post("/subdistricts/updateSubDistrictsById", authJwt.verifyToken, SubDistrictsController.updateSubDistrictsById)
  app.post("/subdistricts/deleteSubDistrictsById", authJwt.verifyToken, SubDistrictsController.deleteSubDistrictsById)

  app.post("/casescode/getCasesCodeBy", authJwt.verifyToken, CasesCodeController.getCasesCodeBy)
  app.post("/casescode/getCasesCodeById", authJwt.verifyToken, CasesCodeController.getCasesCodeById)
  app.post("/casescode/insertCasesCode", authJwt.verifyToken, CasesCodeController.insertCasesCode)
  app.post("/casescode/updateCasesCodeById", authJwt.verifyToken, CasesCodeController.updateCasesCodeById)
  app.post("/casescode/deleteCasesCodeById", authJwt.verifyToken, CasesCodeController.deleteCasesCodeById)

  app.post("/measuringpoint/getMeasuringPointBy", authJwt.verifyToken, MeasuringPointController.getMeasuringPointBy)
  app.post("/measuringpoint/getMeasuringPointInputBy", authJwt.verifyToken, MeasuringPointController.getMeasuringPointInputBy)
  app.post("/measuringpoint/getMeasuringPointById", authJwt.verifyToken, MeasuringPointController.getMeasuringPointById)
  app.post("/measuringpoint/insertMeasuringPoint", authJwt.verifyToken, MeasuringPointController.insertMeasuringPoint)
  app.post("/measuringpoint/updateMeasuringPointById", authJwt.verifyToken, MeasuringPointController.updateMeasuringPointById)
  app.post("/measuringpoint/deleteMeasuringPointById", authJwt.verifyToken, MeasuringPointController.deleteMeasuringPointById)

  app.post("/attachment/getAttachmentBy", authJwt.verifyToken, AttachmentController.getAttachmentBy)
  app.post("/attachment/getAttachmentById", authJwt.verifyToken, AttachmentController.getAttachmentById)
  app.post("/attachment/getAttachmentByRefId", authJwt.verifyToken, AttachmentController.getAttachmentByRefId)
  app.post("/attachment/insertAttachment", authJwt.verifyToken, AttachmentController.insertAttachment)
  app.post("/attachment/updateAttachmentById", authJwt.verifyToken, AttachmentController.updateAttachmentById)
  app.post("/attachment/deleteAttachmentById", authJwt.verifyToken, AttachmentController.deleteAttachmentById)

  app.post("/bom/getBomBy", authJwt.verifyToken, BomController.getBomBy)
  app.post("/bom/getBomById", authJwt.verifyToken, BomController.getBomById)
  app.post("/bom/getChecklistBy", authJwt.verifyToken, BomController.getChecklistBy)
  app.post("/bom/insertBom", authJwt.verifyToken, BomController.insertBom)
  app.post("/bom/updateBomById", authJwt.verifyToken, BomController.updateBomById)
  app.post("/bom/deleteBomById", authJwt.verifyToken, BomController.deleteBomById)

  app.post("/devicetype/getDeviceTypeBy", authJwt.verifyToken, DeviceTypeController.getDeviceTypeBy)
  app.post("/devicetype/getDeviceTypeById", authJwt.verifyToken, DeviceTypeController.getDeviceTypeById)
  app.post("/devicetype/insertDeviceType", authJwt.verifyToken, DeviceTypeController.insertDeviceType)
  app.post("/devicetype/updateDeviceTypeById", authJwt.verifyToken, DeviceTypeController.updateDeviceTypeById)
  app.post("/devicetype/deleteDeviceTypeById", authJwt.verifyToken, DeviceTypeController.deleteDeviceTypeById)

  app.post("/plan/getPlanBy", authJwt.verifyToken, PlanController.getPlanBy)
  app.post("/plan/getPlanById", authJwt.verifyToken, PlanController.getPlanById)
  app.post("/plan/insertPlan", PlanController.insertPlan)
  app.post("/plan/updatePlanById", authJwt.verifyToken, PlanController.updatePlanById)
  app.post("/plan/deletePlanById", authJwt.verifyToken, PlanController.deletePlanById)

  app.post("/upload/insertUpload", upload, function (req, res) {
    res.json({
      require: true,
      message: "Files uploaded successfully",
    })
  })

  app.get("/upload/getUpload/:name", function (req, res) {
    const name = req.params.name
    const filePath = "./uploads/" + name
    fs.readFile(filePath, (err, data) => {
      if (err) {
        res.json({ require: false })
      } else {
        res.set("Content-Type", "image/jpg")
        res.send(data)
      }
    })
  })
}
