const inventory = [
    { category: "Structured Materials", items: ["Cement", "Plywood", "Steel bars", "Roofing sheets", "Binding Wire", "Ceiling Boards"] },
    { category: "Plumbing Equipment", items: ["Taps & Faucets", "Wash basins", "PVC Pipes & Fittings", "Toilet bowls"] },
    { category: "Electrical Systems", items: ["Cables", "Switches", "Conduit Pipes & ACs"] },
    { category: "Mechanical Tools", items: ["Hand Tools", "Power Tools", "Speciality tools"] }
];

document.addEventListener('DOMContentLoaded', () => {
    const productContainer = document.getElementById('product-list');
    if(productContainer) {
        inventory.forEach(cat => {
            let html = `
                <div class="category-card">
                    <h3><i class="fa-solid fa-layer-group"></i> ${cat.category}</h3>
                    <ul>
                        ${cat.items.map(item => `
                            <li>
                                <span>${item}</span> 
                                <button onclick="addToCart('${item}')"><i class="fa-solid fa-plus"></i> Add</button>
                            </li>
                        `).join('')}
                    </ul>
                </div>`;
            productContainer.innerHTML += html;
        });
    }
});

function addToCart(item) {
    alert(`${item} has been successfully added to your purchase list.`);
}

async function processPayment() {
    try {
        const response = await fetch('http://localhost:5000/api/order', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ item: "General Construction Order", amount: 5000 })
        });
        const data = await response.json();
        alert(`Success: ${data.message}\nEngine Output: ${data.engine_log}`);
    } catch (error) {
        alert("Connectivity Notice: Unable to ping checkout server. Verify that your backend application framework is active.");
    }
}

function sendData() {
    alert("Inquiry transmitted successfully. Our help desk agent will contact you shortly.");
}

async function processPayment() {
    try {
        // Grab a real amount from your UI or cart state (hardcoded to 5000 here for testing)
        const currentTotal = 5000; 

        const response = await fetch('http://localhost:5000/api/order', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
                item: "Yuba Premium Hardware Bundle", 
                amount: currentTotal 
            })
        });
        
        const data = await response.json();
        
        if (data.status === "success") {
            alert(`🎉 Success!\n\nMessage: ${data.message}\n\n${data.engine_log}`);
        } else {
            alert(`⚠️ Payment Processing Issue: ${data.message}`);
        }
    } catch (error) {
        alert("Connectivity Notice: Unable to ping checkout server. Verify that your app.py Flask server is running!");
    }
}

