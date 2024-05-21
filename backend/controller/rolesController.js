const asyncHandler = require('express-async-handler');
const Role = require('../model/Roles');

// Create a new role
const createRole = asyncHandler(async (req, res) => {
  const { name, guard_name } = req.body;
  const role = new Role({
    name,
    guard_name,
  });

  await role.save();
  res.status(201).json(role);
});

// Get all roles
const getRoles = asyncHandler(async (req, res) => {
  const roles = await Role.find();
  res.status(200).json(roles);
});

// Get a single role by ID
const getRoleById = asyncHandler(async (req, res) => {
  const role = await Role.findById(req.params.id);

  if (!role) {
    res.status(404);
    throw new Error('Role not found');
  }

  res.status(200).json(role);
});





module.exports = {
  createRole,
  getRoles,
  getRoleById,
  
};
