// models/base/school.model.js
const db = require("../../configs/db.json");
const { v4: uuidv4 } = require('uuid');
const Task = function (task) {
    this.task = task.task
    this.status = task.status
    this.created_at = new Date()
}

Task.getProvincesBy = function getProvincesBy(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `
        SELECT * FROM ${db["base"]}.tb_province AS tb1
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

Task.getProvincesById = function getProvincesById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `SELECT * FROM ${db["base"]}.tb_province AS tb WHERE id = 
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

Task.insertProvinces = function insertProvinces(data, connection) {
    return new Promise((resolve, reject) => {
        const Provinces_table_uuid = uuidv4()
        let sql = `INSERT INTO ${db["base"]}.tb_province 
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

Task.updateProvincesById = function updateProvincesById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `UPDATE ${db["base"]}.tb_province SET 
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

Task.deleteProvincesById = function deleteProvincesById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `DELETE FROM ${db["base"]}.tb_province WHERE id = ${connection.escape(data.id)}`;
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

