 updateView()

function updateView() {
    app.innerHTML = monsterView()
}

function monsterView() {
    return `
        <h1>Monsterliste</h1>
        <ul>
            ${monstre.map(m => `
                <li>
                    ${m.navn} - Styrke: ${m.styrke} - Humør: ${m.humør}
                </li>
            `).join("")}
        </ul>
        <button onclick="blaSinna()">Gjør alle sinna</button>
        <button onclick="fjernSvake()">Fjern svake monstre</button>
    `


}

updateView()