// Models/base/room.service.js
const { BranchModel } = require("../../models")

const Task = function (task) {
  this.task = task.task
}

Task.getBranchBy = (data, connection) => BranchModel.getBranchBy(data, connection)
Task.getBranchById = (data, connection) => BranchModel.getBranchById(data, connection)
Task.insertBranch = (data, connection) => BranchModel.insertBranch(data, connection)
Task.updateBranchById = (data, connection) => BranchModel.updateBranchById(data, connection)
Task.deleteBranchById = (data, connection) => BranchModel.deleteBranchById(data, connection)
Task.getCountBy =  (data, connection) => BranchModel.getCountBy(data, connection)
module.exports = Task
