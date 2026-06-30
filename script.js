const URL = "./model/";

let model;
let maxPredictions;

const preview = document.getElementById("preview");
const upload = document.getElementById("imageUpload");
const predictBtn = document.getElementById("predictBtn");

const predictionDiv = document.getElementById("prediction");
const probabilityDiv = document.getElementById("probabilities");
const loading = document.getElementById("loading");

predictBtn.disabled = true;

// Load model

async function loadModel() {

    const modelURL = URL + "model.json";
    const metadataURL = URL + "metadata.json";

    model = await tmImage.load(modelURL, metadataURL);

    maxPredictions = model.getTotalClasses();

    loading.innerHTML = "AI Model Loaded Successfully";

    predictBtn.disabled = false;

}

loadModel();

// Preview image

upload.addEventListener("change", function(){

    const file = this.files[0];

    if(!file) return;

    const reader = new FileReader();

    reader.onload = function(e){

        preview.src = e.target.result;

        preview.style.display = "block";

        predictionDiv.innerHTML = "";

        probabilityDiv.innerHTML = "";

    };

    reader.readAsDataURL(file);

});

// Predict

predictBtn.addEventListener("click", async ()=>{

    if(preview.src===""){

        alert("Please upload an image.");

        return;

    }

    predictionDiv.innerHTML="Predicting...";

    probabilityDiv.innerHTML="";

    const prediction = await model.predict(preview);

    prediction.sort((a,b)=>b.probability-a.probability);

    predictionDiv.innerHTML=

        "Prediction : <br><br><span style='color:green'>"

        + prediction[0].className +

        "</span>";

    probabilityDiv.innerHTML="";

    prediction.forEach(item=>{

        const percent=(item.probability*100).toFixed(2);

        probabilityDiv.innerHTML +=`

        <div class="result">

            <strong>${item.className}</strong>

            <div class="progress">

                <div class="progress-bar"

                style="width:${percent}%"></div>

            </div>

            ${percent}%

        </div>

        `;

    });

});