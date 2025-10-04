(function getApi() {
    var xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
            var data = JSON.parse(this.responseText);

            var myText = "";
            for (var i = 0; i < data.length; i++) {
                var elements = `
                    <div class="col-md-4 mb-3">
                        <div class="card p-3">
                            <h5>ID: ${data[i].id}</h5>
                            <h6>Name: ${data[i].name}</h6>
                            <p> ${data[i].email}</p>
                            <p>${data[i].body}</p>
                        </div>
                    </div>
                `;
                myText = myText + elements;
            }
            document.querySelector(".test").innerHTML = myText;
        }
    };
    xhttp.open("GET", "https://jsonplaceholder.typicode.com/comments", true);
    xhttp.send();
})();