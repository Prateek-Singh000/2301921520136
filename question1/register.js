const axios = require('axios');

async function registerCompany() {
    try {
        const response = await axios.post('http://20.244.56.144/test/register', {
            companyName: "AMZ",
            ownerName: "Prateek Singh", 
            ownerEmail: "csai23020@glbitm.ac.in", 
            rollNo: "2301921520136",
            accessCode: " xxkJnk" 
        });

        console.log("Success! Here are your credentials:");
        console.log(response.data);
        
    } catch (error) {
        console.error("Registration failed:", error.response ? error.response.data : error.message);
    }
}

registerCompany();