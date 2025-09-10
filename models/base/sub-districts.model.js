// models/base/school.model.js
const db = require("../../configs/db.json");
const { v4: uuidv4 } = require('uuid');
const Task = function (task) {
    this.task = task.task
    this.status = task.status
    this.created_at = new Date()
}

Task.getSubDistrictsBy = function getSubDistrictsBy(data, connection) {
    return new Promise((resolve, reject) => {
        let str_ft = ""
        if(data.district_id != "" && data.district_id != null){
            str_ft = `AND tb1.district_id = ${connection.escape(data.district_id)}`
        }
        let sql = `
            SELECT * FROM ${db["base"]}.tb_sub_district AS tb1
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

Task.getSubDistrictsById = function getSubDistrictsById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `SELECT * FROM ${db["base"]}.tb_sub_district AS tb WHERE id = 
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
Task.getSubDistrictsByDistrictId = function getSubDistrictsByDistrictId(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `SELECT * FROM ${db["base"]}.tb_sub_district AS tb WHERE district_id = 
        ${connection.escape(data.district_id)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.insertSubDistricts = function insertSubDistricts(data, connection) {
    return new Promise((resolve, reject) => {
        const SubDistricts_table_uuid = uuidv4()
        let sql = `INSERT INTO ${db["base"]}.tb_sub_district 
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

Task.updateSubDistrictsById = function updateSubDistrictsById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `UPDATE ${db["base"]}.tb_sub_district SET 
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

Task.deleteSubDistrictsById = function deleteSubDistrictsById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `DELETE FROM ${db["base"]}.tb_sub_district WHERE id = ${connection.escape(data.id)}`;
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

