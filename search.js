document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('searchInput');
    const resultsContainer = document.getElementById('results');
    let temas = [];

    // IMAGEN DE RESERVA (Por si olvidas descargar alguna foto)
    const FALLBACK_IMAGE = "https://placehold.co/400x250/1e293b/06b6d4?text=Quimica";

    fetch('data/temas.json')
        .then(response => {
            if (!response.ok) throw new Error("Error al conectar con data/temas.json");
            return response.json();
        })
        .then(data => {
            temas = data;
            displayResults(temas);
        })
        .catch(error => {
            console.error('Error:', error);
            if(resultsContainer) resultsContainer.innerHTML = '<p style="color: #ef4444; text-align:center;">Error cargando la base de datos.</p>';
        });

    if(searchInput) {
        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            const filteredTemas = temas.filter(tema => 
                tema.titulo.toLowerCase().includes(searchTerm) ||
                tema.categoria.toLowerCase().includes(searchTerm) ||
                tema.formula.toLowerCase().includes(searchTerm)
            );
            displayResults(filteredTemas);
        });
    }

    function displayResults(items) {
        if(!resultsContainer) return;
        resultsContainer.innerHTML = '';
        
        if (items.length === 0) {
            resultsContainer.innerHTML = '<div style="grid-column: 1/-1; text-align: center; color: #94a3b8;">No encontramos fórmulas con ese término.</div>';
            return;
        }

        items.forEach(item => {
            const card = document.createElement('div');
            card.classList.add('card');
            
            // El evento 'onerror' detecta si la imagen local no existe y carga la de reserva
            card.innerHTML = `
                <span class="badge">${item.categoria}</span>
                
                <div style="overflow: hidden; border-radius: 12px; margin-top: 15px;">
                    <img src="${item.imagen}" 
                         alt="${item.titulo}" 
                         class="card-image"
                         onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';">
                </div>

                <h3 style="margin-top:15px;">${item.titulo}</h3>
                <div class="formula-text">${item.formula}</div>
                <p style="color: #cbd5e1; font-size: 0.9rem; line-height: 1.5;">${item.descripcion}</p>
            `;
            
            resultsContainer.appendChild(card);
        });
    }
});