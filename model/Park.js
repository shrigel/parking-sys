import database from "../config/database.js";
import { DataTypes } from "sequelize";
import User from "./User.js";

const Park = database.define(
    "Park",
    {
        user_id: {
            type: DataTypes.INTEGER,
            references: "users",
            key: "id"
        },
        duration: DataTypes.INTEGER,
        total: DataTypes.INTEGER,
        plate_no: DataTypes.STRING
    },
    {
        timestamps: false,
        tableName: "parks"
    }
);

Park.belongsTo(User, { targetKey: "id", foreignKey: "user_id" });

export default Park;