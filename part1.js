import path from "path";
import fs from "fs";
import stream from "stream";
import zlib from "zlib";
// QUESTION (1) :
// const userDataFilePath= path.resolve("big.txt")
// const getUserData=fs.createReadStream(userDataFilePath,{encoding:"utf-8",highWaterMark:1024})
// getUserData.on("data",(chunk)=>{
//     console.log(`loading ....\n${chunk}`)
// })
// getUserData.on("end",()=>{
//     console.log("File is Reading !")
// })
// QUESTION (2) :
// const sourcePathFile=path.resolve("source.txt")
// const destPathFile=path.resolve("dest.txt")
// const sourceReadFile=fs.createReadStream(sourcePathFile)
// const destWriteFile=fs.createWriteStream(destPathFile)
// sourceReadFile.on("data", (chunk) => {
//   destWriteFile.write(chunk);
// });
// sourceReadFile.on("end", () => {
//   destWriteFile.end();
//   console.log("File copied using streams");
// });
// QUESTION (3) :
// const readStream = fs.createReadStream("./data.txt");
// const gzip = zlib.createGzip();
// const writeStream = fs.createWriteStream("./data.txt.gz");
// readStream.on("data", (chunk) => {
//   gzip.write(chunk);
// });

// readStream.on("end", () => {
//   gzip.end();
// });

// gzip.on("data", (chunk) => {
//   writeStream.write(chunk);
// });

// gzip.on("end", () => {
//   writeStream.end();
//   console.log("File compressed successfully");
// });


