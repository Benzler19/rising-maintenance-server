const { ProvincesService, } = require('../../services')

const Task = function (task) {
    this.task = task.task
}

Task.getProvincesBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ProvincesService.getProvincesBy(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getProvincesById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ProvincesService.getProvincesById(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})
Task.updateProvincesById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await ProvincesService.updateProvincesById(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})
Task.insertProvinces = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await ProvincesService.insertProvinces(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})
Task.deleteProvincesById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await ProvincesService.deleteProvincesById(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})


module.exports = Task