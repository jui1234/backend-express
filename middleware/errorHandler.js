const { constants } = require("./errorConst");
const ResponseStructure = require("./responseStructure");

const errorHandler=(err,req,res,next)=>{
    // console.log("err.statusCode",err)
 const statusCode = err.statusCode || 500;
  console.log("statusCode",statusCode)
  res.status(statusCode)
 switch(statusCode){
    case constants.BAD_REQUEST:
    res.json(
        ResponseStructure('Bad Request',err.message,err,err.stack)
    );
    break;
    case constants.FORBIDDEN:
    res.json(
        ResponseStructure('forbidden',err.message,err,err.stack)
    );
    break;
    case constants.INTERNAL_SERVER_ERROR:
    res.json(
        ResponseStructure('internal server error',err.message,err,err.stack)
    );
    break;
    case constants.NOT_FOUNT:
    res.json(
        ResponseStructure('not found',err.message,err,err.stack)
    );
    break;
    case constants.UNAUTHORIZED:
    res.json(
        ResponseStructure('unauthorized',err.message,err,err.stack)
    );
    break;
    case constants.VALIDATION_ERROR:
    res.json(
        ResponseStructure('validation error',err.message,err,err.stack)
    );
    break;
    default:
        console.log("every thing is working perfect !!")
        break;
 }
 
}

module.exports=errorHandler;