// Models/base/room.service.js
const { ProvincesModel } = require("../../models")

const Task = function (task) {
  this.task = task.task
}

Task.getProvincesBy = (data, connection) => ProvincesModel.getProvincesBy(data, connection)
Task.getProvincesById = (data, connection) => ProvincesModel.getProvincesById(data, connection)
Task.insertProvinces = (data, connection) => ProvincesModel.insertProvinces(data, connection)
Task.updateProvincesById = (data, connection) => ProvincesModel.updateProvincesById(data, connection)
Task.deleteProvincesById = (data, connection) => ProvincesModel.deleteProvincesById(data, connection)
module.exports = Task
