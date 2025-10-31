const dotenv = require('dotenv');
dotenv.config();

const API_KEY = process.env.LOCAL_API_KEY;
const client = require('../clientsAPI.json');
//const clientApiKey = client.map(c => c.apikey);




function verifyApikey(req, res, next) {
    const apikey = req.headers['x-api-key'];
    if(!apikey) {
        return res.status(400).json({ error: 'Bad Request: API Key is missing' });
    }
    if(apikey === API_KEY){
        return next();  
    }
    const clients = client.find(c => c.key === apikey);
    if(!clients){ 
        return res.status(401).json({ error: 'Unauthorized: Invalid API Key' });
    }
    console.log(client);
    next();
}

module.exports = verifyApikey;
