const db = require("../../configs/db.json")
const { v4: uuidv4 } = require("uuid")

const Task = function (task) {
  this.task = task.task
  this.status = task.status
  this.created_at = new Date()
}
Task.getCustomerBy = function getCustomerBy(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
                SELECT 
                tb1.customer_id,
                tb1.customer_name,
                tb1.phone_number,
                tb1.email,
                tb2.branch_name
                FROM ${db["base"]}.tb_customer AS tb1
                LEFT JOIN ${db["base"]}.tb_branch AS tb2 ON tb1.branch_id = tb2.branch_id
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

Task.getCustomerById = function getCustomerById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `SELECT *
                FROM ${db["base"]}.tb_customer AS tb
                WHERE customer_id = ${connection.escape(data.customer_id)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.insertCustomer = function insertCustomer(data, connection) {
  return new Promise((resolve, reject) => {
    let customer_id = uuidv4()
    let sql = `INSERT INTO ${db["base"]}.tb_customer SET
                customer_id = ${connection.escape(customer_id)},
                branch_id = ${connection.escape(data.branch_id)},
                customer_name = ${connection.escape(data.customer_name)},
                address_desc = ${connection.escape(data.address_desc)},
                province_id = ${connection.escape(data.province_id)},
                district_id = ${connection.escape(data.district_id)},
                sub_district_id = ${connection.escape(data.sub_district_id)},
                email = ${connection.escape(data.email)},
                phone_number = ${connection.escape(data.phone_number)},
                create_date = ${connection.escape(data.create_date)},
                create_by = ${connection.escape(data.create_by)}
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

Task.updateCustomerById = function updateCustomerById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `UPDATE ${db["base"]}.tb_customer SET 
                branch_id = ${connection.escape(data.branch_id)},
                customer_name = ${connection.escape(data.customer_name)},
                address_desc = ${connection.escape(data.address_desc)},
                province_id = ${connection.escape(data.province_id)},
                district_id = ${connection.escape(data.district_id)},
                sub_district_id = ${connection.escape(data.sub_district_id)},
                email = ${connection.escape(data.email)},
                phone_number = ${connection.escape(data.phone_number)},
                update_date = ${connection.escape(data.update_date)},
                update_by = ${connection.escape(data.update_by)}
                WHERE customer_id = ${connection.escape(data.customer_id)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.deleteCustomerById = function deleteCustomerById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `DELETE FROM ${db["base"]}.tb_customer WHERE customer_id = ${connection.escape(data.customer_id)}`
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
