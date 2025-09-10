// Models/base/room.service.js
const { DeviceTypeModel } = require("../../models")

const Task = function (task) {
  this.task = task.task
}

Task.getDeviceTypeBy = (data, connection) => DeviceTypeModel.getDeviceTypeBy(data, connection)
Task.getDeviceTypeById = (data, connection) => DeviceTypeModel.getDeviceTypeById(data, connection)
Task.insertDeviceType = (data, connection) => DeviceTypeModel.insertDeviceType(data, connection)
Task.updateDeviceTypeById = (data, connection) => DeviceTypeModel.updateDeviceTypeById(data, connection)
Task.deleteDeviceTypeById = (data, connection) => DeviceTypeModel.deleteDeviceTypeById(data, connection)
module.exports = Task
