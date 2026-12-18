const path=require("path");

const filepath="C:/Users/user/Desktop/project/index.js";
console.log("File name:",path.basename(filepath));
console.log("Folder Name",path.dirname(filepath));
console.log("File Extension:",path.extname(filepath));