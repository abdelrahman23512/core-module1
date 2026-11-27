// Q1👇👇
// function showPath() {
//     console.log("File:", __filename);
//     console.log("Dir:", __dirname);
// }

// showPath();
// Q2 👇👇
// const path = require('path');

// function getFileName(filePath) {
//     return path.basename(filePath);
// }

// console.log(getFileName('/user/New folder/ass.pdf'));
// Q3👇👇
// const path = require('path');

// function getFileName() {
//     return path.basename(__filename);
// }

// console.log(getFileName());
//Q4👇👇
// const path = require('path');

// function getExtension() {
//     return path.extname(__filename);
// }

// console.log(getExtension());
//ََQ5👇👇
// const path = require('path');

// function getFileInfo() {
//     const result = path.parse(__filename);

//     return {
//         Name: result.name,
//         Ext: result.ext
//     };
// }

// console.log(getFileInfo());
//Q6👇👇
// const path = require('path');

// function checkPath() {
//     return path.isAbsolute(__filename);
// }

// console.log(checkPath());
//Q7👇👇
// const path = require('path');

// function joinPath(...segments) {
//     return path.join(...segments);
// }

// console.log(joinPath("src", "components", "App.js"));
// Q8👇👇
// const path = require('path');

// function resolvePath(filePath) {
//     return path.resolve(filePath);
// }

// console.log(resolvePath('./assignment2.js'));
//Q9👇👇
// const path = require('path');

// function joinPaths(path1, path2) {
//     return path.join(path1, path2);
// }

// console.log(joinPaths('/folder1', 'folder2/file.txt'));
//Q10👇👇
// const fs = require('fs');

// function deleteFile(filePath) {
//     fs.unlink(filePath, (err) => {
//         if (err) {
//             console.log(err);
//         } else {
//             console.log('The file is deleted.');
//         }
//     });
// }

// deleteFile('./file.txt');
//Q11👇👇
// const fs = require('fs');

// function createFolder(folderPath) {
//     fs.mkdirSync(folderPath);
//     console.log('Success');
// }

// createFolder('./NewFolder');
//Q12👇👇
// const EventEmitter = require('events');

// const myEmitter = new EventEmitter();

// myEmitter.on('start', () => {
//     console.log('Welcome event triggered!');
// });

// myEmitter.emit('start');
//Q13👇👇
// const EventEmitter = require('events');

// const myEmitter = new EventEmitter();

// myEmitter.on('login', (username) => {
//     console.log(`User logged in: ${username}`);
// });

// myEmitter.emit('login', 'Ahmed');
//Q14👇👇
// const fs = require('fs');

// function readFile(filePath) {
//     const data = fs.readFileSync(filePath, 'utf8');
//     console.log(data);
// }

// readFile('./read.txt');
//Q15👇👇
// const fs = require('fs');

// function writeFile(filePath, content) {
//     fs.writeFile(filePath, content, (err) => {
//         if (err) {
//             console.log(err);
//         } else {
//             console.log('File written successfully');
//         }
//     });
// }

// writeFile('./async.txt', 'Async save');
//Q16👇👇
// const fs = require('fs');

// function checkExists(filePath) {
//     try {
//         fs.statSync(filePath);
//         return true;
//     } catch (err) {
//         return false;
//     }
// }
// console.log(checkExists())
//Q17👇👇
// const os = require('os');

// function getSystemInfo() {
//     return {
//         Platform: os.platform(),
//         Arch: os.arch()
//     };
// }

// console.log(getSystemInfo());
//Q18👇👇
// const fs = require('fs');

// function readChunks(filePath) {
//     const readable = fs.createReadStream(filePath);

//     readable.on('data', (chunk) => {
//         console.log(chunk.toString());
//     });
// }

// readChunks('./read.txt');
//Q19👇👇
// const fs = require('fs');

// function copyFile(source, destination) {
//     const readable = fs.createReadStream(source);
//     const writable = fs.createWriteStream(destination);

//     readable.pipe(writable);

