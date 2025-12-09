// 1. DADOS DA AMAZÔNIA (20 Plantas com fotos REAIS do Unsplash)
// Links fixos para garantir que carreguem rápido e não quebrem.
const amazonPlants = [
  {
    name: "Vitória-Régia",
    type: "Aquática",
    desc: "A rainha dos lagos amazônicos, com folhas gigantes.",
    image:
      "https://images.pexels.com/photos/9505410/pexels-photo-9505410.jpeg?w=600&q=80",
  },
  {
    name: "Açaí",
    type: "Frutífera",
    desc: "Palmeira que produz o fruto roxo energético.",
    image:
      "https://images.pexels.com/photos/31221012/pexels-photo-31221012.jpeg?w=600&q=80",
  },
  {
    name: "Seringueira",
    type: "Árvore",
    desc: "Fonte do látex natural para borracha.",
    image:
      "https://images.pexels.com/photos/11476534/pexels-photo-11476534.jpeg?w=600&q=80",
  },
  {
    name: "Guaraná",
    type: "Frutífera",
    desc: "Fruto com aparência de olhos, estimulante natural.",
    image:
      "https://www.saborama.com.br/wp-content/uploads/2014/08/original-homet_guaran-_e_seus_benef-cios.jpg20170928-11702-m516e6.jpg?w=600&q=80",
  }, // Imagem ilustrativa de fruto tropical
  {
    name: "Pupunha",
    type: "Palmeira",
    desc: "Palmeira de frutos vermelhos e palmito sustentável.",
    image:
      "https://www.revistarural.com.br/sitenovo/wp-content/uploads/2019/06/pupunha06062019.jpg?w=600&q=80",
  },
  {
    name: "Mogno",
    type: "Madeira Nobre",
    desc: "Árvore gigante e valiosa, hoje protegida.",
    image:
      "https://radixflorestal.com.br/wp-content/uploads/2020/05/IMG_1178.jpeg?w=600&q=80",
  },
  {
    name: "Castanheira",
    type: "Árvore",
    desc: "Uma das maiores árvores da floresta, vive séculos.",
    image:
      "https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?w=600&q=80",
  }, // Árvore gigante
  {
    name: "Sumaúma",
    type: "Árvore",
    desc: "Conhecida como a árvore da vida, com raízes enormes.",
    image:
      "https://images.unsplash.com/photo-1605218427306-0220221af773?w=600&q=80",
  },
  {
    name: "Urucum",
    type: "Corante",
    desc: "Sementes vermelhas usadas para pintura corporal.",
    image:
      "https://images.unsplash.com/photo-1596704179782-01938927a419?w=600&q=80",
  },
  {
    name: "Cacau",
    type: "Frutífera",
    desc: "Fruto nativo da Amazônia, base do chocolate.",
    image:
      "https://images.unsplash.com/photo-1587317765181-f09c69300676?w=600&q=80",
  },
  {
    name: "Jatobá",
    type: "Medicinal",
    desc: "Madeira dura e frutos com polpa farinácea.",
    image:
      "https://images.unsplash.com/photo-1550989460-0adf9ea622e2?w=600&q=80",
  }, // Textura de madeira/floresta
  {
    name: "Pau-Rosa",
    type: "Aromática",
    desc: "Essência usada em perfumes de luxo no mundo todo.",
    image:
      "https://images.unsplash.com/photo-1617576683096-00fc8eecb3af?w=600&q=80",
  },
  {
    name: "Buriti",
    type: "Palmeira",
    desc: "Cresce em áreas alagadas, fruto rico em vitaminas.",
    image:
      "https://images.unsplash.com/photo-1595123550441-d377e017de6a?w=600&q=80",
  },
  {
    name: "Andiroba",
    type: "Medicinal",
    desc: "Óleo das sementes é um poderoso anti-inflamatório.",
    image:
      "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5a?w=600&q=80",
  },
  {
    name: "Copaíba",
    type: "Medicinal",
    desc: "Produz um óleo cicatrizante extraído do tronco.",
    image:
      "https://images.unsplash.com/photo-1600109983489-325492d3080c?w=600&q=80",
  },
  {
    name: "Bromélia",
    type: "Ornamental",
    desc: "Epífita colorida que acumula água.",
    image:
      "https://images.unsplash.com/photo-1585655767513-176865242519?w=600&q=80",
  },
  {
    name: "Cipó-d'alho",
    type: "Medicinal",
    desc: "Folhas que cheiram a alho, usadas em chás.",
    image:
      "https://images.unsplash.com/photo-1629196914375-f7e48f477b6d?w=600&q=80",
  }, // Folhagem verde
  {
    name: "Pata-de-vaca",
    type: "Medicinal",
    desc: "Folha com formato de pata, usada para diabetes.",
    image:
      "https://images.unsplash.com/photo-1598460677840-3b404d8011c0?w=600&q=80",
  },
  {
    name: "Jarina",
    type: "Artesanato",
    desc: "Semente dura conhecida como marfim vegetal.",
    image:
      "https://images.unsplash.com/photo-1622345511516-24e580e07971?w=600&q=80",
  }, // Palmeira
  {
    name: "Tucumã",
    type: "Frutífera",
    desc: "Fruto alaranjado rico em ômega 3.",
    image:
      "https://images.unsplash.com/photo-1596724814881-229048348d47?w=600&q=80",
  },
];

