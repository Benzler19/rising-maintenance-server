const db = require("../../configs/db.json")
const { v4: uuidv4 } = require("uuid")

const Task = function (task) {
  this.task = task.task
  this.status = task.status
  this.created_at = new Date()
}
Task.getMaintenanceBy = function getMaintenanceBy(data, connection) {
  return new Promise((resolve, reject) => {
    let testsql = ""
    let testarr = [{ test: 1 }, { test: 2 }]
    testarr.map((item) => {
      testsql += `hee mha`
    })
    let sql = `
                SELECT 
                tb1.maintenance_id,
                tb1.maintenance_status,
                tb1.device_id,
                tb2.plan_id,
                tb2.customer_id,
                tb3.customer_name,
                tb4.device_name
                FROM ${db["base"]}.tb_maintenance AS tb1 
                LEFT JOIN ${db["base"]}.tb_plan AS tb2 ON tb1.plan_id = tb2.plan_id
                LEFT JOIN ${db["base"]}.tb_customer AS tb3 ON tb2.customer_id = tb3.customer_id
                LEFT JOIN ${db["base"]}.tb_device AS tb4 ON tb1.device_id = tb4.device_id
                WHERE true `
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.getMaintenanceById = function getMaintenanceById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `SELECT
                tb1.*,
                tb2.device_name,
                tb2.device_id
                FROM ${db["base"]}.tb_maintenance AS tb1
                LEFT JOIN ${db["base"]}.tb_device AS tb2 ON tb1.device_id = tb2.device_id
                WHERE maintenance_id = ${connection.escape(data.maintenance_id)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}
Task.getMaintenanceByPlanId = function getMaintenanceByPlanId(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `SELECT
                tb1.device_id,
                tb1.maintenance_id
                FROM ${db["base"]}.tb_maintenance AS tb1
                LEFT JOIN ${db["base"]}.tb_plan AS tb2 ON tb1.plan_id = tb2.plan_id
                WHERE tb1.plan_id = ${connection.escape(data.plan_id)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}
Task.insertMaintenance = function insertMaintenance(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = ""
    data.checklist.map((item) => {
      let maintenance_id = uuidv4()
      sql += `
            INSERT INTO ${db["base"]}.tb_maintenance SET
            maintenance_id = ${connection.escape(maintenance_id)},
            plan_id = ${connection.escape(data.plan_id)},
            device_id = ${connection.escape(item.device_id)},
            maintenance_description = ${connection.escape(data.maintenance_description)},
            maintenance_date = ${connection.escape(data.maintenance_date)},
            maintenance_status = ${connection.escape(data.maintenance_status)};
            `
    })
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: { insertId: res.insertId }, require: true })
      }
    })
  })
}

