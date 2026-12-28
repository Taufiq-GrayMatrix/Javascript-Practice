// const pino = require("pino");                        

// const logger = pino({                                
//   level: "info",                                     
//   transport: { target: "pino-pretty" },              
// });

// logger.debug("This is a debug message");             
// logger.info("App is starting");
// logger.warn("Disk space is low");
// logger.error("Database connection failed");

// logger.info({ userId: 7, action: "login" }, "User logged in");   


const express = require("express");
const pino = require("pino");
const pinoHttp = require("pino-http");

const app = express();

const logger = pino({
    level: "info",
});

app.use(pinoHttp({
    logger,
    serializers: {
        req: (req) => ({
            method: req.method,
            url: req.url,
        }),
        res: (res) => ({
            statusCode: res.statusCode,
        }),
    },
}));

app.get("/", (req, res) => {
    req.log.info("Home route called");
    res.send("Hello");
});

app.get("/missing", (req, res) => {
    res.status(404).send("Not found");
});

app.listen(3000, () => {
    logger.info("Server running on http://localhost:3000");
});


