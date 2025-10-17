// Variables globales
let emojis = [];
let model;
let isAnalyzing = false;

// Emojis populares de WhatsApp para la animación
const emojiTypes = [
    '😀', '😃', '😄', '😁', '😆', '😅', '🤣', '😂', '🙂', '🙃', '😉', '😊', '😇', '🥰', '😍', '🤩', '😘', '😗', '😚', '😙', '😋', '😛', '😜', '🤪', '😝', '🤑', '🤗', '🤭', '🤫', '🤔', '🤐', '🤨', '😐', '😑', '😶', '😏', '😒', '🙄', '😬', '🤥', '😔', '😪', '🤤', '😴', '😷', '🤒', '🤕', '🤢', '🤮', '🤧', '🥵', '🥶', '🥴', '😵', '🤯', '🤠', '🥳', '😎', '🤓', '🧐', '😕', '😟', '🙁', '☹️', '😮', '😯', '😲', '😳', '🥺', '😦', '😧', '😨', '😰', '😥', '😢', '😭', '😱', '😖', '😣', '😞', '😓', '😩', '😫', '🥱', '😤', '😡', '😠', '🤬', '😈', '👿', '💀', '☠️', '💩', '🤡', '👹', '👺', '👻', '👽', '👾', '🤖', '😺', '😸', '😹', '😻', '😼', '😽', '🙀', '😿', '😾'
];

const colors = [
    '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD', 
    '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E9', '#F8C471', '#82E0AA',
    '#F1948A', '#85C1E9', '#D7BDE2', '#A9DFBF', '#F9E79F', '#AED6F1'
];

// Clase para los emojis animados con efectos avanzados
class Emoji {
    constructor() {
        this.x = random(width);
        this.y = random(height);
        this.vx = random(-3, 3);
        this.vy = random(-3, 3);
        this.emoji = random(emojiTypes);
        this.size = random(25, 70);
        this.color = random(colors);
        this.rotation = 0;
        this.rotationSpeed = random(-0.08, 0.08);
        this.scale = 1;
        this.scaleSpeed = random(0.01, 0.03);
        this.scaleDirection = 1;
        this.alpha = random(150, 255);
        this.pulseSpeed = random(0.02, 0.05);
        this.bounce = 0;
        this.bounceSpeed = random(0.1, 0.3);
        this.glowIntensity = random(50, 150);
        this.trail = [];
        this.maxTrailLength = 8;
    }

    update() {
        // Movimiento principal
        this.x += this.vx;
        this.y += this.vy;
        this.rotation += this.rotationSpeed;
        
        // Efecto de pulso
        this.scale += this.scaleSpeed * this.scaleDirection;
        if (this.scale > 1.3 || this.scale < 0.7) {
            this.scaleDirection *= -1;
        }
        
        // Efecto de rebote
        this.bounce += this.bounceSpeed;
        
        // Actualizar trail
        this.trail.push({x: this.x, y: this.y, alpha: this.alpha});
        if (this.trail.length > this.maxTrailLength) {
            this.trail.shift();
        }
        
        // Rebotar en los bordes con efecto de rebote
        if (this.x < 0 || this.x > width) {
            this.vx *= -1;
            this.bounce = 0;
        }
        if (this.y < 0 || this.y > height) {
            this.vy *= -1;
            this.bounce = 0;
        }

        // Mantener dentro de los límites
        this.x = constrain(this.x, 0, width);
        this.y = constrain(this.y, 0, height);
        
        // Cambiar emoji ocasionalmente
        if (random() < 0.001) {
            this.emoji = random(emojiTypes);
        }
    }

    display() {
        push();
        
        // Dibujar trail
        for (let i = 0; i < this.trail.length; i++) {
            const point = this.trail[i];
            const trailAlpha = map(i, 0, this.trail.length, 0, this.alpha * 0.3);
            const trailSize = map(i, 0, this.trail.length, this.size * 0.3, this.size * 0.8);
            
            push();
            translate(point.x, point.y);
            fill(255, 255, 255, trailAlpha);
            textAlign(CENTER, CENTER);
            textSize(trailSize);
            text(this.emoji, 0, 0);
            pop();
        }
        
        translate(this.x, this.y);
        rotate(this.rotation);
        scale(this.scale);
        
        // Efecto de rebote vertical
        translate(0, sin(this.bounce) * 5);
        
        // Sombra con efecto de profundidad
        push();
        fill(0, 0, 0, 30);
        translate(3, 3);
        textAlign(CENTER, CENTER);
        textSize(this.size);
        text(this.emoji, 0, 0);
        pop();
        
        // Efecto de brillo
        push();
        fill(255, 255, 255, this.glowIntensity);
        textAlign(CENTER, CENTER);
        textSize(this.size * 1.1);
        text(this.emoji, 0, 0);
        pop();
        
        // Emoji principal
        push();
        fill(255, 255, 255, this.alpha);
        textAlign(CENTER, CENTER);
        textSize(this.size);
        text(this.emoji, 0, 0);
        pop();
        
        // Efecto de partículas alrededor
        if (random() < 0.1) {
            push();
            fill(255, 255, 255, 100);
            noStroke();
            for (let i = 0; i < 3; i++) {
                const angle = random(TWO_PI);
                const distance = random(20, 40);
                const px = cos(angle) * distance;
                const py = sin(angle) * distance;
                ellipse(px, py, random(2, 5));
            }
            pop();
        }
        
        pop();
    }
}

