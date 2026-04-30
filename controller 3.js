function showSpells() {
    const sorted = [...spells].sort((a, b) => 
        a.element.localeCompare(b.element)
    )

    document.getElementById("spellList").innerHTML = sorted.map(s => `
        <li>
            ${s.name} - ${s.power} kraft - ${s.element}
            <button onclick="castSpell('${s.name}')">Kast</button>
        </li>
    `).join("")
}

function addSpell() {
    const name = document.getElementById("spellName").value
    const power = Number(document.getElementById("spellPower").value)
    const element = document.getElementById("spellElement").value

    spells.push({ name, power, element })
    updateView()
}

function castSpell(name) {
    spells = spells.filter(s => s.name !== name)
    alert(`${name} ble kastet og fjernet fra lista!`)
    updateView()
}

updateView()