// const express = require("express");
// const router = express.Router();
// const Project = require("../models/Project");

// // GET all projects
// router.get("/", async (req, res) => {
//   const projects = await Project.find();
//   res.json(projects);
// });

// // GET single project by ID
// router.get("/:id", async (req, res) => {
//   const project = await Project.findById(req.params.id);
//   res.json(project);
// });

// // POST new project (admin use)
// router.post("/", async (req, res) => {
//   const project = new Project(req.body);
//   await project.save();
//   res.json({ message: "Project added successfully" });
// });

// module.exports = router;



const express = require("express");
const router = express.Router();
const Project = require("../models/Project");
const adminAuth = require("../middleware/adminAuth");

// PUBLIC – get all projects
router.get("/", async (req, res) => {
  const projects = await Project.find().sort({ createdAt: -1 });
  res.json(projects);
});

// PUBLIC – get single project
router.get("/:id", async (req, res) => {
  const project = await Project.findById(req.params.id);
  res.json(project);
});

// 🔐 ADMIN – add project
router.post("/", adminAuth, async (req, res) => {
  const project = new Project(req.body);
  await project.save();
  res.json({ message: "Project added successfully" });
});

// 🔐 ADMIN – delete project
router.delete("/:id", adminAuth, async (req, res) => {
  await Project.findByIdAndDelete(req.params.id);
  res.json({ message: "Project deleted" });
});

// 🔐 ADMIN – update project
// router.put("/:id", adminAuth, async (req, res) => {
//   const updated = await Project.findByIdAndUpdate(
//     req.params.id,
//     req.body,
//     { new: true }
//   );

router.put("/:id", adminAuth, async (req, res) => {
  await Project.findByIdAndUpdate(req.params.id, req.body);
  res.json({ message: "Project updated successfully" });
});


 


module.exports = router;
