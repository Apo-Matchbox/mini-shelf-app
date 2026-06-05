# Warehouse Management System — Shelf Optimizer

A shelf allocation optimizer that uses **ABC analysis** on shipping frequency data  
to assign optimal warehouse locations, minimizing picking distance.

![Demo](./screenshot_05062026.png)

---

## Features

- 📂 Upload inventory data via CSV
- 📊 Automatically ranks items by shipping frequency
- 🏷️ Assigns shelf locations using ABC analysis
  - **A** (high frequency) → nearest shelves
  - **B** (medium frequency) → mid-range shelves  
  - **C** (low frequency) → back shelves
- 🎨 Color-coded visualization for instant readability

---

## Tech Stack

![JavaScript](https://img.shields.io/badge/-JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![HTML](https://img.shields.io/badge/-HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/-CSS3-1572B6?style=flat&logo=css3)

**Coming soon:** Python / FastAPI / PostgreSQL / Docker backend

---

## How It Works
CSV Input → Parse & Rank by Ship Count → ABC Classification → Assign Shelf Location → Display

| Rank | Threshold | Location |
|------|-----------|----------|
| A | Top 20% by ship count | Front shelves (A-zone) |
| B | Next 30% | Mid shelves (B-zone) |
| C | Bottom 50% | Back shelves (C-zone) |

---

## Getting Started

```bash
git clone https://github.com/Apo-Matchbox/mini-shelf-app.git
cd mini-shelf-app
open index.html   # No build step needed
```

Upload `sample.csv` to see it in action.

---

## CSV Format

```csv
item_id,item_name,ship_count
1001,Bolt,120
1002,Nut,80
1003,Hammer,30
```

---

## Background

Inspired by real logistics experience managing warehouse operations  
and analyzing 3M+ order records at a manufacturing distributor.
