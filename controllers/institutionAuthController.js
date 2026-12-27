const Institution = require('../models/Institution');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.loginInstitution = async (req, res) => {
    try {
        const { email, password } = req.body;

        const inst = await Institution.findOne({ email });

        if (!inst) return res.status(400).json({ error: "Not found" });

        const isMatch = await bcrypt.compare(password, inst.password);

        if (!isMatch) return res.status(400).json({ error: "Invalid" });

        const token = jwt.sign(
            { id: inst._id, institutionId: inst.institutionId, name: inst.name },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.json({ token, name: inst.name });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
exports.registerInstitution = async (req, res) => {
    try {
        console.log("REGISTERING INSTITUTION");
        const { name, email, password, institutionId } = req.body;

        if (!name || !email || !password || !institutionId) {
            return res.status(400).json({ error: "All fields are required" });
        }

        const existing = await Institution.findOne({ 
            $or: [{ email }, { institutionId }] 
        });

        if (existing) {
            return res.status(400).json({ 
                error: "Institution with this email or ID already exists" 
            });
        }

        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);

        const newInstitution = await Institution.create({
            name,
            email,
            password: hashedPassword,
            institutionId
        });
        console.log("USER REGISTERED");
        res.status(201).json({ 
            message: "Institution registered successfully !!",
            institution: {
                id: newInstitution._id,
                name: newInstitution.name
            }
        });

    } catch (err) {
        console.error("Registration Error:", err);
        res.status(500).json({ error: "Internal server error" });
    }
};