// game.js
document.addEventListener('DOMContentLoaded', () => {
  // Asegurar IDs únicos
  let uid = 1;
  document.querySelectorAll('.item, .slot').forEach(el => {
    if (!el.id) {
      el.id = (el.classList.contains('slot') ? 'slot-' : 'item-') + uid++;
    }
  });

  // ---- ITEMS ARRASTRABLES ----
  document.querySelectorAll('.inventory-grid .item ').forEach(item => {
    item.setAttribute('draggable', true);

    item.addEventListener('dragstart', e => {
      e.dataTransfer.setData('text/plain', e.target.id);
      e.dataTransfer.effectAllowed = 'move';
      item.classList.add('dragging');
      const img = item.querySelector('img');
      if (img) {
        try {
          e.dataTransfer.setDragImage(img, img.width / 2, img.height / 2);
        } catch (err) {}
      }
    });

    item.addEventListener('dragend', () => {
      item.classList.remove('dragging');
    });
  });

  // ---- ZONAS DONDE SE PUEDE SOLTAR ----
  const droppables = document.querySelectorAll('.slot, .inventory-grid .item');

  droppables.forEach(target => {
    target.addEventListener('dragover', e => {
      e.preventDefault();
      e.dataTransfer.dropEffect = 'move';
      target.classList.add('drag-over');
    });

    target.addEventListener('dragleave', () => {
      target.classList.remove('drag-over');
    });

    target.addEventListener('drop', e => {
      e.preventDefault();
      target.classList.remove('drag-over');

      const draggedId = e.dataTransfer.getData('text/plain');
      if (!draggedId) return;

      const draggedEl = document.getElementById(draggedId);
      if (!draggedEl) return;

      // Si soltamos en un slot de equipo
      if (target.classList.contains('slot')) {
        const existingItem = target.querySelector('.item');
        const inventory = document.querySelector('.inventory-grid');

        // Si ya había un ítem en el slot, mandarlo al inventario
        if (existingItem && existingItem !== draggedEl) {
          inventory.appendChild(existingItem);
        }

        target.appendChild(draggedEl);
        return;
      }

      // Si soltamos en otra casilla del inventario (un .item vacío o contenedor)
      const parentGrid = target.closest('.inventory-grid');
      if (parentGrid) {
        parentGrid.appendChild(draggedEl);
      }
    });
  });

  // ---- Botón de salir ----
  document.addEventListener('click', e => {
    if (e.target.matches('.btn-exit')) {
      alert('Salir — esto debería cerrar el menú y volver al juego');
    }
  });
});
