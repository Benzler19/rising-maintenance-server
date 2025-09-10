// Models/base/room.service.js
const { CasesCodeModel } = require("../../models")

const Task = function (task) {
  this.task = task.task
}

Task.getCasesCodeBy = (data, connection) => CasesCodeModel.getCasesCodeBy(data, connection)
Task.getCasesCodeById = (data, connection) => CasesCodeModel.getCasesCodeById(data, connection)
Task.insertCasesCode = (data, connection) => CasesCodeModel.insertCasesCode(data, connection)
Task.updateCasesCodeById = (data, connection) => CasesCodeModel.updateCasesCodeById(data, connection)
Task.deleteCasesCodeById = (data, connection) => CasesCodeModel.deleteCasesCodeById(data, connection)
module.exports = Task
