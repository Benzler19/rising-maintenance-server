const db = require("../../configs/db.json")
const Task = function (task) {
  this.task = task.task
  this.status = task.status
  this.created_at = new Date()
}
Task.getRoleBy = function getRoleBy(data, connection) {
  return new Promise((resolve, reject) => {
    let condition = ""
    let sql = `SELECT role_id,role_name 
                FROM ${db["base"]}.tb_role AS tb1 
                WHERE true 
                ${condition}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.getRoleById = function getRoleById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `SELECT *
    FROM ${db["base"]}.tb_role AS tb 
    WHERE role_id = ${connection.escape(data.role_id)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.insertRole = function insertRole(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `INSERT INTO ${db["base"]}.tb_role 
                SET
                role_name = ${connection.escape(data.role_name)}
            `
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: { insertId: res.insertId }, require: true })
      }
    })
  })
}

Task.updateRoleById = function updateRoleById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `UPDATE ${db["base"]}.tb_role SET 
        role_name = ${connection.escape(data.role_name)}
        WHERE role_id = ${connection.escape(data.role_id)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.deleteRoleById = function deleteRoleById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `DELETE FROM ${db["base"]}.tb_role WHERE role_id = '${data.role_id}'`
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
