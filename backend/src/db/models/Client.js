import { DataTypes } from "sequelize";
import sequelize from "../sequelize.js";
import { email } from "../../constants/validation.js";

const Client= sequelize.define("client", {
    email: {
        type:DataTypes.STRING,
        allowNull: false,
        unique:{
            args: true,
            msg: "Email already exist!"
        },
        validate: {
            is: {
                args: email.value,
                msg: email.message,
            },
        },
    },

    password: {
        type: DataTypes.STRING,
        allowNull:false
    },

    role: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: "user",
    },

    mustChangePassword: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
});

// Client.sync({alter:true});

export default Client;