
// ROUTES

// Import express
const express = require('express');

// Creating ROUTER
const router = express.Router();

// Import routers
const achievementRoutes=require('./achievement.router');
const analyticsRoutes=require('./analytics.router');
const authRoutes=require('./auth.router');
const financeRoutes=require('./finance.router');
const levelRoutes=require('./level.router');
const taskRoutes = require('./task.router');

// Creating HOME route
router.get('/',(req,res)=>{
    res.status(200).send('Life-RPG server is working')
});

// USING ROUTERS
router.use('/achievement', achievementRoutes);
router.use('/analytics', analyticsRoutes);
router.use('/finance', financeRoutes);
router.use('/level', levelRoutes);
router.use("/tasks", taskRoutes);
router.use("/auth", authRoutes)





module.exports = router