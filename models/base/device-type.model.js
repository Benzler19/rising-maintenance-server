const db = require("../../configs/db.json")
const { v4: uuidv4 } = require('uuid');

const Task = function (task) {
  this.task = task.task
  this.status = task.status
  this.created_at = new Date()
}
Task.getDeviceTypeBy = function getDeviceTypeBy(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
                SELECT device_type_id,device_type_name 
                FROM ${db["base"]}.tb_device_type AS tb_device_type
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

Task.getDeviceTypeById = function getDeviceTypeById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `SELECT *
                FROM ${db["base"]}.tb_device_type
                WHERE device_type_id = ${connection.escape(data.device_type_id)} 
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

Task.insertDeviceType = function insertDeviceType(data, connection) {
  return new Promise((resolve, reject) => {
    let device_type_id = uuidv4()
    let sql = `INSERT INTO ${db["base"]}.tb_device_type SET
                device_type_id = ${connection.escape(device_type_id)},
                device_type_name = ${connection.escape(data.device_type_name)},
                device_type_desc = ${connection.escape(data.device_type_desc)},
                branch_id =  ${connection.escape(data.branch_id)},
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

Task.updateDeviceTypeById = function updateDeviceTypeById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `UPDATE ${db["base"]}.tb_device_type SET 
        device_type_name = ${connection.escape(data.device_type_name)},
        device_type_desc = ${connection.escape(data.device_type_desc)},
        branch_id =  ${connection.escape(data.branch_id)},
        update_by =  ${connection.escape(data.update_by)},
        update_date =  ${connection.escape(data.update_date)},
        create_by =  ${connection.escape(data.create_by)},
        create_date =  ${connection.escape(data.create_date)}
        WHERE device_type_id = ${connection.escape(data.device_type_id)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.deleteDeviceTypeById = function deleteDeviceTypeById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `DELETE FROM ${db["base"]}.tb_device_type WHERE device_type_id = ${connection.escape(data.device_type_id)}`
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