// Configuración de p5.js
function setup() {
    let canvas = createCanvas(800, 400);
    canvas.parent('emoji-animation');
    
    // Crear más emojis para un efecto más dinámico
    for (let i = 0; i < 25; i++) {
        emojis.push(new Emoji());
    }
    
    // Configurar fuente para mejor renderizado de emojis
    textFont('Arial, sans-serif');
}

function draw() {
    // Fondo con efecto de desvanecimiento sutil
    background(0, 0, 0, 5);
    
    // Efecto de partículas de fondo
    if (random() < 0.3) {
        push();
        fill(255, 255, 255, random(20, 60));
        noStroke();
        ellipse(random(width), random(height), random(1, 3));
        pop();
    }
    
    // Actualizar y mostrar emojis
    for (let emoji of emojis) {
        emoji.update();
        emoji.display();
    }
    
    // Efecto de ondas de energía ocasional
    if (random() < 0.005) {
        createEnergyWave();
    }
    
    // Efecto de interacción con el mouse
    if (mouseX > 0 && mouseX < width && mouseY > 0 && mouseY < height) {
        createMouseInteraction();
    }
}

// Función para crear ondas de energía
function createEnergyWave() {
    push();
    stroke(255, 255, 255, 100);
    strokeWeight(2);
    noFill();
    
    const centerX = random(width);
    const centerY = random(height);
    const maxRadius = 100;
    
    for (let r = 0; r < maxRadius; r += 10) {
        const alpha = map(r, 0, maxRadius, 255, 0);
        stroke(255, 255, 255, alpha);
        ellipse(centerX, centerY, r * 2);
    }
    pop();
}

// Función para crear interacción con el mouse
function createMouseInteraction() {
    push();
    noStroke();
    
    // Efecto de atracción hacia el mouse
    for (let emoji of emojis) {
        const distance = dist(mouseX, mouseY, emoji.x, emoji.y);
        if (distance < 100) {
            const force = map(distance, 0, 100, 0.1, 0);
            const angle = atan2(mouseY - emoji.y, mouseX - emoji.x);
            emoji.vx += cos(angle) * force;
            emoji.vy += sin(angle) * force;
        }
    }
    
    // Partículas que siguen al mouse
    if (random() < 0.5) {
        fill(255, 255, 255, random(50, 150));
        ellipse(mouseX + random(-5, 5), mouseY + random(-5, 5), random(2, 4));
    }
    
    pop();
}

// Función para manejar clics del mouse
function mousePressed() {
    // Crear explosión de emojis en la posición del clic
    for (let i = 0; i < 5; i++) {
        const newEmoji = new Emoji();
        newEmoji.x = mouseX;
        newEmoji.y = mouseY;
        newEmoji.vx = random(-5, 5);
        newEmoji.vy = random(-5, 5);
        newEmoji.size = random(20, 40);
        emojis.push(newEmoji);
    }
    
    // Limitar el número de emojis
    if (emojis.length > 50) {
        emojis.splice(0, 5);
    }
}

// Función para cargar el modelo de Teachable Machine
async function loadModel() {
    try {
        // Verificar que tmImage esté disponible
        if (typeof tmImage === 'undefined') {
            console.error('tmImage no está disponible');
            alert('Error: La librería de Teachable Machine no se cargó correctamente. Por favor, recarga la página.');
            return;
        }
        
        const modelURL = 'https://teachablemachine.withgoogle.com/models/tNJh59WUH/model.json';
        const metadataURL = 'https://teachablemachine.withgoogle.com/models/tNJh59WUH/metadata.json';
        
        model = await tmImage.load(modelURL, metadataURL);
        console.log('Modelo cargado exitosamente');
    } catch (error) {
        console.error('Error al cargar el modelo:', error);
        alert('Error al cargar el modelo de análisis. Por favor, recarga la página.');
    }
}

// Función para analizar imagen
async function analyzeImage(imageElement) {
    if (!model) {
        alert('El modelo aún se está cargando. Por favor, espera un momento.');
        return;
    }

    if (isAnalyzing) return;
    
    isAnalyzing = true;
    showAnalysisAnimation();

    try {
        const prediction = await model.predict(imageElement);
        console.log('Predicción:', prediction);
        
        // Obtener la clase con mayor probabilidad
        const maxPrediction = prediction.reduce((max, current) => 
            current.probability > max.probability ? current : max
        );
        
        console.log('Emoción detectada:', maxPrediction.className, 'Probabilidad:', maxPrediction.probability);
        
        // Simular tiempo de análisis
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Mostrar resultado
        showResult(maxPrediction);
    } catch (error) {
        console.error('Error en el análisis:', error);
        alert('Error al analizar la imagen. Por favor, intenta de nuevo.');
    } finally {
        isAnalyzing = false;
    }
}

