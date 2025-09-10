const { MaintenanceService, } = require('../../services')

const Task = function (task) {
    this.task = task.task
}

Task.getMaintenanceBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await MaintenanceService.getMaintenanceBy(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getMaintenanceById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await MaintenanceService.getMaintenanceById(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})
Task.getMaintenanceByPlanId = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await MaintenanceService.getMaintenanceByPlanId(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})
Task.updateMaintenanceById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await MaintenanceService.updateMaintenanceById(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})
Task.updateMaintenanceListBy = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await MaintenanceService.updateMaintenanceListBy(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})
Task.insertMaintenance = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await MaintenanceService.insertMaintenance(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})
Task.deleteMaintenanceById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await MaintenanceService.deleteMaintenanceById(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})


module.exports = Task