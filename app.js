// //1) 
// let one = [];

// //2)
// let two = new Array ();

// //3)
// let sports = ["cricket","football","ufc","boxing"];

// //4)
// let number = [10,20,30,40];

// //5)
// let three = [true,false,true,false,true];

// //6)
// let mixed = ["cricket",10,true,"football",20,false];

// //7)
// let education = ["SSC","HSC","BCS","BS","BCOM",'MS',"M.Phil.","PhD"];
// document.write("<b> Qualifications: </b> <br> <br> <br>")
// document.write(`1) ${education[0]} <br>`)
// document.write(`2) ${education[1]} <br>`)
// document.write(`3) ${education[2]} <br>`)
// document.write(`4) ${education[3]} <br>`)
// document.write(`5) ${education[4]} <br>`)
// document.write(`6) ${education[5]} <br>`)
// document.write(`7) ${education[6]} <br>`)
// document.write(`8) ${education[7]} <br>`)

// //8)
// let student = ["Michael","John","Tony"];
// let score = [320,230,480];
// let totalMarks = 500;
// let percentageOne = score[0] * 100 / totalMarks;
// let percentageTwo = score[1] * 100 / totalMarks;
// let percentageThree = score[2] * 100 / totalMarks;
// document.write(`Score of ${student[0]} is ${score[0]}. Percentage:${percentageOne}% <br>`)
// document.write(`Score of ${student[1]} is ${score[1]}. Percentage:${percentageTwo}% <br>`)
// document.write(`Score of ${student[2]} is ${score[2]}. Percentage:${percentageThree}% <br>`)

// //9)
// let color = ["red","orange","yellow"];
// let userOne = prompt("enter the color to add the beginning");
// color.unshift(userOne);
// document.write(color , "<br>");
// let userTwo = prompt("enter the color to add the ending");
// color.push(userTwo);
// document.write(color , "<br>");
// color.unshift("black","white");
// document.write(color , "<br>");
// color.shift();
// document.write(color , "<br>");
// color.pop();
// document.write(color , "<br>");
// let userThree = prompt("enter a color name");
// let userFour = +prompt("enter a index in number");
// color.splice(userFour,0,userThree);
// document.write(color , "<br>");
// let userFive = +prompt("enter a index in number");
// let userSix = +prompt("enter a delete items in number");
// color.splice(userFive,userSix);
// document.write(color , "<br>");

// //10)
// let score = [320,230,480,120];
// document.write(`Scores of Students:${score} <br>`);
// let order = score.sort()
// document.write(`Ordered Scores of Students:${order} <br>`)


// //11)
// let cities = ["karachi","lahore","islamabad","quetta","peshawar"];
// document.write(`Cities List: <br> ${cities} <br> <br>`);
// let selected = cities.slice(3)
// document.write(`Selected Cities List: <br> ${selected} <br> <br>`);

// //12)
// let words = ["this","is","my","cat"];
// document.write(`Array: <br> ${words} <br> <br>`);
// let joinWords = words.join(" ")
// document.write(`String: <br> ${joinWords} <br> <br>`);

//13)
// let devices = ["keyboard","mouse","printer","moniter"];
// document.write(`Devices: <br> ${devices} <br> <br>`);
// document.write(`Out: <br> ${devices.shift()} <br>`);
// document.write(`Out: <br> ${devices.shift()} <br>`);
// document.write(`Out: <br> ${devices.shift()} <br>`);
// document.write(`Out: <br> ${devices.shift()} <br>`);

//14)
// let devices = ["keyboard","mouse","printer","moniter"];
// document.write(`Devices: <br> ${devices} <br> <br>`);
// document.write(`Out: <br> ${devices.pop()} <br>`);
// document.write(`Out: <br> ${devices.pop()} <br>`);
// document.write(`Out: <br> ${devices.pop()} <br>`);
// document.write(`Out: <br> ${devices.pop()} <br>`);

// //15)
// let mobile = ["apple","samsung","mototola","nokia","sony","haier"];
// document.write("<select>")
// document.write(`<option> ${mobile[0]} </option> <br>`)
// document.write(`<option> ${mobile[1]} </option> <br>`)
// document.write(`<option> ${mobile[2]} </option> <br>`)
// document.write(`<option> ${mobile[3]} </option> <br>`)
// document.write(`<option> ${mobile[4]} </option> <br>`)
// document.write(`<option> ${mobile[5]} </option> <br>`)
// document.write("</select>")