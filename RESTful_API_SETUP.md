- Run "npm i" to install packages
    - Required libabries:
        + sequelize
        + mysql2
        + express   


- In the config/database file, change the configurations to match the user's database info
    **JAVASCRIPT** 
    USE Sequelize to connect to database
    const sequelize = new Sequelize(
        'actor',   // Database name
        'root',       // username
        '051104',       // password
        {
            host: 'localhost',
            port: 3306,
            dialect: 'mysql',    
            logging: false,      
            pool: {
            max: 5,            
            min: 0,            
            acquire: 30000,    
            idle: 10000        
            }
        }
        );

- In the root folder, run "npm run dev" to start the server, The successful server will be running on port 3000

List of API calls

1. [GET] Get all actors/films
    - localhost:3000/api/actors
    - localhost:3000/api/films
        
2. [GET] Get actor/film by id
    - localhost:3000/api/actors/:id
    - localhost:3000/api/actors/:id

3. [POST] Create actor/film
    - localhost:3000/api/actors
    - localhost:3000/api/films

4. [PUT] Update actor/film info
    - localhost:3000/api/actors/:id
    - localhost:3000/api/actors/:id

5. [DEL] Delete actor/film by id
    - localhost:3000/api/actors/:id
    - localhost:3000/api/actors/:id


