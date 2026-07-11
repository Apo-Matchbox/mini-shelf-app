const csvFileInput = document.getElementById("csvFile");
const itemTable = document.getElementById("itemTable");

csvFileInput.addEventListener("change", function (event) {
    const file = event.target.files[0];

    if (!file) {
        return;
    }

    const reader = new FileReader();

    reader.onload = function (event) {
        const csvText = event.target.result;
        const items = parseCSV(csvText);
        displayItems(items);
    };

    reader.readAsText(file);
});

function parseCSV(csvText) {
    const lines = csvText.trim().split("\n");
    const items = [];

    for (let i = 1; i < lines.length; i++) {
        const columns = lines[i].split(",");

        const item = {
            itemId: columns[0],
            itemName: columns[1],
            shipCount: Number(columns[2]),
        };

        items.push(item);
    }

    return items;
}

function getRank(shipCount) {
    if (shipCount >= 100) {
        return "A";
    }

    if (shipCount >= 50) {
        return "B";
    }

    return "C";
}

function getLocation(rank, index) {
    return `${rank}-01-${String(index + 1).padStart(2, "0")}`;
}

function displayItems(items) {
    itemTable.innerHTML = "";

    for (let i = 0; i < items.length; i++) {
        const item = items[i];
        const rank = getRank(item.shipCount);
        const location = getLocation(rank, i);

        const row = document.createElement("tr");
        row.className = `rank-${rank.toLowerCase()}`;

        row.innerHTML = `
      <td>${item.itemId}</td>
      <td>${item.itemName}</td>
      <td>${item.shipCount}</td>
      <td>${rank}</td>
      <td>${location}</td>
    `;

        itemTable.appendChild(row);
    }
}

function generateShelf() {
    const width = document.getElementById("widthInput").value;
    const depth = document.getElementById("depthInput").value;
    const height = document.getElementById("heightInput").value;
    const levels = Number(document.getElementById("levelInput").value);
    const maxLoad = document.getElementById("loadInput").value;

    const shelfContainer = document.getElementById("shelfContainer");
    const shelfInfo = document.getElementById("shelfInfo");

    shelfContainer.innerHTML = "";

    const depthPanel = document.createElement("div");
    depthPanel.className = "shelf-depth";
    shelfContainer.appendChild(depthPanel);

    for (let i = 1; i < levels; i++) {
        const level = document.createElement("div");
        level.className = "shelf-level";
        level.style.top = `${(i / levels) * 100}%`;
        shelfContainer.appendChild(level);
    }

    shelfInfo.textContent = `Width: ${width}mm | Depth: ${depth}mm | Height: ${height}mm | Levels: ${levels} | Max Load: ${maxLoad}kg`;
}

generateShelf();
