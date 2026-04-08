const express = require('express');
const Property = require('../models/Property');

const router = express.Router();


// ==============================
// GET ALL PROPERTIES
// ==============================
router.get('/', async (req, res) => {
  try {
    
    const properties = await Property.find({})
      .populate('owner', 'name email phone');

    res.json(properties);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error fetching properties' });
  }
});



// ==============================
// GET PROPERTIES BY OWNER
// ==============================
router.get('/owner/:ownerId', async (req, res) => {
  try {
    const properties = await Property.find({
      owner: req.params.ownerId
    }).populate('owner', 'name email phone');

    res.json(properties);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error fetching owner properties' });
  }
});


// ==============================
// GET PROPERTY BY ID
// ==============================
router.get('/:id', async (req, res) => {
  try {
    const property = await Property.findById(req.params.id)
      .populate('owner', 'name email phone');

    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    res.json(property);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error fetching property' });
  }
});


router.post('/', async (req, res) => {
  try {
    console.log("BODY RECEIVED:", req.body);
    const newProperty = new Property({
      title: req.body.title,
      description: req.body.description,
      location: req.body.location,
      rent: req.body.rent,
      bedrooms: req.body.bedrooms,
      bathrooms: req.body.bathrooms,
      amenities: req.body.amenities || [],
      owner: req.body.ownerId,
      // owner: "69a7d5359eda7bef3c0f8ece",
      images: req.body.images || []
    });

    await newProperty.save();
    await newProperty.populate('owner', 'name email phone');

    res.status(201).json(newProperty);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error creating property' });
  }
});

// ==============================
// UPDATE PROPERTY
// ==============================
router.put('/:id', async (req, res) => {
  try {
    
    const updatedProperty = await Property.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    ).populate('owner', 'name email phone');

    if (!updatedProperty) {
      return res.status(404).json({ message: 'Property not found' });
    }

    res.json(updatedProperty);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error updating property' });
  }
});


// ==============================
// DELETE PROPERTY
// ==============================
router.delete('/:id', async (req, res) => {
  try {

    const property = await Property.findByIdAndDelete(req.params.id);

    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    res.json({ message: 'Property deleted successfully' });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error deleting property' });
  }
});


// router.post('/:id/interest', async (req,res)=>{

// const property = await Property.findById(req.params.id);

// property.interestedTenants.push({
// tenantId:req.body.tenantId,
// name:req.body.tenantName,
// phone:req.body.tenantPhone,
// offerPrice:req.body.offerPrice  || 0,
// status:"Pending"
// });

// await property.save();

// res.json({message:"Interest saved"});

// });

router.post('/:id/interest', async (req,res)=>{

try{

const property = await Property.findById(req.params.id);

const { tenantId, tenantName, tenantPhone, offerPrice } = req.body;

const existingTenant = property.interestedTenants.find(
t => t.tenantId.toString() === tenantId.toString()
);

if(existingTenant){

// update offer price
if(offerPrice){
existingTenant.offerPrice = offerPrice;
}

}else{

property.interestedTenants.push({
tenantId: tenantId,
name: tenantName,
phone: tenantPhone,
offerPrice: offerPrice || 0,
status:"Pending"
});

}

await property.save();

res.json({message:"Interest saved or updated"});

}catch(error){

console.error(error);
res.status(500).json({message:"Error saving interest"});

}

});

//
router.get('/tenant/:tenantId/interests', async (req,res)=>{

const properties = await Property.find({
  "interestedTenants.tenantId": req.params.tenantId
});

res.json(properties);

});


router.put('/interest/status', async (req,res)=>{

const { propertyId, tenantEntryId, status } = req.body;

const property = await Property.findById(propertyId);

const tenant = property.interestedTenants.id(tenantEntryId);

if(!tenant){
 return res.status(404).json({message:"Tenant not found"});
}

tenant.status = status;

await property.save();

res.json({message:"Status updated"});

}); 

module.exports = router;