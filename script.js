const prices = {
    pizza:10,
    burger:7,
    pilau:5,
    chips:4
};

function placeOrder(){
    let total = 0;
    let details = "";
    let items = [];

    for(let item in prices){
        let qty = parseInt(document.getElementById(item).value);
        if(qty > 0){
            let cost = qty * prices[item];
            total += cost;
            details += `${item.toUpperCase()} x${qty} = $${cost}\n`;
            items.push(`${item} x${qty}`);
        }
    }

    let waiter = document.getElementById("waiter").value;
    let payment = document.getElementById("payment").value;

    if(total === 0){
        alert("Select food");
        return;
    }

    if(!waiter){
        alert("Select waiter");
        return;
    }

    if(!payment){
        alert("Select payment method");
        return;
    }

    let orderID = "ORD" + Math.floor(Math.random()*100000);

    let receiptText =
`Order ID: ${orderID}
${details}
Total: $${total}
Waiter: ${waiter}
Payment: ${payment}`;

    document.getElementById("receipt").innerHTML =
        `<pre>${receiptText}</pre>`;

    let history = JSON.parse(localStorage.getItem("orders")) || [];
    history.push({
        id:orderID,
        total:total,
        items:items.join(", "),
        waiter:waiter,
        payment:payment
    });

    localStorage.setItem("orders", JSON.stringify(history));

    updateDashboard();
    loadHistory();

    document.querySelectorAll("input").forEach(i=>i.value=0);
    document.getElementById("waiter").value="";
    document.getElementById("payment").value="";
}

function loadHistory(){
    let history = JSON.parse(localStorage.getItem("orders")) || [];
    let list = document.getElementById("historyList");
    list.innerHTML = "";

    history.forEach(o=>{
        list.innerHTML += `
        <div class="order-card">
            <strong>${o.id}</strong><br>
            ${o.items}<br>
            Total: $${o.total}<br>
            Waiter: ${o.waiter}<br>
            Payment: ${o.payment}
        </div>`;
    });
}

function updateDashboard(){
    let history = JSON.parse(localStorage.getItem("orders")) || [];
    let totalSales = 0;

    history.forEach(o=>{
        totalSales += o.total;
    });

    document.getElementById("dashboard").innerHTML =
        `Total Orders: ${history.length}<br>
         Total Sales: $${totalSales}`;
}

function clearHistory(){
    localStorage.removeItem("orders");
    loadHistory();
    updateDashboard();
}

function printReceipt(){
    window.print();
}

function downloadPDF(){
    const {jsPDF} = window.jspdf;
    let doc = new jsPDF();
    doc.text(document.getElementById("receipt").innerText, 10, 10);
    doc.save("receipt.pdf");
}

loadHistory();
updateDashboard();
