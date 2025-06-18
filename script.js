window.addEventListener('load', () => {
    const canvas = document.getElementById('paintCanvas');
    const ctx = canvas.getContext('2d');

    const colorPicker = document.getElementById('colorPicker');
    const brushSizeInput = document.getElementById('brushSize');
    const brushSizeValue = document.getElementById('brushSizeValue');
    const brushBtn = document.getElementById('brushBtn');
    const eraserBtn = document.getElementById('eraserBtn');
    const clearBtn = document.getElementById('clearBtn');
    const toolBtns = document.querySelectorAll('.tool-btn');

    let isDrawing = false;
    let lastX = 0;
    let lastY = 0;

    // Set canvas size
    // Using fixed size for simplicity. For responsive, needs resize handler.
    canvas.width = 800;
    canvas.height = 600;

    // Fill canvas with white background initially
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, canvas.width, canvas.height);


    function getMousePos(e) {
        const rect = canvas.getBoundingClientRect();
        // Use the first touch if it's a touch event
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches ? e.touches[0].clientY : e.clientY;
        return {
            x: clientX - rect.left,
            y: clientY - rect.top
        };
    }

    function startDrawing(e) {
        e.preventDefault();
        isDrawing = true;
        const { x, y } = getMousePos(e);
        [lastX, lastY] = [x, y];
    }

    function draw(e) {
        if (!isDrawing) return;
        e.preventDefault();

        const { x, y } = getMousePos(e);
        
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        ctx.beginPath();
        ctx.moveTo(lastX, lastY);
        ctx.lineTo(x, y);
        ctx.stroke();

        [lastX, lastY] = [x, y];
    }

    function stopDrawing() {
        isDrawing = false;
    }

    function updateBrushSize() {
        const size = brushSizeInput.value;
        ctx.lineWidth = size;
        brushSizeValue.textContent = size;
    }
    
    function setActiveTool(clickedBtn) {
        toolBtns.forEach(btn => btn.classList.remove('active'));
        if (clickedBtn) {
            clickedBtn.classList.add('active');
        }
    }

    function activateBrush() {
        ctx.globalCompositeOperation = 'source-over';
        ctx.strokeStyle = colorPicker.value;
        setActiveTool(brushBtn);
    }
    
    function activateEraser() {
        // Eraser works by 'erasing' to transparency, revealing the background
        ctx.globalCompositeOperation = 'destination-out';
        setActiveTool(eraserBtn);
    }

    function clearCanvas() {
        if (confirm('Are you sure you want to clear the canvas?')) {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            // Redraw background
            ctx.fillStyle = 'white';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
    }

    // --- Event Listeners ---

    // Mouse events
    canvas.addEventListener('mousedown', startDrawing);
    canvas.addEventListener('mousemove', draw);
    canvas.addEventListener('mouseup', stopDrawing);
    canvas.addEventListener('mouseout', stopDrawing);

    // Touch events
    canvas.addEventListener('touchstart', startDrawing);
    canvas.addEventListener('touchmove', draw);
    canvas.addEventListener('touchend', stopDrawing);
    canvas.addEventListener('touchcancel', stopDrawing);


    // Toolbar controls
    colorPicker.addEventListener('input', () => {
        // When color is changed, automatically switch to brush tool
        activateBrush();
    });

    brushSizeInput.addEventListener('input', updateBrushSize);
    
    brushBtn.addEventListener('click', activateBrush);
    eraserBtn.addEventListener('click', activateEraser);
    clearBtn.addEventListener('click', clearCanvas);

    // --- Initial Setup ---
    updateBrushSize();
    activateBrush(); // Start with the brush active
});

