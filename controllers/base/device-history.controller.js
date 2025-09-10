const { DeviceHistoryService, } = require('../../services')

const Task = function (task) {
    this.task = task.task
}

Task.getDeviceHistoryBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await DeviceHistoryService.getDeviceHistoryBy(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getDeviceHistoryById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await DeviceHistoryService.getDeviceHistoryById(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})
Task.updateDeviceHistoryById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await DeviceHistoryService.updateDeviceHistoryById(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})
Task.insertDeviceHistory = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await DeviceHistoryService.insertDeviceHistory(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})
Task.deleteDeviceHistoryById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await DeviceHistoryService.deleteDeviceHistoryById(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})


module.exports = Task