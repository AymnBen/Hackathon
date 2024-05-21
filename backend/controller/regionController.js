const Region = require('../model/regions');
const asyncHandler = require('express-async-handler');

//* Create a new region
const createRegion = asyncHandler(async (req, res) => {
  const { nom_region, users_id } = req.body;

  const newRegion = new Region({
    nom_region,
    users_id
  });

  const savedRegion = await newRegion.save();
  res.status(201).json(savedRegion);
});

//* Get all regions
const getRegions = asyncHandler(async (req, res) => {
  const regions = await Region.find();
  res.status(200).json(regions);
});

//* Get a single region by ID
const getRegionById = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const region = await Region.findById(id);

  if (!region) {
    res.status(404).json({ message: 'Region not found' });
  } else {
    res.status(200).json(region);
  }
});

//* Update a region by ID
const updateRegion = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { nom_region, users_id } = req.body;

  const updatedRegion = await Region.findByIdAndUpdate(
    id,
    { nom_region, users_id, updated_at: Date.now() },
    { new: true }
  );

  if (!updatedRegion) {
    res.status(404).json({ message: 'Region not found' });
  } else {
    res.status(200).json(updatedRegion);
  }
});

//* Delete a region by ID
const deleteRegion = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const deletedRegion = await Region.findByIdAndDelete(id);

  if (!deletedRegion) {
    res.status(404).json({ message: 'Region not found' });
  } else {
    res.status(200).json({ message: 'Region deleted successfully' });
  }
});

module.exports = {
  createRegion,
  getRegions,
  getRegionById,
  updateRegion,
  deleteRegion
};
