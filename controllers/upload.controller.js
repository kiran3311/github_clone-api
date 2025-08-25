const express = require('express');
const fs = require('fs');
const path = require('path');
const Busboy = require('busboy');
const { activityLogger, userLogger, errorLogger } = require("../utility/logger")
const ProjectModel = require("../models/projectModel");
const { where } = require('sequelize');


const now = new Date();
const pad = (n) => String(n).padStart(2, '0');

const yyyy = now.getFullYear();
const mm = pad(now.getMonth() + 1);
const dd = pad(now.getDate());
const hh = pad(now.getHours());
const mi = pad(now.getMinutes());
const ss = pad(now.getSeconds());

const folderName = `${yyyy}${mm}${dd}_${hh}${mi}${ss}`;
//console.log('Folder name:', folderName);

exports.uploadData = async (req, res) => {
    const { fullname } = req.user
    const busboy = Busboy({ headers: req.headers });
    let metadata = {};

    let fileSavePath = '';
    let finalFileName = '';

    busboy.on('field', (fieldname, val) => {
        console.log("fieldname------", fieldname, val)
        if (['product', 'client', 'date', 'projectName'].includes(fieldname)) {
            metadata[fieldname] = val;
        }
    });


    busboy.on('file', async (fieldname, file, info) => {
        const { filename, encoding, mimeType } = info;
        console.log("got file name of____", filename);
        finalFileName = filename;
        console.log("got fron clent____", metadata.product, metadata.client, folderName, metadata.projectName);
        const customPath = path.join(
            __dirname,
            '..',
            'uploads',
            metadata.product,
            metadata.client,
            metadata.date,
            // folderName,
            metadata.projectName
        );
        console.log("custom path is ===", customPath);
        //fs.ensureDirSync(customPath);
        fs.mkdirSync(customPath, { recursive: true });
        fileSavePath = path.join(customPath, filename);
        const writeStream = fs.createWriteStream(fileSavePath);

        file.pipe(writeStream);

        writeStream.on('close', () => {
            console.log(`File saved to ${fileSavePath}`);
        });

        const newProject = await ProjectModel.create({
            PRODUCT: metadata.product,
            CLIENT: metadata.client,
            DATEFOLDER: metadata.date,
            PROJECT: metadata.projectName,
            PROJECTPATH: fileSavePath,
            UPLOADEDBY: fullname,
            AUTHOR: '',
            VOL: ''

        })


    });

    busboy.on('finish', () => {
        activityLogger.info(`${fullname} uploaded ( ${fileSavePath} ) successfuly`)
        res.status(200).json({
            success: true,
            message: 'Upload successful',
            path: fileSavePath,
            fileName: finalFileName
        });
    });

    console.log("metadata---- ", metadata)

    busboy.on('error', (err) => {
        console.error('Error during file upload:', err);
        errorLogger.error(`user: ${fullname} got Error during file upload: `, err)
        res.status(500).json({ success: false, message: 'File upload failed', error: err.message });
    });
    req.pipe(busboy);
}


exports.downloaddata = async (req, res) => {
    //const { product, client, project, datefolder } = req.body
    const { id } = req.params
    const { fullname } = req.query

    console.log("get id,,,,,", id)
    try {
        const fileData = await ProjectModel.findOne({
            where: {
                // PRODUCT: product,
                // CLIENT: client,
                // PROJECT: project,
                // DATEFOLDER: datefolder,
                ID: id
            }
        })
         activityLogger.info(` Downloaded project ( ${fileData.PROJECTPATH} ) successfuly`)

        if (!fs.existsSync(fileData.PROJECTPATH)) {
                
            return res.status(200).json({
                status: false,
                message: "File Does not exist"
            })
        }
        
        console.log("res.headersSent", res.headersSent, ' ' , fullname)
        activityLogger.info(`${fullname} Downloaded project ( ${fileData.PROJECTPATH} ) successfuly`)
        res.download(fileData.PROJECTPATH, path.basename(fileData.PROJECTPATH), (err) => {
            if (err) {
                console.log("Error in download api :", err)
                 errorLogger.error(`user: ${fullname} got Error during file download: `, err)
                if (!res.headersSent) {
                    return res.status(500).json({
                        status: false,
                        message: "Error while sending file"
                    });
                }
            }

        })
       
    } catch (error) {
        if (!res.headersSent) {
            res.status(500).json({
                status: false,
                message: "Error in download project api"
            });
        }
    }
}

exports.downloadMultipleData = async (req, res) => {
    try {
        const { ids } = req.body
        console.log("ids-", ids)
        const matchFiles = await ProjectModel.findAll({
            where: {
                ID: ids
            },
            attributes: ["ID", "PROJECTPATH"]
        })

        matchFiles.forEach((item) => {

            if (!fs.existsSync(item.PROJECTPATH)) {
                return res.status(200).json({
                    status: false,
                    message: "File Does not exist at path " + item.PROJECTPATH
                })
            }
            activityLogger.info(` Downloaded project ( ${item.PROJECTPATH} ) successfuly`)
            res.download(item.PROJECTPATH, path.basename(item.PROJECTPATH), (err) => {
                res.status(404).json({
                    success: false,
                    message: `unable to downloadfile of id ${item.ID}`
                })
            })
        })

        // res.status(200).json({
        //     success :true,
        //     data : matchFiles
        // })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error
        })
    }
}

exports.findclintbyproduct = async (req, res) => {
    const { product } = req.body
    try {
        const clints = await ProjectModel.findAll({
            where: {
                PRODUCT: product
            },
            attributes: ["ID", "CLIENT", "PROJECT"]
        })

        res.status(200).json({
            success: true,
            message: "Client fetched successfully",
            data: clints
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "error in get clients by product"
        })
    }
}


exports.getAllProjects = async (req, res) => {
    try {
        const allprojects = await ProjectModel.findAll()
        return res.status(200).json({
            data: allprojects
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Error in get all projects"
        })
    }
}

exports.getProjectHierarchy = async (req, res) => {
    try {
        const data = await ProjectModel.findAll();

        // Convert Sequelize objects to plain JS objects
        const rawData = data.map(item => item.toJSON());

        //console.log("Row Data---------------->", rawData)

        const projectHierarchy = [];

        rawData.forEach(item => {
            // Find product
            let product = projectHierarchy.find(p => p.name === item.PRODUCT);
            if (!product) {
                product = {

                    id: item.PRODUCT,
                    name: item.PRODUCT,
                    type: 'product',
                    clients: []
                };
                projectHierarchy.push(product);
            }

            // Find client inside product
            let client = product.clients.find(c => c.name === item.CLIENT);
            if (!client) {
                client = {

                    id: item.CLIENT,
                    name: item.CLIENT,
                    type: 'client',
                    projects: []
                };
                product.clients.push(client);
            }

            // Add project inside client
            client.projects.push({
                id: item.ID,
                name: item.PROJECT,
                date: formatDate(item.DATEFOLDER),
                size: getFileSize(item.PROJECTPATH),
                author: item?.UPLOADEDBY,
                type: 'project'
            });
        });



        return res.status(200).json({
            success: true,
            message: "projects Hierarchy fetched successfully",
            data: projectHierarchy
        })
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Error in get all projects Hierarchy"
        })
    }
};


function getFileSize(filePath) {
    try {
        const stats = fs.statSync(filePath);
        const sizeInMB = stats.size / (1024 * 1024);
        return sizeInMB.toFixed(2) + ' MB';
    } catch (err) {
        return 'Unknown';
    }
}

function formatDate(date) {
    const splitedDate = date.split("_")[0]
    return splitedDate
}