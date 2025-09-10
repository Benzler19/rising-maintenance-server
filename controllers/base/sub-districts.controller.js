const { SubDistrictsService, } = require('../../services')

const Task = function (task) {
    this.task = task.task
}

Task.getSubDistrictsBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await SubDistrictsService.getSubDistrictsBy(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getSubDistrictsById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await SubDistrictsService.getSubDistrictsById(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})
Task.getSubDistrictsByDistrictId = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await SubDistrictsService.getSubDistrictsByDistrictId(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})
Task.updateSubDistrictsById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await SubDistrictsService.updateSubDistrictsById(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})
Task.insertSubDistricts = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await SubDistrictsService.insertSubDistricts(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})
Task.deleteSubDistrictsById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await SubDistrictsService.deleteSubDistrictsById(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})


module.exports = Task