import mongoose from 'mongoose';
import config from '../config/config.js';
import Project from './models/project.model.js';
import Qualification from './models/qualification.model.js';
await mongoose.connect(config.mongoUri);
if (await Project.countDocuments() === 0) {
  await Project.insertMany([
    { title:'ShapeBound Game Project', image:'/ShapeBound.jpg', role:'Lead Gameplay & Systems Developer', outcome:'Engineered responsive wall-sticking mechanics and physics interaction scripts in C#.' },
    { title:'Web Game - Bug Catcher', image:'/BugCatcher.jpg', role:'Frontend JavaScript Developer', outcome:'Built a timed browser game with dynamic score tracking and logic-first game state management.' },
    { title:'Shovel Jam 2025 Web Game', image:'/InboundShovel.png', role:'Solo Developer', outcome:'Developed and published a playable web game on Itch.io within a strict 9-day game jam deadline.' }
  ]);
  console.log('Default portfolio projects added.');
}
if (await Qualification.countDocuments() === 0) {
  await Qualification.create({ title:'Game - Programming Advanced Diploma', institution:'Centennial College, Toronto, ON', date:'Sept. 2025 - Present', description:'Relevant Coursework: Web Interface Design, Client-Side Web Development, Web Application Development, Database Concepts (SQL), Unix/Linux OS, Software Requirements, Software System Design, Python Programming, C# Programming, Java Programming, 2D Games with Unity & C#, Assets for Game Developers, Game & Simulation.' });
  console.log('Default education record added.');
}
await mongoose.disconnect();
