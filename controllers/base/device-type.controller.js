const { DeviceTypeService, } = require('../../services')

const Task = function (task) {
    this.task = task.task
}

Task.getDeviceTypeBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await DeviceTypeService.getDeviceTypeBy(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getDeviceTypeById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await DeviceTypeService.getDeviceTypeById(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})
Task.updateDeviceTypeById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await DeviceTypeService.updateDeviceTypeById(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})
Task.insertDeviceType = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await DeviceTypeService.insertDeviceType(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})
Task.deleteDeviceTypeById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await DeviceTypeService.deleteDeviceTypeById(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})


module.exports = Task