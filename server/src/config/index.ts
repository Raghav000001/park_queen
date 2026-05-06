
import dotenv from "dotenv"

type Config = {
    PORT: number,
    REDIS_URL: string,
    lockTTL: number,
    DATABASE_URL: string,
    DATABASE_NAME: string,
    ORIGIN: string[],
}


export function loadConfig() {
    dotenv.config()
}

loadConfig()

export const serverConfig : Config = {
   PORT: Number(process.env.PORT) || 3000, 
   REDIS_URL: process.env.REDIS_URL || "redis://localhost:6379",
   lockTTL: Number(process.env.LOCK_TTL) || 100000,
   DATABASE_URL: process.env.DATABASE_URL || "",
   DATABASE_NAME: process.env.DATABASE_NAME || "",
   ORIGIN: process.env.ORIGIN?.split(",") || ["http://localhost:5173","http://localhost:5174"],
}



