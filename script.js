const productDatabase = {
    iphone: { mrp: 75000, prices: [72000, 71000, 70000, 68000, 66000, 65000] },
    headphones: { mrp: 5000, prices: [4800, 4700, 4600, 4500, 4400, 4200] },
    laptop: { mrp: 90000, prices: [88000, 87000, 86000, 84500, 83000, 82000] },
    shoes: { mrp: 4000, prices: [3900, 3800, 3600, 3500, 3400, 3300] },
    smartwatch: { mrp: 15000, prices: [14500, 14200, 13800, 13500, 13200, 13000] }
};

let chartInstance = null;

function analyzeProduct() {
    const input = document.getElementById("productInput").value.toLowerCase();
    if (!productDatabase[input]) {
        alert("Product not found!");
        return;
    }

    const data = productDatabase[input];
    fakeDiscountDetection(data);
    priceDropAlert(data);
    showChart(data.prices);
    showComparisonTable();
}

function fakeDiscountDetection(data) {
    const prices = data.prices;
    const mrp = data.mrp;
    const current = prices[prices.length - 1];
    const avg = prices.reduce((a, b) => a + b) / prices.length;
    const discount = ((mrp - current) / mrp) * 100;

    document.getElementById("discountResult").innerHTML =
        discount > 40 && current > avg
        ? `<div class="alert danger">⚠️ Fake Discount Detected</div>`
        : `<div class="alert success">✅ Genuine Discount</div>`;
}

function priceDropAlert(data) {
    const prices = data.prices;
    const current = prices.at(-1);
    const previous = prices.at(-2);

    document.getElementById("priceAlert").innerHTML =
        current < previous
        ? `<div class="alert success">🔔 Price dropped to ₹${current}</div>`
        : `<div class="alert warning">⏳ Price Stable</div>`;
}

function showChart(prices) {
    const ctx = document.getElementById("priceChart");
    if (chartInstance) chartInstance.destroy();

    chartInstance = new Chart(ctx, {
        type: "line",
        data: {
            labels: ["Jan","Feb","Mar","Apr","May","Jun"],
            datasets: [{
                label: "Price (₹)",
                data: prices,
                borderWidth: 3
            }]
        }
    });
}

function showComparisonTable() {
    const dummyData = [
        { platform: "Amazon", price: 54999, status: "In Stock" },
        { platform: "Flipkart", price: 52999, status: "In Stock" },
        { platform: "Croma", price: 55999, status: "Limited Stock" }
    ];

    const tableBody = document.getElementById("tableBody");
    tableBody.innerHTML = "";

    dummyData.forEach(item => {
        tableBody.innerHTML += `
        <tr>
            <td>${item.platform}</td>
            <td>₹${item.price}</td>
            <td>${item.status}</td>
        </tr>`;
    });

    document.getElementById("priceTable").style.display = "table";
    document.getElementById("aiSuggestion").style.display = "block";
    document.getElementById("aiSuggestion").innerHTML =
        "<b>🤖 AI Tip:</b> Price likely to drop. Wait before buying.";
}
