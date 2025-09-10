const db = require("../../configs/db.json")
const { v4: uuidv4 } = require('uuid');
const fs = require("fs");
const Task = function (task) {
  this.task = task.task
  this.status = task.status
  this.created_at = new Date()
}
Task.getPlanBy = function getPlanBy(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
                SELECT tb_plan.*,tb_customer.customer_name
                FROM ${db["base"]}.tb_plan AS tb_plan LEFT JOIN ${db["base"]}.tb_customer as tb_customer ON tb_plan.customer_id = tb_customer.customer_id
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

Task.getPlanById = function getPlanById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `SELECT *
                FROM ${db["base"]}.tb_plan as tb_plan 
                WHERE plan_id = ${connection.escape(data.plan_id)} 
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

Task.insertPlan = function insertPlan(data, connection) {
  return new Promise((resolve, reject) => {
    let plan_id = uuidv4()
    let sql = `INSERT INTO ${db["base"]}.tb_plan SET
                plan_id = ${connection.escape(plan_id)},
                device_id = ${connection.escape(data.device_id)},
                customer_id = ${connection.escape(data.customer_id)},
                date = ${connection.escape(data.date)},
                status = ${connection.escape(data.status)},
                update_by =  ${connection.escape(data.update_by)},
                update_date =  ${connection.escape(data.update_date)},
                create_by =  ${connection.escape(data.create_by)},
                create_date =  ${connection.escape(data.create_date)}
            `
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: {plan_id,checklist:data.checklist}, require: true })
      }
    })
  })
}

Task.updatePlanById = function updatePlanById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `UPDATE ${db["base"]}.tb_plan SET 
        date = ${connection.escape(data.date)},
        status = ${connection.escape(data.status)},
        customer_id = ${connection.escape(data.customer_id)},
        update_by =  ${connection.escape(data.update_by)},
        update_date =  ${connection.escape(data.update_date)},
        create_by =  ${connection.escape(data.create_by)},
        create_date =  ${connection.escape(data.create_date)}
        WHERE plan_id = ${connection.escape(data.plan_id)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: data.plan_id, require: true })
      }
    })
  })
}

Task.deletePlanById = function deletePlanById(
  data,
  connection
) {
  return new Promise((resolve, reject) => {
    let sql_plan = `
      SELECT * FROM ${db["base"]}.tb_attachment as tb1 
      LEFT JOIN ${
        db["base"]
      }.tb_maintenance as tb2 ON tb1.ref_id = tb2.maintenance_id 
      WHERE tb2.plan_id = ${connection.escape(data.plan_id)};
    `;
    var del_plan = `
      DELETE FROM ${db["base"]}.tb_plan WHERE plan_id = ${connection.escape(
      data.plan_id
    )};
      DELETE FROM ${
        db["base"]
      }.tb_maintenance WHERE plan_id = ${connection.escape(data.plan_id)};
    `;
    
    connection.query(sql_plan, (err, res_plan) => {
      if (err) {
        reject({ data: [], require: false, err: err });
        return 0;
      } else {

        if (res_plan[0] != "" && res_plan[0] != null) {
          res_plan.forEach((item) => {
            let filePath = "uploads/" + item.base64;
      
            del_plan += `
        DELETE FROM ${
          db["base"]
        }.tb_attachment WHERE attachment_id = ${connection.escape(
              item.attachment_id
            )};`;
            fs.unlink(filePath, (err, data) => {
              if (err) {
                reject({ data: [], require: false, err: err });
              } else {
                connection.query(del_plan, (err, res_del) => {
                  if (err) {
                    reject({ data: [], require: false, err: err });
                    return 0;
                  } else {
                    resolve({ data: res_del, require: true, image: true });
                  }
                });
              }
            });
          });
        } else {
          connection.query(del_plan, (err, res_del) => {
            if (err) {
              reject({ data: [], require: false, err: err });
              return 0;
            } else {
              resolve({ data: res_del, require: true, image: false });
            }
          });
        }
      }
    });
  });
};


// Task.deletePlanById = function (data, connection) {
//   return new Promise((resolve, reject) => {
//     let sql = `DELETE FROM ${db["base"]}.tb_plan WHERE plan_id = ${connection.escape(data.plan_id)}`
//     connection.query(sql, (err, res) => {
//       if (err) {
//         reject({ data: [], require: false, err: err })
//       } else {
//         resolve({ data: data.plan_id, require: true })
//       }
//     })
//   })
// }

module.exports = Task
