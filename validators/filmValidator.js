const {body} = require('express-validator');

const createFilmValidator = [
    body('title')
        .notEmpty().withMessage('Title is required')
        .isLength({max: 255}).withMessage('Title can be at most 255 characters long'),
    body('description')
        .optional()
        .isString().withMessage('Description must be a string'),
    body('release_year')
        .optional()
        .isInt({min: 1900, max: new Date().getFullYear()}).withMessage(`Release year must be between 1900 and ${new Date().getFullYear()}`),
    body('language_id')
        .notEmpty().withMessage('Language ID is required')
        .isInt({min: 1}).withMessage('Language ID must be a positive integer'),
    body('original_language_id')
        .optional()
        .isInt({min: 1}).withMessage('Original Language ID must be a positive integer'),
    body('rental_duration')
        .notEmpty().withMessage('Rental duration is required')
        .isInt({min: 1}).withMessage('Rental duration must be a positive integer'),
    body('rental_rate')
        .notEmpty().withMessage('Rental rate is required')
        .isDecimal({decimal_digits: '0,2'}).withMessage('Rental rate must be a decimal with up to 2 decimal places')
        .custom(value => value > 0 && value <= 9999.99).withMessage('Rental rate must be greater than 0 and less than or equal to 9999.99'),
    body('length')
        .optional()
        .isInt({min: 1}).withMessage('Length must be a positive integer'),
    body('replacement_cost')
        .notEmpty().withMessage('Replacement cost is required')
        .isDecimal({decimal_digits: '0,2'}).withMessage('Replacement cost must be a decimal with up to 2 decimal places')
        .custom(value => value > 0 && value <= 99999.99).withMessage('Replacement cost must be greater than 0 and less than or equal to 99999.99'),
    body('rating')
        .notEmpty().withMessage('Rating is required')
        .isIn(['G', 'PG', 'PG-13', 'R', 'NC-17']).withMessage('Rating must be one of G, PG, PG-13, R, NC-17'),
    body('special_features')
        .optional()
        .isIn(['Trailers', 'Commentaries', 'Deleted Scenes', 'Behind the Scenes']).withMessage('Special features must be one of Trailers, Commentaries, Deleted Scenes, Behind the Scenes'),
    body('last_update')
        .optional()
        .isISO8601().withMessage('Last update must be a valid date')
];

module.exports = {
    createFilmValidator
};
