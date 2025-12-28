// ==========================================
// 1. CLASS GUITAR
// ==========================================
class Guitar {
  constructor(serialNumber, price, builder, model, type, backWood, topWood) {
    this.serialNumber = serialNumber;
    this.price = price;
    this.builder = builder;
    this.model = model;
    this.type = type;
    this.backWood = backWood;
    this.topWood = topWood;
  }

  getSerialNumber() {
    return this.serialNumber;
  }

  getPrice() {
    return this.price;
  }

  setPrice(newPrice) {
    this.price = newPrice;
  }

  getBuilder() {
    return this.builder;
  }

  getModel() {
    return this.model;
  }

  getType() {
    return this.type;
  }

  getBackWood() {
    return this.backWood;
  }

  getTopWood() {
    return this.topWood;
  }
}

// ==========================================
// 2. CLASS INVENTORY
// ==========================================
class Inventory {
  constructor() {
    this.guitars = []; // Representasi dari "guitars: List"
  }

  addGuitar(serialNumber, price, builder, model, type, backWood, topWood) {
    const newGuitar = new Guitar(serialNumber, price, builder, model, type, backWood, topWood);
    this.guitars.push(newGuitar);
  }

  getGuitar(serialNumber) {
    // Mencari gitar berdasarkan serial number
    return this.guitars.find(guitar => guitar.serialNumber === serialNumber) || null;
  }

  search(searchGuitar) {
    // Loop melalui semua gitar di inventory
    for (let i = 0; i < this.guitars.length; i++) {
      const guitar = this.guitars[i];

      // Cek Builder
      // Jika yang dicari user (searchGuitar) punya builder, tapi tidak sama dengan inventory, skip.
      const builder = searchGuitar.getBuilder();
      if (builder && builder !== guitar.getBuilder())
        continue;

      // Cek Model
      const model = searchGuitar.getModel();
      if (model && model !== guitar.getModel())
        continue;

      // Cek Type
      const type = searchGuitar.getType();
      if (type && type !== guitar.getType())
        continue;

      // Cek BackWood
      const backWood = searchGuitar.getBackWood();
      if (backWood && backWood !== guitar.getBackWood())
        continue;

      // Cek TopWood
      const topWood = searchGuitar.getTopWood();
      if (topWood && topWood !== guitar.getTopWood())
        continue;

      // Jika lolos semua pengecekan di atas, berarti cocok
      return guitar;
    }
    return null;
  }
}

// ==========================================
// 3. CONTOH PENGGUNAAN (MAIN)
// ==========================================

// Inisialisasi Inventory
const inventory = new Inventory();

// Menambahkan data gitar (mock data)
inventory.addGuitar("V95693", 1499.95, "Fender", "Stratocaster", "electric", "Alder", "Alder");
inventory.addGuitar("V95123", 1549.95, "Fender", "Stratocaster", "electric", "Alder", "Alder");
inventory.addGuitar("G12345", 2000.00, "Gibson", "Les Paul", "electric", "Mahogany", "Maple");

// Skenario: Erin (klien) mencari gitar
// Erin menginginkan Fender Stratocaster electric dengan kayu Alder
const whatErinLikes = new Guitar("", 0, "Fender", "Stratocaster", "electric", "Alder", "Alder");

// Jalankan pencarian
const guitarFound = inventory.search(whatErinLikes);

// Tampilkan hasil
if (guitarFound) {
  console.log("--------------------------------------------------");
  console.log("Erin, you might like this guitar:");
  console.log("Builder : " + guitarFound.getBuilder());
  console.log("Model   : " + guitarFound.getModel());
  console.log("Type    : " + guitarFound.getType());
  console.log("BackWood: " + guitarFound.getBackWood());
  console.log("TopWood : " + guitarFound.getTopWood());
  console.log("Price   : $" + guitarFound.getPrice());
  console.log("--------------------------------------------------");
} else {
  console.log("Sorry, Erin, we have nothing for you.");
}