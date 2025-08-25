const UserModel = require('../models/userModel')
const { activityLogger, userLogger, errorLogger } = require("../utility/logger")
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt')
const { sequelize } = require('../dbConfigure');
const secretKey = "codemanager@2025"
exports.createuser = async (req, res) => {
    try {
        let { fullname, username, password, role, empcode, access } = req.body
        console.log('Incoming create user payload:', req.body);
        username = username.toLowerCase()
        if (!fullname || !username || !password) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required fields: fullname, username, password"
            })

        }

        username = username.toLowerCase()
        const user = await UserModel.findOne({
            where: {
                USERNAME: username,
            },
        });
        if (user) {
            return res.status(200).json({
                success: false,
                message: 'Username already exists'
            });
        }


        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = await UserModel.create({
            USERNAME: username.toLowerCase(),
            PASSWORD: hashedPassword,
            ROLE: role,
            FULLNAME: fullname,
            EMPCODE: empcode,
            ALLOWACCESS: access
        })

        return res.status(200).json({
            success: true,
            message: "User created Successfully.",
            data: {
                id: newUser.ID,
                username: newUser.USERNAME,
                empcode: newUser.EMPCODE
            }
        })
    } catch (error) {
        console.log("Error in create user api", error)
        return res.status(400).json({
            success: false,
            message: "Some error occured in createuser api",
            error: error.message,
            data: {
                id: "",
                username: ""
            }
        })
    }
}




exports.loginuser = async (req, res) => {
    try {
        // console.log("Helllo ", username)
        let { username, pass } = req.body;
        console.log("Body Data-----", username, pass)

        //const passwordencodedStr = Buffer.from(password, 'utf-8').toString('base64');
        username = username.toLowerCase()
        const user = await UserModel.findOne({
            where: {
                USERNAME: username,
            },
        });

        if (!user) {
            return res.status(200).json({ success: false, message: 'Invalid credentials' });
        }

        const isPasswordValid = await bcrypt.compare(pass, user.PASSWORD);
        if (!isPasswordValid) {
            return res.status(200).json({ success: false, message: 'Invalid credentials' });
        }

        if (user.SESSION_TOKEN) {
            return res.status(200).json({
                success: false,
                message: "User already logged in from another device. Please logout first.",
            });
        }


        const jwtToken = jwt.sign(
            {
                id: user.ID,
                username: user.USERNAME,
                role: user.ROLE,
                fullname: user.FULLNAME,
                //empcode: user.EMPCODE,
                access: user.ALLOWACCESS,
            },
            secretKey,
            { expiresIn: '8m' } // You can adjust the expiration time as needed
        );
        user.SESSION_TOKEN = jwtToken;
        await user.save();
        console.log("User logged in successfully", user.FULLNAME, jwtToken)
        userLogger.info(`${user.USERNAME} Logged in Successfully`)
        return res.status(200).json({
            success: true,
            message: 'Login successful',
            token: jwtToken,
            data: {
                username: user.USERNAME,
                role: user.ROLE,
                fullname: user.FULLNAME,
                empcode: user?.EMPCODE,
            }
        });

    } catch (error) {
        console.log("Error in loginuser api", error)
        errorLogger.error("Error in loginuser api", error)
        return res.status(400).json({
            success: false,
            message: "Some error occured in loginuser api",
            error: error.message,
            data: []
        })
    }
}



exports.getAllUsers = async (req, res) => {
    try {

        const users = await UserModel.findAll({
            where: { ISDELETEUSER: false, ROLE: "user" },
            attributes: ['ID', 'USERNAME', 'FULLNAME', 'ROLE', 'EMPCODE', 'ALLOWACCESS'],
            order: [['USERNAME', 'ASC']]
        });

        return res.status(200).json({
            success: true,
            message: "Users fetched successfully",
            data: users
        });
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: "Error fetching users",
            error: error.message
        });

    }
}



exports.logoutuser = async (req, res) => {
   // const { id, fullname } = req.user; // from decoded JWT middleware
    const { id } = req.params
    const user = await UserModel.findOne({ where: { ID: id } });
    await UserModel.update({ SESSION_TOKEN: null }, { where: { ID: id } });
    userLogger.info(`${user?.FULLNAME} Logged out successfully`)
    return res.status(200).json({ success: true, message: "Logged out successfully" });
};



exports.getUserById = async (req, res) => {
    try {
        const userId = req.params.id;
        const user = await UserModel.findOne({
            where: { ID: userId },
            attributes: ['ID', 'USERNAME', 'FULLNAME', 'ROLE', 'EMPCODE']
        });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "User fetched successfully",
            data: user
        });
    } catch (error) {
        console.error("Error fetching user by ID:", error);
        return res.status(500).json({
            success: false,
            message: "Error fetching user",
            error: error.message
        });
    }
}

