const requireRole = (requiredRole) => {
    return (req, res, next) => {
        const roles = req.user?.roles || [];

        if (!roles.includes(requiredRole)) {
            return res.status(403).json({
                message: "You do not have permission to perform this action."
            });
        }

        next();
    };
};

export default requireRole;