// Models/base/room.service.js
const { DistrictsModel } = require("../../models")

const Task = function (task) {
  this.task = task.task
}

Task.getDistrictsBy = (data, connection) => DistrictsModel.getDistrictsBy(data, connection)
Task.getDistrictsById = (data, connection) => DistrictsModel.getDistrictsById(data, connection)
Task.insertDistricts = (data, connection) => DistrictsModel.insertDistricts(data, connection)
Task.updateDistrictsById = (data, connection) => DistrictsModel.updateDistrictsById(data, connection)
Task.deleteDistrictsById = (data, connection) => DistrictsModel.deleteDistrictsById(data, connection)
Task.getDistrictsByProvinceId = (data, connection) => DistrictsModel.getDistrictsByProvinceId(data, connection)

module.exports = Task
