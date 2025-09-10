const { PlanService, } = require('../../services')

const Task = function (task) {
    this.task = task.task
}

Task.getPlanBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await PlanService.getPlanBy(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getPlanById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await PlanService.getPlanById(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})
Task.getPlanInputBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await PlanService.getPlanInputBy(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})
Task.updatePlanById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await PlanService.updatePlanById(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})
Task.insertPlan = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await PlanService.insertPlan(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})
Task.deletePlanById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await PlanService.deletePlanById(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})


module.exports = Task