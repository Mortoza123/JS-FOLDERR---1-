// Exercise 1 — Very Easy (Warming up)
// Task (Hindi):** Ek function banao `afterDelay`
// Requirements:**
// - Ye function do cheezein lega:
//   1. `time` (milliseconds)
//   2. `callback` function
function afterDelay(time,cb){
setTimeout(function(){
 cb();
}, time)
}
afterDelay(3000, function(){
    console.log("callback executed");

});

// Exercise 2 — Intermediate (Data flow)
// **Task (Hindi):** Ek function banao `getUser`
// **Requirements:**
// - `getUser` `username` lega
// - 1 second ke baad `callback` ko ek object de:
//   - `id`
//   - `username`
// **Then:**
// - Callback ke andar ek aur function call karo `getUserPosts`
// **`getUserPosts` requirements:**
// - `userId` lega
// - 1 second ke baad `callback` ko `posts` ka array de
// **Final output:**
// - User ka `username` print ho
// - Fir uske `posts` print ho
function getUser(username,cb){
    setTimeout(()=>{
        cb({id:1,username:"mortoza"});
    },1000)
}
function getUserPost(id, cb){
    setTimeout(()=>{
     cb("hello","hiii","how")
    },2000);
}
getUser("Ammu", function(data){
getUserPost(data.id, function (allpost){
    console.log(data.username, allpost)
})
});


// ## Exercise 3 — Intermediate (Callback dependency — thoda painful)
// **Task (Hindi):** Teen functions banao:
// 1. `loginUser`
//    - 1 second baad callback ko `user` object de
// 2. `fetchPermissions`
//    - `userId` lega
//    - 1 second baad callback ko `permissions` array de
// 3. `loadDashboard`
//    - `permissions` lega
//    - 1 second baad callback ko `"Dashboard loaded"` bole
// **Flow:**
// - Pehle `loginUser`
// - Uske andar `fetchPermissions`
// - Uske andar `loadDashboard`
// - Final output console mein print ho
// **Goal:**
// - Callback nesting ko feel karna
// - Yehi structure baad mein callback hell banta hai
// ### Notes
// - Practice in plain JavaScript using `setTimeout` and callbacks to understand the flow before converting to Promises/async–await.
function  loginUser(username,cb){
    console.log("Logging in user ........");
setTimeout(()=>{
      cb({id:1212, username:"Nayan"});
},1000);
}
function  fetchPermissions(id,cb){
    console.log("fetching permission......");
    setTimeout(()=>{
        cb(["read","write","delete"]);
    },2000);
}
function  loadDashboard(permissions,cb){
    console.log("loading Dashboard...........");
    setTimeout(() => {
        cb();
    }, 2000);
}

loginUser("mortoza", function(userdata){
    fetchPermissions(userdata.id, function(){
        loadDashboard("permissions",function(){
            console.log("permission Loaded");
        });
    });
});





// Throwing custom error types

class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = "ValidationError";
  }
}

function registerUser(age) {
  if (age < 18) {
    throw new ValidationError("User must be 18+");
  }
  return "User registered";
}

try {
  registerUser(15);
} catch (err) {
  console.log(err.name);    // ValidationError
  console.log(err.message); // User must be 18+
}

