**SETUP**
# Step 1 #
Use express-validator to validate request.
- run "npm i express-validator" in terminal
# Step 2 #
- Create validator files:
    * actorValidators.js
    * filmValidators.js
# Step 3 #
- Edit the criteria of values to match the database
    * Actors validator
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
    
    * Films validator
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

# Step 4 #
- Create a validateRequest.js file in folder utils to validate request

# Step 5 #
- In actorRoutes.js and filmRoutes.js, import the modules and call in the function
    * router.post('/',createActorValidator,validateRequest, async (req, res) =>
    * router.put('/:id',createActorValidator,validateRequest, async (req, res) =>

---------------------------- ------------------------------
# Notice #
    If the body info doesnt meet the requirements, it will return as following:
    {
    "errors": [
        {
            "type": "____",
            "value": "___",
            "msg": "____",
            "path": "___",
            "location": "body"
        }
    ]
}

# Documentation #



