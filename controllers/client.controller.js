const ClientModel = require("../models/clientModel")

exports.createclient = async (req, res) => {
    try {
        let { clientname, createdby } = req.body
        //console.log('Incoming create CLIENTNAMEpayload:', req.body);
       
        if (!clientname || !createdby) {
            return res.status(400).json({
                success: false,
                message: "Please provide clientname"
            })

        }

        
        const client = await ClientModel.findOne({
            where: {
                CLIENTNAME: clientname,
            },
        });
        if (client) {
            return res.status(201).json({
                success: false,
                message: 'clientname already exists'
            });
        }



        const newclient = await ClientModel.create({
            CLIENTNAME: clientname,
            CREATEDBY: createdby,

        })

        return res.status(200).json({
            success: true,
            message: "client created Successfully.",
            data: {
                id: newclient.ID,
                clientname: newclient.CLIENTNAME,
                createdby: newclient.CREATEDBY
            }
        })
    } catch (error) {
        console.log("Error in create clients api", error)
        return res.status(400).json({
            success: false,
            message: "Some error occured in createclient api",
            error: error.message,
            data: {
                id: "",
                clients: ""
            }
        })
    }
}




exports.getallclients = async (req,res) => {
    try {
        const clients = await ClientModel.findAll({
            attributes: ['ID', 'CLIENTNAME', 'CREATEDBY', 'TOTALPROJECTS']
        })

        return res.status(200).json({
            status: true,
            message: "Record Fetch Successfully",
            data: clients
        })
    } catch (error) {
        console.error(error)
        return res.status(500).json({
            status: false,
            message: "Error in getAllclients Api",
            error: error

        })
    }
}
