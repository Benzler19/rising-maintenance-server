const db = require("../../configs/db.json")
const { v4: uuidv4 } = require('uuid');

const Task = function (task) {
  this.task = task.task
  this.status = task.status
  this.created_at = new Date()
}
Task.getMeasuringPointBy = function getMeasuringPointBy(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
                SELECT measuring_point_id,measuring_point_runno,measuring_point_name
                FROM ${db["base"]}.tb_measuring_point AS tb1 
                WHERE true 
                ORDER BY measuring_point_runno ASC`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.getMeasuringPointInputBy = function getMeasuringPointInputBy(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
                SELECT tb1.measuring_point_id,
                measuring_point_runno,
                measuring_point_name,
                IFNULL(mp_value,'') as mp_value
                FROM ${db["base"]}.tb_measuring_point AS tb1 
                LEFT JOIN ${db['base']}.tb_mp_input as tb2 ON tb1.measuring_point_id = tb2.measuring_point_id 
                AND maintenance_id = ${connection.escape(data.maintenance_id||'')}
                ORDER BY measuring_point_runno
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



Task.getMeasuringPointById = function getMeasuringPointById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `SELECT *
                FROM ${db["base"]}.tb_measuring_point AS tb 
                WHERE measuring_point_id = ${connection.escape(data.measuring_point_id)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })

  })
}

Task.insertMeasuringPoint = function insertMeasuringPoint(data, connection) {
  return new Promise((resolve, reject) => {
    let measuring_point_id = uuidv4()
    let sql = `INSERT INTO ${db["base"]}.tb_measuring_point SET
                measuring_point_id = ${connection.escape(measuring_point_id)},
                measuring_point_runno = ${connection.escape(data.measuring_point_runno)},
                measuring_point_name = ${connection.escape(data.measuring_point_name)},
                create_date = ${connection.escape(data.create_date)},
                create_by = ${connection.escape(data.create_by)},
                update_date = ${connection.escape(data.update_date)},
                update_by = ${connection.escape(data.update_by)}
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

Task.updateMeasuringPointById = function updateMeasuringPointById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `UPDATE ${db["base"]}.tb_measuring_point SET 
    measuring_point_runno = ${connection.escape(data.measuring_point_runno)},
    measuring_point_name = ${connection.escape(data.measuring_point_name)},
    create_date = ${connection.escape(data.create_date)},
    create_by = ${connection.escape(data.create_by)},
    update_date = ${connection.escape(data.update_date)},
    update_by = ${connection.escape(data.update_by)}
    WHERE measuring_point_id = ${connection.escape(data.measuring_point_id)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.deleteMeasuringPointById = function deleteMeasuringPointById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `DELETE FROM ${db["base"]}.tb_measuring_point WHERE measuring_point_id = ${connection.escape(data.measuring_point_id)}`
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
