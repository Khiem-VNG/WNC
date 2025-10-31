const express = require('express');
const cors = require('cors');
const actorRoutes = require('./routes/actorRoutes');
const filmRoutes = require('./routes/filmRoutes');
const logger = require('./middleware/logger/logger');
//const searchLog = require('./routes/logRoute');
const promBundle = require('express-prom-bundle');
const app = express();
const {v4: uuidv4} = require('uuid');
const PORT = process.env.PORT || 3000;
const requestLogger = require('./middleware/logger/requestLogger');
const authRoutes =  require('./routes/authRoute');
const passport = require('passport');
require('./config/passport');


app.use(passport.initialize());
const metricsMiddleware = promBundle({ includeMethod: true, includePath: true });
app.use(metricsMiddleware);
app.use(requestLogger);
app.use(express.json());


app.use((req,res,next)=>{
    const start = Date.now();
    req.id = uuidv4();
    res.on('finish', () => {
        const duration = Date.now() - start;
        logger.info(`${req.method} URL:${req.originalUrl} IP:${req.ip} UA:${req.get('user-agent')} Status:${res.statusCode} ${req.id} - ${duration}ms`);
    });
    next();
});


app.use(cors());
app.use('/api/films',passport.authenticate('jwt', { session: false }),  filmRoutes);
app.use('/api/actors', actorRoutes);
app.use('/api/auth', authRoutes);



app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});