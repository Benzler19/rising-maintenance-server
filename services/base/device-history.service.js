// Models/base/room.service.js
const { DeviceHistoryModel } = require("../../models")

const Task = function (task) {
  this.task = task.task
}

Task.getDeviceHistoryBy = (data, connection) => DeviceHistoryModel.getDeviceHistoryBy(data, connection)
Task.getDeviceHistoryById = (data, connection) => DeviceHistoryModel.getDeviceHistoryById(data, connection)
Task.insertDeviceHistory = (data, connection) => DeviceHistoryModel.insertDeviceHistory(data, connection)
Task.updateDeviceHistoryById = (data, connection) => DeviceHistoryModel.updateDeviceHistoryById(data, connection)
Task.deleteDeviceHistoryById = (data, connection) => DeviceHistoryModel.deleteDeviceHistoryById(data, connection)
module.exports = Task
