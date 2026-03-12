import { User } from "../models/user.model.js";

const registerUser = async (req, res) => {
  try {
    const { username, password, email } = req.body;

    if (!username || !password || !email) {
      return res.status(400).json({ message: "All fields are required" });
    }
    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) {
      return res.status(400).json({ message: "Email already exists" });
    }
    const newUser = await User.create({
      username,
      password,
      email: email.toLowerCase(),
      loggedIn: false,
    });
    return res
      .status(201)
      .json({ message: "User created successfully", user: newUser });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(400).json({ message: "User is not found" });
    }

    const foundUse = await user.comparePassword(password);
    console.log("input password:", password);
    console.log("db password:", user.password);
    if (!foundUse) {
      return res.status(400).json({ message: "Incorrect password" });
    }

    console.log("input password:", password);
    console.log("db password:", user.password);

    res.status(200).json({
      message: "Login successful",
      user: {
        id: user._id,
        email: user.email,
        password: user.password,
        loggedIn: true,
      },
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

const logoutUser = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(400).json({ message: "User is not found" });
    }
    res.status(200).json({
      message: "Logout successful",
      user: {
        loggedIn: false,
      },
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export { registerUser, loginUser, logoutUser };
