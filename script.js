// Data bahan per wilayah
const regionData = {
  "Sumatera": {
    bahan: [
      { name: "Cengkeh", desc: "Rempah ini memiliki aroma yang kuat dan hangat, serta dapat meningkatkan mood dan kesehatan.", img: "https://i0.wp.com/ciputrahospital.com/wp-content/uploads/2024/11/top-view-dried-cloves-with-wooden-spoon-1.jpg?resize=1024%2C683&ssl=1" },
      { name: "Kopi", desc: "Biji kopi memiliki aroma yang kuat, dapat memberikan efek tajam dan dinamis pada parfum.", img: "https://watermark.lovepik.com/photo/20211122/large/lovepik-coffee-beans-picture_500688001.jpg" },
      { name: "Kayu Manis", desc: "Rempah ini memiliki aroma yang manis dan pedas, serta dapat memberikan kesan eksotis dan sensual.", img: "https://unair.ac.id/wp-content/uploads/2022/11/Foto-oleh-Taste-of-Home.jpg" }
    ]
  },
  "Jawa": {
    bahan: [
      { name: "Akar Wangi (Vetiver)", desc: "Tanaman bernama ilmiah Chrysopogon zizanioides ini memiliki aroma yang harum, segar, dan berkesan maskulin.", img: "https://media.dekoruma.com/article/2019/11/06124844/71964465-background-of-vetiver-grass-thailand--1024x683.jpg?resize=1000%2C667&ssl=1" },
      { name: "Cendana", desc: "Kayu cendana atau sandalwood memiliki aroma lembut khas kayu-kayuan yang menenangkan.", img: "https://mashmoshem.co.id/wp-content/uploads/2024/10/wangi-cendana-seperti-apa.webp" },
      { name: "Melati", desc: "Bunga harum manis, feminin & elegan.", img: "https://asset.kompas.com/crops/GkpJazO4KpOx3yGjvp6AHp0x6oo=/0x22:968x667/1200x800/data/photo/2020/11/26/5fbf365e696a5.jpg" }
    ]
  },
  "Kalimantan": {
    bahan: [
      { name: "Oud (Gaharu)", desc: "Oud atau gaharu adalah kayu langka dan berharga dengan aroma mendalam dan kompleks. Oud beraroma eksotis khas kayu, sering digambarkan sebagai musk dan spicy. Oud digunakan dalam parfum untuk memberikan kesan misterius dan sensual.", img: "https://asset.kompas.com/crops/hSm4ckBPVYEgnJJYUhB9TlYv_Ec=/0x0:1000x667/1200x800/data/photo/2022/09/30/6336c2bba0aac.jpg" },
      { name: "Kayu Ulin", desc: "Kayu keras khas Kalimantan dengan aroma earthy.", img: "https://cdn.pixabay.com/photo/2022/01/13/14/34/ironwood-tree-6935444_1280.jpg" }
    ]
  },
  "Sulawesi": {
    bahan: [
      { name: "Pala", desc: "Rempah hangat, manis, & spicy.", img: "https://www.grahamesin.com/wp-content/uploads/2019/02/buah-pala.jpg" },
      { name: "Kapulaga", desc: "Rempah ini memiliki aroma yang manis dan spicy, memberikan efek eksotis dan oriental pada parfum.", img: "https://asset.kompas.com/crops/5qPP7dzpYDcJ_ZU0y3FfQa31R58=/0x0:996x664/1200x800/data/photo/2021/05/05/609235b71501f.jpeg" }
    ]
  },
  "Nusa Tenggara": {
    bahan: [
      { name: "Serai", desc: "Tanaman ini memiliki aroma yang segar dan citrusy.", img: "https://www.almanac.com/sites/default/files/styles/or/public/image_nodes/cymbopogon-272641_1920.jpg?itok=oQKZ3BGU" },
      { name: "Jahe", desc: "Rempah ini memiliki aroma yang pedas dan hangat, memberikan efek stimulasi dan kehangatan.", img: "https://asset.kompas.com/crops/zViGKYmXLqhgjqND15aQEhVWFVs=/30x0:1000x647/1200x800/data/photo/2020/03/25/5e7b01cac9ac2.jpg" }
    ]
  },
  "Papua": {
    bahan: [
      { name: "Vanili", desc: "Rempah ini memiliki aroma yang manis dan hangat.", img: "https://asset.kompas.com/crops/tXiOL0p-H7Tg8WMfUAUPALxGRyc=/101x67:899x599/1200x800/data/photo/2023/06/27/649a789d7832f.jpg" },
      { name: "Buah-buahan Tropis", desc: "Biji kopi memiliki aroma yang kuat, dapat memberikan efek tajam dan dinamis pada parfum.", img: "https://asset.kompas.com/crops/m_xrsAXba4hH6jV7CrTK4YLTIGU=/15x12:998x667/1200x800/data/photo/2023/03/21/641964239db4c.jpg" }
    ]
  }
};

function showList(region) {
  const overlay = document.getElementById("overlay");
  const title = document.getElementById("popup-title");
  const list = document.getElementById("popup-list");
  const detail = document.getElementById("popup-detail");

  overlay.style.display = "flex";
  title.textContent = `Bahan dari ${region}`;
  list.innerHTML = "";
  detail.innerHTML = "";

  regionData[region].bahan.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item.name;
    li.onclick = () => showDetail(item);
    list.appendChild(li);
  });
}

function showDetail(item) {
  const detail = document.getElementById("popup-detail");
  detail.innerHTML = `
    <img src="${item.img}" alt="${item.name}">
    <h3>${item.name}</h3>
    <p>${item.desc}</p>
  `;
}

function closePopup() {
  document.getElementById("overlay").style.display = "none";
}
