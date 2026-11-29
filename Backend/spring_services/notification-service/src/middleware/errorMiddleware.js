const errorHandler = (err, req, res, next) => {
    console.error("Notification Service Error:", err.message);

    const statusCode = res.statusCode && res.statusCode !== 200
        ? res.statusCode
        : 500;

    res.status(statusCode).json({
        message: statusCode === 500
            ? "Internal server error."
            : err.message
    });
};

export default errorHandler;
