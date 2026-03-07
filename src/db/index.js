import mysql from "mysql2/promise"

const dbConfig = {
  host:  process.env.DB_HOST || "localhost",
  port: parseInt(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "password",
  database: process.env.DB_NAME || "schooldb",
  connectionLimit: 10
}

export const pool = mysql.createPool(dbConfig)

export const connectDb = async () => {
    try {
      const connection = await pool.getConnection()
      console.log("DB is connected")
      connection.release()
    } catch (error) {
        console.log("Error while connecting DB" , error)
        process.exit(1)
    }
}

export const initDB = async () => {
    try {
    const tempPool = mysql.createPool({
         host: dbConfig.host,
         port: dbConfig.port,
         user: dbConfig.user,
         password: dbConfig.password,
       });

       await tempPool.execute(`CREATE DATABASE IF NOT EXISTS \`${dbConfig.database}\``)

       await tempPool.end()

       await pool.execute(`
        CREATE TABLE IF NOT EXISTS schools (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            address VARCHAR(255) NOT NULL,
            latitude FLOAT NOT NULL,
            longitude FLOAT NOT NULL,
            created_at TIMESTAMP  DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP  DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
           ) 
        `)

    } catch (error) {
        console.log("Error in handling the intialisation of DB", error)
    }
}



