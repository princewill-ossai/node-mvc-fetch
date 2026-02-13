const validate = (req, res, next) => {
    const { username } = req.params;
    if (!username || typeof username !== "string") {
        return res.status(400).json({ error: "Invalid username" });
    }
    next();
};
export default validate;
//# sourceMappingURL=validate.js.map