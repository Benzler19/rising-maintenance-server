const { CasesCodeService, } = require('../../services')

const Task = function (task) {
    this.task = task.task
}

Task.getCasesCodeBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await CasesCodeService.getCasesCodeBy(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getCasesCodeById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await CasesCodeService.getCasesCodeById(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})
Task.updateCasesCodeById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await CasesCodeService.updateCasesCodeById(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})
Task.insertCasesCode = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await CasesCodeService.insertCasesCode(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})
Task.deleteCasesCodeById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await CasesCodeService.deleteCasesCodeById(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})


module.exports = Task