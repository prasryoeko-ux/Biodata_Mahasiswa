function loadPage(page){

document.getElementById("kontenFrame").src = page

}



function tambahData(){

let nim=document.getElementById("nama").value
let nama=document.getElementById("nim").value
let jk = document.querySelector('input[name="jk"]:checked').value
let semester=document.getElementById("semester").value
let email=document.getElementById("email").value
let telp=document.getElementById("telp").value
let prodi=document.getElementById("prodi").value

let foto=document.getElementById("foto").files[0]

let tabel=document.getElementById("tabelMahasiswa")

let row=tabel.insertRow()

row.insertCell(0).innerHTML=nama
row.insertCell(1).innerHTML=nim
row.insertCell(2).innerHTML=jk
row.insertCell(3).innerHTML=semester
row.insertCell(4).innerHTML=email
row.insertCell(5).innerHTML=telp
row.insertCell(6).innerHTML=prodi

let img=document.createElement("img")

img.src=URL.createObjectURL(foto)
img.width=70

row.insertCell(7).appendChild(img)

row.insertCell(8).innerHTML=
'<button class="aksi edit" onclick="editData(this)">Edit</button> <button class="aksi hapus" onclick="hapusData(this)">Hapus</button>'

}



function hapusData(btn){

let row=btn.parentNode.parentNode
row.remove()

}



function editData(btn){

let row=btn.parentNode.parentNode

document.getElementById("nama").value=row.cells[0].innerHTML
document.getElementById("nim").value=row.cells[1].innerHTML
document.getElementById("jk").value=row.cells[2].innerHTML
document.getElementById("semester").value=row.cells[3].innerHTML
document.getElementById("email").value=row.cells[4].innerHTML
document.getElementById("telp").value=row.cells[5].innerHTML
document.getElementById("prodi").value=row.cells[6].innerHTML

row.remove()

}