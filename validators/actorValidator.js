const {body} = require('express-validator');

const createActorValidator = [
    body('first_name')
        .isString().withMessage('First name must be a string')
        .notEmpty().withMessage('First name is required')
        .isLength({max: 45}).withMessage('First name can be at most 45 characters long'),
    body('last_name')
        .isString().withMessage('Last name must be a string')
        .notEmpty().withMessage('Last name is required')
        .isLength({max: 45}).withMessage('Last name can be at most 45 characters long'),
    body('last_update')
        .optional()
        .isISO8601().withMessage('Last update must be a valid date')
];

module.exports = {
    createActorValidator
};