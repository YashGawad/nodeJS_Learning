const fs = require("fs");

const addition = (req, res) => {
  const body = [];
  let sum;
  req.on("data", (chunk) => {
    body.push(chunk);
  });
  req.on("end", () => {
    const fullBody = Buffer.concat(body).toString();
    console.log(fullBody);

    const params = new URLSearchParams(fullBody);
    const bodyObject = Object.fromEntries(params);
    console.log(bodyObject);
    fs.writeFile("user.txt", JSON.stringify(bodyObject), (err) => {
      if (err) {
        console.error(err);
      }
    });
    sum = parseInt(bodyObject.number1) + parseInt(bodyObject.number2);
    console.log(sum);
    res.statusCode = 302;
    res.setHeader("Content-type", "text/html");
    res.write(`<h1>Result of your additon is ${sum} </h1>`);
    res.end();
  });
};

module.exports = addition;
