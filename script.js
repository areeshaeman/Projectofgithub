// fundamental of javascript
// arrays and objects
// function return
// async js coding

// var arr =[1,2,3,4,5,6,6]

// // for each , map ,filter , reduce

// arr.forEach(function (val) {

//    console.log(val+2);

// })

//i **************************    2
// nodejs
//  intro to nodejs
//  installing nodejs
//  nodejs modules
//  creating a simple server
//  npm - node package manager
//  expressjs framework introduction
//  creating a simple api using expressjs

const fs = require('node:fs');

// fs.writeFile("hey.txt" ,"helo world",function(err){
//     if(err) throw err;
//     else console.log("file created");
// })



// fs.appendFile("hey.txt" ,"maai to acha hu world",function(err){
//     if(err) throw err;
//     else console.log("file created");
// })

// fs.rename("hey.txt" ,"hello.txt",function(err){
//     if(err) throw err;
//     else console.log("file created");
// })

fs.copyFile("hello.txt" ,"copy_hello.txt",function(err){
    if(err) throw err;
    else console.log("file created");
})