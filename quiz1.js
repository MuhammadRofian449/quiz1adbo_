class Karyawan {
    constructor(nama, gaji) {
        this.nama = nama;
        this.gaji = gaji;
    }
    
    hitungBonus() {
        return 0; 
    }
}

class KaryawanTetap extends Karyawan {
    constructor(nama, gaji) {
        super(nama, gaji); 
    }
    
    hitungBonus() {
        return this.gaji * 0.10; 
    }
}

class KaryawanKontrak extends Karyawan {
    constructor(nama, gaji) {
        super(nama, gaji); 
    }
    
    hitungBonus() {
        return this.gaji * 0.05; 
    }
}

const rofian = new KaryawanTetap("Rofian", 8000000);
const fulan = new KaryawanKontrak("Fulan", 6000000);

const daftarKaryawan = [rofian, fulan];

let totalBonus = 0;

console.log("--- 💰 Rincian Bonus Karyawan ---");

for (const karyawan of daftarKaryawan) {
    const bonus = karyawan.hitungBonus();
    
    console.log(`Bonus ${karyawan.nama} (${karyawan.constructor.name}): Rp ${bonus}`);
    
    totalBonus += bonus;
}

console.log("---------------------------------");
console.log(`Total Bonus Perusahaan: Rp ${totalBonus}`);