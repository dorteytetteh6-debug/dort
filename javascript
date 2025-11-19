<!DOCTYPE html>
<html>
  <body>
    <h2>JavaScript Error Handling</h2>

    <p id="error_message"></p>

    <script>
      try {
        // Intentionally causing an error
        notARealFunction(); 
      }
      catch (err) {
        // Display the error message
        document.getElementById("error_message").innerHTML = err.message;
      }
    </script>
  </body>
</html>
