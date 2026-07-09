import { Op } from "sequelize";
import User from "../model/User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export default class UserController {
    static async create(req, res) {
        try {
            let { username, email, password } = req.body;

            if (!username || !email || !password) {
                return res.status(400).json({
                    message: "All fields required"
                })
            }

            const emailUsed = await User.findOne({
                where: {
                    email
                }
            })

            if (emailUsed) {
                return res.status(400).json({
                    message: "Email already used"
                })
            }

            password = bcrypt.hashSync(password, 10);

            const user = await User.create({ username, email, password });
            return res.status(201).json(user);
        } catch (err) {
            return res.status(500).json({
                error: err.message
            });
        }
    }

    static async get(req, res) {
        try {
            const users = await User.findAll();
            return res.status(200).json(users);
        } catch (err) {
            return res.status(500).json({
                error: err.message
            });
        }
    }

    static async detail(req, res) {
        try {
            const user = await User.findOne({ where: { id: req.params.id } });
            return res.status(200).json(user);
        } catch (err) {
            return res.status(500).json({
                error: err.message
            });
        }
    }

    static async update(req, res) {
        try {
            const { username, email, password } = req.body;

            const updatedData = {};

            if (username) updatedData.username = username;
            if (email) updatedData.email = email;

            const emailUsed = await User.findOne({
                where: {
                    email,
                    id: {
                        [Op.ne]: req.params.id
                    }
                }
            })

            if (emailUsed) {
                return res.status(400).json({
                    message: "Email already used"
                })
            }

            if (password && password.trim() !== "") updatedData.password = bcrypt.hashSync(password, 10);

            const user = await User.update(updatedData, { where: { id: req.params.id } });
            return res.status(200).json(user);
        } catch (err) {
            return res.status(500).json({
                error: err.message
            });
        }
    };

    static async delete(req, res) {
        try {
            const user = await User.destroy({ where: { id: req.params.id } });
            return res.status(200).json({
                message: "User deleted successfully"
            });
        } catch (err) {
            return res.status(500).json({
                error: err.message
            });
        }
    };

    static async register(req, res) {
        try {
            let { username, email, password } = req.body;

            if (!username || !email || !password) {
                return res.status(400).json({
                    message: "All fields required"
                })
            }

            const emailUsed = await User.findOne({
                where: {
                    email
                }
            })

            if (emailUsed) {
                return res.status(400).json({
                    message: "Email already used"
                })
            }

            password = bcrypt.hashSync(password, 10);

            const user = await User.create({ username, email, password });
            const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN });
            return res.status(201).json({
                accessToken: token
            });
        } catch (err) {
            return res.status(500).json({
                error: err.message
            });
        }
    }

    static async login(req, res) {
        try {
            const { username, password } = req.body;
            const user = await User.findOne({ where: { [Op.or]: [{ username }, { email: username }] } });

            if (!user) {
                return res.status(404).json({ error: "User not found" });
            }

            const isPasswordMatch = await bcrypt.compare(password, user.password);
            if (!isPasswordMatch) {
                return res.status(401).json({ error: "Invalid password" });
            }

            const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, { expiresIn: "1h" });
            return res.status(200).json({
                accessToken: token
            });
        } catch (err) {
            return res.status(500).json({
                error: err.message
            });
        }
    }

    static async me(req, res) {
        try {
            const userId = req.userId;
            const user = await User.findOne({ where: { id: userId } });
            return res.status(200).json(user);
        } catch (err) {
            return res.status(500).json({
                error: err.message
            });
        }
    }
};