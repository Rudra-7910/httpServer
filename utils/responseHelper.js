export function buildJsonResponse(jsonBody, headers) {
  return Buffer.from(
    "HTTP/1.1 200 OK\r\n" + 
    "Content-Type: application/json \r\n" +
    `Content-Length:${Buffer.byteLength(jsonBody)}\r\n` + 
    (headers["connection"] === "close" ? "Connection: close\r\n" : "Connection: keep-alive\r\n") +
    "\r\n" +
    jsonBody
  );
}
