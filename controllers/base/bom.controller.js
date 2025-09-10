const { BomService, } = require('../../services')

const Task = function (task) {
    this.task = task.task
}

Task.getBomBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await BomService.getBomBy(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getBomById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await BomService.getBomById(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})
Task.getChecklistBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await BomService.getChecklistBy(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})
Task.updateBomById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await BomService.updateBomById(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})
Task.insertBom = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await BomService.insertBom(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})
Task.deleteBomById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await BomService.deleteBomById(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})


module.exports = Task