exports.changepassword = async (req, res) => {
    try {
        const { oldPassword, newPassword } = req.body;
        const userId = req.user.id; // from decoded JWT middleware
        const user = await UserModel.findOne({ where: { ID: userId } });
        if (!user) {
            return res.status(200).json({ success: false, message: "User not found" });
        }
        const isOldPasswordValid = await bcrypt.compare(oldPassword, user.PASSWORD);
        if (!isOldPasswordValid) {
            return res.status(200).json({ success: false, message: "Old password is incorrect" });
        }
        const hashedNewPassword = await bcrypt.hash(newPassword, 10);
        user.PASSWORD = hashedNewPassword;
        await user.save();
        return res.status(200).json({
            success: true,
            message: "Password changed successfully"
        });
    } catch (error) {
        console.error("Error changing password:", error);
        return res.status(500).json({
            success: false,
            message: "Error changing password",
            error: error.message
        });
    }
};

exports.updateuseraccess = async (req, res) => {
    try {
        const { id } = req.params;
        const { access } = req.body;

        const user = await UserModel.findOne({ where: { ID: id } });
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }
        user.ALLOWACCESS = access;
        await user.save();
        return res.status(200).json({
            success: true,
            message: "User access updated successfully",
            data: {
                id: user.ID,
                username: user.USERNAME,
                allowAccess: user.ALLOWACCESS
            }
        });
    } catch (error) {
        console.error("Error updating user access:", error);
        return res.status(500).json({
            success: false,
            message: "Error updating user access",
            error: error.message
        });
    }
};

exports.updateUserAccessBulk = async (req, res) => {
    try {
        // Expecting req.body to be like:
        // { users: [{ id: 1, access: true }, { id: 2, access: false }] }
        const { users } = req.body;

        if (!Array.isArray(users) || users.length === 0) {
            return res.status(400).json({
                success: false,
                message: "No users provided for update"
            });
        }

        // Use transaction for safety
        const results = [];
        await sequelize.transaction(async (t) => {
            for (const { id, access } of users) {
                const [updated] = await UserModel.update(
                    { ALLOWACCESS: access },
                    { where: { ID: id }, transaction: t }
                );

                results.push({
                    id,
                    updated: updated > 0,
                    allowAccess: access
                });
            }
        });

        return res.status(200).json({
            success: true,
            message: "Users access updated successfully",
            results
        });

    } catch (error) {
        console.error("Error bulk updating user access:", error);
        return res.status(500).json({
            success: false,
            message: "Error bulk updating user access",
            error: error.message
        });
    }
};

exports.deleteuserbyid = async (req, res) => {
    try {
        const userId = req.params.id;
        const user = await UserModel.findOne({ where: { ID: userId } });
        if (!user) {
            return res.status(200).json({
                success: false,
                message: "User not found"
            });
        }

        // Soft delete by setting ISDELETEUSER to true
        user.ISDELETEUSER = true;
        await user.save();

        return res.status(200).json({
            success: true,
            message: "User deleted successfully"
        });
    } catch (error) {
        console.error("Error deleting user:", error);
        return res.status(500).json({
            success: false,
            message: "Error deleting user",
            error: error.message
        });
    }
}


exports.updateuserbyid = async (req, res) => {
    try {
        const userId = req.params.id;
        const { fullname, username, empcode, role, access, password } = req.body;

        const user = await UserModel.findOne({ where: { ID: userId } });
        if (!user) {
            return res.status(200).json({
                success: false,
                message: "User not found"
            });
        }

        // Update fields if provided
        if (fullname) user.FULLNAME = fullname;
        if (username) user.USERNAME = username.toLowerCase();
        if (empcode) user.EMPCODE = empcode;
        if (role) user.ROLE = role;
        if (password) {
            const hashedPassword = await bcrypt.hash(password, 10);
            user.PASSWORD = hashedPassword;
        }
        // if (access !== undefined) user.ALLOWACCESS = access;

        await user.save();

        return res.status(200).json({
            success: true,
            message: `User ${user.FULLNAME} updated successfully`,
            data: {
                id: user.ID,
                username: user.USERNAME,
                fullname: user.FULLNAME,
                empcode: user.EMPCODE,
                role: user.ROLE,
                //allowAccess: user.ALLOWACCESS
            }
        });
    } catch (error) {
        console.error("Error updating user:", error);
        return res.status(500).json({
            success: false,
            message: "Error updating user",
            error: error.message
        });
    }
}