import Contact from "../models/Contact.js";

export const createContact = async (req, res) => {
    try {
        const { name, email, number, message } = req.body;

        if (!name || !email || !number || !message) {
            return res.json({ success: false, message: "All fields are required" });
        }

        const newContact = new Contact({
            name,
            email,
            number,
            message,
        });

        await newContact.save();

        res.json({
            success: true,
            message: "Message sent successfully",
        });

    } catch (error) {
        res.json({
            success: false,
            message: error.message,
        });
    }
};
