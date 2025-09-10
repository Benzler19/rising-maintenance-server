const { DistrictsService, } = require('../../services')

const Task = function (task) {
    this.task = task.task
}

Task.getDistrictsBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await DistrictsService.getDistrictsBy(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getDistrictsById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await DistrictsService.getDistrictsById(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})
Task.getDistrictsByProvinceId = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await DistrictsService.getDistrictsByProvinceId(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})
Task.updateDistrictsById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await DistrictsService.updateDistrictsById(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})
Task.insertDistricts = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await DistrictsService.insertDistricts(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})
Task.deleteDistrictsById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await DistrictsService.deleteDistrictsById(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})


module.exports = Task