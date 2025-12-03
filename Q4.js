  const image = document.getElementById("myImage");
        const button = document.getElementById("Hidebtn");

    
        let savedImage = sessionStorage.getItem("imgVisible");

        if (savedImage === "hidden") {
            image.style.display = "none";
            button.textContent = "Show Image";
        } else {
            image.style.display = "block";
            button.textContent = "Hide Image";
        }

        
        button.addEventListener("click", function () {
            if (image.style.display === "none") {
                image.style.display = "block";
                button.textContent = "Hide Image";
                sessionStorage.setItem("imgVisible", "visible");
            } else {
                image.style.display = "none";
                button.textContent = "Show Image";
                sessionStorage.setItem("imgVisible", "hidden");
            }
        });