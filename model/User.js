import database from "../config/database.js";
import { DataTypes } from "sequelize";

const User = database.define(
    "User",
    {
        username: DataTypes.STRING,
        email: DataTypes.STRING,
        password: DataTypes.STRING
    },
    {
        timestamps: false,
        tableName: "users"
    }
)

export default User;