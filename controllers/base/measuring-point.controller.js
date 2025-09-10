const { MeasuringPointService, } = require('../../services')

const Task = function (task) {
    this.task = task.task
}

Task.getMeasuringPointBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await MeasuringPointService.getMeasuringPointBy(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getMeasuringPointById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await MeasuringPointService.getMeasuringPointById(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})
Task.getMeasuringPointInputBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await MeasuringPointService.getMeasuringPointInputBy(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})
Task.updateMeasuringPointById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await MeasuringPointService.updateMeasuringPointById(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})
Task.insertMeasuringPoint = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await MeasuringPointService.insertMeasuringPoint(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})
Task.deleteMeasuringPointById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await MeasuringPointService.deleteMeasuringPointById(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})


module.exports = Task