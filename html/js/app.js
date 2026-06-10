
let danhSachHoSo = JSON.parse(localStorage.getItem('boNhoHoSo')) || duLieuGoc;


function hiểnThịHồSơ() {
    const vungChua = document.getElementById('vungChuaHoSo');
    if (!vungChua) return;

    vungChua.innerHTML = ''; 
    danhSachHoSo.forEach((item, index) => {
       
        let mauChuChuan = "bg-secondary"; 
        let mauVienTop = "border-secondary";

        if (item.trangThai === "Hoàn thành") {
            mauChuChuan = "bg-success"; 
            mauVienTop = "border-success";
        } else if (item.trangThai === "Đang triển khai") {
            mauChuChuan = "bg-warning text-dark"; 
            mauVienTop = "border-warning";
        }

       
        let iconTruong = item.tenTruong.includes("THPT") ? "🏢" : "🏫";

      
        const cardHTML = `
            <div class="card p-4 border-0 border-top border-4 ${mauVienTop} shadow-sm bg-white position-relative" style="border-radius: 8px;">
                
                <div class="position-absolute" style="top: 20px; right: 24px;">
                    <span class="badge ${mauChuChuan} rounded-pill px-3 py-1 small fw-bold">
                        ✓ ${item.trangThai}
                    </span>
                </div>

                <h5 class="fw-bold text-dark mb-2 d-flex align-items-center gap-2">
                    ${iconTruong} ${item.tenTruong}
                </h5>

                <p class="text-muted small mb-3 d-flex align-items-center gap-1">
                    📍 ${item.donViQuanLy}
                </p>

                <p class="text-secondary small mb-0 lh-base text-justify" style="font-size: 0.9rem;">
                    ${item.moTa}
                </p>
            </div>
        `;
        vungChua.innerHTML += cardHTML;
    });


    const tongSoHoSoEl = document.getElementById('tongSoHoSo');
    if (tongSoHoSoEl) {
        tongSoHoSoEl.textContent = danhSachHoSo.length;
    }

 
    localStorage.setItem('boNhoHoSo', JSON.stringify(danhSachHoSo));
}

function kiemTraLoiForm() {
    let hopLe = true;
    goBoLoiVienDo(); 

    const tenTruong = document.getElementById('tenTruong');
    const donViQuanLy = document.getElementById('donViQuanLy');
    const trangThai = document.getElementById('trangThai');
    const moTa = document.getElementById('moTa');

  
    if (tenTruong && tenTruong.value.trim() === '') { batLoiVienDo('tenTruong'); hopLe = false; }
    if (donViQuanLy && donViQuanLy.value === '') { batLoiVienDo('donViQuanLy'); hopLe = false; }
    if (trangThai && trangThai.value === '') { batLoiVienDo('trangThai'); hopLe = false; }
    if (moTa && moTa.value.trim() === '') { batLoiVienDo('moTa'); hopLe = false; }

    return hopLe;
}


const formHoSo = document.getElementById('formHoSo');
if (formHoSo) {
    formHoSo.addEventListener('submit', function(e) {
        e.preventDefault(); 

        if (!kiemTraLoiForm()) return; 

        // Thu thập thông tin đóng gói thành đối tượng hồ sơ mới
        const doiTuongMoi = {
            tenTruong: document.getElementById('tenTruong').value.trim(),
            donViQuanLy: document.getElementById('donViQuanLy').value,
            trangThai: document.getElementById('trangThai').value,
            moTa: document.getElementById('moTa').value.trim()
        };


        danhSachHoSo.push(doiTuongMoi);

        hiểnThịHồSơ();   
        formHoSo.reset(); 
    });
}

function batLoiVienDo(idThe) {
    const theInput = document.getElementById(idThe);
    if (theInput) theInput.classList.add('is-invalid'); 
}

function goBoLoiVienDo() {
    const cacOInput = document.querySelectorAll('.form-control, .form-select');
    cacOInput.forEach(oInput => oInput.classList.remove('is-invalid')); 
}


window.onload = hiểnThịHồSơ;