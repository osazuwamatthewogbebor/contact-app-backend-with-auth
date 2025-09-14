const { errorCodes } = require("../Errorcodes");

const errorHandler = (err, req, res, next) => {
    const statusCode = res.statusCode ? res.statusCode : 500;
    
    switch (statusCode) {
        case errorCodes.VALIDATION_ERROR:
            res.json({ 
                title: "Validation failed", 
                message: err.message, 
                stackTrace: err.stack
            })
            break;
        case errorCodes.NOT_FOUND:
            res.json({ 
                title: "Not found", 
                message: err.message, 
                stackTrace: err.stack
            })
            break;
        case errorCodes.UNAUTHORISED:
            res.json({ 
                title: "Unauthorised", 
                message: err.message, 
                stackTrace: err.stack
            })
            break;
        case errorCodes.FORBIDDEN:
            res.json({ 
                title: "Forbidden", 
                message: err.message, 
                stackTrace: err.stack
            })
            break;
        case errorCodes.SERVER_ERROR:
            res.json({ 
                title: "Server error", 
                message: err.message, 
                stackTrace: err.stack
            })
            break;
        default:
            console.log("No error, all good");
            
            break;
        }
        next();
    };

module.exports = errorHandler;