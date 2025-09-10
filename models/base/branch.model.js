const db = require("../../configs/db.json")
const { v4: uuidv4 } = require("uuid")

const Task = function (task) {
  this.task = task.task
  this.status = task.status
  this.created_at = new Date()
}
Task.getBranchBy = function getBranchBy(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
                SELECT branch_id,branch_name,address_desc 
                FROM ${db["base"]}.tb_branch AS tb1 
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

Task.getBranchById = function getBranchById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `SELECT * 
                FROM ${db["base"]}.tb_branch AS tb 
                WHERE branch_id = ${connection.escape(data.branch_id)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.insertBranch = function insertBranch(data, connection) {
  
  return new Promise((resolve, reject) => {
    let branch_id = uuidv4()
    let sql = `INSERT INTO ${db["base"]}.tb_branch SET
                branch_id = ${connection.escape(branch_id)},
                branch_name = ${connection.escape(data.branch_name)},
                address_desc = ${connection.escape(data.address_desc)},
                province_id = ${connection.escape(data.province_id)},
                district_id = ${connection.escape(data.district_id)},
                sub_district_id = ${connection.escape(data.sub_district_id)},
                email = ${connection.escape(data.email)},
                phone_number =  ${connection.escape(data.phone_number)},
                latitude =  ${connection.escape(data.latitude)},
                longtitude =  ${connection.escape(data.longtitude)},
                created_by =  ${connection.escape(data.created_by)},
                updated_by =  ${connection.escape(data.updated_by)},
                created_date = ${connection.escape(data.created_date)},
                updated_date = ${connection.escape(data.updated_date)}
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

Task.updateBranchById = function updateBranchById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `UPDATE ${db["base"]}.tb_branch SET 
    branch_name = ${connection.escape(data.branch_name)},
    address_desc = ${connection.escape(data.address_desc)},
    province_id = ${connection.escape(data.province_id)},
    district_id = ${connection.escape(data.district_id)},
    sub_district_id = ${connection.escape(data.sub_district_id)},
    email = ${connection.escape(data.email)},
    phone_number =  ${connection.escape(data.phone_number)},
    latitude =  ${connection.escape(data.latitude)},
    longtitude =  ${connection.escape(data.longtitude)},
    created_by =  ${connection.escape(data.created_by)},
    updated_by =  ${connection.escape(data.updated_by)},
    created_date = ${connection.escape(data.created_date)},
    updated_date = ${connection.escape(data.updated_date)}
        WHERE branch_id = ${connection.escape(data.branch_id)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.deleteBranchById = function deleteBranchById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `DELETE FROM ${db["base"]}.tb_branch WHERE branch_id = ${connection.escape(data.branch_id)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}


Task.getCountBy = function getCountBy(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
    SELECT 
    (SELECT count(*) FROM tb_branch ) as count_branch,
    (SELECT count(*) FROM tb_customer ) as count_customer,
    (SELECT count(*) FROM tb_device ) as count_device,
    (SELECT count(*) FROM tb_case ) as count_casescode,
    (SELECT count(*) FROM tb_measuring_point ) as count_measuringpoint,
    (SELECT count(*) FROM tb_user ) as count_user,
    (SELECT count(*) FROM tb_bom ) as count_bom,
    (SELECT count(*) FROM tb_device_type ) as count_device_type,
    (SELECT count(*) FROM tb_maintenance ) as count_maintenance,
    (SELECT count(*) FROM tb_role ) as count_role,
    (SELECT count(*) FROM tb_plan ) as count_plan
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
