const db = require("../../configs/db.json")
const { v4: uuidv4 } = require('uuid');

const Task = function (task) {
  this.task = task.task
  this.status = task.status
  this.created_at = new Date()
}
Task.getBomBy = function getBomBy(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
                SELECT bom_id,bom_no,bom_code
                FROM ${db["base"]}.tb_bom AS tb_bom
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

Task.getBomById = function getBomById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `SELECT *
                FROM ${db["base"]}.tb_bom as tb_bom LEFT JOIN ${db["base"]}.tb_device_type AS tb_device_type ON tb_device_type.device_type_id = tb_bom.device_type_id  LEFT JOIN ${db["base"]}.tb_branch AS tb_branch ON tb_branch.branch_id = tb_bom.branch_id
                WHERE bom_id = ${connection.escape(data.bom_id)} 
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
Task.getChecklistBy = function getChecklistBy(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
                SELECT *
                FROM ${db["base"]}.tb_checklist AS tb1 
                WHERE maintenance_id = ${connection.escape(data.maintenance_id)}
                ORDER BY run_id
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

Task.insertBom = function insertBom(data, connection) {
  return new Promise((resolve, reject) => {
    let bom_id = uuidv4()
    let sql = `INSERT INTO ${db["base"]}.tb_bom SET
                bom_id = ${connection.escape(bom_id)},
                bom_code = ${connection.escape(data.bom_code)},
                bom_no = ${connection.escape(data.bom_no)},
                branch_id = ${connection.escape(data.branch_id)},
                device_type_id = ${connection.escape(data.device_type_id)},
                bom_part_name = ${connection.escape(data.bom_part_name)},
                update_by =  ${connection.escape(data.update_by)},
                update_date =  ${connection.escape(data.update_date)},
                create_by =  ${connection.escape(data.create_by)},
                create_date =  ${connection.escape(data.create_date)}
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

Task.updateBomById = function updateBomById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `UPDATE ${db["base"]}.tb_bom SET 
        bom_code = ${connection.escape(data.bom_code)},
        bom_no = ${connection.escape(data.bom_no)},
        branch_id = ${connection.escape(data.branch_id)},
        device_type_id = ${connection.escape(data.device_type_id)},
        bom_part_name = ${connection.escape(data.bom_part_name)},
        update_by =  ${connection.escape(data.update_by)},
        update_date =  ${connection.escape(data.update_date)},
        create_by =  ${connection.escape(data.create_by)},
        create_date =  ${connection.escape(data.create_date)}
        WHERE bom_id = ${connection.escape(data.bom_id)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.deleteBomById = function deleteBomById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `DELETE FROM ${db["base"]}.tb_bom WHERE bom_id = ${connection.escape(data.bom_id)}`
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
