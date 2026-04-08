// const express = require("express");
// const Request = require("../models/request");

// const router = express.Router();


// // ✅ Send Rental Request
// router.post("/send", async (req, res) => {
//   try {
//     const { tenantId, ownerId, propertyId, message, moveInDate, duration, occupants } = req.body;

//     const newRequest = new Request({
//       tenant: tenantId,
//       owner: ownerId,
//       property: propertyId,
//       message,
//       moveInDate: moveInDate ? new Date(moveInDate) : undefined,
//       duration,
//       occupants
//     });

//     await newRequest.save();

//     // Emit real-time notification to owner if connected
//     try {
//       const io = req.app.get('io');
//       const onlineUsers = req.app.get('onlineUsers') || {};
//       const ownerSocketId = onlineUsers[ownerId];
//       if (io && ownerSocketId) {
//         io.to(ownerSocketId).emit('newRequest', { request: newRequest });
//       }
//     } catch (e) {
//       console.error('Emit error:', e);
//     }

//     res.status(201).json({ message: "Request sent successfully ✅" });

//   } catch (error) {
//     res.status(500).json({ message: "Server error" });
//   }
// });


// // ✅ Get Requests of Logged-in Tenant
// router.get("/tenant/:tenantId", async (req, res) => {
//   try {
//     const requests = await Request.find({ tenant: req.params.tenantId })
//       .populate("property")
//       .populate("owner", "name email");

//     res.json(requests);
//   } catch (error) {
//     res.status(500).json({ message: "Error fetching requests" });
//   }
// });
// router.get('/owner/:ownerId', async (req, res) => {
//   try {
//     const requests = await Request.find({
//       owner: req.params.ownerId
//     }).populate('tenant', 'name email').populate('property');

//     res.json(requests);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // Mark all requests as seen by owner
// router.put('/mark-seen-owner/:ownerId', async (req, res) => {
//   try {
//     const result = await Request.updateMany({ owner: req.params.ownerId, seenByOwner: false }, { seenByOwner: true });
//     res.json({ modifiedCount: result.modifiedCount || result.nModified || 0 });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // Mark all requests as seen by tenant
// router.put('/mark-seen-tenant/:tenantId', async (req, res) => {
//   try {
//     const result = await Request.updateMany({ tenant: req.params.tenantId, seenByTenant: false }, { seenByTenant: true });
//     res.json({ modifiedCount: result.modifiedCount || result.nModified || 0 });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // Get unread request count for owner
// router.get('/unread/owner/:ownerId', async (req, res) => {
//   try {
//     const count = await Request.countDocuments({ owner: req.params.ownerId, seenByOwner: false });
//     res.json({ count });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // Get unread request count for tenant
// router.get('/unread/tenant/:tenantId', async (req, res) => {
//   try {
//     const count = await Request.countDocuments({ tenant: req.params.tenantId, seenByTenant: false });
//     res.json({ count });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });
// router.put('/:id', async (req, res) => {
//   try {
//     const request = await Request.findByIdAndUpdate(
//       req.params.id,
//       { status: req.body.status },
//       { new: true }
//     );

//     res.json(request);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// module.exports = router;
// backend/routes/requestRoutes.js

const express = require("express");
const Request = require("../models/request");

const router = express.Router();
router.post("/send", async (req, res) => {
  try {
    const {
      tenantId,
      ownerId,
      propertyId,
      message,
      moveInDate,
      rentalDuration,
      numberOfOccupants,
      contactPhone,
      employmentStatus,
      monthlyIncome
    } = req.body;

    const newRequest = new Request({
      tenant: tenantId,
      owner: ownerId,
      property: propertyId,
      message,
      moveInDate: new Date(moveInDate),
      rentalDuration,
      numberOfOccupants,
      contactPhone,
      employmentStatus,
      monthlyIncome,
      status: "pending",
      seenByOwner: false,
      seenByTenant: true
    });

    await newRequest.save();

    // 🔔 Real-time emit (if using socket)
    try {
      const io = req.app.get("io");
      const onlineUsers = req.app.get("onlineUsers") || {};
      const ownerSocketId = onlineUsers[ownerId];

      if (io && ownerSocketId) {
        io.to(ownerSocketId).emit("newRequest", newRequest);
      }
    } catch (e) {
      console.error("Emit error:", e);
    }

    res.status(201).json({
      message: "Request sent successfully ✅",
      request: newRequest
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});
router.get("/tenant/:tenantId", async (req, res) => {
  try {
    const requests = await Request.find({ tenant: req.params.tenantId })
      .populate("property")
      .populate("owner", "name email");

    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: "Error fetching requests" });
  }
});

router.get("/owner/:ownerId", async (req, res) => {
  try {
    const requests = await Request.find({ owner: req.params.ownerId })
      .populate("tenant", "name email")
      .populate("property");

    res.json(requests);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put("/:id/status", async (req, res) => {
  try {
    const request = await Request.findByIdAndUpdate(
      req.params.id,
      {
        status: req.body.status,
        seenByTenant: false
      },
      { new: true }
    );

    res.json(request);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put("/mark-seen-owner/:ownerId", async (req, res) => {
  try {
    const result = await Request.updateMany(
      { owner: req.params.ownerId, seenByOwner: false },
      { seenByOwner: true }
    );

    res.json({ modifiedCount: result.modifiedCount || 0 });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put("/mark-seen-tenant/:tenantId", async (req, res) => {
  try {
    const result = await Request.updateMany(
      { tenant: req.params.tenantId, seenByTenant: false },
      { seenByTenant: true }
    );

    res.json({ modifiedCount: result.modifiedCount || 0 });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/unread/owner/:ownerId", async (req, res) => {
  try {
    const count = await Request.countDocuments({
      owner: req.params.ownerId,
      seenByOwner: false
    });

    res.json({ count });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/unread/tenant/:tenantId", async (req, res) => {
  try {
    const count = await Request.countDocuments({
      tenant: req.params.tenantId,
      seenByTenant: false
    });

    res.json({ count });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


module.exports = router;