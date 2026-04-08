// routes/messages.js
router.post("/send", async (req, res) => {
  try {
    const { senderId, receiverId, propertyId, message } = req.body;

    const newMessage = new Message({
      senderId,
      receiverId,
      propertyId,
      message
    });

    await newMessage.save();

    res.status(201).json({ message: "Message sent successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});