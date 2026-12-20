function sendJson(res, statusCode, data) {
    res.writeHead(statusCode, {
        "Content-Type": "application/json"
    });

    res.end(JSON.stringify(data));
}


function sendError(res, statusCode, message) {
    const error = {
        error: {
            status: statusCode,
            message: message
        }
    };

    sendJson(res, statusCode, error);
}


module.exports = {
    sendJson,
    sendError
};