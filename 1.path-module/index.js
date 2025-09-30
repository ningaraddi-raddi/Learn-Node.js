const path=require('path');

console.log("directory name",__filename);
console.log("file name",__dirname);

console.log("directory name",path.dirname(__filename));
console.log("file name",path.basename(__filename));


//we can also get the extension of the file 
console.log("file extension",path.extname(__filename))

//to join path 
console.log(path.join('/users','/documents','/learn-nodejs'))

