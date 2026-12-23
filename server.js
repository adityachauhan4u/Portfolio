const http = require("node:http");
const fs = require("node:fs/promises");

const files = {
    "/": "index.html",
    "/index.html": "index.html",
    "/style.css": "style.css",
    "/script.js": "script.js",
    "/profile.jpeg": "profile.jpeg",
    "/kcc-campus.jpg": "kcc-campus.jpg",
    "/resume.html": "resume.html",
    "/certificates/apna-college-delta.pdf": "certificates/apna-college-delta.pdf",
    "/certificates/oracle-fusion-cloud-erp.pdf": "certificates/oracle-fusion-cloud-erp.pdf"
};

const mime = {
    html: "text/html",
    css: "text/css",
    js: "application/javascript",
    jpeg: "image/jpeg",
    jpg: "image/jpeg",
    pdf: "application/pdf"
};

let requests = 0;
let day = "";

const server = http.createServer(async (req, res) => {

    const url = new URL(
        req.url, "http://localhost"
    ).pathname;

    if (req.method === "POST" && url === "/api/chat") {

        res.setHeader("Content-Type", "application/json");

        try {

            let body = "";

            for await (const chunk of req) {

                body += chunk;

                if (body.length > 5000) {
                    res.statusCode = 413;
                    return res.end(JSON.stringify({
                        error: "Request too large"
                    }));
                }
            }

            const { message } = JSON.parse(body);

            if (typeof message !== "string" ||
                !message.trim() ||
                message.length > 300) {

                res.statusCode = 400;

                return res.end(JSON.stringify({
                    error: "Invalid message"
                }));
            }

            if (!process.env.GEMINI_API_KEY) {
                throw new Error("Gemini API key missing");
            }

            const today = new Date().toISOString().slice(0, 10);

            if (day !== today) {
                day = today;
                requests = 0;
            }

            if (requests >= 100) {
                res.statusCode = 429;
                return res.end(JSON.stringify({
                    error: "Daily limit reached"
                }));
            }

            requests++;

            const model = process.env.GEMINI_MODEL ||
                "gemini-3.5-flash-lite";

            const response = await fetch(
                `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json",
                        "x-goog-api-key": process.env.GEMINI_API_KEY
                    },

                    body: JSON.stringify({

                        system_instruction: {
                            parts: [{
                                text: `
You are Aditya Chauhan's portfolio AI assistant.

Aditya is a B.Tech CSE student at KCC Institute
of Technology and Management, affiliated with AKTU.

His skills are HTML, CSS, JavaScript, Java and C.
He is learning Node.js, Express.js, MongoDB and DSA.
His featured project is Study Planner.
He is open to internships and collaboration.

Answer professionally and concisely.
Respond in the user's language.
Never invent achievements.
Only answer portfolio-related questions.
                                `
                            }]
                        },

                        contents: [{
                            role: "user",
                            parts: [{
                                text: message
                            }]
                        }],

                        generationConfig: {
                            maxOutputTokens: 768
                        }

                    }),

                    signal: AbortSignal.timeout(30000)
                }
            );

            const data = await response.json();

            if (!response.ok) {

                console.log("Gemini API Status:", response.status);
                console.log("Error:", data.error?.status);

                res.statusCode = response.status;

                return res.end(JSON.stringify({
                    error: data.error?.status || "Gemini API error"
                }));
            }

            const reply = data.candidates?.[0]?.content?.parts
                ?.filter(part => !part.thought)
                .map(part => part.text || "")
                .join("") || "Please try again.";

            res.end(JSON.stringify({ reply }));

        } catch (error) {

            console.log("Server Error:", error.message);

            res.statusCode = 500;

            res.end(JSON.stringify({
                error: "AI unavailable"
            }));
        }

        return;
    }

    try {

        const file = Object.hasOwn(files, url)
            ? files[url] : null;

        if (!file) throw new Error("Not found");

        const content = await fs.readFile(
            __dirname + "/" + file
        );

        const extension = file.split(".").pop();

        res.setHeader(
            "Content-Type",
            mime[extension] || "application/octet-stream"
        );

        res.end(content);

    } catch {

        res.statusCode = 404;
        res.end("Page not found");
    }
});

server.listen(process.env.PORT || 3000, () => {

    console.log("Gemini AI Server Started");
    console.log("http://localhost:3000");

});