export function handleStream(socket, headers, onContinue) {
  const connectionType = headers["connection"] === "close" ? "close" : "keep-alive";

  // Headers turant bhejo, body baad mein chunks mein aayega
  const responseHeaders =
    "HTTP/1.1 200 OK\r\n" +
    "Content-Type: text/plain\r\n" +
    "Transfer-Encoding: chunked\r\n" +
    `Connection: ${connectionType}\r\n` +
    "\r\n";
  socket.write(responseHeaders);

  const chunks = ["Hello", " from", " chunked server!"," its manual chunking hehe  "];
  let i = 0;

  function sendNextChunk() {
    if (i >= chunks.length) {
      // Sab chunks bhej diye — terminating "0\r\n\r\n" bhejo
      socket.write("0\r\n\r\n");

      if (connectionType === "close") {
        socket.end();
      } else {
        onContinue(); // agla request check karo
      }
      return;
    }


    const data = chunks[i];
    const chunkSize = Buffer.byteLength(data).toString(16); // hex mein size (standard protocol rule)

    socket.write(`${chunkSize}\r\n${data}\r\n`);
    i++;

    setTimeout(sendNextChunk, 500); // 500ms delay, streaming dikhane ke liye
  }

  sendNextChunk();
}
