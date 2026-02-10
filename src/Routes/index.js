'use strict';
/******************************************************************
 * EXPRESS ROUTING TO REDIRECT USER REQUEST TO THE GIVEN CONTROLLER
 ******************************************************************/
const adminRoutes = require('./Admin/admin.routes');
const adminBikeRoutes = require('./Admin/adminbike.routes');
const userApplicationRoutes = require('./UserAppication/user.routes');
const userWebsiteRoutes = require('./UserWebsite/user.routes');


const responseHelper = require('../services/customResponse');
const exp = require('express');
const path = require('path');
const cors = require('cors');
module.exports = (app) => {

    // CORS setup
// app.use(cors({
//   origin: '*',
//   methods: ['GET', 'POST', 'DELETE', 'UPDATE', 'PUT', 'PATCH']
// }));


    app.set("view engine", "ejs");



    const uploadsPath = path.join(__dirname, '../uploads');
 
    app.use('/uploads', exp.static(uploadsPath));

    // ✅ CORS middleware - put this at the top
    app.use((req, res, next) => {
        res.setHeader('Access-Control-Allow-Origin', '*');
        res.setHeader('Access-Control-Allow-Methods', 'GET,POST,DELETE,PUT,PATCH,OPTIONS');
        res.setHeader('Access-Control-Allow-Headers', 'Content-Type,Authorization,token');
        next();
    });

    // ✅ API ROUTES FIRST
    app.use('/admin', adminRoutes(app));   // <-- Your API
    app.use('/admin', adminBikeRoutes(app)); 
    app.use('/api/v1', userApplicationRoutes(app));
    app.use('/api/v2',userWebsiteRoutes(app));
    

    // ✅ Serve static files for admin-panel
    app.use('/admin', exp.static(path.join(__dirname, "../../public/admin-panel"), {
        maxAge: '1y',
    }));

    // ✅ Serve index.html for frontend SPA fallback - placed after API
    app.get('/admin/*', (req, res) => {
        res.status(200).sendFile(path.join(__dirname, "../../public/admin-panel", "index.html"));
    });

    /**
     * Handling Undefined Routes - fallback for all other routes
     */
    // app.get('*', (req, res) => {
    //     let responseData = {};
    //     responseData.msg = 'UnAuthorized Access';
    //     return responseHelper.error(res, responseData);
    // });

    /**
     * Error Handling Middleware
     */
    app.use((err, req, res, next) => {
        res.status(500).send(err?.error?.message ?? err?.message ?? 'Internal Server Error');
    });
};
