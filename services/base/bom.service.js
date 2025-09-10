// Models/base/room.service.js
const { BomModel } = require("../../models")

const Task = function (task) {
  this.task = task.task
}

Task.getBomBy = (data, connection) => BomModel.getBomBy(data, connection)
Task.getBomById = (data, connection) => BomModel.getBomById(data, connection)
Task.getChecklistBy = (data, connection) => BomModel.getChecklistBy(data, connection)
Task.insertBom = (data, connection) => BomModel.insertBom(data, connection)
Task.updateBomById = (data, connection) => BomModel.updateBomById(data, connection)
Task.deleteBomById = (data, connection) => BomModel.deleteBomById(data, connection)
module.exports = Task
