


const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "data.pdf");

function writeFile(content) {
  return new Promise((resolve, reject) => {
    fs.writeFile(filePath, content, (err) => {
      if (err) {
        reject("Error writing to the file: " + err);
      } else {
        resolve({
          status: "success",
          data: content,
          
          fileName: path.basename(filePath),
          message: "File written successfully!",
        });
      }
    });
  });
}

function readFile() {
  return new Promise((resolve, reject) => {
    fs.readFile(filePath, "utf8", (err, content) => {
      if (err) {
        reject("Error reading the file: " + err);
      } else {
        resolve({ status: "success", data: content, message: "File read successfully" });
      }
    });
  });
}

function renameFile(oldname, newname) {
  return new Promise((resolve, reject) => {
    const oldPath = path.join(__dirname, oldname);
    const newPath = path.join(__dirname, newname);

   

    fs.rename(oldPath, newPath, (err) => {
      if (err) {
        return reject({ status: "error", message: "Error renaming file: " + err });
      } else {
        resolve({ status: "success", message: "File renamed successfully!" });
      }
    });
  });
}

module.exports = { writeFile, readFile, renameFile };




