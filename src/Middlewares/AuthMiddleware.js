const verifyToken = async (req, res, next) => {

    if(!req.headers.authorization) {
        return res.status(401).json("Token não identificado.")
    } else {
        next()
    }

}

module.exports = verifyToken;