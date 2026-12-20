function sendJson(res, statusCode, data) {
    res.writeHead(statusCode, {
        "Content-Type": "application/json"
    });

    if (statusCode === 204) {
        res.end();
        return;
    }

    res.end(JSON.stringify(data));
}


function sendError(res, statusCode, message, details = []) {
    const error = {
        error: {
            status: statusCode,
            message: message
        }
    };

    if (details.length > 0) {
        error.error.details = details;
    }

    sendJson(res, statusCode, error);
}


async function parseBody(req) {
    let body = "";

    for await (const chunk of req) {
        body += chunk;
    }

    try {
        const data = JSON.parse(body);

        if (data === null || typeof data !== "object" || Array.isArray(data)) {
            throw new Error("Request body must be a JSON object");
        }

        return data;

    } catch (error) {
        const newError = new Error("Invalid JSON body");
        newError.statusCode = 400;
        throw newError;
    }
}


module.exports = {
    sendJson,
    sendError,
    parseBody
};