// import http from "http";
// import fs from "fs";
// import path from "path";

// const PORT = 3000;
// const filePath = path.resolve("users.json");

// const server = http.createServer((req, res) => {
// // QUESTION (1)
// if (req.method === "POST" && req.url === "/user") {

//   let body = "";

//   req.on("data", chunk => {
//     body += chunk.toString();
//   });
//   req.on("end", () => {
//     try {
//       const newUser = JSON.parse(body);
//       let users = {};
//       try {
//         const data = fs.readFileSync(filePath, "utf8");
//         users = JSON.parse(data || "{}");
//       } catch {
//         users = {};
//       }
//       for (let key in users) {
//         if (users[key].email === newUser.email) {
//           res.writeHead(400, { "Content-Type": "application/json" });
//           return res.end(JSON.stringify({ message: "Email already exists" }));
//         }
//       }
//       users[newUser.email] = newUser;
//       fs.writeFileSync(filePath, JSON.stringify(users, null, 2));

//       res.writeHead(201, { "Content-Type": "application/json" });
//       res.end(JSON.stringify({ message: "User added" }));

//     } catch {
//       res.writeHead(400, { "Content-Type": "application/json" });
//       res.end(JSON.stringify({ message: "Invalid JSON" }));
//     }
//   });

// }
// // QUESTION (2)
// else if (req.method === "PATCH" && req.url.startsWith("/user/")) {

//   const id = Number(req.url.split("/")[2]);

//   let body = "";

//   req.on("data", chunk => {
//     body += chunk.toString();
//   });

//   req.on("end", () => {

//     let users = {};

//     try {
//       const data = fs.readFileSync(filePath, "utf8");
//       users = JSON.parse(data || "{}");
//     } catch {
//       users = {};
//     }

//     let found = false;

//     for (let key in users) {
//       if (users[key]["user-id"] === id) {
//         const updatedData = JSON.parse(body);
//         users[key] = { ...users[key], ...updatedData };
//         found = true;
//         break;
//       }
//     }

//     if (!found) {
//       res.writeHead(404, { "Content-Type": "application/json" });
//       return res.end(JSON.stringify({ message: "User not found" }));
//     }

//     fs.writeFileSync(filePath, JSON.stringify(users, null, 2));

//     res.writeHead(200, { "Content-Type": "application/json" });
//     res.end(JSON.stringify({ message: "User updated" }));
//   });
// }
// // QUESTION (3)
// else if (req.method === "DELETE" && req.url.startsWith("/user/")) {

//   const id = Number(req.url.split("/")[2]);

//   let users = {};

//   try {
//     const data = fs.readFileSync(filePath, "utf8");
//     users = JSON.parse(data || "{}");
//   } catch {
//     users = {};
//   }

//   let foundKey = null;

//   for (let key in users) {
//     if (users[key]["user-id"] === id) {
//       foundKey = key;
//       break;
//     }
//   }

//   if (!foundKey) {
//     res.writeHead(404, { "Content-Type": "application/json" });
//     return res.end(JSON.stringify({ message: "User not found" }));
//   }

//   delete users[foundKey];

//   fs.writeFileSync(filePath, JSON.stringify(users, null, 2));

//   res.writeHead(200, { "Content-Type": "application/json" });
//   res.end(JSON.stringify({ message: "User deleted" }));
// }
//   // QUESTION (4)
//   else if (req.method === "GET" && req.url === "/user") {

//     fs.readFile(filePath, "utf-8", (err, data) => {

//       if (err) {
//         res.writeHead(500);
//         return res.end("Error reading file");
//       }

//       let users = {};

//       try {
//         users = JSON.parse(data || "{}");
//       } catch {
//         users = {};
//       }

//       res.writeHead(200, { "Content-Type": "application/json" });
//       res.end(JSON.stringify(users));
//     });
//   }
// // QUESTION (5)
// else if (req.method === "GET" && req.url.startsWith("/user/")) {

//   const id = Number(req.url.split("/")[2]);

//   fs.readFile(filePath, "utf-8", (err, data) => {

//     if (err) {
//       res.writeHead(500, { "Content-Type": "application/json" });
//       return res.end(JSON.stringify({ message: "Error reading file" }));
//     }

//     let users = {};

//     try {
//       users = JSON.parse(data || "{}");
//     } catch {
//       users = {};
//     }

//     let foundUser = null;

//     for (let key in users) {
//       if (users[key]["user-id"] === id) {
//         foundUser = { id: users[key]["user-id"], ...users[key] };
//         break;
//       }
//     }

//     if (!foundUser) {
//       res.writeHead(404, { "Content-Type": "application/json" });
//       return res.end(JSON.stringify({ message: "User not found" }));
//     }

//     res.writeHead(200, { "Content-Type": "application/json" });
//     res.end(JSON.stringify(foundUser));
//   });
// }
//   else {
//     res.writeHead(404);
//     res.end("Route not found");
//   }

// });

// server.listen(PORT, () => {
//   console.log(`Server running on http://localhost:${PORT}`);
// });