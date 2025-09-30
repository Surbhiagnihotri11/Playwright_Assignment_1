const http = require('http');
 
const server = http.createServer((req, res) => {
  // Set the content type header
  res.writeHead(200, { 'Content-Type': 'text/html' });
 
  // HTML content wrapped properly inside backticks
  res.write(`
      <!DOCTYPE html>
  <html>
  <body>
 
  <h1>JavaScript Functions</h1>
  <h2>setTimeout() with a Callback</h2>
 
  <p>Wait 3 seconds (3000 milliseconds) for this page to change.</p>
 
  <h1 data-testid="demo" id="demo"></h1>
 
  <script>
  setTimeout(myFunction, 3000);
 
  console.log('Testing  from browser')
  let a= 20
 
  console.log(a)
 
 
  function myFunction() {
    document.getElementById("demo").innerHTML = "Playwright Training";
  }
  </script>
 
  </body>
  </html>
  `);
 
  // End the response
  res.end();
});
 
// Start the server
server.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});
 