//middleware between request and response
const logger = (req, res, next) => {
    console.log(req.param, req.originalUrl)
}

module.exports = logger