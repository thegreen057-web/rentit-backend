const express = require("express");
const bcrypt = require("bcryptjs");
const User = require("../models/User");

const router = express.Router();

// // REGISTER
// router.post("/register", async (req, res) => {
//   try {
//     // const { name, email, password, role } = req.body;
//     const { name, email, password, role, phone  } = req.body;
//     if (!/^[0-9]{10}$/.test(phone)) {
//   return res.status(400).json({ message: "Phone must be 10 digits" });
// }
//     const lowerEmail = email.toLowerCase();
    
//    const existingUser = await User.findOne({
//   email: lowerEmail,
//    role: role
// });        
//     if (existingUser) {
//       return res.status(400).json({ message: "Email already registered" });
//     }

//     // Hash password
//     const hashedPassword = await bcrypt.hash(password, 10);

//     // Create user
//     const newUser = new User({
//       name,
//       email,
//       password: hashedPassword,
//       phone,
//       role,
//     });

//     await newUser.save();

//     res.status(201).json({ message: "User registered successfully ✅" });
//   } catch (error) {
//     res.status(500).json({ message: "Server error" });
//   }
// });

router.post("/register", async (req, res) => {
  try {

    const { name, email, password, role, phone } = req.body;

    if (!/^[0-9]{10}$/.test(phone)) {
      return res.status(400).json({ message: "Phone must be 10 digits" });
    }

    const lowerEmail = email.toLowerCase();

    // check if email exists
    const existingUser = await User.findOne({ email: lowerEmail });

    if (existingUser) {

      if (existingUser.role === role) {
        return res.status(400).json({
          message: `Email already registered as ${role}`
        });
      }

      return res.status(400).json({
        message: `Email already registered as ${existingUser.role}. Try another email`
      });

    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      name,
      email: lowerEmail,
      password: hashedPassword,
      phone,
      role
    });

    await newUser.save();

    res.status(201).json({ message: "User registered successfully ✅" });

  } catch (error) {
    console.error("REGISTER ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// router.post("/login", async (req, res) => {
//   try {

//     const { email, password } = req.body;

//     const lowerEmail = email.toLowerCase();
//     console.log("📩 Email entered:", lowerEmail);

//     // check if email exists
//     const user = await User.findOne({ email: lowerEmail });

//     if (!user) {
//       return res.status(400).json({
//         message: "Email not registered. Please register first."
//       });
//     }

//     // check password
//     const isMatch = await bcrypt.compare(password, user.password);

//     if (!isMatch) {
//       return res.status(400).json({
//         message: "Incorrect password"
//       });
//     }

//     // successful login
//     res.status(200).json({
//       message: "Login successful ✅",
//       user: {
//         id: user.id,
//         name: user.name,
//         email: user.email,
//         role: user.role,
//         phone: user.phone
//       }
//     });

//   } catch (error) {
//     console.error("❌ LOGIN ERROR:", error);
//     res.status(500).json({ message: "Server error" });
//   }
// });


//login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const lowerEmail = email.toLowerCase();
    console.log("📩 Email entered:", lowerEmail);

    const user = await User.findOne({ email: lowerEmail });
    console.log("👤 User found in DB:", user);

    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    console.log("🔑 Password match result:", isMatch);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    res.status(200).json({
      message: "Login successful ✅",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        phone: user.phone,
      }
    });

  } catch (error) {
    console.error("❌ LOGIN ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
});
router.put("/profile/:id", async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updatedUser);
  } catch (error) {
    res.status(500).json({ message: "Error updating profile" });
  }
});

module.exports = router;