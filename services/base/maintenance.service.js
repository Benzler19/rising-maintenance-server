// Models/base/room.service.js
const { MaintenanceModel, AttachmentModel } = require("../../models")

const Task = function (task) {
  this.task = task.task
}

Task.getMaintenanceBy = (data, connection) => MaintenanceModel.getMaintenanceBy(data, connection)
Task.getMaintenanceById = (data, connection) => MaintenanceModel.getMaintenanceById(data, connection)
Task.insertMaintenance = async (data, connection) => {
  const mainternance = await MaintenanceModel.insertMaintenance(data, connection)
  return mainternance
}
Task.getMaintenanceByPlanId = (data, connection) => MaintenanceModel.getMaintenanceByPlanId(data, connection)
Task.updateMaintenanceById = (data, connection) => MaintenanceModel.updateMaintenanceById(data, connection)
Task.updateMaintenanceListBy = async (data, connection) => {
  const mainternance = await MaintenanceModel.updateMaintenanceListBy(data, connection)
  const attachment = await AttachmentModel.insertAttachment(data, connection)
  return mainternance
}
Task.deleteMaintenanceById = (data, connection) => MaintenanceModel.deleteMaintenanceById(data, connection)
module.exports = Task
