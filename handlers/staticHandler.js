import fs from "fs";
import path from "path";
import MIME_TYPES from "../config/mimeTypes.js";

export function handleStaticFile(reqPath, headers) {
  let response;
  let fileExists = true;

  let filePath = reqPath === "/" ? "/index.html" : reqPath;
  filePath = path.join(process.cwd(), "public", filePath);
  try {
    const fileContent = fs.readFileSync(filePath);   //by default returns a buffer 
    const ext = path.extname(filePath);
    const contentType = MIME_TYPES[ext] || "application/octet-stream";

    response = Buffer.concat([
      Buffer.from(
        "HTTP/1.1 200 OK\r\n" +
        `Content-Type: ${contentType}\r\n` +
        `Content-Length: ${fileContent.length}\r\n` +
        (headers["connection"] === "close" ? "Connection: close\r\n" : "Connection: keep-alive\r\n") +
        "\r\n"
      ),
      fileContent, // binary-safe: images bhi correctly bhej payenge
    ]);
  } catch (err) {
    fileExists = false;
    const notFoundBody = "404 Not Found";

    response = Buffer.from(
      "HTTP/1.1 404 Not Found\r\n" +
      "Content-Type: text/plain\r\n" +
      `Content-Length: ${Buffer.byteLength(notFoundBody)}\r\n` +
      "Connection: close\r\n" +
      "\r\n" +
      notFoundBody
    );
  }

  return { response, fileExists };
}
