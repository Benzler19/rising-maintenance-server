const db = require("../../configs/db.json")
const { v4: uuidv4 } = require('uuid');

const Task = function (task) {
  this.task = task.task
  this.status = task.status
  this.created_at = new Date()
}
Task.getDeviceHistoryBy = function getDeviceHistoryBy(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
                SELECT tb1.* 
                FROM ${db["base"]}.tb_device_history AS tb1 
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

Task.getDeviceHistoryById = function getDeviceHistoryById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `SELECT *,
                FROM ${db["base"]}.tb_device_history AS tb 
                WHERE device_history_id = ${connection.escape(data.device_history_id)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.insertDeviceHistory = function insertDeviceHistory(data, connection) {
  return new Promise((resolve, reject) => {
    let device_history_id = uuidv4()
    let sql = `INSERT INTO ${db["base"]}.tb_device_history SET
                device_history_id = ${connection.escape(device_history_id)},
                device_id = ${connection.escape(data.device_id)},
                device_status = 1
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

Task.updateDeviceHistoryById = function updateDeviceHistoryById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `UPDATE ${db["base"]}.tb_device_history SET 
        device_status = ${connection.escape(data.device_status)}
        WHERE tb_device_history = ${connection.escape(data.device_history_id)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.deleteDeviceHistoryById = function deleteDeviceHistoryById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `DELETE FROM ${db["base"]}.tb_device_history WHERE device_history_id = ${connection.escape(data.device_history_id)}`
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
