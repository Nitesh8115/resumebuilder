const fileInput = document.getElementById("resume");
const roleSelect = document.getElementById("role");
const analyzeBtn = document.getElementById("analyzeBtn");
const ats = document.getElementById("ats");
const rating = document.getElementById("rating");
const matchedSkills = document.getElementById("matchedSkills");
const missingSkills = document.getElementById("missingSkills");
const improvements = document.getElementById("improvements");
const suggestion = document.getElementById("suggestion");
const report = document.getElementById("report");
const modeBtn = document.getElementById("modeBtn");
const pdfPreview = document.getElementById("pdfPreview");
// \mode change 
modeBtn.addEventListener("click", ()=>{
    document.body.classList.toggle("light");
});

// for pdf preview
fileInput.addEventListener("change", ()=>{
    const file = fileInput.files[0];
    if(file){const fileURL =URL.createObjectURL(file);
        pdfPreview.src =fileURL;
    }
});
// role data
const roleData = {
    "Frontend Developer":{
        skills:[
            "html",
            "css",
            "javascript",
            "react",
            "tailwind",
            "responsive design"
        ],

        improvements:[
            "Build responsive projects",
            "Improve UI design",
            "Add React projects",
            "Use GitHub professionally"
        ],

        suggestion:
        "Frontend companies currently highly prefer React, Tailwind CSS, responsive design, and strong UI projects.",

        report:
        "Your frontend resume needs strong projects, responsive designs, and better React knowledge."
    },

    "Full Stack Developer":{

        skills:[
            "html",
            "css",
            "javascript",
            "react",
            "node.js",
            "mongodb",
            "express",
            "api"
        ],

        improvements:[
            "Build MERN projects",
            "Add authentication systems",
            "Deploy live projects",
            "Improve backend APIs"
        ],

        suggestion:
        "Full stack developers are highly demanded when they know both frontend and backend technologies professionally.",

        report:
        "Your full stack resume requires stronger backend systems and real-world MERN projects."
    },

    "Backend Developer":{

        skills:[
            "node.js",
            "express",
            "mongodb",
            "sql",
            "api",
            "docker"
        ],

        improvements:[
            "Improve APIs",
            "Learn deployment",
            "Use databases professionally",
            "Build scalable systems"
        ],

        suggestion:
        "Backend companies mainly look for API development and database handling skills.",

        report:
        "Your backend resume needs stronger backend architecture and deployment experience."
    },

    "Java Developer":{

        skills:[
            "java",
            "jdbc",
            "spring boot",
            "mysql",
            "oops",
            "dsa"
        ],

        improvements:[
            "Improve DSA",
            "Build Spring Boot projects",
            "Learn backend systems",
            "Use technical keywords"
        ],

        suggestion:
        "Java companies highly prefer Spring Boot and DSA knowledge.",

        report:
        "Your Java resume needs stronger backend projects and better problem-solving skills."
    },

    "HR Executive":{

        skills:[
            "communication",
            "recruitment",
            "leadership",
            "team management"
        ],

        improvements:[
            "Improve communication",
            "Add HR certifications",
            "Improve leadership qualities"
        ],

        suggestion:
        "HR roles mainly require communication and recruitment abilities.",

        report:
        "Your HR resume should focus more on leadership and communication skills."
    },

    "Sales Executive":{

        skills:[
            "sales",
            "marketing",
            "communication",
            "lead generation"
        ],

        improvements:[
            "Improve communication",
            "Add sales achievements",
            "Learn CRM tools"
        ],

        suggestion:
        "Sales companies mainly look for communication and target achievements.",

        report:
        "Your sales resume needs measurable achievements and better presentation skills."
    }

};

// for pdf text
async function extractPDFText(file){
    const reader = new FileReader();
    return new Promise((resolve,reject)=>{
        reader.onload = async function(){
            try{
                const typedArray = new Uint8Array(this.result);
                const pdf = await pdfjsLib.getDocument(typedArray).promise;
                let fullText = "";
                for(let i=1;i<=pdf.numPages;i++){
                    const page = await pdf.getPage(i);
                    const textContent = await page.getTextContent();
                    const textItems = textContent.items.map(item => item.str);
                    fullText += textItems.join(" ");
                }
                resolve(fullText);
            }
            catch(error){
                reject(error);
            }
        };
        reader.readAsArrayBuffer(file);
    });
}

// analyze button
analyzeBtn.addEventListener("click", async ()=>{
    if(fileInput.files.length === 0){
        alert("Upload Resume");
        return;
    }
    if(roleSelect.value === "Select"){
        alert("Select Job Role");
        return;
    }
    const file = fileInput.files[0];
    let resumeText =await extractPDFText(file);

    resumeText = resumeText.toLowerCase();
    const data = roleData[roleSelect.value];
    let matched = [];
    let missing = [];
    data.skills.forEach(skill=>{
        if(
            resumeText.includes(skill)
        ){
            matched.push(skill);
        }
        else{
            missing.push(skill);
        }
    });
    const score =Math.round((matched.length /data.skills.length)* 100);
    ats.innerHTML = score + "%";
    rating.innerHTML = score + "%";
    // matched skills
    matchedSkills.innerHTML = "";
    matched.forEach(skill=>{
        const li = document.createElement("li");
        li.textContent = skill;
        matchedSkills.appendChild(li);
    });
    // missing
    missingSkills.innerHTML = "";
    missing.forEach(skill=>{
        const li = document.createElement("li");
        li.textContent = skill;
        missingSkills.appendChild(li);
    });
    // improvements
    improvements.innerHTML = "";
    data.improvements.forEach(item=>{
        const li = document.createElement("li");
        li.textContent = item;
        improvements.appendChild(li);
    });
    // suggesstion
    suggestion.innerHTML = data.suggestion;
    // REPORT
    report.innerHTML =
    "Professional Resume Analysis Report : <br><br>" +
    data.report +
    "<br><br>" +
    "Missing Skills : " +
    missing.join(", ") +
    "<br><br>" +
    "Current ATS Score : " +
    score +
    "% <br><br>" +
    "To become a strong candidate for the " +
    roleSelect.value +
    " role, focus on improving technical skills, project quality, certifications, communication skills, and real-world experience.";
});

// upload resume

document
.getElementById("downloadBtn")
.addEventListener("click", ()=>{
    const text = report.innerText;
    const blob = new Blob([text],{type:"text/plain"});
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "Resume_Report.txt";
    a.click();
});