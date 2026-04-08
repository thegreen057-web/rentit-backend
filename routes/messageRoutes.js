const express = require('express');
const Message = require('../models/message');
const mongoose = require('mongoose');
const router = express.Router();
router.get('/owner/:ownerId', async (req, res) => {
  try {
    const messages = await Message.find({
      receiver: req.params.ownerId
    }).populate('sender');

    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// Send a message
// router.post('/send', async (req, res) => {
//   try {
//     const { senderId, receiverId, text } = req.body;

//     const newMessage = new Message({
//       sender: senderId,
//       receiver: receiverId,
//       text,
//       sender: {
//   type: mongoose.Schema.Types.ObjectId,
//   ref: 'User',
//   required: true
// },
// receiver: {
//   type: mongoose.Schema.Types.ObjectId,
//   ref: 'User',
//   required: true
// },
// text: {
//   type: String,
//   required: true
// }
//     });

//     await newMessage.save();

//     // Emit real-time message to receiver if connected
//     try {
//       const io = req.app.get('io');
//       const onlineUsers = req.app.get('onlineUsers') || {};
//       const receiverSocketId = onlineUsers[receiverId];
//       if (io && receiverSocketId) {
//         io.to(receiverSocketId).emit('newMessage', { message: newMessage });
//       }
//     } catch (e) {
//       console.error('Emit error:', e);
//     }

//     res.status(201).json({ message: 'Message sent', data: newMessage });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// Get messages for a user (inbox + sent)
router.get('/user/:userId', async (req, res) => {
  try {
    const messages = await Message.find({
      $or: [ { sender: req.params.userId }, { receiver: req.params.userId } ]
    }).populate('sender', 'name').populate('receiver', 'name').sort({ createdAt: -1 });

    res.json(messages);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Mark message as read
router.put('/:id/read', async (req, res) => {
  try {
    const msg = await Message.findByIdAndUpdate(req.params.id, { read: true }, { new: true });
    res.json(msg);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;

// Unread count for receiver
// router.get('/unread/:userId', async (req, res) => {
//   try {
//     const count = await Message.countDocuments({ receiver: req.params.userId, read: false });
//     res.json({ count });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// Mark all messages for user as read
router.put('/mark-read/:userId', async (req, res) => {
  try {
    const result = await Message.updateMany({ receiver: req.params.userId, read: false }, { read: true });
    res.json({ modifiedCount: result.modifiedCount || result.nModified || 0 });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// router.get('/owner/:ownerId', async (req, res) => {
//   try {
//     const messages = await Message.find({
//       receiver: req.params.ownerId
//     }).populate('sender');

//     res.json(messages);
//   } catch (error) {
//     res.status(500).json({ message: "Server error" });
//   }
// });



router.post('/send', async (req, res) => {
  try {
    const { senderId, receiverId, propertyId, message } = req.body;

    const newMessage = new Message({
      senderId: senderId,
      receiverId: receiverId,
      propertyId: propertyId,
      message: message
    });

    await newMessage.save();

    res.status(201).json({ message: 'Message sent', data: newMessage });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});