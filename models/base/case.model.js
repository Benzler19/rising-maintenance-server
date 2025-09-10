const db = require("../../configs/db.json")
const { v4: uuidv4 } = require('uuid');

const Task = function (task) {
  this.task = task.task
  this.status = task.status
  this.created_at = new Date()
}
Task.getCasesCodeBy = function getCasesCodeBy(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
                SELECT case_id,case_desc,case_runno 
                FROM ${db["base"]}.tb_case AS tb1 
                WHERE true 
                ORDER BY case_runno ASC`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.getCasesCodeById = function getCasesCodeById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `SELECT *
                FROM ${db["base"]}.tb_case AS tb 
                WHERE case_id = ${connection.escape(data.case_id)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })

  })
}

Task.insertCasesCode = function insertCasesCode(data, connection) {
  return new Promise((resolve, reject) => {
    let case_id = uuidv4()
    let sql = `INSERT INTO ${db["base"]}.tb_case SET
                case_id = ${connection.escape(case_id)},
                case_runno = ${connection.escape(data.case_runno)},
                case_desc = ${connection.escape(data.case_desc)},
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

Task.updateCasesCodeById = function updateCasesCodeById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `UPDATE ${db["base"]}.tb_case SET 
    case_runno = ${connection.escape(data.case_runno)},
    case_desc = ${connection.escape(data.case_desc)},
    create_date = ${connection.escape(data.create_date)},
    create_by = ${connection.escape(data.create_by)},
    update_date = ${connection.escape(data.update_date)},
    update_by = ${connection.escape(data.update_by)}
    WHERE case_id = ${connection.escape(data.case_id)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.deleteCasesCodeById = function deleteCasesCodeById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `DELETE FROM ${db["base"]}.tb_case WHERE case_id = ${connection.escape(data.case_id)}`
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
