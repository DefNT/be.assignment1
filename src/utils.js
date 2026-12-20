
function sendJson(res, statusCode, data, extraHeaders = {}) {
    res.writeHead(statusCode, {
        "Content-Type": "application/json; charset=utf-8",
        ...extraHeaders
    });

    if (statusCode === 204 || data === null) {
        res.end();
        return;
    }

    res.end(JSON.stringify(data));
}

function sendError(res, statusCode, message, details = []) {
    const response = {
        error: message
    };

    if (details.length > 0) {
        response.details = details;
    }

    sendJson(res, statusCode, response);
}

function parseBody(req) {
    return new Promise((resolve, reject) => {
        let body = "";

        req.on("data", chunk => {
            body += chunk;
        });

        req.on("end", () => {
            if (body.length === 0) {
                resolve({});
                return;
            }

            let parsed;

            try {
                parsed = JSON.parse(body);
            } catch (error) {
                const parseError = new Error("Invalid JSON body");
                parseError.statusCode = 400;
                reject(parseError);
                return;
            }

            if (
                parsed === null ||
                typeof parsed !== "object" ||
                Array.isArray(parsed)
            ) {
                const bodyError = new Error("Request body must be a JSON object");
                bodyError.statusCode = 400;
                reject(bodyError);
                return;
            }

            resolve(parsed);
        });

        req.on("error", error => {
            reject(error);
        });
    });
}

module.exports = {
    sendJson,
    sendError,
    parseBody
};