// Mostrar animación de análisis
function showAnalysisAnimation() {
    const analysisContainer = document.getElementById('analysis-container');
    analysisContainer.style.display = 'block';
    
    const resultContainer = document.getElementById('result-container');
    resultContainer.style.display = 'none';
}

// Mostrar resultado
function showResult(prediction = null) {
    const analysisContainer = document.getElementById('analysis-container');
    analysisContainer.style.display = 'none';
    
    const resultContainer = document.getElementById('result-container');
    resultContainer.style.display = 'block';
    
    // Actualizar el mensaje si tenemos información de la predicción
    if (prediction) {
        const resultMessage = resultContainer.querySelector('h3');
        const confidence = Math.round(prediction.probability * 100);
        
        // Personalizar mensaje según la emoción detectada
        let emotionEmoji = '😊';
        let emotionText = 'FELIZ';
        
        if (prediction.className.toLowerCase().includes('triste') || 
            prediction.className.toLowerCase().includes('sad')) {
            emotionEmoji = '😢';
            emotionText = 'TRISTE';
        } else if (prediction.className.toLowerCase().includes('enojado') || 
                   prediction.className.toLowerCase().includes('angry')) {
            emotionEmoji = '😠';
            emotionText = 'ENOJADO';
        } else if (prediction.className.toLowerCase().includes('enfermo') || 
                   prediction.className.toLowerCase().includes('sick')) {
            emotionEmoji = '🤒';
            emotionText = 'ENFERMO';
        }
        
        resultMessage.innerHTML = `
            <div style="font-size: 3rem; margin-bottom: 1rem;">${emotionEmoji}</div>
            <div>Emoción detectada: <strong>${emotionText}</strong></div>
            <div style="font-size: 0.8em; opacity: 0.8; margin-top: 0.5rem;">Confianza: ${confidence}%</div>
            <div style="margin-top: 2rem; font-size: 1.5rem; color: #ffd700;">
                VIVE UN DÍA A LA VEZ, SÉ SIEMPRE FELIZ
            </div>
        `;
    }
    
    // Animación de zoom
    const resultMessage = resultContainer.querySelector('h3');
    resultMessage.style.animation = 'zoomIn 1s ease-out';
}

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
    // Mostrar indicador de carga del modelo
    console.log('Cargando modelo de Teachable Machine...');
    
    // Cargar modelo al inicio
    loadModel().then(() => {
        console.log('Modelo listo para usar');
    }).catch((error) => {
        console.error('Error al inicializar el modelo:', error);
    });
    
    // Botón de subir imagen
    const uploadBtn = document.getElementById('upload-btn');
    const fileInput = document.getElementById('file-input');
    
    uploadBtn.addEventListener('click', () => {
        fileInput.click();
    });
    
    fileInput.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                const img = new Image();
                img.onload = function() {
                    analyzeImage(img);
                };
                img.src = e.target.result;
            };
            reader.readAsDataURL(file);
        }
    });
    
    // Botón de cámara
    const cameraBtn = document.getElementById('camera-btn');
    const video = document.getElementById('camera-video');
    const canvas = document.getElementById('capture-canvas');
    
    cameraBtn.addEventListener('click', async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: true });
            video.srcObject = stream;
            video.style.display = 'block';
            video.play();
            
            // Mostrar botón de captura
            cameraBtn.textContent = '📸 Capturar';
            cameraBtn.onclick = capturePhoto;
        } catch (error) {
            console.error('Error al acceder a la cámara:', error);
            alert('No se pudo acceder a la cámara. Por favor, permite el acceso a la cámara.');
        }
    });
    
    function capturePhoto() {
        const ctx = canvas.getContext('2d');
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        ctx.drawImage(video, 0, 0);
        
        // Detener la cámara
        video.srcObject.getTracks().forEach(track => track.stop());
        video.style.display = 'none';
        
        // Crear imagen desde canvas
        const img = new Image();
        img.onload = function() {
            analyzeImage(img);
        };
        img.src = canvas.toDataURL();
        
        // Restaurar botón
        cameraBtn.textContent = '📸 Usar Cámara';
        cameraBtn.onclick = () => {
            cameraBtn.click();
        };
    }
});

// Función para manejar el scroll suave entre secciones
function smoothScrollToSection(sectionId) {
    document.getElementById(sectionId).scrollIntoView({
        behavior: 'smooth'
    });
}

// Agregar scroll suave al hacer clic en el título
document.addEventListener('DOMContentLoaded', function() {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        heroTitle.style.cursor = 'pointer';
        heroTitle.addEventListener('click', () => {
            smoothScrollToSection('analysis');
        });
    }
});
