document.addEventListener("DOMContentLoaded", function () {
    // Handle Profile Photo Upload
    document.getElementById("photoInput").addEventListener("change", function (event) {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function (e) {
                document.getElementById("profilePhoto").src = e.target.result;
            };
            reader.readAsDataURL(file);
        }
    });

   
    document.getElementById("resumeForm").addEventListener("submit", function (event) {
        event.preventDefault();

        let generateBtn = document.getElementById("generatePDF");
        if (generateBtn) {
            generateBtn.style.display = "none"; // Hide button before capture
        }

        html2canvas(document.getElementById("resumeContainer"), {
            scale: 1.2, // Balanced quality & speed
            useCORS: true
        }).then(canvas => {
            const { jsPDF } = window.jspdf;
            const doc = new jsPDF("p", "mm", "a4");

            const imgWidth = 210; // A4 width in mm
            const pageHeight = 297; // A4 height in mm
            const imgHeight = (canvas.height * imgWidth) / canvas.width;

            let yPosition = 0;
            let remainingHeight = imgHeight;

            while (remainingHeight > 0) {
                const canvasSection = document.createElement("canvas");
                const ctx = canvasSection.getContext("2d");

                canvasSection.width = canvas.width;
                canvasSection.height = Math.min(canvas.height, (pageHeight * canvas.width) / imgWidth);

                ctx.drawImage(canvas, 0, yPosition, canvas.width, canvasSection.height, 0, 0, canvas.width, canvasSection.height);

                const sectionImgData = canvasSection.toDataURL("image/png");
                if (yPosition > 0) doc.addPage();
                doc.addImage(sectionImgData, "PNG", 0, 0, imgWidth, (canvasSection.height * imgWidth) / canvas.width);

                yPosition += canvasSection.height;
                remainingHeight -= canvasSection.height;
            }

            doc.save("resume.pdf");

            if (generateBtn) {
                generateBtn.style.display = "block"; // Show button after capture
            }
        }).catch(error => console.error("PDF Generation Error:", error));
    });

    // Handle Enter Key in ContentEditable Div
    function handleKeyDown(event) {
        if (event.key === 'Enter') {
            event.preventDefault(); // Prevent default new line
            document.execCommand('insertHTML', false, '<br>• ');
        }
    }

    // Attach keydown event to the editor
    const editor = document.getElementById("editor");
    if (editor) {
        editor.addEventListener("keydown", handleKeyDown);
    }

  
    const input = document.getElementById('linkedinInput');
    const link = document.getElementById('linkedinLink');

    input.addEventListener('input', function() {
        if (input.value.trim() !== '') {
            link.href = input.value;
            link.classList.remove('hidden');
        } else {
            link.href = '#';
            link.classList.add('hidden');
        }
    });

   
    const addressInput = document.getElementById('addressInput');
    const addressLink = document.getElementById('addressLink');

    addressInput.addEventListener('input', function() {
        let address = addressInput.value.trim();
        if (address !== '') {
            let googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
            addressLink.href = googleMapsUrl;
            addressLink.classList.remove('hidden');
        } else {
            addressLink.href = '#';
            addressLink.classList.add('hidden');
        }
    });

    
    const githubInput = document.getElementById('githubInput');
    const githubLink = document.getElementById('githubLink');

    githubInput.addEventListener('input', function() {
        let githubUrl = githubInput.value.trim();
        if (githubUrl !== '' && githubUrl.startsWith("https://github.com/")) {
            githubLink.href = githubUrl;
            githubLink.classList.remove('hidden');
        } else {
            githubLink.href = '#';
            githubLink.classList.add('hidden');
        }
    });


});