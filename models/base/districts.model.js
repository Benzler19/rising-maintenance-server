// models/base/school.model.js
const db = require("../../configs/db.json");
const { v4: uuidv4 } = require('uuid');
const Task = function (task) {
    this.task = task.task
    this.status = task.status
    this.created_at = new Date()
}

Task.getDistrictsBy = function getDistrictsBy(data, connection) {
    return new Promise((resolve, reject) => {
        let str_ft = ""
        if(data.province_id != "" && data.province_id != null){
            str_ft = `AND tb1.province_id = ${connection.escape(data.province_id)}`
        }
        let sql = `
            SELECT * FROM ${db["base"]}.tb_district AS tb1
            WHERE true
            ${str_ft}
            ORDER BY tb1.name_th ASC
        `;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.getDistrictsById = function getDistrictsById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `SELECT * FROM ${db["base"]}.tb_district AS tb WHERE id = 
        ${connection.escape(data.id)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.getDistrictsByProvinceId = function getDistrictsByProvinceId(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `SELECT * FROM ${db["base"]}.tb_district AS tb WHERE province_id = 
        ${connection.escape(data.province_id)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.insertDistricts = function insertDistricts(data, connection) {
    return new Promise((resolve, reject) => {
        const Districts_table_uuid = uuidv4()
        let sql = `INSERT INTO ${db["base"]}.tb_district 
        (id, name_th, name_en, geography_id, 
            created_at) 
        VALUES (
            ${connection.escape(data.id)},
            ${connection.escape(data.name_th)}, 
            ${connection.escape(data.name_en)}, 
            ${connection.escape(data.geography_id)}, 
            now())`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: { insertId: res.insertId }, require: true });
            }
        });
    });
};

Task.updateDistrictsById = function updateDistrictsById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `UPDATE ${db["base"]}.tb_district SET 
        id = ${connection.escape(data.id)}, 
        name_th = ${connection.escape(data.name_th)}, 
        name_en = ${connection.escape(data.name_en)}, 
        geography_id = ${connection.escape(data.geography_id)}, 
        created_at = ${connection.escape(data.created_at)}, 
        updated_at = now()
        WHERE id = ${connection.escape(data.id)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.deleteDistrictsById = function deleteDistrictsById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `DELETE FROM ${db["base"]}.tb_district WHERE id = ${connection.escape(data.id)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

module.exports = Task;

