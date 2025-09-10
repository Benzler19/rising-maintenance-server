
const { MaintenanceModel, PlanModel,AttachmentModel } = require("../../models")

const Task = function (task) {
  this.task = task.task;
};

Task.getPlanBy = (data, connection) => PlanModel.getPlanBy(data, connection);
Task.getPlanInputBy = (data, connection) =>
  PlanModel.getPlanInputBy(data, connection);
Task.getPlanById = (data, connection) =>
  PlanModel.getPlanById(data, connection);
Task.insertPlan = async (data, connection) => {
  const plan_id = await PlanModel.insertPlan(data, connection);
  if(plan_id.data.checklist.length>0){
    data.plan_id = plan_id.data.plan_id
    await MaintenanceModel.insertMaintenance(data,connection)
  }
};
Task.updatePlanById = async (data, connection) =>{
  const plan = await PlanModel.updatePlanById(data, connection);
    data.plan_id = plan.data
  const maintenance = await MaintenanceModel.updateMaintenanceById(data,connection)
  maintenance.data.map(async(item)=>{
    data.ref_id = item
    await AttachmentModel.deleteAttachmentById(data,connection)
  })
}
Task.deletePlanById = async(data, connection) =>await PlanModel.deletePlanById(data, connection);

module.exports = Task;
