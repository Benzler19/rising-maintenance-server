const { BranchService, } = require('../../services')

const Task = function (task) {
    this.task = task.task
}

Task.getBranchBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await BranchService.getBranchBy(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getBranchById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await BranchService.getBranchById(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})
Task.updateBranchById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await BranchService.updateBranchById(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})
Task.insertBranch = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await BranchService.insertBranch(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})
Task.deleteBranchById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await BranchService.deleteBranchById(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})

Task.getCountBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await BranchService.getCountBy(req.body, connection)
        
        success(result)
    } catch (err) {
        error(err)
    }
})


module.exports = Task