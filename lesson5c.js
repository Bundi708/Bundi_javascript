import { addNumbers, myfunction } from "./mymodule.js";
import os from "os"
import fs from "fs"
myfunction()

addNumbers(12,46)

console.log(os.platform())

console.log(os.totalmem())

fs.writeFileSync("test.txt", "This file was created by js
    ")