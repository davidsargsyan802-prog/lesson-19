const { regSchema } = require('../schema');

const checkBody = async (req, res, next) => {
    try {
        const validBody = await regSchema.validateAsync(req.body);
        res.locals.validBody = validBody;
        next()
    } catch (error) {
        res.json(error);
    }
}

module.exports.checkBody = checkBody;