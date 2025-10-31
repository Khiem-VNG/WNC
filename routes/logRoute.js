const router = require('express').Router;
const verification = require('../middleware/verification');

const fs= require('fs');
const path = require('path');

const logRouter = router();

logRouter.get('/search', (req, res) => {
    const {keyword} = req.query;
    if(!keyword){
        return res.status(400).json({error: 'Keyword query parameter is required'});
    }
    const logFiles = fs.readdirSync('./logReports', 'utf-8');
    let results = [];
    logFiles.forEach(file => {
        const data = fs.readFileSync(path.join('./logReports', file), 'utf-8');
        const lines = data.split('\n').filter(line => line.includes(keyword));
        results = results.concat(lines);
    });
    res.status(200).json({results});
});
module.exports = logRouter;

    