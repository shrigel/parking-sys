import Park from "../model/Park.js";
import User from "../model/User.js";

export default class ParkController {
    static async order(req, res) {
        try {
            const { duration, plate_no } = req.body;
            const user_id = req.userId;
            const total = duration * 3000;
            const park = await Park.create({ duration, total, plate_no, user_id });
            return res.status(201).json(park);
        } catch (err) {
            return res.status(500).json({
                error: err.message
            });
        }
    }

    static async get(req, res) {
        try {
            const user_id = req.userId;
            const park = await Park.findAll({
                where: { user_id },
                include: [User]
            });
            return res.status(200).json(park);
        } catch (err) {
            return res.status(500).json({
                error: err.message
            });
        }
    }

    static async update(req, res) {
        try {
            const { duration, plate_no } = req.body;
            const user_id = req.userId;
            const total = duration * 3000;
            const park_id = req.params.id;
            const park = await Park.update({
                duration,
                total,
                plate_no,
            }, {
                where: {
                    id: park_id,
                    user_id
                }
            });
            return res.status(200).json(park);
        } catch (err) {
            return res.status(500).json({
                error: err.message
            });
        }
    }

    static async cancel(req, res) {
        try {
            const park_id = req.params.id;
            const user_id = req.userId;
            const park = await Park.destroy({
                where: {
                    id: park_id,
                    user_id
                }
            });
            return res.status(200).json(park);
        } catch (err) {
            return res.status(500).json({
                error: err.message
            });
        }
    }
}