// Task.getMaintenanceListBy = function getMaintenanceListBy(data, connection) {
//   return new Promise((resolve, reject) => {
//     let sql = `SELECT
//                 tb1.*,
//                 tb2.device_name,
//                 tb2.device_id
//                 FROM ${db["base"]}.tb_maintenance AS tb1
//                 LEFT JOIN ${db["base"]}.tb_device AS tb2 ON tb1.device_id = tb2.device_id
//                 WHERE maintenance_id = ${connection.escape(data.maintenance_id)}`
//     connection.query(sql, (err, res) => {
//       if (err) {
//         reject({ data: [], require: false, err: err })
//       } else {
//         resolve({ data: res, require: true })
//       }
//     })
//   })
// }
Task.insertMaintenanceListBy = function updateMaintenanceListBy(data, connection) {
  return new Promise((resolve, reject) => {
    let measuringList = ""
    let checklist = ""
    data.mp_list?.map((item) => {
      measuringList += `
                    INSERT INTO ${db["base"]}.tb_mp_input (mp_value, measuring_point_id, maintenance_id) VALUE 
                    (${connection.escape(item.mp_value)},${connection.escape(item.measuring_point_id)},${connection.escape(
        item.maintenance_id
      )}) as new 
                    ON DUPLICATE KEY UPDATE    
                    mp_value = new.mp_value;`
    })
    data.checklist?.map((item) => {
      const checklist_id = uuidv4()
      checklist += `
                    INSERT INTO ${db["base"]}.tb_checklist SET  
                    maintenance_id = ${connection.escape(item.maintenance_id)},
                    bom_id = ${connection.escape(item.bom_id)},
                    case_id = ${connection.escape(item.case_id)},
                    root_case = ${connection.escape(item.root_case)},
                    remark = ${connection.escape(item.remark)},
                    extra_cost = ${connection.escape(item.extra_cost)};
                     `
    })
    let maintenance_id = uuidv4()
    let sql = `INSERT ${db["base"]}.tb_maintenance SET 
                maintenance_id = ${connection.escape(maintenance_id)},
                device_id = ${connection.escape(data.device_id)},
                maintenance_status = 3,
                performance = ${connection.escape(data.performance)},
                cleaning = ${connection.escape(data.cleaning)},
                lubricant = ${connection.escape(data.lubricant)},
                maintenance_description = ${connection.escape(data.remark)},
                create_date = now(),
                create_by = ${connection.escape(data.user_id)};
                ${measuringList}
                ${checklist}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}
function getCurrentDate() {
  const today = new Date()
  const dd = String(today.getDate()).padStart(2, "0")
  const mm = String(today.getMonth() + 1).padStart(2, "0") // January is 0!
  const yyyy = today.getFullYear()

  return dd + "/" + mm + "/" + yyyy
}

Task.updateMaintenanceListBy = function updateMaintenanceListBy(data, connection) {
  return new Promise((resolve, reject) => {
    let measuringList = ""
    let checklist = ""
    data.mp_list?.map((item) => {
      measuringList += `
                    INSERT INTO ${db["base"]}.tb_mp_input (mp_value, measuring_point_id, maintenance_id) VALUE 
                    (${connection.escape(item.mp_value)},${connection.escape(item.measuring_point_id)},${connection.escape(
        data.maintenance_id
      )}) as new 
                    ON DUPLICATE KEY UPDATE    
                    mp_value = new.mp_value;
                    `
    })
    data.checklist?.map((item) => {
      checklist += `
                    INSERT INTO ${db["base"]}.tb_checklist (maintenance_id,activity,run_id,bom_id, case_id, root_case,remark,extra_cost) VALUE 
                      (${connection.escape(data.maintenance_id)},${connection.escape(item.activity)},
                      ${connection.escape(item.run_id)},${connection.escape(item.bom_id)},
                      ${connection.escape(item.case_id)},${connection.escape(item.root_case)},
                      ${connection.escape(item.remark)},${connection.escape(item.extra_cost)}) as new 
                      ON DUPLICATE KEY UPDATE    
                      bom_id = new.bom_id,
                      case_id = new.case_id,
                      root_case = new.root_case,
                      remark = new.remark,
                      activity = new.activity,
                      extra_cost = new.extra_cost;
                     `
    })
    let device_history_uuid = uuidv4()
    let sql = `UPDATE ${db["base"]}.tb_maintenance SET 
                device_id = ${connection.escape(data.device_id)},
                maintenance_status = 3,
                performance = ${connection.escape(data.performance)},
                cleaning = ${connection.escape(data.cleaning)},
                lubricant = ${connection.escape(data.lubricant)},
                maintenance_description = ${connection.escape(data.maintenance_description)}
                WHERE maintenance_id = ${connection.escape(data.maintenance_id)};
                ${measuringList}
                ${checklist}

                INSERT INTO ${db["base"]}.tb_device_history SET
                  device_history_id  = ${connection.escape(device_history_uuid)},
                  device_id =  ${connection.escape(data.device_id)},
                  last_service = ${connection.escape(getCurrentDate())},
                  technician  = ${connection.escape(data.technician)};

                
                `
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}
Task.updateMaintenanceById = function updateMaintenanceById(data, connection) {
  return new Promise((resolve, reject) => {
    const deleteItem = `('${data.itemToDelete.join("', '")}')`
    let sql = ""
    if (deleteItem.length > 0) {
      sql += `
         DELETE FROM ${db["base"]}.tb_maintenance WHERE maintenance_id IN ${deleteItem};
         `
    }

    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: data.itemToDelete, require: true })
      }
    })
  })
}

Task.deleteMaintenanceById = function deleteMaintenanceById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `DELETE FROM ${db["base"]}.tb_checklist WHERE maintenance_id = ${connection.escape(data.maintenance_id)};
               DELETE FROM ${db["base"]}.tb_mp_input WHERE maintenance_id = ${connection.escape(data.maintenance_id)};
               DELETE FROM ${db["base"]}.tb_maintenance WHERE maintenance_id = ${connection.escape(data.maintenance_id)};`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.deleteMaintenanceByPlanId = function deleteMaintenanceByPlanId(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
              DELETE FROM ${db["base"]}.tb_maintenance WHERE plan_id = ${connection.escape(data.plan_id)};
               `
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

module.exports = Task
