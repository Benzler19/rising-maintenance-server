// Models/base/room.service.js
const { SubDistrictsModel } = require("../../models")

const Task = function (task) {
  this.task = task.task
}

Task.getSubDistrictsBy = (data, connection) => SubDistrictsModel.getSubDistrictsBy(data, connection)
Task.getSubDistrictsById = (data, connection) => SubDistrictsModel.getSubDistrictsById(data, connection)
Task.getSubDistrictsByDistrictId = (data, connection) => SubDistrictsModel.getSubDistrictsByDistrictId(data, connection)
Task.insertSubDistricts = (data, connection) => SubDistrictsModel.insertSubDistricts(data, connection)
Task.updateSubDistrictsById = (data, connection) => SubDistrictsModel.updateSubDistrictsById(data, connection)
Task.deleteSubDistrictsById = (data, connection) => SubDistrictsModel.deleteSubDistrictsById(data, connection)
module.exports = Task
