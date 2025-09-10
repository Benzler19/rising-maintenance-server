// Models/base/room.service.js
const { MeasuringPointModel } = require("../../models")

const Task = function (task) {
  this.task = task.task
}

Task.getMeasuringPointBy = (data, connection) => MeasuringPointModel.getMeasuringPointBy(data, connection)
Task.getMeasuringPointInputBy = (data, connection) => MeasuringPointModel.getMeasuringPointInputBy(data, connection)
Task.getMeasuringPointById = (data, connection) => MeasuringPointModel.getMeasuringPointById(data, connection)
Task.insertMeasuringPoint = (data, connection) => MeasuringPointModel.insertMeasuringPoint(data, connection)
Task.updateMeasuringPointById = (data, connection) => MeasuringPointModel.updateMeasuringPointById(data, connection)
Task.deleteMeasuringPointById = (data, connection) => MeasuringPointModel.deleteMeasuringPointById(data, connection)
module.exports = Task