//     writable.on('finish', () => {
//         console.log('File copied using streams');
//     });
// }

// copyFile('./read.txt', './dest.txt');
//Q20👇👇
///////////////////////////////////////////////////////////////
//part 2 👇👇
// const express = require('express');
// const fs = require('fs');

// const app = express();

// app.use(express.json());

// // Q1: Add new user
// app.post('/user', (req, res) => {
//     fs.readFile('./users.json', 'utf8', (err, data) => {
//         if (err) return res.status(500).json({ message: 'File error' });

//         const users = JSON.parse(data);
        
//         for (const id in users) {
//             if (users[id].email === req.body.email) {
//                 return res.json({ message: 'Email already exists.' });
//             }
//         }

//         let newId = 1;
//         for (const id in users) {
//             if (Number(id) >= newId) {
//                 newId = Number(id) + 1;
//             }
//         }

//         users[newId] = req.body;

//         fs.writeFile('./users.json', JSON.stringify(users, null, 2), (err) => {
//             if (err) return res.status(500).json({ message: 'File error' });

//             res.json({ message: 'User added successfully.' });
//         });
//     });
// });


// // Q2: Update user
// app.patch('/user/:id', (req, res) => {
//     const id = req.params.id;

//     fs.readFile('./users.json', 'utf8', (err, data) => {
//         if (err) return res.status(500).json({ message: 'File error' });

//         const users = JSON.parse(data);

//         if (!users[id]) {
//             return res.json({ message: 'User ID not found.' });
//         }

//         const user = users[id];

//         if (req.body.email !== undefined) {
//             for (const key in users) {
//                 if (key !== id && users[key].email === req.body.email) {
//                     return res.json({ message: 'Email already exists.' });
//                 }
//             }
//         }

//         if (req.body.name !== undefined) user.name = req.body.name;
//         if (req.body.age !== undefined) user.age = req.body.age;
//         if (req.body.email !== undefined) user.email = req.body.email;

//         fs.writeFile('./users.json', JSON.stringify(users, null, 2), (err) => {
//             if (err) return res.status(500).json({ message: 'File error' });

//             let field = 'user';
//             if (req.body.age !== undefined) field = 'age';
//             else if (req.body.name !== undefined) field = 'name';
//             else if (req.body.email !== undefined) field = 'email';

//             res.json({ message: `User ${field} updated successfully.` });
//         });
//     });
// });


// // Q3: Delete user
// app.delete('/user/:id', (req, res) => {
//     const id = req.params.id;

//     fs.readFile('./users.json', 'utf8', (err, data) => {
//         if (err) return res.status(500).json({ message: 'File error' });

//         const users = JSON.parse(data);

//         if (!users[id]) {
//             return res.json({ message: 'User ID not found.' });
//         }

//         delete users[id];

//         fs.writeFile('./users.json', JSON.stringify(users, null, 2), (err) => {
//             if (err) return res.status(500).json({ message: 'File error' });

//             res.json({ message: 'User deleted successfully.' });
//         });
//     });
// });


// // Q4: Get all users
// app.get('/user', (req, res) => {
//     fs.readFile('./users.json', 'utf8', (err, data) => {
//         if (err) return res.status(500).json({ message: 'File error' });

//         const users = JSON.parse(data);
//         const result = [];

//         for (const id in users) {
//             result.push({
//                 id: Number(id),
//                 ...users[id]
//             });
//         }

//         res.json(result);
//     });
// });


// // Q5: Get user by ID
// app.get('/user/:id', (req, res) => {
//     const id = req.params.id;

//     fs.readFile('./users.json', 'utf8', (err, data) => {
//         if (err) return res.status(500).json({ message: 'File error' });

//         const users = JSON.parse(data);

//         if (!users[id]) {
//             return res.json({ message: 'User not found.' });
//         }

//         res.json({
//             id: Number(id),
//             ...users[id]
//         });
//     });
// });


// app.listen(3000, () => {
//     console.log('Server running on port 3000');
// });
