function hitung() {
  // menampung nilai harga
  let harga = Number(document.getElementById("harga").value)
  
  //menampung nilai jumlah
  let jumlah = Number(document.getElementById("jumlah").value)
  
  // menampung nilai diskon
  let diskon = Number(document.getElementById("diskon").value)
  
  //Langkah 1:hitung subtotal
  let subtotal = harga * jumlah
  
  //langkah 2:menghitung diskon
  // langkah 3:menghitung pajak
  // langkh 4: menghitung totao
  
  //langkah 5:menghitung hasil
  document.getElementById("hasil"). innerHTML = ` 
  subtotal : Rp ${subtotal} <br>
  Diskon(${diskon}%):-Rp ${potongan}<dr>
  `
}