const pool = require('./connection');
const express = require('express');
const cors = require('cors');

const app = express();

app.use(function (req, res, next) {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader('Access-Control-Allow-Methods', '*');
    res.setHeader("Access-Control-Allow-Headers", "*");
    next();
});
app.use(cors({ origin: '*' }));
// app.use(cors({origin: 'http://localhost:4200/'}));
app.use(express.json());

//get all the employees
app.get('/employees/', async (req, res) => {
    const connection = await pool.getConnection();
    try {
        let page = parseInt(req.query.page) || 1;
        let limit = parseInt(req.query.limit) || 5;
        let offset = (page - 1) * limit;
        const employees = await connection.query(`SELECT * FROM robogarden.employees LIMIT ? OFFSET ?`, [limit, offset]);
        const totalResult = await connection.query(`SELECT COUNT(*) AS total FROM robogarden.employees`);
        const total = totalResult[0].total;
        res.status(200).json({
            employees,
            total,
            page,
            limit
        });
    } 
    catch (error) {
        console.error(error);
        res.status(500).json({ error: "Server error" });
    } 
    finally {
        connection.release(); // Always release the connection
    }
});

//get employees based on their id
app.get('/employees/:id', async (request, response) => {
    const connection = await pool.getConnection();
    console.log(request.params)
    const id = request.params.id;
    try {
        const result = await connection.query(`
        SELECT * 
        FROM robogarden.employees
        WHERE employee_id = ?`, id);
        response.status(200).json({
            employees: result,
        });
    } catch (error) {
        response.send(500).send(error);
    }

});

app.post('/employees/', async (request, response) => {
    const connection = await pool.getConnection();
    const {name, department} = request.body;
    if(!name || !department) return response.status(500).send('Please provide both name and department_id');
    try {
        const result = await connection.query(`
        INSERT INTO robogarden.employees (name, department_name)
        VALUES( ?, ?)`, [name, department]);
        return response.status(200).send(JSON.stringify(`Rows instered ${result.affectedRows}`));        
    } catch (error) {
        console.log(error);
        return response.status(500).send(error);
    }
    
});
app.post('/login/', async (request, response) => {
    const connection = await pool.getConnection();
    const {username, password} = request.body;
    if(!username || !password) return response.status(500).send('Please provide both username and password');
    try {
        const result = await connection.query(`
        SELECT name, department_name FROM employees WHERE name = ? AND password = ?;`, [username, password]);
        if(user.length === 0)
            return response.status(401).json({error: 'User not found'});       
        const matchPassword = await bcrypt.compare(password, user[0].password);
        console.log("match password");
        if(!matchPassword){
            return response.status(401).json({error: 'Invalid creds'});
        }
        return response.status(200).json({employee: result});        
    } catch (error) {
        console.log(error);
        return response.status(500).send(error);
    }
    
});
//Update Employees
app.put('/employees/:id', async (request, response) => {
    const connection = await pool.getConnection();
    const id = request.params.id;
    const name = request.body.name;
    const department = request.body.department;
    if(!name) return response.status(500).send('Please provide a name to update');
    try {
        const result = await connection.query(`
        UPDATE robogarden.employees
        SET name = ?, department_name = ?
        WHERE employee_id = ?`, [name, department, id]);
        return response.status(200).send(JSON.stringify(`Number of rows updated = ${result.affectedRows}`));
    } catch (error) {
        console.log(error);
        return response.status(500).send(error.toString());
    }

});

//DELETE Request
app.delete('/employees/:id', async (request, response) => {
    const connection = await pool.getConnection();
    const id = request.params.id;    
    
    try{
        const result = await connection.query(`
        DELETE FROM robogarden.employees
        WHERE employee_id = ?`, id);
        return response.status(200).send(JSON.stringify(`Number of records deleted = ${result.affectedRows}`));
    } catch (error) {
        console.log(error);
        return response.status(500).send(error.toString());
    }

});

app.listen(3000, '0.0.0.0', () => {
    console.log('Application is running');
});