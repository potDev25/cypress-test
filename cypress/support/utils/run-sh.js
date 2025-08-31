const { exec } = require("child_process");
const path = require("path");

function executeSh() {
  return new Promise((resolve, reject) => {
    // resolve path to root folder
    console.log('test');
    
    const scriptPath = path.resolve(__dirname, "./exec-py.sh");
    console.log(scriptPath);
    
    exec(scriptPath, (error, stdout, stderr) => {
      if (error) {
        console.error(`Error: ${error.message}`);
        return reject(error.message);
      }
      if (stderr) {
        console.error(`Stderr: ${stderr}`);
        return reject(stderr);
      }
      console.log(`Output:\n${stdout}`);
      resolve(stdout);
    });
  });
}

module.exports = { executeSh };