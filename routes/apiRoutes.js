import users from "../data/data.js";

//routes table bnane ko , ek json body bnayenge hum  ,
const routes= {
    "GET /api/users":()=>JSON.stringify(users),
    "GET /api/products": () => JSON.stringify([
        { id: 1, title: "Keyboard" },
        { id: 2, title: "Mouse" },
      ]),
    "POST /api/users": (requestBody) => {
    const newUser = JSON.parse(requestBody);   // client se aaya JSON string parse karo
    newUser.id = users.length + 1;              // simple auto-increment id
    users.push(newUser);                        // array mein add karo
    return JSON.stringify(newUser);              // naya created user wapas bhejo
  },

  "DELETE /api/users":(requestBody)=>{
    const {id}= JSON.parse(requestBody);
    const index= users.findIndex(u=>u.id===id)
    if(index===-1)
    {
      return JSON.stringify({error:"User not found"});
    }
    const deleted= users.splice(index,1);
    return JSON.stringify(deleted[0]);
  }
  }

export default routes;



//trial