const {constants}=require("../constants")


const errorHandler=(err,req,res,next)=>{
    const statusCode=res.statusCode?res.statusCode:500

    res.status(statusCode).json({
        title:gettitle(statusCode),
        message:err.message,
        stackTrace:err.stack,
    })
}

const gettitle=(code)=>{
    switch(code){
        case constants.FORBIDDEN:
            return "Forbidden";
        case constants.NOT_FOUND:
            return "Not Found";
        case constants.UNAUTHORIZED:
            return "Unauthorized";
        case constants.VALIDATION_ERROR:
            return "Validation Failed";
        case constants.SERVER_ERROR:
        default:
            return "Internal Server Error";
    }
}

module.exports={errorHandler}