// cypress.config.js
const { exec } = require("child_process");

module.exports = {
  e2e: {
    setupNodeEvents(on, config) {
      baseUrl: 'http://127.0.0.1:8000',
      on("task", {
        generateCheckUi() {
          return new Promise((resolve, reject) => {
            exec("python main.py", { timeout: 10000 }, (error, stdout, stderr) => {
              if (error) {
                console.error("Python error:", stderr || error.message);
                return reject(stderr || error.message);
              }
              resolve({
                message: "Python script finished",
                output: stdout ? stdout.trim() : "No output",
              });
              return;
            });
          });
        },
      });

      return config; // ✅ MUST return config
    },
  },
};
