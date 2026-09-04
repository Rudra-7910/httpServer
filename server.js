import net from "net";
import routes from "./routes/apiRoutes.js";
import { handleStream } from "./handlers/streamHandler.js";
import { handleStaticFile } from "./handlers/staticHandler.js";
import { buildJsonResponse } from "./utils/responseHelper.js";


const server = net.createServer((socket) => {
  console.log("New Connection");

  let buffer = Buffer.alloc(0);

  function processBuffer() {
    const headerEndIndex = buffer.indexOf("\r\n\r\n");
    if (headerEndIndex === -1) {
      console.log("Waiting for more data...");
      return;
    }

    //headerPart nikal , from 0 to header end tk
    const headerPart = buffer.slice(0, headerEndIndex).toString();

    //har ek invidual line nikal
    const lines = headerPart.split("\r\n");

    //har line se , ye fixed protocol design ka pattern nikal
    const [method, reqPath, httpVersion] = lines[0].split(" ");

    //headers server pr extract kro , client se
    const headers = {};
    for (let i = 1; i < lines.length; i++) {
      const colonIndex = lines[i].indexOf(":");
      if (colonIndex === -1) continue;
      const key = lines[i].slice(0, colonIndex).trim().toLowerCase();
      const value = lines[i].slice(colonIndex + 1).trim();
      headers[key] = value;
    }

    //body handle kro alg se
    const contentLength = parseInt(headers["content-length"] || "0", 10);

    //+4 , protocol design of request
    const bodyStart = headerEndIndex + 4;
    const bodyEnd = bodyStart + contentLength;

    //buffer ka size  + bodySize= bodyEnd nhi hua toh mtlb data bacha h
    if (buffer.length < bodyEnd) {
      console.log("Waiting for full body...");
      return; // pura body abhi nahi aaya
    }

    const requestBody = buffer.slice(bodyStart, bodyEnd).toString();
    console.log({ method, reqPath, httpVersion, headers, requestBody });

    //data chunks me bhejne ke liye kya krna h   ? 

    if (method === "GET" && reqPath === "/api/stream") {
      handleStream(socket, headers, () => {
        buffer = buffer.slice(bodyEnd);
        processBuffer(); // agla request check karo
      });
      return; // baaki normal routing/static-serving logic skip karo
    }

    //i am not adding db , so making , incode - temporary array for cruds



    const routerKey= `${method} ${reqPath}`;   //key request se nikalo 


   let response;
    let fileExists = true;

  if(routes[routerKey])
    {
      const jsonBody= routes[routerKey](requestBody);
      response= buildJsonResponse(jsonBody, headers);
    } //key mila agar 
   else {
      const result = handleStaticFile(reqPath, headers);
      response = result.response;
      fileExists = result.fileExists;
    }

    socket.write(response);

    buffer = buffer.slice(bodyEnd);


    if (headers["connection"] === "close" || !fileExists) {
      socket.end();
    } else {
      processBuffer(); // agla request check karo isi buffer mein (pipelining case)
    }
  }  const colonIndex = lines[i].indexOf(":");
  const key = lines[i].slice(0, colonIndex).trim().toLowerCase();
  const value = lines[i].slice(colonIndex + 1).trim();


  // route json bnao , taaki routes handle kar pao different 



  socket.on("data", (chunk) => {
    console.log(`Chunk size: ${chunk.length} bytes`);
    buffer = Buffer.concat([buffer, chunk]);
    processBuffer();
  });

  socket.on("end", () => {
    console.log("Connection closed");
  });

  socket.on("error", (err) => {
    console.log("Socket error:", err.code);
  });
});

server.listen(8080, () => {
  console.log("Listening on port 8080");
});