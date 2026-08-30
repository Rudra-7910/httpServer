export  function requestParser(buffer)
{
    const headerEndIndex = buffer.indexOf("\r\n\r\n");
    if(headerEndIndex===-1)
    {
        return null;
    }
        //headerPart nikal , from 0 to header end tk
    const headerPart= buffer.slice(0,headerEndIndex).toString();
    //har ek invidual line nikal
    const lines = headerPart.split("\r\n");
    //har line se , ye fixed protocol design ka pattern nikal


     //headers server pr extract kro , client se
    const headers = {};
    for (let i = 1; i < lines.length; i++) {
      const colonIndex = lines[i].indexOf(":");
      if (colonIndex === -1) continue;
      const key = lines[i].slice(0, colonIndex).trim().toLowerCase();
      const value = lines[i].slice(colonIndex + 1).trim();
      headers[key] = value;
    }


    
    const [method, reqPath, httpVersion] = lines[0].split(" ");

}