// 2. ELEMENTOS
const container = document.getElementById("app-container");
const searchInput = document.getElementById("search-input");
const modalForm = document.getElementById("modal-form");
const modalDetails = document.getElementById("modal-details");

// Detalhes Modal Elements
const detailImg = document.getElementById("detail-img");
const detailName = document.getElementById("detail-name");
const detailType = document.getElementById("detail-type");
const detailDesc = document.getElementById("detail-desc");

let plantsList = [];

// 3. STORAGE & LOAD
const loadData = () => {
  // IMPORTANTE: Mudei para 'v4' para obrigar a limpar as imagens antigas quebradas
  const stored = localStorage.getItem("amazonDex_v5");

  if (stored) {
    plantsList = JSON.parse(stored);
  } else {
    plantsList = [...amazonPlants];
    saveData();
  }
  renderPlants(plantsList);
};

const saveData = () => {
  localStorage.setItem("amazonDex_v4", JSON.stringify(plantsList));
};

// 4. PESQUISA
searchInput.addEventListener("input", (e) => {
  const term = e.target.value.toLowerCase();

  const filtered = plantsList.filter(
    (plant) =>
      plant.name.toLowerCase().includes(term) ||
      plant.type.toLowerCase().includes(term)
  );

  renderPlants(filtered);
});

// 5. RENDERIZAÇÃO
const renderPlants = (list) => {
  container.innerHTML = "";
  const fragment = document.createDocumentFragment();

  list.forEach((plant) => {
    // Encontra o índice real para deletar corretamente
    const originalIndex = plantsList.indexOf(plant);

    const card = document.createElement("div");
    card.className = "plant-card";
    card.onclick = () => openDetails(plant);

    // Adicionei onerror no <img>: se a foto falhar, carrega uma folha genérica
    card.innerHTML = `
            <button class="btn-delete" onclick="event.stopPropagation(); removePlant(${originalIndex})">
                <i class="fas fa-trash"></i>
            </button>
            <img 
                src="${plant.image}" 
                alt="${plant.name}" 
                class="plant-img" 
                loading="lazy"
                onerror="this.src='https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=600'"
            >
            <div class="plant-info">
                <span class="plant-type">${plant.type}</span>
                <h3>${plant.name}</h3>
                <p class="plant-desc">${plant.desc}</p>
            </div>
        `;

    fragment.appendChild(card);
  });

  if (list.length === 0) {
    container.innerHTML =
      '<p style="color:white; text-align:center; grid-column: 1/-1; padding: 20px;">Nenhuma planta encontrada.</p>';
  } else {
    container.appendChild(fragment);
  }
};

// 6. AÇÕES
const removePlant = (index) => {
  if (confirm("Deseja apagar esta planta?")) {
    plantsList.splice(index, 1);
    saveData();
    searchInput.value = "";
    renderPlants(plantsList);
  }
};

const openDetails = (plant) => {
  detailImg.src = plant.image;
  // Também previne erro no modal de detalhes
  detailImg.onerror = () => {
    detailImg.src =
      "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=600";
  };

  detailName.innerText = plant.name;
  detailType.innerText = plant.type;
  detailDesc.innerText = plant.desc;
  modalDetails.classList.remove("hidden");
};

// 7. CADASTRO DE NOVA PLANTA
const form = document.getElementById("plant-form");
const convertImageToBase64 = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = (error) => reject(error);
    reader.readAsDataURL(file);
  });
};

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = document.getElementById("plant-name").value;
  const type = document.getElementById("plant-type").value;
  const desc = document.getElementById("plant-desc").value;
  const fileInput = document.getElementById("plant-photo");

  if (fileInput.files.length > 0) {
    try {
      const imageBase64 = await convertImageToBase64(fileInput.files[0]);
      const newPlant = { name, type, desc, image: imageBase64 };
      plantsList.unshift(newPlant); // Adiciona no começo
      saveData();

      searchInput.value = "";
      renderPlants(plantsList);

      form.reset();
      modalForm.classList.add("hidden");
    } catch (error) {
      alert("Erro na imagem.");
    }
  }
});

// Controles de Modal
document.getElementById("btn-open-form").onclick = () =>
  modalForm.classList.remove("hidden");
document.getElementById("btn-cancel-form").onclick = () =>
  modalForm.classList.add("hidden");
document.getElementById("btn-close-details").onclick = () =>
  modalDetails.classList.add("hidden");

// Fechar ao clicar fora
window.onclick = (e) => {
  if (e.target == modalForm) modalForm.classList.add("hidden");
  if (e.target == modalDetails) modalDetails.classList.add("hidden");
};

// Iniciar
loadData();
