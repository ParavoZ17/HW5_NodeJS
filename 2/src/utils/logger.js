import fs from "node:fs/promises"
import path from 'node:path';

export default async function logger (error){

     const date = new Date().toISOString()
      const errorMessage =  `Date: ${date}, Error: ${error.message}`
      const filePath = path.resolve("src", "errors.log");
      await fs.appendFile(filePath, `\n${errorMessage}`)

}