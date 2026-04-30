function showMenu() {
    document.getElementById("pizzaList").innerHTML = pizzas.map(p => `
        <li>
            ${p.name} - ${p.price}kr
            <button onclick="orderPizza('${p.name}')">Bestill</button>
        </li>
    `).join("")
}

function orderPizza(name) {
    const pizza = pizzas.find(p => p.name === name)
    
    if (pizza.price > 200) {
        if (!confirm("Er du sikker på at du vil kjøpe denne luksuspizzaen?!")) {
            return
        }
    }
    
    orders.push(pizza)
    showOrders()
}

function showOrders() {
    const total = orders.reduce((sum, p) => sum + p.price, 0)
    
    document.getElementById("orderList").innerHTML = orders.map(p => `
        <li>${p.name} - ${p.price}kr</li>
    `).join("")
    
    document.getElementById("total").innerHTML = `Totalpris: ${total}kr`
}

updateView()