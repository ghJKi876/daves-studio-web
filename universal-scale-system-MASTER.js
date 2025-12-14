￿<!DOCTYPE html>    
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Universal Scale System with Audio - by David Dahl</title>
    <style>
        body { 
            margin: 0; 
            padding: 0; 
            background: #0000ff; 
            font-family: Arial, sans-serif; 
            color: black; 
            overflow-x: auto; 
        }
        .container { 
            width: 1200px; 
            height: 800px; 
            position: relative; 
            margin: 0 auto; 
        }
        canvas { 
            background: #0000ff; 
            cursor: pointer; 
        }
        .scale-title { 
            position: absolute; 
            top: 20px; 
            left: 50%; 
            transform: translateX(-50%); 
            font-size: 24px; 
            font-weight: bold; 
            color: black; 
            text-align: center; 
        }
        .extensions { 
            position: absolute; 
            top: 280px; 
            left: 655px; 
        }
        .extensions h3 { 
            margin: 0 0 10px 0; 
            font-size: 20px; 
            font-weight: bold; 
        }
		.extension-buttons { 
		    display: flex; 
		    gap: 15px; 
		    flex-wrap: wrap;
		    width: 300px;
		    max-width: 300px;
		}
        }
		.extension-btn { 
		    font-size: 24px !important; 
		    font-weight: bold !important; 
		    color: black !important; 
		    cursor: pointer; 
		    padding: 5px 10px; 
		    border-radius: 3px; 
		    background: rgba(255,255,255,0.1); 
		    transition: all 0.2s ease;
		}
        .extension-btn.selected { 
            color: yellow; 
            background: rgba(255,255,0,0.2); 
        }
        .extension-btn:hover { 
            background: rgba(255,255,255,0.2); 
        }
        .audio-controls {
            position: absolute;
            top: 380px;
            left: 655px;
            background: rgba(0,0,0,0.7);
            padding: 15px;
            border-radius: 8px;
            color: white;
        }
        .audio-controls h3 {
            margin: 0 0 10px 0;
            font-size: 16px;
            color: #ff6b35;
        }
        .audio-btn {
            background: #4CAF50;
            color: white;
            border: none;
            padding: 8px 12px;
            margin: 5px;
            border-radius: 5px;
            cursor: pointer;
            font-weight: bold;
            transition: all 0.2s ease;
        }
        .audio-btn:hover {
            background: #45a049;
            transform: scale(1.05);
        }
        .audio-btn:disabled {
            background: #666;
            cursor: not-allowed;
            transform: none;
        }
        .audio-btn.stop {
            background: #f44336;
        }
        .audio-btn.stop:hover {
            background: #da190b;
        }
        .tempo-control {
            margin: 10px 0;
        }
        .tempo-control input {
            width: 80px;
            margin: 0 5px;
        }
        .legend { 
            position: absolute; 
            bottom: 20px; 
            right: 20px; 
            background: rgba(0,0,0,0.3); 
            padding: 15px; 
            border-radius: 5px; 
            color: white; 
        }
        .legend h3 { 
            margin: 0 0 10px 0; 
            font-size: 16px; 
            font-weight: bold; 
        }
        .color-item { 
            display: flex; 
            align-items: center; 
            margin: 3px 0; 
            font-size: 14px; 
        }
        .color-dot { 
            width: 12px; 
            height: 12px; 
            border-radius: 50%; 
            margin-right: 8px; 
        }
        .copyright { 
            position: absolute; 
            bottom: 10px; 
            left: 50%; 
            transform: translateX(-50%); 
            color: white; 
            font-size: 12px; 
            text-align: center; 
            font-family: Arial, sans-serif; 
        }
        .position-indicator {
            position: absolute;
            top: 250px;
            left: 655px;
            color: white;
            font-size: 14px;
        }
        .instructions-title {
            position: absolute;
            top: 15px;
            left: 20px;
            background: rgba(0,0,0,0.7);
            color: #ff6b35;
            padding: 8px 12px;
            border-radius: 5px;
            cursor: pointer;
            font-weight: bold;
            font-size: 14px;
            border: 1px solid #ff6b35;
            transition: all 0.2s ease;
            z-index: 1001;
        }
        .instructions-title:hover {
            background: rgba(255,107,53,0.2);
            transform: scale(1.05);
        }
        .playing-note {
            background: #ffff00 !important;
            box-shadow: 0 0 10px #ffff00;
        }
		.instructions-modal {
		    display: none;
		    position: fixed;
		    z-index: 1002;
		    left: 0;
		    top: 0;
		    width: 100%;
		    height: 100%;
		    background-color: rgba(0,0,0,0.7);
		}
		.instructions-content {
		    background-color: #1a1a2e;
		    margin: 5% auto;
		    padding: 20px;
		    border: 2px solid #ff6b35;
		    border-radius: 10px;
		    width: 80%;
		    max-width: 600px;
		    max-height: 80vh;
		    overflow-y: auto;
		    color: white;
		}
		.instructions-content h2 {
		    color: #ff6b35;
		    margin-bottom: 20px;
		}
		.instructions-content h3 {
		    color: #4CAF50;
		    margin-top: 15px;
		    margin-bottom: 10px;
		}
		.instructions-content ul {
		    margin-left: 20px;
		}
		.instructions-content li {
		    margin: 5px 0;
		}
		.close-instructions {
		    color: #ff6b35;
		    float: right;
		    font-size: 28px;
		    font-weight: bold;
		    cursor: pointer;
		}
		.close-instructions:hover {
		    color: #ff9055;
		}
    </style>
</head>
<body>
<div id="instructionsModal" class="instructions-modal">
    <div class="instructions-content">
        <span class="close-instructions" id="closeInstructions">&times;</span>
        <h2>Universal Scale System Instructions</h2>
        
        <h3>🎸 How to Use</h3>
        <ul>
            <li><strong>Select a Scale:</strong> Click on any scale in the circle (Major scales in outer circle, Minor scales in inner circle)</li>
            <li><strong>Choose a Type:</strong> Click on the Scale Type buttons to select Major, Minor, Pentatonic, Blues, Melodic Minor, or Harmonic Minor scales</li>
            <li><strong>Cycle Positions:</strong> Click the scale name again to cycle through all 5 positions on the fretboard</li>
        </ul>

        <h3>⌨️ Keyboard Shortcuts</h3>
        <ul>
            <li><strong>1-9, 0, -, =</strong> - Select major scales (C, G, D, A, E, B, F#, C#, G#, D#, A#, F)</li>
            <li><strong>Shift + 1-9, 0, -, =</strong> - Select minor scales (Am, Em, Bm, F#m, C#m, G#m, D#m, A#m, Fm, Cm, Gm, Dm)</li>
            <li><strong>M</strong> - Major scale</li>
            <li><strong>N</strong> - Minor scale</li>
            <li><strong>O</strong> - Major Pentatonic</li>
            <li><strong>L</strong> - Minor Pentatonic</li>
            <li><strong>T</strong> - Blues scale</li>
            <li><strong>K</strong> - Melodic Minor</li>
            <li><strong>H</strong> - Harmonic Minor</li>
            <li><strong>P</strong> - Cycle through positions</li>
            <li><strong>Space</strong> - Play/Stop scale</li>
            <li><strong>Esc</strong> - Clear selection</li>
        </ul>

        <h3>🎵 Audio Controls</h3>
        <ul>
            <li><strong>Play Scale:</strong> Plays the current scale ascending and descending</li>
            <li><strong>Metronome:</strong> Toggle metronome on/off</li>
            <li><strong>Tempo:</strong> Adjust speed (60-200 BPM)</li>
            <li><strong>Volume:</strong> Adjust overall volume</li>
            <li><strong>Sound:</strong> Choose between Clean and Electric guitar sounds</li>
            <li><strong>Treble/Bass:</strong> Adjust tone EQ (-12 to +12 dB)</li>
            <li><strong>Sustain:</strong> Control note duration (0-100%)</li>
        </ul>

        <h3>🎨 Color Legend</h3>
        <ul>
            <li>Each color represents a scale degree</li>
            <li>Red = Root note (1st)</li>
            <li>Colors help you visualize patterns across the fretboard</li>
            <li>Same colors = same notes in different octaves</li>
        </ul>
    </div>
</div>
html<div class="container">
    <div style="position: absolute; top: 20px; left: 50%; transform: translateX(-50%); text-align: center; color: white;">
        <div style="font-size: 16px; margin-bottom: 5px;">Universal Scale System with Audio - by David Dahl</div>
        <div class="scale-title" id="scaleTitle" style="font-size: 24px; font-weight: bold;"></div>
    </div>
    
    <div class="instructions-title" id="instructionsTitle">Instructions</div>
    
    <canvas id="scaleCanvas" width="1200" height="800"></canvas>
    
    <div class="position-indicator" id="positionIndicator"></div>
    
<div class="extensions">
    <h3>Scale Types</h3>
    <div class="extension-buttons" id="extensionButtons">
        <div class="extension-btn" data-ext="M">M</div>
        <div class="extension-btn" data-ext="m">m</div>
        <div class="extension-btn" data-ext="Pent">Pent</div>
        <div class="extension-btn" data-ext="mPent">mPent</div>
        <div class="extension-btn" data-ext="Blues">Blues</div>
        <div class="extension-btn" data-ext="MLmn">MLmn</div>
        <div class="extension-btn" data-ext="HMmn">HMmn</div>
    </div>
</div>
    
<div class="audio-controls">
    <h3>Audio Controls</h3>
    <button class="audio-btn" id="playScaleBtn" onclick="playScale()">Play Scale</button>
    <button class="audio-btn stop" id="stopBtn" onclick="stopAudio()">Stop</button>
    <br>
    <button class="audio-btn" id="playMetronomeBtn" onclick="toggleMetronome()">Metronome</button>
    <div class="tempo-control">
        <label for="tempoSlider">Tempo:</label>
        <input type="range" id="tempoSlider" min="60" max="200" value="120" onchange="updateTempo()">
        <span id="tempoDisplay">120</span> BPM
    </div>
    <div class="tempo-control">
        <label for="guitarVolumeSlider">Guitar:</label>
        <input type="range" id="guitarVolumeSlider" min="0" max="1" step="0.1" value="0.7" onchange="updateGuitarVolume()">
        <span id="guitarVolumeDisplay">70</span>%
    </div>
    <div class="tempo-control">
        <label for="metronomeVolumeSlider">Metronome:</label>
        <input type="range" id="metronomeVolumeSlider" min="0" max="1" step="0.1" value="0.5" onchange="updateMetronomeVolume()">
        <span id="metronomeVolumeDisplay">50</span>%
    </div>
    <div class="tempo-control">
        <label for="soundSelect">Sound:</label>
        <select id="soundSelect" onchange="changeSound()">
            <option value="cleanGuitar">Clean Guitar</option>
            <option value="electricGuitar">Electric Guitar</option>
        </select>
    </div>
    <!-- Treble control -->
    <div style="margin-bottom: 10px;">
        <label style="display: inline-block; width: 70px; color: white;">Treble:</label>
        <input type="range" id="trebleSlider" min="-12" max="12" step="1" value="0" 
               oninput="updateTreble()" style="width: 120px;">
        <span id="trebleDisplay" style="margin-left: 10px; width: 30px; display: inline-block; color: white;">0</span> <span style="color: white;">dB</span>
    </div>

    <!-- Bass control -->
    <div style="margin-bottom: 10px;">
        <label style="display: inline-block; width: 70px; color: white;">Bass:</label>
        <input type="range" id="bassSlider" min="-12" max="12" step="1" value="0" 
               oninput="updateBass()" style="width: 120px;">
        <span id="bassDisplay" style="margin-left: 10px; width: 30px; display: inline-block; color: white;">0</span> <span style="color: white;">dB</span>
    </div>

    <!-- Sustain control -->
    <div style="margin-bottom: 10px;">
        <label style="display: inline-block; width: 70px; color: white;">Sustain:</label>
        <input type="range" id="sustainSlider" min="0" max="1" step="0.01" value="0.4" 
               oninput="updateSustain()" style="width: 120px;">
        <span id="sustainDisplay" style="margin-left: 10px; color: white;">40</span><span style="color: white;">%</span>
    </div>
        </div>
    </div>
    
<div class="legend">
    <h3>Note Colors:</h3>
    <div class="color-item"><div class="color-dot" style="background: red;"></div><span>Red = 1 = Root</span></div>
    <div class="color-item"><div class="color-dot" style="background: green;"></div><span>Green = 2</span></div>
    <div class="color-item"><div class="color-dot" style="background: yellow;"></div><span>Yellow = 3</span></div>
    <div class="color-item"><div class="color-dot" style="background: purple;"></div><span>Purple = 4</span></div>
    <div class="color-item"><div class="color-dot" style="background: blue;"></div><span>Blue = 5</span></div>
    <div class="color-item"><div class="color-dot" style="background: #3478a8;"></div><span>Dark Blue = ♭5/♭7</span></div>
    <div class="color-item"><div class="color-dot" style="background: silver;"></div><span>Silver = 6</span></div>
    <div class="color-item"><div class="color-dot" style="background: orange;"></div><span>Orange = 7</span></div>
    <div class="color-item"><div class="color-dot" style="background: #8B4513;"></div><span>Brown = 9</span></div>
    <div class="color-item"><div class="color-dot" style="background: #FF69B4;"></div><span>Pink = 11</span></div>
    <div class="color-item"><div class="color-dot" style="background: #FFD700;"></div><span>Gold = 13</span></div>
</div>
    <div class="copyright">© 2025 David Dahl - Universal Scale System with Audio. All rights reserved.</div>
</div>

<!-- Tone.js for audio -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/tone/14.8.49/Tone.min.js"></script>

    <script>
        // Scale data structure - ORGANIZED AND COMPLETE
		const SCALE_DATA = {
		    "CM": [
		        {
		            title: "C Major - Position 1 (3rd fret/Open Pos.)",
		            notes: [
		                {string: 1, fret: 0, color: "yellow"},
		                {string: 1, fret: 1, color: "purple"},
		                {string: 1, fret: 3, color: "blue"},
        
		                {string: 2, fret: 0, color: "orange"},
		                {string: 2, fret: 1, color: "red"},
		                {string: 2, fret: 3, color: "green"},
        
		                {string: 3, fret: 0, color: "blue"},
		                {string: 3, fret: 2, color: "silver"},
        
		                {string: 4, fret: 0, color: "green"},
		                {string: 4, fret: 2, color: "yellow"},
		                {string: 4, fret: 3, color: "purple"},
        
		                {string: 5, fret: 0, color: "silver"},
		                {string: 5, fret: 2, color: "orange"},
		                {string: 5, fret: 3, color: "red"},
        
		                {string: 6, fret: 0, color: "yellow"},
		                {string: 6, fret: 1, color: "purple"},
		                {string: 6, fret: 3, color: "blue"}
		            ]
		        },
			    {
		            title: "C Major - Position 2 (3rd fret/3rd Pos.)",
		            notes: [
		                {string: 1, fret: 3, color: "blue"},
		                {string: 1, fret: 5, color: "silver"},
		                {string: 1, fret: 7, color: "orange"},
        
		                {string: 2, fret: 3, color: "green"},
		                {string: 2, fret: 5, color: "yellow"},
		                {string: 2, fret: 6, color: "purple"},
        
		                {string: 3, fret: 4, color: "orange"},
		                {string: 3, fret: 5, color: "red"},
        
		                {string: 4, fret: 3, color: "purple"},
		                {string: 4, fret: 5, color: "blue"},
		                {string: 4, fret: 7, color: "silver"},
        
		                {string: 5, fret: 3, color: "red"},
		                {string: 5, fret: 5, color: "green"},
		                {string: 5, fret: 7, color: "yellow"},
        
		                {string: 6, fret: 3, color: "blue"},
		                {string: 6, fret: 5, color: "silver"},
		                {string: 6, fret: 7, color: "orange"}
		            ]
		        },
				{   
		            title: "C Major - Position 3 (8th fret/5th Pos.)",
		            notes: [
		                {string: 1, fret: 5, color: "silver"},
		                {string: 1, fret: 7, color: "orange"},
		                {string: 1, fret: 8, color: "red"},
        
		                {string: 2, fret: 5, color: "yellow"},
		                {string: 2, fret: 6, color: "purple"},
		                {string: 2, fret: 8, color: "blue"},
        
		                {string: 3, fret: 5, color: "red"},
		                {string: 3, fret: 7, color: "green"},
        
		                {string: 4, fret: 5, color: "blue"},
		                {string: 4, fret: 7, color: "silver"},
		                {string: 4, fret: 9, color: "orange"},
        
		                {string: 5, fret: 5, color: "green"},
		                {string: 5, fret: 7, color: "yellow"},
		                {string: 5, fret: 8, color: "purple"},
        
		                {string: 6, fret: 5, color: "silver"},
		                {string: 6, fret: 7, color: "orange"},
		                {string: 6, fret: 8, color: "red"}
		            ]
		        },
				{
		            title: "C Major - Position 4 (8th fret/7th Pos.)",
		            notes: [
		                {string: 1, fret: 7, color: "orange"},
		                {string: 1, fret: 8, color: "red"},
		                {string: 1, fret: 10, color: "green"},
        
		                {string: 2, fret: 8, color: "blue"},
		                {string: 2, fret: 10, color: "silver"},
        
		                {string: 3, fret: 7, color: "green"},
		                {string: 3, fret: 9, color: "yellow"},
		                {string: 3, fret: 10, color: "purple"},
        
		                {string: 4, fret: 7, color: "silver"},
		                {string: 4, fret: 9, color: "orange"},
		                {string: 4, fret: 10, color: "red"},
        
		                {string: 5, fret: 7, color: "yellow"},
		                {string: 5, fret: 8, color: "purple"},
		                {string: 5, fret: 10, color: "blue"},
        
		                {string: 6, fret: 7, color: "orange"},
		                {string: 6, fret: 8, color: "red"},
		                {string: 6, fret: 10, color: "green"}
		            ]
		        },
				{ 
		            title: "C Major - Position 5 (10th fret/9th pos.)",
		            notes: [
		                {string: 1, fret: 10, color: "green"},
		                {string: 1, fret: 12, color: "yellow"},
		                {string: 1, fret: 13, color: "purple"},
        
		                {string: 2, fret: 10, color: "silver"},
		                {string: 2, fret: 12, color: "orange"},
		                {string: 2, fret: 13, color: "red"},
        
		                {string: 3, fret: 9, color: "yellow"},
		                {string: 3, fret: 10, color: "purple"},
		                {string: 3, fret: 12, color: "blue"},
        
		                {string: 4, fret: 9, color: "orange"},
		                {string: 4, fret: 10, color: "red"},
		                {string: 4, fret: 12, color: "green"},
        
		                {string: 5, fret: 10, color: "blue"},
		                {string: 5, fret: 12, color: "silver"},
				
		                {string: 6, fret: 10, color: "green"},
		                {string: 6, fret: 12, color: "yellow"},
		                {string: 6, fret: 13, color: "purple"}
			        ]
			    }
			],
			"GM": [
			    {  
				    title: "G Major - scale 1 (10th fret/7th Pos.)",
			        notes: [
			            {string: 1, fret: 7, color: "yellow"},
			            {string: 1, fret: 8, color: "purple"},
			            {string: 1, fret: 10, color: "blue"},

			            {string: 2, fret: 7, color: "orange"},
			            {string: 2, fret: 8, color: "red"},
			            {string: 2, fret: 10, color: "green"},

			            {string: 3, fret: 7, color: "blue"},
			            {string: 3, fret: 9, color: "silver"},

			            {string: 4, fret: 7, color: "green"},
			            {string: 4, fret: 9, color: "yellow"},
			            {string: 4, fret: 10, color: "purple"},

			            {string: 5, fret: 7, color: "silver"},
			            {string: 5, fret: 9, color: "orange"},
			            {string: 5, fret: 10, color: "red"},

			            {string: 6, fret: 7, color: "yellow"},
			            {string: 6, fret: 8, color: "purple"},
			            {string: 6, fret: 10, color: "blue"}
			        ]
			    },
				{
			        title: "G Major - Scale 2 (10thfret/10th Pos.)",
			        notes: [
			            {string: 1, fret: 10, color: "blue"},
			            {string: 1, fret: 12, color: "silver"},
			            {string: 1, fret: 14, color: "orange"},

			            {string: 2, fret: 10, color: "green"},
			            {string: 2, fret: 12, color: "yellow"},
						{string: 2, fret: 13, color: "purple"},

			            {string: 3, fret: 11, color: "orange"},
			            {string: 3, fret: 12, color: "red"},

			            {string: 4, fret: 10, color: "purple"},
			            {string: 4, fret: 12, color: "blue"},
			            {string: 4, fret: 14, color: "silver"},

			            {string: 5, fret: 10, color: "red"},
			            {string: 5, fret: 12, color: "green"},
			            {string: 5, fret: 14, color: "yellow"},

			            {string: 6, fret: 10, color: "blue"},
			            {string: 6, fret: 12, color: "silver"},
			            {string: 6, fret: 14, color: "orange"}
			        ]
			    },
				{   
			        title: "G Major - Scale 3 (15th fret/12th Pos.)",
			        notes: [
			            {string: 1, fret: 12, color: "silver"},
			            {string: 1, fret: 14, color: "orange"},
			            {string: 1, fret: 15, color: "red"},

			            {string: 2, fret: 12, color: "yellow"},
			            {string: 2, fret: 13, color: "purple"},
			            {string: 2, fret: 15, color: "blue"},

			            {string: 3, fret: 12, color: "red"},
			            {string: 3, fret: 14, color: "green"},
	
			            {string: 4, fret: 12, color: "blue"},
			            {string: 4, fret: 14, color: "silver"},
						{string: 4, fret: 16, color: "orange"},

			            {string: 5, fret: 12, color: "green"},
			            {string: 5, fret: 14, color: "yellow"},
						{string: 5, fret: 15, color: "purple"},

			            {string: 6, fret: 12, color: "silver"},
			            {string: 6, fret: 14, color: "orange"},
			            {string: 6, fret: 15, color: "red"}
			        ]
			    },
				{   
			        title: "G Major - Scale 4 (3rd fret/2ond Pos.)",
			        notes: [
			            {string: 1, fret: 2, color: "orange"},
			            {string: 1, fret: 3, color: "red"},
			            {string: 1, fret: 5, color: "green"},

			            {string: 2, fret: 3, color: "blue"},
			            {string: 2, fret: 5, color: "silver"},

			            {string: 3, fret: 2, color: "green"},
			            {string: 3, fret: 4, color: "yellow"},
						{string: 3, fret: 5, color: "purple"},

			            {string: 4, fret: 2, color: "silver"},
			            {string: 4, fret: 4, color: "orange"},
			            {string: 4, fret: 5, color: "red"},

			            {string: 5, fret: 2, color: "yellow"},
			            {string: 5, fret: 3, color: "purple"},
			            {string: 5, fret: 5, color: "blue"},

			            {string: 6, fret: 2, color: "orange"},
			            {string: 6, fret: 3, color: "red"},
			            {string: 6, fret: 5, color: "green"}
			        ]
			    },
				{   
			        title: "G Major - Scale 5 (5th fret/4th Pos.)",
			        notes: [
			            {string: 1, fret: 5, color: "green"},
			            {string: 1, fret: 7, color: "yellow"},
			            {string: 1, fret: 8, color: "purple"},

			            {string: 2, fret: 5, color: "silver"},
			            {string: 2, fret: 7, color: "orange"},
			            {string: 2, fret: 8, color: "red"},

			            {string: 3, fret: 4, color: "yellow"},
			            {string: 3, fret: 5, color: "purple"},
						{string: 3, fret: 7, color: "blue"},

			            {string: 4, fret: 4, color: "orange"},
			            {string: 4, fret: 5, color: "red"},
			            {string: 4, fret: 7, color: "green"},

			            {string: 5, fret: 5, color: "blue"},
			            {string: 5, fret: 7, color: "silver"},

			            {string: 6, fret: 5, color: "green"},
			            {string: 6, fret: 7, color: "yellow"},
			            {string: 6, fret: 8, color: "purple"}
			        ]
			    }
			],
			"DM": [
			    {  
				    title: "D Major - scale 1 (5th fret/2ond Pos.)",
			        notes: [
			            {string: 1, fret: 2, color: "yellow"},
			            {string: 1, fret: 3, color: "purple"},
			            {string: 1, fret: 5, color: "blue"},

			            {string: 2, fret: 2, color: "orange"},
			            {string: 2, fret: 3, color: "red"},
			            {string: 2, fret: 5, color: "green"},

			            {string: 3, fret: 2, color: "blue"},
			            {string: 3, fret: 4, color: "silver"},

			            {string: 4, fret: 2, color: "green"},
			            {string: 4, fret: 4, color: "yellow"},
			            {string: 4, fret: 5, color: "purple"},

			            {string: 5, fret: 2, color: "silver"},
			            {string: 5, fret: 4, color: "orange"},
			            {string: 5, fret: 5, color: "red"},

			            {string: 6, fret: 2, color: "yellow"},
			            {string: 6, fret: 3, color: "purple"},
			            {string: 6, fret: 5, color: "blue"}
			        ]
			    },
				{
			        title: "D Major - Scale 2 (5thfret/5th Pos.)",
			        notes: [
			            {string: 1, fret: 5, color: "blue"},
			            {string: 1, fret: 7, color: "silver"},
			            {string: 1, fret: 9, color: "orange"},

			            {string: 2, fret: 5, color: "green"},
			            {string: 2, fret: 7, color: "yellow"},
						{string: 2, fret: 8, color: "purple"},

			            {string: 3, fret: 6, color: "orange"},
			            {string: 3, fret: 7, color: "red"},

			            {string: 4, fret: 5, color: "purple"},
			            {string: 4, fret: 7, color: "blue"},
			            {string: 4, fret: 9, color: "silver"},

			            {string: 5, fret: 5, color: "red"},
			            {string: 5, fret: 7, color: "green"},
			            {string: 5, fret: 9, color: "yellow"},

			            {string: 6, fret: 5, color: "blue"},
			            {string: 6, fret: 7, color: "silver"},
			            {string: 6, fret: 9, color: "orange"}
			        ]
			    },
				{   
			        title: "D Major - Scale 3 (10th fret/7th Pos.)",
			        notes: [
			            {string: 1, fret: 7, color: "silver"},
			            {string: 1, fret: 9, color: "orange"},
			            {string: 1, fret: 10, color: "red"},

			            {string: 2, fret: 7, color: "yellow"},
			            {string: 2, fret: 8, color: "purple"},
			            {string: 2, fret: 10, color: "blue"},

			            {string: 3, fret: 7, color: "red"},
			            {string: 3, fret: 9, color: "green"},
	
			            {string: 4, fret: 7, color: "blue"},
			            {string: 4, fret: 9, color: "silver"},
						{string: 4, fret: 11, color: "orange"},

			            {string: 5, fret: 7, color: "green"},
			            {string: 5, fret: 9, color: "yellow"},
						{string: 5, fret: 10, color: "purple"},

			            {string: 6, fret: 7, color: "silver"},
			            {string: 6, fret: 9, color: "orange"},
			            {string: 6, fret: 10, color: "red"}
			        ]
			    },
				{   
			        title: "D Major - Scale 4 (10th fret/9th Pos.)",
			        notes: [
			            {string: 1, fret: 9, color: "orange"},
			            {string: 1, fret: 10, color: "red"},
			            {string: 1, fret: 12, color: "green"},

			            {string: 2, fret: 10, color: "blue"},
			            {string: 2, fret: 12, color: "silver"},

			            {string: 3, fret: 9, color: "green"},
			            {string: 3, fret: 11, color: "yellow"},
						{string: 3, fret: 12, color: "purple"},

			            {string: 4, fret: 9, color: "silver"},
			            {string: 4, fret: 11, color: "orange"},
			            {string: 4, fret: 12, color: "red"},

			            {string: 5, fret: 9, color: "yellow"},
			            {string: 5, fret: 10, color: "purple"},
			            {string: 5, fret: 12, color: "blue"},

			            {string: 6, fret: 9, color: "orange"},
			            {string: 6, fret: 10, color: "red"},
			            {string: 6, fret: 12, color: "green"}
			        ]
			    },
				{   
			        title: "D Major - Scale 5 (12th fret/11th Pos.)",
			        notes: [
			            {string: 1, fret: 12, color: "green"},
			            {string: 1, fret: 14, color: "yellow"},
			            {string: 1, fret: 15, color: "purple"},

			            {string: 2, fret: 12, color: "silver"},
			            {string: 2, fret: 14, color: "orange"},
			            {string: 2, fret: 15, color: "red"},

			            {string: 3, fret: 11, color: "yellow"},
			            {string: 3, fret: 12, color: "purple"},
						{string: 3, fret: 14, color: "blue"},

			            {string: 4, fret: 11, color: "orange"},
			            {string: 4, fret: 12, color: "red"},
			            {string: 4, fret: 14, color: "green"},

			            {string: 5, fret: 12, color: "blue"},
			            {string: 5, fret: 14, color: "silver"},

			            {string: 6, fret: 12, color: "green"},
			            {string: 6, fret: 14, color: "yellow"},
			            {string: 6, fret: 15, color: "purple"}
		   		 ]
		       }
		   ],
		   "AM": [
		       {  
		   	    title: "A Major - scale 1 (12th fret/9th Pos.)",
		           notes: [
		               {string: 1, fret: 9, color: "yellow"},
		               {string: 1, fret: 10, color: "purple"},
		               {string: 1, fret: 12, color: "blue"},

		               {string: 2, fret: 9, color: "orange"},
		               {string: 2, fret: 10, color: "red"},
		               {string: 2, fret: 12, color: "green"},

		               {string: 3, fret: 9, color: "blue"},
		               {string: 3, fret: 11, color: "silver"},

		               {string: 4, fret: 9, color: "green"},
		               {string: 4, fret: 11, color: "yellow"},
		               {string: 4, fret: 12, color: "purple"},

		               {string: 5, fret: 9, color: "silver"},
		               {string: 5, fret: 11, color: "orange"},
		               {string: 5, fret: 12, color: "red"},

		               {string: 6, fret: 9, color: "yellow"},
		               {string: 6, fret: 10, color: "purple"},
		               {string: 6, fret: 12, color: "blue"}
		           ]
		       },
		   	{
		           title: "A Major - Scale 2 (12thfret/12th Pos.)",
		           notes: [
		               {string: 1, fret: 12, color: "blue"},
		               {string: 1, fret: 14, color: "silver"},
		               {string: 1, fret: 16, color: "orange"},

		               {string: 2, fret: 12, color: "green"},
		               {string: 2, fret: 14, color: "yellow"},
		   			   {string: 2, fret: 15, color: "purple"},

		               {string: 3, fret: 13, color: "orange"},
		               {string: 3, fret: 14, color: "red"},

		               {string: 4, fret: 12, color: "purple"},
		               {string: 4, fret: 14, color: "blue"},
		               {string: 4, fret: 16, color: "silver"},

		               {string: 5, fret: 12, color: "red"},
		               {string: 5, fret: 14, color: "green"},
		               {string: 5, fret: 16, color: "yellow"},

		               {string: 6, fret: 12, color: "blue"},
		               {string: 6, fret: 14, color: "silver"},
		               {string: 6, fret: 16, color: "orange"}
		           ]
		       },
		   	{   
		           title: "A Major - Scale 3 (5th fret/2ond Pos.)",
		           notes: [
		               {string: 1, fret: 2, color: "silver"},
		               {string: 1, fret: 4, color: "orange"},
		               {string: 1, fret: 5, color: "red"},

		               {string: 2, fret: 2, color: "yellow"},
		               {string: 2, fret: 3, color: "purple"},
		               {string: 2, fret: 5, color: "blue"},

		               {string: 3, fret: 2, color: "red"},
		               {string: 3, fret: 4, color: "green"},
	
		               {string: 4, fret: 2, color: "blue"},
		               {string: 4, fret: 4, color: "silver"},
		   			   {string: 4, fret: 6, color: "orange"},

		               {string: 5, fret: 2, color: "green"},
		               {string: 5, fret: 4, color: "yellow"},
		   			   {string: 5, fret: 5, color: "purple"},

		               {string: 6, fret: 2, color: "silver"},
		               {string: 6, fret: 4, color: "orange"},
		               {string: 6, fret: 5, color: "red"}
		           ]
		       },
		   	{   
		           title: "A Major - Scale 4 (5th fret/2ond Pos.)",
		           notes: [
		               {string: 1, fret: 4, color: "orange"},
		               {string: 1, fret: 5, color: "red"},
		               {string: 1, fret: 7, color: "green"},

		               {string: 2, fret: 5, color: "blue"},
		               {string: 2, fret: 7, color: "silver"},

		               {string: 3, fret: 4, color: "green"},
		               {string: 3, fret: 6, color: "yellow"},
		   			   {string: 3, fret: 7, color: "purple"},

		               {string: 4, fret: 4, color: "silver"},
		               {string: 4, fret: 6, color: "orange"},
		               {string: 4, fret: 7, color: "red"},

		               {string: 5, fret: 4, color: "yellow"},
		               {string: 5, fret: 5, color: "purple"},
		               {string: 5, fret: 7, color: "blue"},

		               {string: 6, fret: 4, color: "orange"},
		               {string: 6, fret: 5, color: "red"},
		               {string: 6, fret: 7, color: "green"}
		           ]
		       },
		   	{   
		           title: "A Major - Scale 5 (7th fret/6th Pos.)",
		           notes: [
		               {string: 1, fret: 7, color: "green"},
		               {string: 1, fret: 9, color: "yellow"},
		               {string: 1, fret: 10, color: "purple"},

		               {string: 2, fret: 7, color: "silver"},
		               {string: 2, fret: 9, color: "orange"},
		               {string: 2, fret: 10, color: "red"},

		               {string: 3, fret: 6, color: "yellow"},
		               {string: 3, fret: 7, color: "purple"},
		   			   {string: 3, fret: 9, color: "blue"},

		               {string: 4, fret: 6, color: "orange"},
		               {string: 4, fret: 7, color: "red"},
		               {string: 4, fret: 9, color: "green"},

		               {string: 5, fret: 7, color: "blue"},
		               {string: 5, fret: 9, color: "silver"},

		               {string: 6, fret: 7, color: "green"},
		               {string: 6, fret: 9, color: "yellow"},
		               {string: 6, fret: 10, color: "purple"}
		           ]
		       }
		   ],
		   "EM": [
		       {  
		   	    title: "E Major - scale 1 (7th fret/4th Pos.)",
		           notes: [
		               {string: 1, fret: 4, color: "yellow"},
		               {string: 1, fret: 5, color: "purple"},
		               {string: 1, fret: 7, color: "blue"},

		               {string: 2, fret: 4, color: "orange"},
		               {string: 2, fret: 5, color: "red"},
		               {string: 2, fret: 7, color: "green"},

		               {string: 3, fret: 4, color: "blue"},
		               {string: 3, fret: 6, color: "silver"},

		               {string: 4, fret: 4, color: "green"},
		               {string: 4, fret: 6, color: "yellow"},
		               {string: 4, fret: 7, color: "purple"},

		               {string: 5, fret: 4, color: "silver"},
		               {string: 5, fret: 6, color: "orange"},
		               {string: 5, fret: 7, color: "red"},

		               {string: 6, fret: 4, color: "yellow"},
		               {string: 6, fret: 5, color: "purple"},
		               {string: 6, fret: 7, color: "blue"}
		           ]
		       },
		   	{
		           title: "E Major - Scale 2 (7thfret/7th Pos.)",
		           notes: [
		               {string: 1, fret: 7, color: "blue"},
		               {string: 1, fret: 9, color: "silver"},
		               {string: 1, fret: 11, color: "orange"},

		               {string: 2, fret: 7, color: "green"},
		               {string: 2, fret: 9, color: "yellow"},
		   			   {string: 2, fret: 10, color: "purple"},

		               {string: 3, fret: 8, color: "orange"},
		               {string: 3, fret: 9, color: "red"},

		               {string: 4, fret: 7, color: "purple"},
		               {string: 4, fret: 9, color: "blue"},
		               {string: 4, fret: 11, color: "silver"},

		               {string: 5, fret: 7, color: "red"},
		               {string: 5, fret: 9, color: "green"},
		               {string: 5, fret: 11, color: "yellow"},

		               {string: 6, fret: 7, color: "blue"},
		               {string: 6, fret: 9, color: "silver"},
		               {string: 6, fret: 11, color: "orange"}
		           ]
		       },
		   	{   
		           title: "E Major - Scale 3 (9th fret/12th Pos.)",
		           notes: [
		               {string: 1, fret: 9, color: "silver"},
		               {string: 1, fret: 11, color: "orange"},
		               {string: 1, fret: 12, color: "red"},

		               {string: 2, fret: 9, color: "yellow"},
		               {string: 2, fret: 10, color: "purple"},
		               {string: 2, fret: 12, color: "blue"},

		               {string: 3, fret: 9, color: "red"},
		               {string: 3, fret: 11, color: "green"},
	
		               {string: 4, fret: 9, color: "blue"},
		               {string: 4, fret: 11, color: "silver"},
		   			   {string: 4, fret: 13, color: "orange"},

		               {string: 5, fret: 9, color: "green"},
		               {string: 5, fret: 11, color: "yellow"},
		   			   {string: 5, fret: 12, color: "purple"},

		               {string: 6, fret: 9, color: "silver"},
		               {string: 6, fret: 11, color: "orange"},
		               {string: 6, fret: 12, color: "red"}
		           ]
		       },
		   	{   
		           title: "E Major - Scale 4 (12th fret/11th Pos.)",
		   		notes: [
		               {string: 1, fret: 11, color: "orange"},
		               {string: 1, fret: 12, color: "red"},
		               {string: 1, fret: 14, color: "green"},

		               {string: 2, fret: 12, color: "blue"},
		               {string: 2, fret: 14, color: "silver"},

		               {string: 3, fret: 11, color: "green"},
		               {string: 3, fret: 13, color: "yellow"},
		   			   {string: 3, fret: 14, color: "purple"},

		               {string: 4, fret: 11, color: "silver"},
		               {string: 4, fret: 13, color: "orange"},
		               {string: 4, fret: 14, color: "red"},

		               {string: 5, fret: 11, color: "yellow"},
		               {string: 5, fret: 12, color: "purple"},
		               {string: 5, fret: 14, color: "blue"},

		               {string: 6, fret: 11, color: "orange"},
		               {string: 6, fret: 12, color: "red"},
		               {string: 6, fret: 14, color: "green"}
		           ]
		       },
		   	{   
		           title: "E Major - Scale 5 (2ond fret/1st Pos.)",
		           notes: [
		               {string: 1, fret: 2, color: "green"},
		               {string: 1, fret: 4, color: "yellow"},
		               {string: 1, fret: 5, color: "purple"},

		               {string: 2, fret: 2, color: "silver"},
		               {string: 2, fret: 4, color: "orange"},
		               {string: 2, fret: 5, color: "red"},

		               {string: 3, fret: 1, color: "yellow"},
		               {string: 3, fret: 2, color: "purple"},
		   			   {string: 3, fret: 4, color: "blue"},

		               {string: 4, fret: 1, color: "orange"},
		               {string: 4, fret: 2, color: "red"},
		               {string: 4, fret: 4, color: "green"},

		               {string: 5, fret: 2, color: "blue"},
		               {string: 5, fret: 4, color: "silver"},

		               {string: 6, fret: 2, color: "green"},
		               {string: 6, fret: 4, color: "yellow"},
		               {string: 6, fret: 5, color: "purple"}
		           ]
		       }
		   ],
		   "BM": [
		       {  
		   	    title: "B Major - scale 1 (14th fret/11th Pos.)",
		           notes: [
		               {string: 1, fret: 11, color: "yellow"},
		               {string: 1, fret: 12, color: "purple"},
		               {string: 1, fret: 14, color: "blue"},

		               {string: 2, fret: 11, color: "orange"},
		               {string: 2, fret: 12, color: "red"},
		               {string: 2, fret: 14, color: "green"},

		               {string: 3, fret: 11, color: "blue"},
		               {string: 3, fret: 13, color: "silver"},

		               {string: 4, fret: 11, color: "green"},
		               {string: 4, fret: 13, color: "yellow"},
		               {string: 4, fret: 14, color: "purple"},

		               {string: 5, fret: 11, color: "silver"},
		               {string: 5, fret: 13, color: "orange"},
		               {string: 5, fret: 14, color: "red"},

		               {string: 6, fret: 11, color: "yellow"},
		               {string: 6, fret: 12, color: "purple"},
		               {string: 6, fret: 14, color: "blue"}
		           ]
		       },
		   	{
		           title: "B Major - Scale 2 (2ondfret/2ond Pos.)",
		           notes: [
		               {string: 1, fret: 2, color: "blue"},
		               {string: 1, fret: 4, color: "silver"},
		               {string: 1, fret: 6, color: "orange"},

		               {string: 2, fret: 2, color: "green"},
		               {string: 2, fret: 4, color: "yellow"},
		   			   {string: 2, fret: 5, color: "purple"},

		               {string: 3, fret: 3, color: "orange"},
		               {string: 3, fret: 4, color: "red"},

		               {string: 4, fret: 2, color: "purple"},
		               {string: 4, fret: 4, color: "blue"},
		               {string: 4, fret: 6, color: "silver"},

		               {string: 5, fret: 2, color: "red"},
		               {string: 5, fret: 4, color: "green"},
		               {string: 5, fret: 6, color: "yellow"},

		               {string: 6, fret: 2, color: "blue"},
		               {string: 6, fret: 4, color: "silver"},
		               {string: 6, fret: 6, color: "orange"}
		           ]
		       },
		   	{   
		           title: "B Major - Scale 3 (7th fret/4th Pos.)",
		           notes: [
		               {string: 1, fret: 4, color: "silver"},
		               {string: 1, fret: 6, color: "orange"},
		               {string: 1, fret: 7, color: "red"},

		               {string: 2, fret: 4, color: "yellow"},
		               {string: 2, fret: 5, color: "purple"},
		               {string: 2, fret: 7, color: "blue"},

		               {string: 3, fret: 4, color: "red"},
		               {string: 3, fret: 6, color: "green"},
	
		               {string: 4, fret: 4, color: "blue"},
		               {string: 4, fret: 6, color: "silver"},
		   			   {string: 4, fret: 8, color: "orange"},

		               {string: 5, fret: 4, color: "green"},
		               {string: 5, fret: 6, color: "yellow"},
		   			   {string: 5, fret: 7, color: "purple"},

		               {string: 6, fret: 4, color: "silver"},
		               {string: 6, fret: 6, color: "orange"},
		               {string: 6, fret: 7, color: "red"}
		           ]
		       },
		   	{   
		           title: "B Major - Scale 4 (7th fret/6th Pos.)",
		           notes: [
		               {string: 1, fret: 6, color: "orange"},
		               {string: 1, fret: 7, color: "red"},
		               {string: 1, fret: 9, color: "green"},

		               {string: 2, fret: 7, color: "blue"},
		               {string: 2, fret: 9, color: "silver"},

		               {string: 3, fret: 6, color: "green"},
		               {string: 3, fret: 8, color: "yellow"},
		   			   {string: 3, fret: 9, color: "purple"},

		               {string: 4, fret: 6, color: "silver"},
		               {string: 4, fret: 8, color: "orange"},
		               {string: 4, fret: 9, color: "red"},

		               {string: 5, fret: 6, color: "yellow"},
		               {string: 5, fret: 7, color: "purple"},
		               {string: 5, fret: 9, color: "blue"},

		               {string: 6, fret: 6, color: "orange"},
		               {string: 6, fret: 7, color: "red"},
		               {string: 6, fret: 9, color: "green"}
		           ]
		       },
		   	{   
		           title: "B Major - Scale 5 (9th fret/th Pos.)",
		           notes: [
		               {string: 1, fret: 9, color: "green"},
		               {string: 1, fret: 11, color: "yellow"},
		               {string: 1, fret: 12, color: "purple"},

		               {string: 2, fret: 9, color: "silver"},
		               {string: 2, fret: 11, color: "orange"},
		               {string: 2, fret: 12, color: "red"},

		               {string: 3, fret: 8, color: "yellow"},
		               {string: 3, fret: 9, color: "purple"},
		   			   {string: 3, fret: 11, color: "blue"},

		               {string: 4, fret: 8, color: "orange"},
		               {string: 4, fret: 9, color: "red"},
		               {string: 4, fret: 11, color: "green"},

		               {string: 5, fret: 9, color: "blue"},
		               {string: 5, fret: 11, color: "silver"},

		               {string: 6, fret: 9, color: "green"},
		               {string: 6, fret: 11, color: "yellow"},
		               {string: 6, fret: 12, color: "purple"}
		           ]
		       }
		   ],
		   "F#M": [
		       {  
		   	    title: "F# Major - scale 1 (9th fret/6th Pos.)",
		           notes: [
		               {string: 1, fret: 6, color: "yellow"},
		               {string: 1, fret: 7, color: "purple"},
		               {string: 1, fret: 9, color: "blue"},

		               {string: 2, fret: 6, color: "orange"},
		               {string: 2, fret: 7, color: "red"},
		               {string: 2, fret: 9, color: "green"},

		               {string: 3, fret: 6, color: "blue"},
		               {string: 3, fret: 8, color: "silver"},

		               {string: 4, fret: 6, color: "green"},
		               {string: 4, fret: 8, color: "yellow"},
		               {string: 4, fret: 9, color: "purple"},

		               {string: 5, fret: 6, color: "silver"},
		               {string: 5, fret: 8, color: "orange"},
		               {string: 5, fret: 9, color: "red"},

		               {string: 6, fret: 6, color: "yellow"},
		               {string: 6, fret: 7, color: "purple"},
		               {string: 6, fret: 9, color: "blue"}
		           ]
		       },
		   	{
		           title: "F# Major - Scale 2 (9th fret/9th Pos.)",
				   notes: [
		               {string: 1, fret: 9, color: "blue"},
		               {string: 1, fret: 11, color: "silver"},
		               {string: 1, fret: 13, color: "orange"},

		               {string: 2, fret: 9, color: "green"},
		               {string: 2, fret: 11, color: "yellow"},
		   			   {string: 2, fret: 12, color: "purple"},

		               {string: 3, fret: 10, color: "orange"},
		               {string: 3, fret: 11, color: "red"},

		               {string: 4, fret: 9, color: "purple"},
		               {string: 4, fret: 11, color: "blue"},
		               {string: 4, fret: 13, color: "silver"},

		               {string: 5, fret: 9, color: "red"},
		               {string: 5, fret: 11, color: "green"},
		               {string: 5, fret: 13, color: "yellow"},

		               {string: 6, fret: 9, color: "blue"},
		               {string: 6, fret: 11, color: "silver"},
		               {string: 6, fret: 13, color: "orange"}
		           ]
		       },
		   	{   
		           title: "F# Major - Scale 3 (14th fret/11th Pos.)",
		           notes: [
		               {string: 1, fret: 11, color: "silver"},
		               {string: 1, fret: 13, color: "orange"},
		               {string: 1, fret: 14, color: "red"},

		               {string: 2, fret: 11, color: "yellow"},
		               {string: 2, fret: 12, color: "purple"},
		               {string: 2, fret: 14, color: "blue"},

		               {string: 3, fret: 11, color: "red"},
		               {string: 3, fret: 13, color: "green"},
	
		               {string: 4, fret: 11, color: "blue"},
		               {string: 4, fret: 13, color: "silver"},
		   			   {string: 4, fret: 15, color: "orange"},

		               {string: 5, fret: 11, color: "green"},
		               {string: 5, fret: 13, color: "yellow"},
		   			   {string: 5, fret: 14, color: "purple"},

		               {string: 6, fret: 11, color: "silver"},
		               {string: 6, fret: 13, color: "orange"},
		               {string: 6, fret: 14, color: "red"}
		           ]
		       },
		   	{   
		           title: "F# Major - Scale 4 (14th fret/14th Pos.)",
		           notes: [
		               {string: 1, fret: 13, color: "orange"},
		               {string: 1, fret: 14, color: "red"},
		               {string: 1, fret: 16, color: "green"},

		               {string: 2, fret: 14, color: "blue"},
		               {string: 2, fret: 16, color: "silver"},

		               {string: 3, fret: 13, color: "green"},
		               {string: 3, fret: 15, color: "yellow"},
		   			   {string: 3, fret: 16, color: "purple"},

		               {string: 4, fret: 13, color: "silver"},
		               {string: 4, fret: 15, color: "orange"},
		               {string: 4, fret: 16, color: "red"},

		               {string: 5, fret: 13, color: "yellow"},
		               {string: 5, fret: 14, color: "purple"},
		               {string: 5, fret: 16, color: "blue"},

		               {string: 6, fret: 13, color: "orange"},
		               {string: 6, fret: 14, color: "red"},
		               {string: 6, fret: 16, color: "green"}
		           ]
		       },
		   	{   
		           title: "F# Major - Scale 5 (4th fret/3rd Pos.)",
		           notes: [
		               {string: 1, fret: 4, color: "green"},
		               {string: 1, fret: 6, color: "yellow"},
		               {string: 1, fret: 7, color: "purple"},

		               {string: 2, fret: 4, color: "silver"},
		               {string: 2, fret: 6, color: "orange"},
		               {string: 2, fret: 7, color: "red"},

		               {string: 3, fret: 3, color: "yellow"},
		               {string: 3, fret: 4, color: "purple"},
		   			   {string: 3, fret: 6, color: "blue"},

		               {string: 4, fret: 3, color: "orange"},
		               {string: 4, fret: 4, color: "red"},
		               {string: 4, fret: 6, color: "green"},

		               {string: 5, fret: 4, color: "blue"},
		               {string: 5, fret: 6, color: "silver"},

		               {string: 6, fret: 4, color: "green"},
		               {string: 6, fret: 6, color: "yellow"},
		               {string: 6, fret: 7, color: "purple"}
	               ]
	   		}
	   	],
	       "C#M": [
	           {  
	   		    title: "C# Major - scale 1 (4th fret/1st Pos.)",
	            notes: [
	                   {string: 1, fret: 1, color: "yellow"},
	                   {string: 1, fret: 2, color: "purple"},
	                   {string: 1, fret: 4, color: "blue"},

	                   {string: 2, fret: 1, color: "orange"},
	                   {string: 2, fret: 2, color: "red"},
	                   {string: 2, fret: 4, color: "green"},

	                   {string: 3, fret: 1, color: "blue"},
	                   {string: 3, fret: 3, color: "silver"},

	                   {string: 4, fret: 1, color: "green"},
	                   {string: 4, fret: 3, color: "yellow"},
	                   {string: 4, fret: 4, color: "purple"},

	                   {string: 5, fret: 1, color: "silver"},
	                   {string: 5, fret: 3, color: "orange"},
	                   {string: 5, fret: 4, color: "red"},

	                   {string: 6, fret: 1, color: "yellow"},
	                   {string: 6, fret: 2, color: "purple"},
	                   {string: 6, fret: 4, color: "blue"}
	               ]
	           },
	   		{
				title: "C# Major - Scale 2 (4th fret/4th Pos.)",
				notes: [
	                   {string: 1, fret: 4, color: "blue"},
	                   {string: 1, fret: 6, color: "silver"},
	                   {string: 1, fret: 8, color: "orange"},

	                   {string: 2, fret: 4, color: "green"},
	                   {string: 2, fret: 6, color: "yellow"},
	   				   {string: 2, fret: 7, color: "purple"},

	                   {string: 3, fret: 5, color: "orange"},
	                   {string: 3, fret: 6, color: "red"},

	                   {string: 4, fret: 4, color: "purple"},
	                   {string: 4, fret: 6, color: "blue"},
	                   {string: 4, fret: 8, color: "silver"},

	                   {string: 5, fret: 4, color: "red"},
	                   {string: 5, fret: 6, color: "green"},
	                   {string: 5, fret: 8, color: "yellow"},

	                   {string: 6, fret: 4, color: "blue"},
	                   {string: 6, fret: 6, color: "silver"},
	                   {string: 6, fret: 8, color: "orange"}
	               ]
	           },
	   		{   
	               title: "C# Major - Scale 3 (9th fret/6th Pos.)",
	               notes: [
	                   {string: 1, fret: 6, color: "silver"},
	                   {string: 1, fret: 8, color: "orange"},
	                   {string: 1, fret: 9, color: "red"},

	                   {string: 2, fret: 6, color: "yellow"},
	                   {string: 2, fret: 7, color: "purple"},
	                   {string: 2, fret: 9, color: "blue"},

	                   {string: 3, fret: 6, color: "red"},
	                   {string: 3, fret: 8, color: "green"},
		
	                   {string: 4, fret: 6, color: "blue"},
	                   {string: 4, fret: 8, color: "silver"},
	   				   {string: 4, fret: 10, color: "orange"},

	                   {string: 5, fret: 6, color: "green"},
	                   {string: 5, fret: 8, color: "yellow"},
	   				   {string: 5, fret: 9, color: "purple"},

	                   {string: 6, fret: 6, color: "silver"},
	                   {string: 6, fret: 8, color: "orange"},
	                   {string: 6, fret: 9, color: "red"}
	               ]
	           },
	   		{   
	               title: "C# Major - Scale 4 (9th fret/8th Pos.)",
	               notes: [
	                   {string: 1, fret: 8, color: "orange"},
	                   {string: 1, fret: 9, color: "red"},
	                   {string: 1, fret: 11, color: "green"},

	                   {string: 2, fret: 9, color: "blue"},
	                   {string: 2, fret: 11, color: "silver"},

	                   {string: 3, fret: 8, color: "green"},
	                   {string: 3, fret: 10, color: "yellow"},
	   				   {string: 3, fret: 11, color: "purple"},

	                   {string: 4, fret: 8, color: "silver"},
	                   {string: 4, fret: 10, color: "orange"},
	                   {string: 4, fret: 11, color: "red"},

	                   {string: 5, fret: 8, color: "yellow"},
	                   {string: 5, fret: 9, color: "purple"},
	                   {string: 5, fret: 11, color: "blue"},

	                   {string: 6, fret: 8, color: "orange"},
	                   {string: 6, fret: 9, color: "red"},
	                   {string: 6, fret: 11, color: "green"}
	               ]
	           },
	   		{   
	               title: "C# Major - Scale 5 (11th fret/11th Pos.)",
	               notes: [
	                   {string: 1, fret: 11, color: "green"},
	                   {string: 1, fret: 13, color: "yellow"},
	                   {string: 1, fret: 14, color: "purple"},

	                   {string: 2, fret: 11, color: "silver"},
	                   {string: 2, fret: 13, color: "orange"},
	                   {string: 2, fret: 14, color: "red"},

	                   {string: 3, fret: 10, color: "yellow"},
	                   {string: 3, fret: 11, color: "purple"},
	   				   {string: 3, fret: 13, color: "blue"},

	                   {string: 4, fret: 10, color: "orange"},
	                   {string: 4, fret: 11, color: "red"},
	                   {string: 4, fret: 13, color: "green"},

	                   {string: 5, fret: 11, color: "blue"},
	                   {string: 5, fret: 13, color: "silver"},

	                   {string: 6, fret: 11, color: "green"},
	                   {string: 6, fret: 13, color: "yellow"},
	                   {string: 6, fret: 14, color: "purple"}
				        ]
				    }
				],
				"G#M": [
				{  
				    title: "G# Major - scale 1 (11th fret/7th Pos.)",
				    notes: [
				        {string: 1, fret: 8, color: "yellow"},
				        {string: 1, fret: 9, color: "purple"},
				        {string: 1, fret: 11, color: "blue"},
		
				        {string: 2, fret: 8, color: "orange"},
				        {string: 2, fret: 9, color: "red"},
				        {string: 2, fret: 11, color: "green"},

				        {string: 3, fret: 8, color: "blue"},
				        {string: 3, fret: 9, color: "silver"},

				        {string: 4, fret: 8, color: "green"},
				        {string: 4, fret: 9, color: "yellow"},
				        {string: 4, fret: 11, color: "purple"},

				        {string: 5, fret: 8, color: "silver"},
				        {string: 5, fret: 10, color: "orange"},
				        {string: 5, fret: 11, color: "red"},

				        {string: 6, fret: 8, color: "yellow"},
				        {string: 6, fret: 9, color: "purple"},
				        {string: 6, fret: 11, color: "blue"}
				    ]
				},
				{
				    title: "G# Major - Scale 2 11th fret/11th Pos.)",
					notes: [
				        {string: 1, fret: 11, color: "blue"},
				        {string: 1, fret: 13, color: "silver"},
				        {string: 1, fret: 15, color: "orange"},

				        {string: 2, fret: 11, color: "green"},
				        {string: 2, fret: 13, color: "yellow"},
						{string: 2, fret: 14, color: "purple"},

				        {string: 3, fret: 12, color: "orange"},
				        {string: 3, fret: 13, color: "red"},

				        {string: 4, fret: 11, color: "purple"},
				        {string: 4, fret: 13, color: "blue"},
				        {string: 4, fret: 15, color: "silver"},

				        {string: 5, fret: 11, color: "red"},
				        {string: 5, fret: 13, color: "green"},
				        {string: 5, fret: 15, color: "yellow"},

				        {string: 6, fret: 11, color: "blue"},
				        {string: 6, fret: 13, color: "silver"},
				        {string: 6, fret: 15, color: "orange"}
				    ]
				},
				{   
				    title: "G# Major - Scale 3 (4th fret/1st Pos.)",
				    notes: [
					    {string: 1, fret: 1, color: "silver"},
				        {string: 1, fret: 3, color: "orange"},
				        {string: 1, fret: 4, color: "red"},

				        {string: 2, fret: 1, color: "yellow"},
				        {string: 2, fret: 3, color: "purple"},
				        {string: 2, fret: 4, color: "blue"},

				        {string: 3, fret: 1, color: "red"},
				        {string: 3, fret: 3, color: "green"},

				        {string: 4, fret: 1, color: "blue"},
				        {string: 4, fret: 3, color: "silver"},
						{string: 4, fret: 5, color: "orange"},

				        {string: 5, fret: 1, color: "green"},
				        {string: 5, fret: 3, color: "yellow"},
						{string: 5, fret: 4, color: "purple"},
		
				        {string: 6, fret: 1, color: "silver"},
				        {string: 6, fret: 3, color: "orange"},
				        {string: 6, fret: 4, color: "red"}
				    ]
				},
				{   
				    title: "G# Major - Scale 4 (4th fret/3rd Pos.)",
				    notes: [
				        {string: 1, fret: 3, color: "orange"},
				        {string: 1, fret: 4, color: "red"},
				        {string: 1, fret: 6, color: "green"},

				        {string: 2, fret: 4, color: "blue"},
				        {string: 2, fret: 6, color: "silver"},

				        {string: 3, fret: 3, color: "green"},
				        {string: 3, fret: 5, color: "yellow"},
						{string: 3, fret: 6, color: "purple"},
		
				        {string: 4, fret: 3, color: "silver"},
				        {string: 4, fret: 5, color: "orange"},
				        {string: 4, fret: 6, color: "red"},

				        {string: 5, fret: 3, color: "yellow"},
				        {string: 5, fret: 4, color: "purple"},
				        {string: 5, fret: 6, color: "blue"},

				        {string: 6, fret: 3, color: "orange"},
				        {string: 6, fret: 4, color: "red"},
				        {string: 6, fret: 6, color: "green"}
				    ]
				},
				{   
				    title: "G# Major - Scale 5 (6th fret/6th Pos.)",
				    notes: [
				        {string: 1, fret: 6, color: "green"},
				        {string: 1, fret: 8, color: "yellow"},
				        {string: 1, fret: 9, color: "purple"},

				        {string: 2, fret: 6, color: "silver"},
				        {string: 2, fret: 8, color: "orange"},
						{string: 2, fret: 9, color: "red"},

				        {string: 3, fret: 5, color: "yellow"},
				        {string: 3, fret: 6, color: "purple"},
				        {string: 3, fret: 8, color: "blue"},

				        {string: 4, fret: 5, color: "orange"},
				        {string: 4, fret: 6, color: "red"},
				        {string: 4, fret: 8, color: "green"},

				        {string: 5, fret: 6, color: "blue"},
				        {string: 5, fret: 8, color: "silver"},

				        {string: 6, fret: 6, color: "green"},
				        {string: 6, fret: 8, color: "yellow"},
				        {string: 6, fret: 9, color: "purple"}
			        ]
			    }
			],
			"D#M": [
			    {   
			        title: "D# Major - scale 1 (6TH FRET 3rd Position)",
			        notes: [
			            {string: 1, fret: 3, color: "yellow"},
			            {string: 1, fret: 4, color: "purple"},
			            {string: 1, fret: 6, color: "blue"},

			            {string: 2, fret: 3, color: "orange"},
			            {string: 2, fret: 4, color: "red"},
			            {string: 2, fret: 6, color: "green"},

			            {string: 3, fret: 3, color: "blue"},
			            {string: 3, fret: 5, color: "silver"},

			            {string: 4, fret: 3, color: "green"},
			            {string: 4, fret: 5, color: "yellow"},
			            {string: 4, fret: 6, color: "purple"},

			            {string: 5, fret: 3, color: "silver"},
			            {string: 5, fret: 5, color: "orange"},
			            {string: 5, fret: 6, color: "red"},

			            {string: 6, fret: 3, color: "yellow"},
			            {string: 6, fret: 4, color: "purple"},
			            {string: 6, fret: 6, color: "blue"}
			        ]
			    },
			    {   
				        title: "D# Major - scale 2 (6th FRET 6th Position)",
				        notes: [
			            {string: 1, fret: 6, color: "blue"},
			            {string: 1, fret: 8, color: "silver"},
			            {string: 1, fret: 10, color: "orange"},

			            {string: 2, fret: 6, color: "green"},
			            {string: 2, fret: 8, color: "yellow"},
						{string: 2, fret: 9, color: "purple"},

			            {string: 3, fret: 7, color: "orange"},
			            {string: 3, fret: 8, color: "red"},

			            {string: 4, fret: 6, color: "purple"},
			            {string: 4, fret: 8, color: "blue"},
			            {string: 4, fret: 10, color: "silver"},

			            {string: 5, fret: 6, color: "red"},
			            {string: 5, fret: 8, color: "green"},
						{string: 5, fret: 10, color: "yellow"},

			            {string: 6, fret: 6, color: "blue"},
			            {string: 6, fret: 8, color: "silver"},
			            {string: 6, fret: 10, color: "orange"}
			        ]
			    },
			    {   	
			        title: "D# Major - scale 3 (11TH FRET 8th Position)",
			        notes: [
			            {string: 1, fret: 8, color: "silver"},
			            {string: 1, fret: 10, color: "orange"},
			            {string: 1, fret: 11, color: "red"},

			            {string: 2, fret: 8, color: "yellow"},
			            {string: 2, fret: 9, color: "purple"},
						{string: 2, fret: 11, color: "blue"},

			            {string: 3, fret: 8, color: "red"},
			            {string: 3, fret: 10, color: "green"},
		
			            {string: 4, fret: 8, color: "blue"},
			            {string: 4, fret: 10, color: "silver"},
			            {string: 4, fret: 12, color: "orange"},

			            {string: 5, fret: 8, color: "green"},
			            {string: 5, fret: 10, color: "yellow"},
						{string: 5, fret: 11, color: "purple"},

			            {string: 6, fret: 8, color: "silver"},
			            {string: 6, fret: 10, color: "orange"},
			            {string: 6, fret: 11, color: "red"}
			        ]
			    },
			    {   
			        title: "D# Major - scale 4 (9TH FRET 8th Position)",
			        notes: [
			            {string: 1, fret: 10, color: "orange"},
			            {string: 1, fret: 11, color: "red"},
			            {string: 1, fret: 13, color: "green"},

			            {string: 2, fret: 11, color: "blue"},
			            {string: 2, fret: 13, color: "silver"},

			            {string: 3, fret: 10, color: "green"},
			            {string: 3, fret: 12, color: "yellow"},
						{string: 3, fret: 13, color: "purple"},

			            {string: 4, fret: 10, color: "silver"},
			            {string: 4, fret: 12, color: "orange"},
			            {string: 4, fret: 13, color: "red"},

			            {string: 5, fret: 10, color: "yellow"},
			            {string: 5, fret: 11, color: "purple"},
						{string: 5, fret: 13, color: "blue"},

			            {string: 6, fret: 10, color: "orange"},
			            {string: 6, fret: 11, color: "red"},
			            {string: 6, fret: 13, color: "green"}
			        ]
			    },
			    {   
			        title: "D# Major - scale 5 (13TH FRET 12th Position)",
			        notes: [
			            {string: 1, fret: 13, color: "green"},
			            {string: 1, fret: 15, color: "yellow"},
			            {string: 1, fret: 16, color: "purple"},

			            {string: 2, fret: 13, color: "silver"},
			            {string: 2, fret: 15, color: "orange"},
			            {string: 2, fret: 16, color: "red"},

			            {string: 3, fret: 12, color: "yellow"},
			            {string: 3, fret: 13, color: "purple"},
						{string: 3, fret: 15, color: "blue"},

			            {string: 4, fret: 12, color: "orange"},
			            {string: 4, fret: 13, color: "red"},
			            {string: 4, fret: 15, color: "green"},

			            {string: 5, fret: 13, color: "blue"},
			            {string: 5, fret: 15, color: "silver"},

			            {string: 6, fret: 13, color: "green"},
			            {string: 6, fret: 15, color: "yellow"},
			            {string: 6, fret: 16, color: "purple"}
			        ]
			    }
			],
			"A#M": [
			    {  
				    title: "A# Major - scale 1 (13th fret/10th Pos.)",
			        notes: [
			            {string: 1, fret: 10, color: "yellow"},
			            {string: 1, fret: 11, color: "purple"},
			            {string: 1, fret: 13, color: "blue"},

			            {string: 2, fret: 10, color: "orange"},
			            {string: 2, fret: 11, color: "red"},
			            {string: 2, fret: 13, color: "green"},

			            {string: 3, fret: 10, color: "blue"},
			            {string: 3, fret: 12, color: "silver"},

			            {string: 4, fret: 10, color: "green"},
			            {string: 4, fret: 12, color: "yellow"},
			            {string: 4, fret: 13, color: "purple"},

			            {string: 5, fret: 10, color: "silver"},
			            {string: 5, fret: 12, color: "orange"},
			            {string: 5, fret: 13, color: "red"},

			            {string: 6, fret: 10, color: "yellow"},
			            {string: 6, fret: 11, color: "purple"},
			            {string: 6, fret: 13, color: "blue"}
			        ]
			    },
				{
			        title: "A# Major - Scale 2 (1st fret/1st Pos.)",
			        notes: [
			            {string: 1, fret: 1, color: "blue"},
			            {string: 1, fret: 3, color: "silver"},
			            {string: 1, fret: 5, color: "orange"},

			            {string: 2, fret: 1, color: "green"},
			            {string: 2, fret: 3, color: "yellow"},
						{string: 2, fret: 4, color: "purple"},

			            {string: 3, fret: 2, color: "orange"},
			            {string: 3, fret: 3, color: "red"},

			            {string: 4, fret: 1, color: "purple"},
			            {string: 4, fret: 3, color: "blue"},
			            {string: 4, fret: 5, color: "silver"},

			            {string: 5, fret: 1, color: "red"},
			            {string: 5, fret: 3, color: "green"},
			            {string: 5, fret: 5, color: "yellow"},

			            {string: 6, fret: 1, color: "blue"},
			            {string: 6, fret: 3, color: "silver"},
			            {string: 6, fret: 5, color: "orange"}
			        ]
			    },
				{   
			        title: "A# Major - Scale 3 (6th fret/3rd Pos.)",
			        notes: [
			            {string: 1, fret: 3, color: "silver"},
			            {string: 1, fret: 5, color: "orange"},
			            {string: 1, fret: 6, color: "red"},

			            {string: 2, fret: 3, color: "yellow"},
			            {string: 2, fret: 4, color: "purple"},
			            {string: 2, fret: 6, color: "blue"},

			            {string: 3, fret: 3, color: "red"},
			            {string: 3, fret: 5, color: "green"},

			            {string: 4, fret: 3, color: "blue"},
			            {string: 4, fret: 5, color: "silver"},
						{string: 4, fret: 7, color: "orange"},

			            {string: 5, fret: 3, color: "green"},
			            {string: 5, fret: 5, color: "yellow"},
						{string: 5, fret: 6, color: "purple"},

			            {string: 6, fret: 3, color: "silver"},
			            {string: 6, fret: 5, color: "orange"},
			            {string: 6, fret: 6, color: "red"}
			        ]
			    },
				{   
			        title: "A# Major - Scale 4 (6th fret/5th Pos.)",
			        notes: [
			            {string: 1, fret: 5, color: "orange"},
			            {string: 1, fret: 6, color: "red"},
			            {string: 1, fret: 8, color: "green"},

			            {string: 2, fret: 6, color: "blue"},
			            {string: 2, fret: 8, color: "silver"},

			            {string: 3, fret: 5, color: "green"},
			            {string: 3, fret: 7, color: "yellow"},
						{string: 3, fret: 8, color: "purple"},

			            {string: 4, fret: 5, color: "silver"},
			            {string: 4, fret: 7, color: "orange"},
			            {string: 4, fret: 8, color: "red"},

			            {string: 5, fret: 5, color: "yellow"},
			            {string: 5, fret: 6, color: "purple"},
			            {string: 5, fret: 8, color: "blue"},

			            {string: 6, fret: 5, color: "orange"},
			            {string: 6, fret: 6, color: "red"},
			            {string: 6, fret: 8, color: "green"}
			        ]
			    },
				{   
			        title: "A# Major - Scale 5 (8th fret/7th Pos.)",
			        notes: [
			            {string: 1, fret: 8, color: "green"},
			            {string: 1, fret: 10,  color: "yellow"},
			            {string: 1, fret: 11, color: "purple"},

			            {string: 2, fret: 8,  color: "silver"},
			            {string: 2, fret: 10,  color: "orange"},
			            {string: 2, fret: 11, color: "red"},

			            {string: 3, fret: 7, color: "yellow"},
			            {string: 3, fret: 8, color: "purple"},
						{string: 3, fret: 10, color: "blue"},

			            {string: 4, fret: 7, color: "orange"},
			            {string: 4, fret: 8, color: "red"},
			            {string: 4, fret: 10, color: "green"},

			            {string: 5, fret: 8, color: "blue"},
			            {string: 5, fret: 10, color: "silver"},

			            {string: 6, fret: 8, color: "green"},
			            {string: 6, fret: 10, color: "yellow"},
			            {string: 6, fret: 11, color: "purple"}
			        ]
			    }
			],
			"FM": [
			    {  
				    title: "F Major - scale 1 (8th fret/5th Pos.)",
			        notes: [
			            {string: 1, fret: 5, color: "yellow"},
			            {string: 1, fret: 6, color: "purple"},
			            {string: 1, fret: 8, color: "blue"},

			            {string: 2, fret: 5, color: "orange"},
			            {string: 2, fret: 6, color: "red"},
			            {string: 2, fret: 8, color: "green"},

			            {string: 3, fret: 5, color: "blue"},
			            {string: 3, fret: 7, color: "silver"},

			            {string: 4, fret: 5, color: "green"},
			            {string: 4, fret: 7, color: "yellow"},
			            {string: 4, fret: 8, color: "purple"},

			            {string: 5, fret: 5, color: "silver"},
			            {string: 5, fret: 7, color: "orange"},
			            {string: 5, fret: 8, color: "red"},

			            {string: 6, fret: 5, color: "yellow"},
			            {string: 6, fret: 6, color: "purple"},
			            {string: 6, fret: 8, color: "blue"}
			        ]
			    },
				{
			        title: "F Major - Scale 2 (8th fret/8th Pos.)",
			        notes: [
			            {string: 1, fret: 8, color: "blue"},
			            {string: 1, fret: 10, color: "silver"},
			            {string: 1, fret: 12, color: "orange"},

			            {string: 2, fret: 8, color: "green"},
			            {string: 2, fret: 10, color: "yellow"},
						{string: 2, fret: 11, color: "purple"},

			            {string: 3, fret: 9, color: "orange"},
			            {string: 3, fret: 10, color: "red"},

			            {string: 4, fret: 8, color: "purple"},
			            {string: 4, fret: 10, color: "blue"},
			            {string: 4, fret: 12, color: "silver"},

			            {string: 5, fret: 8, color: "red"},
			            {string: 5, fret: 10, color: "green"},
			            {string: 5, fret: 12, color: "yellow"},

			            {string: 6, fret: 8, color: "blue"},
			            {string: 6, fret: 10, color: "silver"},
			            {string: 6, fret: 12, color: "orange"}
			        ]
			    },
				{   
			        title: "F Major - Scale 3 (13th fret/10th Pos.)",
			        notes: [
			            {string: 1, fret: 10, color: "silver"},
			            {string: 1, fret: 12, color: "orange"},
			            {string: 1, fret: 13, color: "red"},

			            {string: 2, fret: 10, color: "yellow"},
			            {string: 2, fret: 11, color: "purple"},
			            {string: 2, fret: 13, color: "blue"},

			            {string: 3, fret: 10, color: "red"},
			            {string: 3, fret: 12, color: "green"},

			            {string: 4, fret: 10, color: "blue"},
			            {string: 4, fret: 12, color: "silver"},
						{string: 4, fret: 14, color: "orange"},

			            {string: 5, fret: 10, color: "green"},
			            {string: 5, fret: 12, color: "yellow"},
						{string: 5, fret: 13, color: "purple"},

			            {string: 6, fret: 10, color: "silver"},
			            {string: 6, fret: 12, color: "orange"},
			            {string: 6, fret: 13, color: "red"}
			        ]
			    },
				{   
			        title: "F Major - Scale 4 (13th fret/12th Pos.)",
			        notes: [
			            {string: 1, fret: 12, color: "orange"},
			            {string: 1, fret: 13, color: "red"},
			            {string: 1, fret: 15, color: "green"},

			            {string: 2, fret: 13, color: "blue"},
			            {string: 2, fret: 15, color: "silver"},

			            {string: 3, fret: 12, color: "green"},
			            {string: 3, fret: 14, color: "yellow"},
						{string: 3, fret: 15, color: "purple"},

			            {string: 4, fret: 12, color: "silver"},
			            {string: 4, fret: 14, color: "orange"},
			            {string: 4, fret: 15, color: "red"},

			            {string: 5, fret: 12, color: "yellow"},
			            {string: 5, fret: 13, color: "purple"},
			            {string: 5, fret: 15, color: "blue"},

			            {string: 6, fret: 12, color: "orange"},
			            {string: 6, fret: 13, color: "red"},
			            {string: 6, fret: 15, color: "green"}
			        ]
			    },
				{   
			        title: "F Major - Scale 5 (3rd fret/20nd Pos.)",
			        notes: [
			            {string: 1, fret: 3, color: "green"},
			            {string: 1, fret: 5,  color: "yellow"},
			            {string: 1, fret: 6, color: "purple"},

			            {string: 2, fret: 3,  color: "silver"},
			            {string: 2, fret: 5,  color: "orange"},
			            {string: 2, fret: 6, color: "red"},

			            {string: 3, fret: 2, color: "yellow"},
			            {string: 3, fret: 3, color: "purple"},
						{string: 3, fret: 5, color: "blue"},

			            {string: 4, fret: 2, color: "orange"},
			            {string: 4, fret: 3, color: "red"},
			            {string: 4, fret: 5, color: "green"},

			            {string: 5, fret: 3, color: "blue"},
			            {string: 5, fret: 5, color: "silver"},

			            {string: 6, fret: 3, color: "green"},
			            {string: 6, fret: 5, color: "yellow"},
			            {string: 6, fret: 6, color: "purple"}
			        ]
			    }
			],
			"Am": [
			        {  
				    title: "1. A Minor - scale 1 (12th fret/8th Pos.)",
			        notes: [
			            {string: 1, fret: 8, color: "yellow"},
			            {string: 1, fret: 10, color: "purple"},
			            {string: 1, fret: 12, color: "blue"},

			            {string: 2, fret: 10, color: "red"},
			            {string: 2, fret: 12, color: "green"},

			            {string: 3, fret: 9, color: "blue"},
			            {string: 3, fret: 10, color: "silver"},
						{string: 3, fret: 12, color: "orange"},

			            {string: 4, fret: 9, color: "green"},
			            {string: 4, fret: 10, color: "yellow"},
			            {string: 4, fret: 12, color: "purple"},

			            {string: 5, fret: 8, color: "silver"},
			            {string: 5, fret: 10, color: "orange"},
			            {string: 5, fret: 12, color: "red"},

			            {string: 6, fret: 8, color: "yellow"},
			            {string: 6, fret: 10, color: "purple"},
			            {string: 6, fret: 12, color: "blue"}
			    ]
			},
			{
			        title: "2. A Minor - Scale 2 (12th fret/12th Pos.)",
				    notes: [
			            {string: 1, fret: 12, color: "blue"},
			            {string: 1, fret: 13, color: "silver"},
			            {string: 1, fret: 15, color: "orange"},

			            {string: 2, fret: 12, color: "green"},
			            {string: 2, fret: 13, color: "yellow"},
						{string: 2, fret: 15, color: "purple"},

			            {string: 3, fret: 12, color: "orange"},
			            {string: 3, fret: 14, color: "red"},

			            {string: 4, fret: 12, color: "purple"},
			            {string: 4, fret: 14, color: "blue"},
			            {string: 4, fret: 15, color: "silver"},

			            {string: 5, fret: 12, color: "red"},
			            {string: 5, fret: 14, color: "green"},
			            {string: 5, fret: 15, color: "yellow"},

			            {string: 6, fret: 12, color: "blue"},
			            {string: 6, fret: 13, color: "silver"},
			            {string: 6, fret: 15, color: "orange"}
			        ]
			    },
				{   
			        title: "3. A Minor - Scale 3 (5th fret/2ond Pos.)",
			        notes: [
			            {string: 1, fret: 3, color: "orange"},
			            {string: 1, fret: 5, color: "red"},

			            {string: 2, fret: 3, color: "purple"},
			            {string: 2, fret: 5, color: "blue"},
			            {string: 2, fret: 6, color: "silver"},

			            {string: 3, fret: 2, color: "red"},
			            {string: 3, fret: 4, color: "green"},
						{string: 3, fret: 5, color: "yellow"},

			            {string: 4, fret: 2, color: "blue"},
			            {string: 4, fret: 3, color: "silver"},
						{string: 4, fret: 5, color: "orange"},

			            {string: 5, fret: 2, color: "green"},
			            {string: 5, fret: 3, color: "yellow"},
						{string: 5, fret: 5, color: "purple"},

			            {string: 6, fret: 3, color: "orange"},
			            {string: 6, fret: 5, color: "red"}
			        ]
			    },
				{   
			        title: "4. A Minor - Scale 4 (5th fret/4th Pos.)",
			        notes: [
			            {string: 1, fret: 5, color: "red"},
			            {string: 1, fret: 7, color: "green"},
			            {string: 1, fret: 8, color: "yellow"},

			            {string: 2, fret: 5, color: "blue"},
			            {string: 2, fret: 6, color: "silver"},
						{string: 2, fret: 8, color: "orange"},

			            {string: 3, fret: 4, color: "green"},
			            {string: 3, fret: 5, color: "yellow"},
						{string: 3, fret: 7, color: "purple"},

			            {string: 4, fret: 5, color: "orange"},
			            {string: 4, fret: 7, color: "red"},

			            {string: 5, fret: 5, color: "yellow"},
			            {string: 5, fret: 7, color: "purple"},
			            {string: 5, fret: 8, color: "blue"},

			            {string: 6, fret: 5, color: "red"},
			            {string: 6, fret: 7, color: "green"},
			            {string: 6, fret: 8, color: "yellow"}
			            ]
			        },
					{   
				    title: "5. A Minor - Scale 5 (7th fret/7th Pos.)",
				    notes: [
				        {string: 1, fret: 7, color: "green"},
				        {string: 1, fret: 8, color: "yellow"},
				        {string: 1, fret: 10, color: "purple"},

				        {string: 2, fret: 8, color: "orange"},
				        {string: 2, fret: 10, color: "red"},

				        {string: 3, fret: 7, color: "purple"},
				        {string: 3, fret: 9, color: "blue"},
				        {string: 3, fret: 10, color: "silver"},

				        {string: 4, fret: 7, color: "red"},
				        {string: 4, fret: 9, color: "green"},
				        {string: 4, fret: 10, color: "yellow"},

				        {string: 5, fret: 7, color: "blue"},
				        {string: 5, fret: 8, color: "silver"},
				        {string: 5, fret: 10, color: "orange"},

				        {string: 6, fret: 7, color: "green"},
				        {string: 6, fret: 8, color: "yellow"},
				        {string: 6, fret: 10, color: "purple"}
			        ]
			     }
			  ],
			"Em": [
			    {  
				    title: "1. E Minor - scale 1 (7th fret/3rd Pos.)",
			        notes: [
			            {string: 1, fret: 3, color: "yellow"},
			            {string: 1, fret: 5, color: "purple"},
			            {string: 1, fret: 7, color: "blue"},
			
			            {string: 2, fret: 5, color: "red"},
			            {string: 2, fret: 7, color: "green"},

			            {string: 3, fret: 4, color: "blue"},
			            {string: 3, fret: 5, color: "silver"},
						{string: 3, fret: 7, color: "orange"},

			            {string: 4, fret: 4, color: "green"},
			            {string: 4, fret: 5, color: "yellow"},
			            {string: 4, fret: 7, color: "purple"},

			            {string: 5, fret: 3, color: "silver"},
			            {string: 5, fret: 5, color: "orange"},
			            {string: 5, fret: 7, color: "red"},

			            {string: 6, fret: 3, color: "yellow"},
			            {string: 6, fret: 5, color: "purple"},
			            {string: 6, fret: 7, color: "blue"}
			        ]
			    },
				{
			        title: "2. E Minor - Scale 2 (7th fret/7th Pos.)",
					notes: [
			            {string: 1, fret: 7, color: "blue"},
			            {string: 1, fret: 8, color: "silver"},
			            {string: 1, fret: 10, color: "orange"},

			            {string: 2, fret: 7, color: "green"},
			            {string: 2, fret: 9, color: "yellow"},
						{string: 2, fret: 10, color: "purple"},

			            {string: 3, fret: 7, color: "orange"},
			            {string: 3, fret: 9, color: "red"},

			            {string: 4, fret: 7, color: "purple"},
			            {string: 4, fret: 9, color: "blue"},
			            {string: 4, fret: 10, color: "silver"},

			            {string: 5, fret: 7, color: "red"},
			            {string: 5, fret: 9, color: "green"},
			            {string: 5, fret: 10, color: "yellow"},

			            {string: 6, fret: 7, color: "blue"},
			            {string: 6, fret: 8, color: "silver"},
			            {string: 6, fret: 10, color: "orange"}
			        ]
			    },
				{   
			        title: "3. E Minor - Scale 3 (12th fret/9th Pos.)",
			        notes: [
			            {string: 1, fret: 10, color: "orange"},
			            {string: 1, fret: 12, color: "red"},

			            {string: 2, fret: 10, color: "purple"},
			            {string: 2, fret: 12, color: "blue"},
			            {string: 2, fret: 13, color: "silver"},

			            {string: 3, fret: 9, color: "red"},
			            {string: 3, fret: 11, color: "green"},
						{string: 3, fret: 12, color: "yellow"},
	
			            {string: 4, fret: 9, color: "blue"},
			            {string: 4, fret: 10, color: "silver"},
						{string: 4, fret: 12, color: "orange"},

			            {string: 5, fret: 9, color: "green"},
			            {string: 5, fret: 10, color: "yellow"},
						{string: 5, fret: 12, color: "purple"},

			            {string: 6, fret: 10, color: "orange"},
			            {string: 6, fret: 12, color: "red"}
			        ]
			    },
				{   
			        title: "4. E Minor - Scale 4 (12th fret/11th Pos.)",
			        notes: [
			            {string: 1, fret: 12, color: "red"},
			            {string: 1, fret: 14, color: "green"},
			            {string: 1, fret: 15, color: "yellow"},

			            {string: 2, fret: 12, color: "blue"},
			            {string: 2, fret: 13, color: "silver"},
						{string: 2, fret: 15, color: "orange"},

			            {string: 3, fret: 11, color: "green"},
			            {string: 3, fret: 12, color: "yellow"},
						{string: 3, fret: 14, color: "purple"},
			
			            {string: 4, fret: 12, color: "orange"},
			            {string: 4, fret: 14, color: "red"},

			            {string: 5, fret: 12, color: "purple"},
			            {string: 5, fret: 14, color: "blue"},
			            {string: 5, fret: 15, color: "silver"},

			            {string: 6, fret: 12, color: "red"},
			            {string: 6, fret: 14, color: "green"},
			            {string: 6, fret: 15, color: "yellow"}
			        ]
			    },
				{   
			        title: "5. E Minor - Scale 5 (2ond fret/2ond Pos.)",
			        notes: [
					    {string: 1, fret: 2, color: "green"},
					    {string: 1, fret: 3, color: "yellow"},
					    {string: 1, fret: 5, color: "purple"},

					    {string: 2, fret: 3, color: "orange"},
					    {string: 2, fret: 5, color: "red"},

					    {string: 3, fret: 2, color: "purple"},
					    {string: 3, fret: 4, color: "blue"},
					    {string: 3, fret: 5, color: "silver"},

					    {string: 4, fret: 2, color: "red"},
					    {string: 4, fret: 4, color: "green"},
					    {string: 4, fret: 5, color: "yellow"},

					    {string: 5, fret: 2, color: "blue"},
					    {string: 5, fret: 3, color: "silver"},
					    {string: 5, fret: 5, color: "orange"},

					    {string: 6, fret: 2, color: "green"},
					    {string: 6, fret: 3, color: "yellow"},
					    {string: 6, fret: 5, color: "purple"}
			        ]
			     }
			  ],
			"Bm": [
			    {  
				    title: "1. B Minor - scale 1 (14th fret/10th Pos.)",
			        notes: [
			            {string: 1, fret: 10, color: "yellow"},
			            {string: 1, fret: 12, color: "purple"},
			            {string: 1, fret: 14, color: "blue"},

			            {string: 2, fret: 12, color: "red"},
			            {string: 2, fret: 14, color: "green"},

			            {string: 3, fret: 11, color: "blue"},
			            {string: 3, fret: 12, color: "silver"},
						{string: 3, fret: 14, color: "orange"},

			            {string: 4, fret: 11, color: "green"},
			            {string: 4, fret: 12, color: "yellow"},
			            {string: 4, fret: 14, color: "purple"},

			            {string: 5, fret: 10, color: "silver"},
			            {string: 5, fret: 12, color: "orange"},
			            {string: 5, fret: 14, color: "red"},

			            {string: 6, fret: 10, color: "yellow"},
			            {string: 6, fret: 12, color: "purple"},
			            {string: 6, fret: 14, color: "blue"}
			        ]
			    },
				{
			        title: "2. B Minor - Scale 2 (2ond fret/2ond Pos.)",
					notes: [
			            {string: 1, fret: 2, color: "blue"},
			            {string: 1, fret: 3, color: "silver"},
			            {string: 1, fret: 5, color: "orange"},

			            {string: 2, fret: 2, color: "green"},
			            {string: 2, fret: 3, color: "yellow"},
						{string: 2, fret: 5, color: "purple"},

			            {string: 3, fret: 2, color: "orange"},
			            {string: 3, fret: 4, color: "red"},

			            {string: 4, fret: 2, color: "purple"},
			            {string: 4, fret: 4, color: "blue"},
			            {string: 4, fret: 5, color: "silver"},

			            {string: 5, fret: 2, color: "red"},
			            {string: 5, fret: 4, color: "green"},
			            {string: 5, fret: 5, color: "yellow"},

			            {string: 6, fret: 2, color: "blue"},
			            {string: 6, fret: 3, color: "silver"},
			            {string: 6, fret: 5, color: "orange"}
			        ]
			    },
				{   
			        title: "3. B Minor - Scale 3 (7th fret/3rd Pos.)",
			        notes: [
			            {string: 1, fret: 5, color: "orange"},
			            {string: 1, fret: 7, color: "red"},

			            {string: 2, fret: 5, color: "purple"},
			            {string: 2, fret: 7, color: "blue"},
			            {string: 2, fret: 8, color: "silver"},

			            {string: 3, fret: 4, color: "red"},
			            {string: 3, fret: 6, color: "green"},
						{string: 3, fret: 7, color: "yellow"},

			            {string: 4, fret: 4, color: "blue"},
			            {string: 4, fret: 5, color: "silver"},
						{string: 4, fret: 7, color: "orange"},

			            {string: 5, fret: 4, color: "green"},
			            {string: 5, fret: 5, color: "yellow"},
						{string: 5, fret: 7, color: "purple"},

			            {string: 6, fret: 5, color: "orange"},
			            {string: 6, fret: 7, color: "red"}
			        ]
			    },
				{   
			        title: "4. B Minor - Scale 4 (7th fret/6th Pos.)",
			        notes: [
			            {string: 1, fret: 7, color: "red"},
			            {string: 1, fret: 9, color: "green"},
			            {string: 1, fret: 10, color: "yellow"},

			            {string: 2, fret: 7, color: "blue"},
			            {string: 2, fret: 8, color: "silver"},
						{string: 2, fret: 10, color: "orange"},

			            {string: 3, fret: 6, color: "green"},
			            {string: 3, fret: 7, color: "yellow"},
						{string: 3, fret: 9, color: "purple"},

			            {string: 4, fret: 7, color: "orange"},
			            {string: 4, fret: 9, color: "red"},

			            {string: 5, fret: 7, color: "purple"},
			            {string: 5, fret: 9, color: "blue"},
			            {string: 5, fret: 10, color: "silver"},

			            {string: 6, fret: 7, color: "red"},
			            {string: 6, fret: 9, color: "green"},
			            {string: 6, fret: 10, color: "yellow"}
			        ]
			    },
				{   
				    title: "5. B Minor - Scale 5 (9th fret/9th Pos.)",
				    notes: [
				        {string: 1, fret: 9, color: "green"},
				        {string: 1, fret: 10, color: "yellow"},
				        {string: 1, fret: 12, color: "purple"},

				        {string: 2, fret: 10, color: "orange"},
				        {string: 2, fret: 12, color: "red"},

				        {string: 3, fret: 9, color: "purple"},
				        {string: 3, fret: 11, color: "blue"},
				        {string: 3, fret: 12, color: "silver"},

				        {string: 4, fret: 9, color: "red"},
				        {string: 4, fret: 11, color: "green"},
				        {string: 4, fret: 12, color: "yellow"},

				        {string: 5, fret: 9, color: "blue"},
				        {string: 5, fret: 10, color: "silver"},
				        {string: 5, fret: 12, color: "orange"},

				        {string: 6, fret: 9, color: "green"},
				        {string: 6, fret: 10, color: "yellow"},
				        {string: 6, fret: 12, color: "purple"}
		               ]
		           }
		        ],
		          "F#m": [
		          {  
		  		    title: "1. F# Minor - scale 1 (9th fret/5th Pos.)",
		              notes: [
		                  {string: 1, fret: 5, color: "yellow"},
		                  {string: 1, fret: 7, color: "purple"},
		                  {string: 1, fret: 9, color: "blue"},

		                  {string: 2, fret: 7, color: "red"},
		                  {string: 2, fret: 9, color: "green"},

		                  {string: 3, fret: 6, color: "blue"},
		                  {string: 3, fret: 7, color: "silver"},
		  				  {string: 3, fret: 9, color: "orange"},

		                  {string: 4, fret: 6, color: "green"},
		                  {string: 4, fret: 7, color: "yellow"},
		                  {string: 4, fret: 9, color: "purple"},

		                  {string: 5, fret: 5, color: "silver"},
		                  {string: 5, fret: 7, color: "orange"},
		                  {string: 5, fret: 9, color: "red"},

		                  {string: 6, fret: 5, color: "yellow"},
		                  {string: 6, fret: 7, color: "purple"},
		                  {string: 6, fret: 9, color: "blue"}
		              ]
		          },
		  		{
		              title: "2. F# Minor - Scale 2 (9th fret/9th Pos.)",

		              notes: [
		                  {string: 1, fret: 9, color: "blue"},
		                  {string: 1, fret: 10, color: "silver"},
		                  {string: 1, fret: 12, color: "orange"},

		                  {string: 2, fret: 9, color: "green"},
		                  {string: 2, fret: 11, color: "yellow"},
		  				  {string: 2, fret: 12, color: "purple"},

		                  {string: 3, fret: 9, color: "orange"},
		                  {string: 3, fret: 11, color: "red"},

		                  {string: 4, fret: 9, color: "purple"},
		                  {string: 4, fret: 11, color: "blue"},
		                  {string: 4, fret: 12, color: "silver"},

		                  {string: 5, fret: 9, color: "red"},
		                  {string: 5, fret: 11, color: "green"},
		                  {string: 5, fret: 12, color: "yellow"},

		                  {string: 6, fret: 9, color: "blue"},
		                  {string: 6, fret: 10, color: "silver"},
		                  {string: 6, fret: 12, color: "orange"}
		              ]
		          },
		  		{   
		              title: "3. F# Minor - Scale 3 (14th fret/11th Pos.)",
		              notes: [
		                  {string: 1, fret: 12, color: "orange"},
		                  {string: 1, fret: 14, color: "red"},

		                  {string: 2, fret: 12, color: "purple"},
		                  {string: 2, fret: 14, color: "blue"},
		                  {string: 2, fret: 15, color: "silver"},

		                  {string: 3, fret: 11, color: "red"},
		                  {string: 3, fret: 13, color: "green"},
		  				  {string: 3, fret: 14, color: "yellow"},

		                  {string: 4, fret: 11, color: "blue"},
		                  {string: 4, fret: 12, color: "silver"},
		  				  {string: 4, fret: 14, color: "orange"},

		                  {string: 5, fret: 11, color: "green"},
		                  {string: 5, fret: 12, color: "yellow"},
		  				  {string: 5, fret: 14, color: "purple"},

		                  {string: 6, fret: 12, color: "orange"},
		                  {string: 6, fret: 14, color: "red"}
		              ]
		          },
		  		{   
		              title: "4. F# Minor - Scale 4 (2ond fret/1st Pos.)",
		              notes: [
		                  {string: 1, fret: 2, color: "red"},
		                  {string: 1, fret: 4, color: "green"},
		                  {string: 1, fret: 5, color: "yellow"},

		                  {string: 2, fret: 2, color: "blue"},
		                  {string: 2, fret: 3, color: "silver"},
		  				  {string: 2, fret: 5, color: "orange"},

		                  {string: 3, fret: 1, color: "green"},
		                  {string: 3, fret: 2, color: "yellow"},
		  				  {string: 3, fret: 4, color: "purple"},

		                  {string: 4, fret: 2, color: "orange"},
		                  {string: 4, fret: 4, color: "red"},

		                  {string: 5, fret: 2, color: "purple"},
		                  {string: 5, fret: 4, color: "blue"},
		                  {string: 5, fret: 5, color: "silver"},

		                  {string: 6, fret: 2, color: "red"},
		                  {string: 6, fret: 4, color: "green"},
		                  {string: 6, fret: 5, color: "yellow"}
		              ]
		          },
		  		{   
		  		    title: "5. F# Minor - Scale 5 (4th fret/4th Pos.)",
		  		    notes: [
		  		        {string: 1, fret: 4, color: "green"},
		  		        {string: 1, fret: 5, color: "yellow"},
		  		        {string: 1, fret: 7, color: "purple"},

		  		        {string: 2, fret: 5, color: "orange"},
		  		        {string: 2, fret: 7, color: "red"},

		  		        {string: 3, fret: 4, color: "purple"},
		  		        {string: 3, fret: 6, color: "blue"},
		  		        {string: 3, fret: 7, color: "silver"},

		  		        {string: 4, fret: 4, color: "red"},
		  		        {string: 4, fret: 6, color: "green"},
		  		        {string: 4, fret: 7, color: "yellow"},

		  		        {string: 5, fret: 4, color: "blue"},
		  		        {string: 5, fret: 5, color: "silver"},
		  		        {string: 5, fret: 7, color: "orange"},

		  		        {string: 6, fret: 4, color: "green"},
		  		        {string: 6, fret: 5, color: "yellow"},
		  		        {string: 6, fret: 7, color: "purple"}
			        ]
			   }
			],
			        "C#m": [
			        {  
					    title: "1. C# Minor - scale 1 (16th fret/12th Pos.)",
			            notes: [
			                {string: 1, fret: 12, color: "yellow"},
			                {string: 1, fret: 14, color: "purple"},
			                {string: 1, fret: 16, color: "blue"},

			                {string: 2, fret: 14, color: "red"},
			                {string: 2, fret: 16, color: "green"},

			                {string: 3, fret: 13, color: "blue"},
			                {string: 3, fret: 14, color: "silver"},
							{string: 3, fret: 16, color: "orange"},

			                {string: 4, fret: 13, color: "green"},
			                {string: 4, fret: 14, color: "yellow"},
			                {string: 4, fret: 16, color: "purple"},

			                {string: 5, fret: 12, color: "silver"},
			                {string: 5, fret: 14, color: "orange"},
			                {string: 5, fret: 16, color: "red"},

			                {string: 6, fret: 12, color: "yellow"},
			                {string: 6, fret: 14, color: "purple"},
			                {string: 6, fret: 16, color: "blue"}
			            ]
			        },
					{
			            title: "2. C# Minor - Scale 2 (4th fret/th Pos.)",
						notes: [
			                {string: 1, fret: 4, color: "blue"},
			                {string: 1, fret: 5, color: "silver"},
			                {string: 1, fret: 7, color: "orange"},

			                {string: 2, fret: 4, color: "green"},
			                {string: 2, fret: 5, color: "yellow"},
							{string: 2, fret: 7, color: "purple"},

			                {string: 3, fret: 4, color: "orange"},
			                {string: 3, fret: 6, color: "red"},

			                {string: 4, fret: 4, color: "purple"},
			                {string: 4, fret: 6, color: "blue"},
			                {string: 4, fret: 7, color: "silver"},

			                {string: 5, fret: 4, color: "red"},
			                {string: 5, fret: 6, color: "green"},
			                {string: 5, fret: 7, color: "yellow"},

			                {string: 6, fret: 4, color: "blue"},
			                {string: 6, fret: 5, color: "silver"},
			                {string: 6, fret: 7, color: "orange"}
			            ]
			        },
					{   
			            title: "3. C# Minor - Scale 3 (9th fret/6th Pos.)",
			            notes: [
			                {string: 1, fret: 7, color: "orange"},
			                {string: 1, fret: 9, color: "red"},

			                {string: 2, fret: 7, color: "purple"},
			                {string: 2, fret: 9, color: "blue"},
			                {string: 2, fret: 10, color: "silver"},

			                {string: 3, fret: 6, color: "red"},
			                {string: 3, fret: 8, color: "green"},
							{string: 3, fret: 9, color: "yellow"},

			                {string: 4, fret: 6, color: "blue"},
			                {string: 4, fret: 7, color: "silver"},
							{string: 4, fret: 9, color: "orange"},

			                {string: 5, fret: 6, color: "green"},
			                {string: 5, fret: 7, color: "yellow"},
							{string: 5, fret: 9, color: "purple"},

			                {string: 6, fret: 7, color: "orange"},
			                {string: 6, fret: 9, color: "red"}
			            ]
			        },
					{   
			            title: "4. C# Minor - Scale 4 (9th fret/8th Pos.)",
			            notes: [
			                {string: 1, fret: 9, color: "red"},
			                {string: 1, fret: 11, color: "green"},
			                {string: 1, fret: 12, color: "yellow"},

			                {string: 2, fret: 9, color: "blue"},
			                {string: 2, fret: 10, color: "silver"},
							{string: 2, fret: 12, color: "orange"},

			                {string: 3, fret: 8, color: "green"},
			                {string: 3, fret: 9, color: "yellow"},
							{string: 3, fret: 11, color: "purple"},

			                {string: 4, fret: 9, color: "orange"},
			                {string: 4, fret: 11, color: "red"},

			                {string: 5, fret: 9, color: "purple"},
			                {string: 5, fret: 11, color: "blue"},
			                {string: 5, fret: 12, color: "silver"},

			                {string: 6, fret: 9, color: "red"},
			                {string: 6, fret: 11, color: "green"},
			                {string: 6, fret: 12, color: "yellow"}
			            ]
			        },
					{   
					    title: "5. C# Minor - Scale 5 (11th fret/11th Pos.)",
					    notes: [
					        {string: 1, fret: 11, color: "green"},
					        {string: 1, fret: 12, color: "yellow"},
					        {string: 1, fret: 14, color: "purple"},

					        {string: 2, fret: 12, color: "orange"},
					        {string: 2, fret: 14, color: "red"},

					        {string: 3, fret: 11, color: "purple"},
					        {string: 3, fret: 13, color: "blue"},
					        {string: 3, fret: 14, color: "silver"},

					        {string: 4, fret: 11, color: "red"},
					        {string: 4, fret: 13, color: "green"},
					        {string: 4, fret: 14, color: "yellow"},

					        {string: 5, fret: 11, color: "blue"},
					        {string: 5, fret: 12, color: "silver"},
					        {string: 5, fret: 14, color: "orange"},

					        {string: 6, fret: 11, color: "green"},
					        {string: 6, fret: 12, color: "yellow"},
					        {string: 6, fret: 14, color: "purple"}
			        ]
			   }
			],
			        "G#m": [
			        {  
					    title: "1. G# Minor - scale 1 (11th fret/7th Pos.)",
			            notes: [
			                {string: 1, fret: 7, color: "yellow"},
			                {string: 1, fret: 9, color: "purple"},
			                {string: 1, fret: 11, color: "blue"},

			                {string: 2, fret: 9, color: "red"},
			                {string: 2, fret: 11, color: "green"},

			                {string: 3, fret: 8, color: "blue"},
			                {string: 3, fret: 9, color: "silver"},
							{string: 3, fret: 11, color: "orange"},

			                {string: 4, fret: 8, color: "green"},
			                {string: 4, fret: 9, color: "yellow"},
			                {string: 4, fret: 11, color: "purple"},

			                {string: 5, fret: 7, color: "silver"},
			                {string: 5, fret: 9, color: "orange"},
			                {string: 5, fret: 11, color: "red"},

			                {string: 6, fret: 7, color: "yellow"},
			                {string: 6, fret: 9, color: "purple"},
			                {string: 6, fret: 11, color: "blue"}
			            ]
			        },
					{
			            title: "2. G# Minor - Scale 2 (11th fret/11th Pos.)",
						notes: [
			                {string: 1, fret: 11, color: "blue"},
			                {string: 1, fret: 12, color: "silver"},
			                {string: 1, fret: 14, color: "orange"},

			                {string: 2, fret: 11, color: "green"},
			                {string: 2, fret: 12, color: "yellow"},
							{string: 2, fret: 14, color: "purple"},

			                {string: 3, fret: 11, color: "orange"},
			                {string: 3, fret: 13, color: "red"},

			                {string: 4, fret: 11, color: "purple"},
			                {string: 4, fret: 13, color: "blue"},
			                {string: 4, fret: 14, color: "silver"},

			                {string: 5, fret: 11, color: "red"},
			                {string: 5, fret: 13, color: "green"},
			                {string: 5, fret: 14, color: "yellow"},

			                {string: 6, fret: 11, color: "blue"},
			                {string: 6, fret: 12, color: "silver"},
			                {string: 6, fret: 14, color: "orange"}
			            ]
			        },
					{   
			            title: "3. G# Minor - Scale 3 (4th fret/1st Pos.)",
			            notes: [
			                {string: 1, fret: 2, color: "orange"},
			                {string: 1, fret: 4, color: "red"},

			                {string: 2, fret: 2, color: "purple"},
			                {string: 2, fret: 4, color: "blue"},
			                {string: 2, fret: 5, color: "silver"},

			                {string: 3, fret: 1, color: "red"},
			                {string: 3, fret: 3, color: "green"},
							{string: 3, fret: 4, color: "yellow"},

			                {string: 4, fret: 1, color: "blue"},
			                {string: 4, fret: 2, color: "silver"},
							{string: 4, fret: 4, color: "orange"},

			                {string: 5, fret: 1, color: "green"},
			                {string: 5, fret: 2, color: "yellow"},
							{string: 5, fret: 4, color: "purple"},

			                {string: 6, fret: 2, color: "orange"},
			                {string: 6, fret: 4, color: "red"}
			            ]
			        },
					{   
			            title: "4. G# Minor - Scale 4 (4th fret/3rd Pos.)",
			            notes: [
			                {string: 1, fret: 4, color: "red"},
			                {string: 1, fret: 6, color: "green"},
			                {string: 1, fret: 7, color: "yellow"},

			                {string: 2, fret: 4, color: "blue"},
			                {string: 2, fret: 5, color: "silver"},
							{string: 2, fret: 7, color: "orange"},

			                {string: 3, fret: 3, color: "green"},
			                {string: 3, fret: 4, color: "yellow"},
							{string: 3, fret: 6, color: "purple"},

			                {string: 4, fret: 4, color: "orange"},
			                {string: 4, fret: 6, color: "red"},

			                {string: 5, fret: 4, color: "purple"},
			                {string: 5, fret: 6, color: "blue"},
			                {string: 5, fret: 7, color: "silver"},

			                {string: 6, fret: 4, color: "red"},
			                {string: 6, fret: 6, color: "green"},
			                {string: 6, fret: 7, color: "yellow"}
			            ]
			        },
					{   
					    title: "5. G# Minor - Scale 5 (6th fret/6th Pos.)",
					    notes: [
					        {string: 1, fret: 6, color: "green"},
					        {string: 1, fret: 7, color: "yellow"},
					        {string: 1, fret: 9, color: "purple"},

					        {string: 2, fret: 7, color: "orange"},
					        {string: 2, fret: 9, color: "red"},

					        {string: 3, fret: 6, color: "purple"},
					        {string: 3, fret: 8, color: "blue"},
					        {string: 3, fret: 9, color: "silver"},

					        {string: 4, fret: 6, color: "red"},
					        {string: 4, fret: 8, color: "green"},
					        {string: 4, fret: 9, color: "yellow"},

					        {string: 5, fret: 6, color: "blue"},
					        {string: 5, fret: 7, color: "silver"},
					        {string: 5, fret: 9, color: "orange"},

					        {string: 6, fret: 6, color: "green"},
					        {string: 6, fret: 7, color: "yellow"},
					        {string: 6, fret: 9, color: "purple"}
				        ]
				   }
				],
				        "D#m": [
				        {  
						    title: "1. D# Minor - scale 1 (6th fret/2ond Pos.)",
				            notes: [
				                {string: 1, fret: 2, color: "yellow"},
				                {string: 1, fret: 4, color: "purple"},
				                {string: 1, fret: 6, color: "blue"},

				                {string: 2, fret: 4, color: "red"},
				                {string: 2, fret: 6, color: "green"},

				                {string: 3, fret: 3, color: "blue"},
				                {string: 3, fret: 4, color: "silver"},
								{string: 3, fret: 6, color: "orange"},

				                {string: 4, fret: 3, color: "green"},
				                {string: 4, fret: 4, color: "yellow"},
				                {string: 4, fret: 6, color: "purple"},

				                {string: 5, fret: 2, color: "silver"},
				                {string: 5, fret: 4, color: "orange"},
				                {string: 5, fret: 6, color: "red"},

				                {string: 6, fret: 2, color: "yellow"},
				                {string: 6, fret: 4, color: "purple"},
				                {string: 6, fret: 6, color: "blue"}
				            ]
				        },
						{
				            title: "2. D# Minor - Scale 2 (6th fret/6th Pos.)",
							notes: [
				                {string: 1, fret: 6, color: "blue"},
				                {string: 1, fret: 7, color: "silver"},
				                {string: 1, fret: 9, color: "orange"},

				                {string: 2, fret: 6, color: "green"},
				                {string: 2, fret: 7, color: "yellow"},
								{string: 2, fret: 9, color: "purple"},

				                {string: 3, fret: 6, color: "orange"},
				                {string: 3, fret: 8, color: "red"},

				                {string: 4, fret: 6, color: "purple"},
				                {string: 4, fret: 8, color: "blue"},
				                {string: 4, fret: 9, color: "silver"},

				                {string: 5, fret: 6, color: "red"},
				                {string: 5, fret: 8, color: "green"},
				                {string: 5, fret: 9, color: "yellow"},

				                {string: 6, fret: 6, color: "blue"},
				                {string: 6, fret: 7, color: "silver"},
				                {string: 6, fret: 9, color: "orange"}
				            ]
				        },
						{   
				            title: "3. D# Minor - Scale 3 (11th fret/8th Pos.)",
				            notes: [
				                {string: 1, fret: 9, color: "orange"},
				                {string: 1, fret: 11, color: "red"},

				                {string: 2, fret: 9, color: "purple"},
				                {string: 2, fret: 11, color: "blue"},
				                {string: 2, fret: 12, color: "silver"},

				                {string: 3, fret: 8, color: "red"},
				                {string: 3, fret: 10, color: "green"},
								{string: 3, fret: 11, color: "yellow"},

				                {string: 4, fret: 8, color: "blue"},
				                {string: 4, fret: 9, color: "silver"},
								{string: 4, fret: 11, color: "orange"},

				                {string: 5, fret: 8, color: "green"},
				                {string: 5, fret: 9, color: "yellow"},
								{string: 5, fret: 11, color: "purple"},

				                {string: 6, fret: 9, color: "orange"},
				                {string: 6, fret: 11, color: "red"}
				            ]
				        },
						{   
				            title: "4. D# Minor - Scale 4 (11th fret/10th Pos.)",
				            notes: [
				                {string: 1, fret: 11, color: "red"},
				                {string: 1, fret: 13, color: "green"},
				                {string: 1, fret: 14, color: "yellow"},

				                {string: 2, fret: 11, color: "blue"},
				                {string: 2, fret: 12, color: "silver"},
								{string: 2, fret: 14, color: "orange"},

				                {string: 3, fret: 10, color: "green"},
				                {string: 3, fret: 11, color: "yellow"},
								{string: 3, fret: 13, color: "purple"},

				                {string: 4, fret: 11, color: "orange"},
				                {string: 4, fret: 13, color: "red"},

				                {string: 5, fret: 11, color: "purple"},
				                {string: 5, fret: 13, color: "blue"},
				                {string: 5, fret: 14, color: "silver"},

				                {string: 6, fret: 11, color: "red"},
				                {string: 6, fret: 13, color: "green"},
				                {string: 6, fret: 14, color: "yellow"}
				            ]
				        },
						{   
						    title: "5. D# Minor - Scale 5 (1st fret/1st Pos.)",
						    notes: [
						        {string: 1, fret: 1, color: "green"},
						        {string: 1, fret: 2, color: "yellow"},
						        {string: 1, fret: 4, color: "purple"},

						        {string: 2, fret: 2, color: "orange"},
						        {string: 2, fret: 4, color: "red"},

						        {string: 3, fret: 1, color: "purple"},
						        {string: 3, fret: 3, color: "blue"},
						        {string: 3, fret: 4, color: "silver"},

						        {string: 4, fret: 1, color: "red"},
						        {string: 4, fret: 3, color: "green"},
						        {string: 4, fret: 4, color: "yellow"},

						        {string: 5, fret: 1, color: "blue"},
						        {string: 5, fret: 2, color: "silver"},
						        {string: 5, fret: 4, color: "orange"},

						        {string: 6, fret: 1, color: "green"},
						        {string: 6, fret: 2, color: "yellow"},
						        {string: 6, fret: 4, color: "purple"}
					        ]
					   }
					],
					        "A#m": [
					        {  
						    title: "1. A# Minor - scale 1 (13th fret/9th Pos.)",
				            notes: [
				                {string: 1, fret: 9, color: "yellow"},
				                {string: 1, fret: 11, color: "purple"},
				                {string: 1, fret: 13, color: "blue"},

				                {string: 2, fret: 11, color: "red"},
				                {string: 2, fret: 13, color: "green"},

				                {string: 3, fret: 10, color: "blue"},
				                {string: 3, fret: 11, color: "silver"},
								{string: 3, fret: 13, color: "orange"},

				                {string: 4, fret: 10, color: "green"},
				                {string: 4, fret: 11, color: "yellow"},
				                {string: 4, fret: 13, color: "purple"},

				                {string: 5, fret: 9, color: "silver"},
				                {string: 5, fret: 11, color: "orange"},
				                {string: 5, fret: 13, color: "red"},

				                {string: 6, fret: 9, color: "yellow"},
				                {string: 6, fret: 11, color: "purple"},
				                {string: 6, fret: 13, color: "blue"}
				            ]
				        },
						{
				            title: "2. A# Minor - Scale 2 (1st fret/1st Pos.)",
							notes: [
				                {string: 1, fret: 1, color: "blue"},
				                {string: 1, fret: 2, color: "silver"},
				                {string: 1, fret: 4, color: "orange"},

				                {string: 2, fret: 1, color: "green"},
				                {string: 2, fret: 2, color: "yellow"},
								{string: 2, fret: 4, color: "purple"},

				                {string: 3, fret: 1, color: "orange"},
				                {string: 3, fret: 3, color: "red"},

				                {string: 4, fret: 1, color: "purple"},
				                {string: 4, fret: 3, color: "blue"},
				                {string: 4, fret: 4, color: "silver"},

				                {string: 5, fret: 1, color: "red"},
				                {string: 5, fret: 3, color: "green"},
				                {string: 5, fret: 4, color: "yellow"},

				                {string: 6, fret: 1, color: "blue"},
				                {string: 6, fret: 2, color: "silver"},
				                {string: 6, fret: 4, color: "orange"}
				            ]
				        },
						{   
				            title: "3. A# Minor - Scale 3 (6th fret/3rd Pos.)",
				            notes: [
				                {string: 1, fret: 4, color: "orange"},
				                {string: 1, fret: 6, color: "red"},

				                {string: 2, fret: 4, color: "purple"},
				                {string: 2, fret: 6, color: "blue"},
				                {string: 2, fret: 7, color: "silver"},

				                {string: 3, fret: 3, color: "red"},
				                {string: 3, fret: 5, color: "green"},
								{string: 3, fret: 6, color: "yellow"},

				                {string: 4, fret: 3, color: "blue"},
				                {string: 4, fret: 4, color: "silver"},
								{string: 4, fret: 6, color: "orange"},

				                {string: 5, fret: 3, color: "green"},
				                {string: 5, fret: 4, color: "yellow"},
								{string: 5, fret: 6, color: "purple"},

				                {string: 6, fret: 4, color: "orange"},
				                {string: 6, fret: 6, color: "red"}
				            ]
				        },
						{   
				            title: "4. A# Minor - Scale 4 (6th fret/5th Pos.)",
				            notes: [
				                {string: 1, fret: 6, color: "red"},
				                {string: 1, fret: 8, color: "green"},
				                {string: 1, fret: 9, color: "yellow"},

				                {string: 2, fret: 6, color: "blue"},
				                {string: 2, fret: 7, color: "silver"},
								{string: 2, fret: 9, color: "orange"},

				                {string: 3, fret: 5, color: "green"},
				                {string: 3, fret: 6, color: "yellow"},
								{string: 3, fret: 8, color: "purple"},

				                {string: 4, fret: 6, color: "orange"},
				                {string: 4, fret: 8, color: "red"},

				                {string: 5, fret: 6, color: "purple"},
				                {string: 5, fret: 8, color: "blue"},
				                {string: 5, fret: 9, color: "silver"},

				                {string: 6, fret: 6, color: "red"},
				                {string: 6, fret: 8, color: "green"},
				                {string: 6, fret: 9, color: "yellow"}
				            ]
				        },
						{   
						    title: "5. A# Minor - Scale 5 (8th fret/8th Pos.)",
						    notes: [
						        {string: 1, fret: 1, color: "green"},
						        {string: 1, fret: 2, color: "yellow"},
						        {string: 1, fret: 4, color: "purple"},

						        {string: 2, fret: 2, color: "orange"},
						        {string: 2, fret: 4, color: "red"},

						        {string: 3, fret: 1, color: "purple"},
						        {string: 3, fret: 3, color: "blue"},
						        {string: 3, fret: 4, color: "silver"},

						        {string: 4, fret: 1, color: "red"},
						        {string: 4, fret: 3, color: "green"},
						        {string: 4, fret: 4, color: "yellow"},

						        {string: 5, fret: 1, color: "blue"},
						        {string: 5, fret: 2, color: "silver"},
						        {string: 5, fret: 4, color: "orange"},

						        {string: 6, fret: 1, color: "green"},
						        {string: 6, fret: 2, color: "yellow"},
						        {string: 6, fret: 4, color: "purple"}
				        ]
				     }
				  ],
					  "Fm": [
					  {  
					    title: "1. F Minor - scale 1 (8th fret/4th Pos.)",
					      notes: [
					          {string: 1, fret: 4, color: "yellow"},
					          {string: 1, fret: 6, color: "purple"},
					          {string: 1, fret: 8, color: "blue"},

					          {string: 2, fret: 6, color: "red"},
					          {string: 2, fret: 8, color: "green"},

					          {string: 3, fret: 5, color: "blue"},
					          {string: 3, fret: 6, color: "silver"},
							  {string: 3, fret: 8, color: "orange"},

					          {string: 4, fret: 5, color: "green"},
					          {string: 4, fret: 6, color: "yellow"},
					          {string: 4, fret: 8, color: "purple"},

					          {string: 5, fret: 4, color: "silver"},
					          {string: 5, fret: 6, color: "orange"},
					          {string: 5, fret: 8, color: "red"},

					          {string: 6, fret: 4, color: "yellow"},
					          {string: 6, fret: 6, color: "purple"},
					          {string: 6, fret: 8, color: "blue"}
					      ]
					  },
					{
						title:  "2. F Minor - Scale 2  8th fret/8th Pos.)",
					    notes: [
					          {string: 1, fret: 8, color: "blue"},
					          {string: 1, fret: 9, color: "silver"},
					          {string: 1, fret: 11, color: "orange"},

					          {string: 2, fret: 8, color: "green"},
					          {string: 2, fret: 10, color: "yellow"},
							  {string: 2, fret: 11, color: "purple"},

					          {string: 3, fret: 8, color: "orange"},
					          {string: 3, fret: 10, color: "red"},

					          {string: 4, fret: 8, color: "purple"},
					          {string: 4, fret: 10, color: "blue"},
					          {string: 4, fret: 11, color: "silver"},

					          {string: 5, fret: 8, color: "red"},
					          {string: 5, fret: 10, color: "green"},
					          {string: 5, fret: 11, color: "yellow"},

					          {string: 6, fret: 8, color: "blue"},
					          {string: 6, fret: 9, color: "silver"},
					          {string: 6, fret: 11, color: "orange"}
					      ]
					  },
					{   
					      title: "3. F Minor - Scale 3 (13th fret/10th Pos.)",
					      notes: [
					          {string: 1, fret: 11, color: "orange"},
					          {string: 1, fret: 13, color: "red"},

					          {string: 2, fret: 11, color: "purple"},
					          {string: 2, fret: 13, color: "blue"},
					          {string: 2, fret: 14, color: "silver"},

					          {string: 3, fret: 10, color: "red"},
					          {string: 3, fret: 12, color: "green"},
							  {string: 3, fret: 13, color: "yellow"},

					          {string: 4, fret: 10, color: "blue"},
					          {string: 4, fret: 11, color: "silver"},
							  {string: 4, fret: 13, color: "orange"},

					          {string: 5, fret: 10, color: "green"},
					          {string: 5, fret: 11, color: "yellow"},
							  {string: 5, fret: 13, color: "purple"},

					          {string: 6, fret: 11, color: "orange"},
					          {string: 6, fret: 13, color: "red"}
					      ]
					  },
					{   
					      title: "4. F Minor - Scale 4 (13th fret/12 Pos.)",
					      notes: [
					          {string: 1, fret: 13, color: "red"},
					          {string: 1, fret: 15, color: "green"},
					          {string: 1, fret: 16, color: "yellow"},

					          {string: 2, fret: 13, color: "blue"},
					          {string: 2, fret: 14, color: "silver"},
							  {string: 2, fret: 16, color: "orange"},

					          {string: 3, fret: 12, color: "green"},
					          {string: 3, fret: 13, color: "yellow"},
							  {string: 3, fret: 15, color: "purple"},

					          {string: 4, fret: 13, color: "orange"},
					          {string: 4, fret: 15, color: "red"},

					          {string: 5, fret: 13, color: "purple"},
					          {string: 5, fret: 15, color: "blue"},
					          {string: 5, fret: 16, color: "silver"},

					          {string: 6, fret: 13, color: "red"},
					          {string: 6, fret: 15, color: "green"},
					          {string: 6, fret: 16, color: "yellow"}
						      ]
						  },
						{   
						    title: "5. F Minor - Scale 5 (3rd fret/3rd Pos.)",
						    notes: [
						        {string: 1, fret: 3, color: "green"},
						        {string: 1, fret: 4, color: "yellow"},
						        {string: 1, fret: 6, color: "purple"},

						        {string: 2, fret: 4, color: "orange"},
						        {string: 2, fret: 6, color: "red"},

						        {string: 3, fret: 3, color: "purple"},
						        {string: 3, fret: 5, color: "blue"},
						        {string: 3, fret: 6, color: "silver"},

						        {string: 4, fret: 3, color: "red"},
						        {string: 4, fret: 5, color: "green"},
						        {string: 4, fret: 6, color: "yellow"},

						        {string: 5, fret: 3, color: "blue"},
						        {string: 5, fret: 4, color: "silver"},
						        {string: 5, fret: 6, color: "orange"},

						        {string: 6, fret: 3, color: "green"},
						        {string: 6, fret: 4, color: "yellow"},
				                {string: 6, fret: 6, color: "purple"}
					        ]
					     }
					  ],
					  "Cm": [
					    {  
					      title: "1. C Minor - scale 1 (15th fret/11th Pos.)",
					      notes: [
					          {string: 1, fret: 11, color: "yellow"},
					          {string: 1, fret: 13, color: "purple"},
					          {string: 1, fret: 15, color: "blue"},

					          {string: 2, fret: 13, color: "red"},
					          {string: 2, fret: 15, color: "green"},

					          {string: 3, fret: 12, color: "blue"},
					          {string: 3, fret: 13, color: "silver"},
							  {string: 3, fret: 15, color: "orange"},

					          {string: 4, fret: 12, color: "green"},
					          {string: 4, fret: 13, color: "yellow"},
					          {string: 4, fret: 15, color: "purple"},

					          {string: 5, fret: 11, color: "silver"},
					          {string: 5, fret: 13, color: "orange"},
					          {string: 5, fret: 15, color: "red"},

					          {string: 6, fret: 11, color: "yellow"},
					          {string: 6, fret: 13, color: "purple"},
					          {string: 6, fret: 15, color: "blue"}
					      ]
					  },
					{
					      title: "2. C Minor - Scale 2  3rdth fret/3rd Pos.)",
					      notes: [
					          {string: 1, fret: 3, color: "blue"},
					          {string: 1, fret: 4, color: "silver"},
					          {string: 1, fret: 6, color: "orange"},

					          {string: 2, fret: 3, color: "green"},
					          {string: 2, fret: 5, color: "yellow"},
							  {string: 2, fret: 6, color: "purple"},

					          {string: 3, fret: 3, color: "orange"},
					          {string: 3, fret: 5, color: "red"},

					          {string: 4, fret: 3, color: "purple"},
					          {string: 4, fret: 5, color: "blue"},
					          {string: 4, fret: 6, color: "silver"},

					          {string: 5, fret: 3, color: "red"},
					          {string: 5, fret: 5, color: "green"},
					          {string: 5, fret: 6, color: "yellow"},

					          {string: 6, fret: 3, color: "blue"},
					          {string: 6, fret: 4, color: "silver"},
					          {string: 6, fret: 6, color: "orange"}
					      ]
					  },
					{   
					      title: "3. C Minor - Scale 3 (8th fret/5th Pos.)",
					      notes: [
					          {string: 1, fret: 6, color: "orange"},
					          {string: 1, fret: 8, color: "red"},

					          {string: 2, fret: 6, color: "purple"},
					          {string: 2, fret: 8, color: "blue"},
					          {string: 2, fret: 9, color: "silver"},

					          {string: 3, fret: 5, color: "red"},
					          {string: 3, fret: 7, color: "green"},
							  {string: 3, fret: 8, color: "yellow"},

					          {string: 4, fret: 5, color: "blue"},
					          {string: 4, fret: 6, color: "silver"},
							  {string: 4, fret: 8, color: "orange"},

					          {string: 5, fret: 5, color: "green"},
					          {string: 5, fret: 6, color: "yellow"},
							  {string: 5, fret: 8, color: "purple"},

					          {string: 6, fret: 6, color: "orange"},
					          {string: 6, fret: 8, color: "red"}
					      ]
					  },
					{   
					      title: "4. C Minor - Scale 4 (8th fret/7th Pos.)",
					      notes: [
					          {string: 1, fret: 8, color: "red"},
					          {string: 1, fret: 10, color: "green"},
					          {string: 1, fret: 11, color: "yellow"},

					          {string: 2, fret: 8, color: "blue"},
					          {string: 2, fret: 9, color: "silver"},
							  {string: 2, fret: 11, color: "orange"},

					          {string: 3, fret: 7, color: "green"},
					          {string: 3, fret: 8, color: "yellow"},
							  {string: 3, fret: 10, color: "purple"},

					          {string: 4, fret: 8, color: "orange"},
					          {string: 4, fret: 10, color: "red"},

					          {string: 5, fret: 8, color: "purple"},
					          {string: 5, fret: 10, color: "blue"},
					          {string: 5, fret: 11, color: "silver"},

					          {string: 6, fret: 8, color: "red"},
					          {string: 6, fret: 10, color: "green"},
					          {string: 6, fret: 11, color: "yellow"}
					      ]
					  },
					{   
					    title: "5. C Minor - Scale 5 (10th fret/10th Pos.)",
					    notes: [
					        {string: 1, fret: 10, color: "green"},
					        {string: 1, fret: 11, color: "yellow"},
					        {string: 1, fret: 13, color: "purple"},

					        {string: 2, fret: 11, color: "orange"},
					        {string: 2, fret: 13, color: "red"},

					        {string: 3, fret: 10, color: "purple"},
					        {string: 3, fret: 12, color: "blue"},
					        {string: 3, fret: 13, color: "silver"},

					        {string: 4, fret: 10, color: "red"},
					        {string: 4, fret: 12, color: "green"},
					        {string: 4, fret: 13, color: "yellow"},

					        {string: 5, fret: 10, color: "blue"},
					        {string: 5, fret: 11, color: "silver"},
					        {string: 5, fret: 13, color: "orange"},

					        {string: 6, fret: 10, color: "green"},
					        {string: 6, fret: 11, color: "yellow"},
					        {string: 6, fret: 13, color: "purple"}
				        ]
				     }
				  ],
				  "Gm": [
				    {  
				      title: "1. G Minor - scale 1 (10th fret/6th Pos.)",
				      notes: [
				          {string: 1, fret: 6, color: "yellow"},
				          {string: 1, fret: 8, color: "purple"},
				          {string: 1, fret: 10, color: "blue"},

				          {string: 2, fret: 8, color: "red"},
				          {string: 2, fret: 10, color: "green"},

				          {string: 3, fret: 7, color: "blue"},
				          {string: 3, fret: 8, color: "silver"},
						  {string: 3, fret: 10, color: "orange"},

				          {string: 4, fret: 7, color: "green"},
				          {string: 4, fret: 8, color: "yellow"},
				          {string: 4, fret: 10, color: "purple"},

				          {string: 5, fret: 6, color: "silver"},
				          {string: 5, fret: 8, color: "orange"},
				          {string: 5, fret: 10, color: "red"},

				          {string: 6, fret: 6, color: "yellow"},
				          {string: 6, fret: 8, color: "purple"},
				          {string: 6, fret: 10, color: "blue"}
				      ]
				  },
				{
				      title: "2. G Minor - Scale 2  10th fret/10th Pos.)",
				      notes: [
				          {string: 1, fret: 10, color: "blue"},
				          {string: 1, fret: 11, color: "silver"},
				          {string: 1, fret: 13, color: "orange"},

				          {string: 2, fret: 10, color: "green"},
				          {string: 2, fret: 11, color: "yellow"},
						  {string: 2, fret: 13, color: "purple"},

				          {string: 3, fret: 10, color: "orange"},
				          {string: 3, fret: 12, color: "red"},

				          {string: 4, fret: 10, color: "purple"},
				          {string: 4, fret: 12, color: "blue"},
				          {string: 4, fret: 13, color: "silver"},

				          {string: 5, fret: 10, color: "red"},
				          {string: 5, fret: 12, color: "green"},
				          {string: 5, fret: 13, color: "yellow"},

				          {string: 6, fret: 10, color: "blue"},
				          {string: 6, fret: 11, color: "silver"},
				          {string: 6, fret: 13, color: "orange"}
				      ]
				  },
				{   
				      title: "3. G Minor - Scale 3 (15th fret/12th Pos.)",
				      notes: [
				          {string: 1, fret: 13, color: "orange"},
				          {string: 1, fret: 14, color: "red"},

				          {string: 2, fret: 13, color: "purple"},
				          {string: 2, fret: 15, color: "blue"},
				          {string: 2, fret: 16, color: "silver"},

				          {string: 3, fret: 12, color: "red"},
				          {string: 3, fret: 14, color: "green"},
						  {string: 3, fret: 15, color: "yellow"},

				          {string: 4, fret: 12, color: "blue"},
				          {string: 4, fret: 13, color: "silver"},
						  {string: 4, fret: 15, color: "orange"},

				          {string: 5, fret: 12, color: "green"},
				          {string: 5, fret: 13, color: "yellow"},
						  {string: 5, fret: 15, color: "purple"},

				          {string: 6, fret: 13, color: "orange"},
				          {string: 6, fret: 15, color: "red"}
				      ]
				  },
				{    
				      title: "4. G Minor - Scale 4 (3rd fret/2ond Pos.)",
				      notes: [
				          {string: 1, fret: 3, color: "red"},
				          {string: 1, fret: 5, color: "green"},
				          {string: 1, fret: 6, color: "yellow"},

				          {string: 2, fret: 3, color: "blue"},
				          {string: 2, fret: 4, color: "silver"},
						  {string: 2, fret: 6, color: "orange"},

				          {string: 3, fret: 2, color: "green"},
				          {string: 3, fret: 3, color: "yellow"},
						  {string: 3, fret: 5, color: "purple"},

				          {string: 4, fret: 3, color: "orange"},
				          {string: 4, fret: 5, color: "red"},

				          {string: 5, fret: 3, color: "purple"},
				          {string: 5, fret: 5, color: "blue"},
				          {string: 5, fret: 6, color: "silver"},

				          {string: 6, fret: 3, color: "red"},
				          {string: 6, fret: 5, color: "green"},
				          {string: 6, fret: 6, color: "yellow"}
				      ]
				  },
				{   
				    title: "5. G Minor - Scale 5 (5th fret/5th Pos.)",
				    notes: [
				        {string: 1, fret: 5, color: "green"},
				        {string: 1, fret: 6, color: "yellow"},
				        {string: 1, fret: 8, color: "purple"},

				        {string: 2, fret: 6, color: "orange"},
				        {string: 2, fret: 8, color: "red"},

				        {string: 3, fret: 5, color: "purple"},
				        {string: 3, fret: 7, color: "blue"},
				        {string: 3, fret: 8, color: "silver"},

				        {string: 4, fret: 5, color: "red"},
				        {string: 4, fret: 7, color: "green"},
				        {string: 4, fret: 8, color: "yellow"},

				        {string: 5, fret: 5, color: "blue"},
				        {string: 5, fret: 6, color: "silver"},
				        {string: 5, fret: 8, color: "orange"},

				        {string: 6, fret: 5, color: "green"},
				        {string: 6, fret: 6, color: "yellow"},
				        {string: 6, fret: 8, color: "purple"}
				    ]
				 }
				],
				"Dm": [
				{  
				    title: "1. D Minor - scale 1 (5th fret/1st Pos.)",
				    notes: [
				        {string: 1, fret: 1, color: "yellow"},
				        {string: 1, fret: 3, color: "purple"},
				        {string: 1, fret: 5, color: "blue"},

				        {string: 2, fret: 3, color: "red"},
				        {string: 2, fret: 5, color: "green"},

				        {string: 3, fret: 2, color: "blue"},
				        {string: 3, fret: 3, color: "silver"},
						{string: 3, fret: 5, color: "orange"},

				        {string: 4, fret: 2, color: "green"},
				        {string: 4, fret: 3, color: "yellow"},
				        {string: 4, fret: 5, color: "purple"},

				        {string: 5, fret: 1, color: "silver"},
				        {string: 5, fret: 3, color: "orange"},
				        {string: 5, fret: 5, color: "red"},

				        {string: 6, fret: 1, color: "yellow"},
				        {string: 6, fret: 3, color: "purple"},
				        {string: 6, fret: 5, color: "blue"}
				    ]
				},
				{
				    title: "2. D Minor - Scale 2  5th fret/5th Pos.)",
					notes: [
				        {string: 1, fret: 5, color: "blue"},
				        {string: 1, fret: 6, color: "silver"},
				        {string: 1, fret: 8, color: "orange"},

				        {string: 2, fret: 5, color: "green"},
				        {string: 2, fret: 7, color: "yellow"},
						{string: 2, fret: 8, color: "purple"},

				        {string: 3, fret: 5, color: "orange"},
				        {string: 3, fret: 7, color: "red"},

				        {string: 4, fret: 5, color: "purple"},
				        {string: 4, fret: 7, color: "blue"},
				        {string: 4, fret: 8, color: "silver"},

				        {string: 5, fret: 5, color: "red"},
				        {string: 5, fret: 7, color: "green"},
				        {string: 5, fret: 8, color: "yellow"},

				        {string: 6, fret: 5, color: "blue"},
				        {string: 6, fret: 6, color: "silver"},
				        {string: 6, fret: 8, color: "orange"}
				    ]
				},
				{   
				    title: "3. D Minor - Scale 3 (10th fret/7th Pos.)",
				    notes: [
				        {string: 1, fret: 8, color: "orange"},
				        {string: 1, fret: 10, color: "red"},

				        {string: 2, fret: 8, color: "purple"},
				        {string: 2, fret: 10, color: "blue"},
				        {string: 2, fret: 11, color: "silver"},

				        {string: 3, fret: 7, color: "red"},
				        {string: 3, fret: 9, color: "green"},
						{string: 3, fret: 10, color: "yellow"},

				        {string: 4, fret: 7, color: "blue"},
				        {string: 4, fret: 8, color: "silver"},
						{string: 4, fret: 10, color: "orange"},

				        {string: 5, fret: 7, color: "green"},
				        {string: 5, fret: 8, color: "yellow"},
						{string: 5, fret: 10, color: "purple"},

				        {string: 6, fret: 8, color: "orange"},
				        {string: 6, fret: 10, color: "red"}
				    ]
				},
				{   
				    title: "4. D Minor - Scale 4 (10th fret/9th Pos.)",
				    notes: [
						{string: 1, fret: 10, color: "red"},
						{string: 1, fret: 12, color: "green"},
						{string: 1, fret: 13, color: "yellow"},

						{string: 2, fret: 10, color: "blue"},
						{string: 2, fret: 11, color: "silver"},
						{string: 2, fret: 13, color: "orange"},

						{string: 3, fret: 9, color: "green"},
						{string: 3, fret: 10, color: "yellow"},
						{string: 3, fret: 12, color: "purple"},

						{string: 4, fret: 10, color: "orange"},
						{string: 4, fret: 12, color: "red"},

						{string: 5, fret: 10, color: "purple"},
						{string: 5, fret: 12, color: "blue"},
						{string: 5, fret: 13, color: "silver"},

						{string: 6, fret: 10, color: "red"},
						{string: 6, fret: 12, color: "green"},
						{string: 6, fret: 13, color: "yellow"}
				    ]
				},
				{   
				    title: "5. D Minor - Scale 5 (12th fret/12th Pos.)",
				    notes: [
				        {string: 1, fret: 12, color: "green"},
				        {string: 1, fret: 13, color: "yellow"},
				        {string: 1, fret: 15, color: "purple"},

				        {string: 2, fret: 13, color: "orange"},
				        {string: 2, fret: 15, color: "red"},

				        {string: 3, fret: 12, color: "purple"},
				        {string: 3, fret: 14, color: "blue"},
				        {string: 3, fret: 15, color: "silver"},

				        {string: 4, fret: 12, color: "red"},
				        {string: 4, fret: 14, color: "green"},
				        {string: 4, fret: 15, color: "yellow"},

				        {string: 5, fret: 12, color: "blue"},
				        {string: 5, fret: 13, color: "silver"},
				        {string: 5, fret: 15, color: "orange"},

				        {string: 6, fret: 12, color: "green"},
				        {string: 6, fret: 13, color: "yellow"},
				        {string: 6, fret: 15, color: "purple"}
			        ]
			    }
			],
			"AMLmn": [
			    {
		            title: "1. A Mel-min - Position 1 (12th fret/8th Pos.)",
		            notes: [
		                {string: 1, fret: 8, color: "yellow"},
		                {string: 1, fret: 10, color: "purple"},
		                {string: 1, fret: 12, color: "blue"},
    
		                {string: 2, fret: 9, color: "orange"},
		                {string: 2, fret: 10, color: "red"},
		                {string: 2, fret: 12, color: "green"},
    
		                {string: 3, fret: 9, color: "blue"},
		                {string: 3, fret: 11, color: "silver"},
    
		                {string: 4, fret: 9, color: "green"},
		                {string: 4, fret: 10, color: "yellow"},
		                {string: 4, fret: 12, color: "purple"},
    
		                {string: 5, fret: 9, color: "silver"},
		                {string: 5, fret: 11, color: "orange"},
		                {string: 5, fret: 12, color: "red"},
    
		                {string: 6, fret: 8, color: "yellow"},
		                {string: 6, fret: 10, color: "purple"},
		                {string: 6, fret: 12, color: "blue"}
		            ]
		        },
			    {
		            title: "2. A Mel-min - Position 2 (5th fret/2th Pos.)",
		            notes: [
		                {string: 1, fret: 12, color: "blue"},
		                {string: 1, fret: 14, color: "silver"},
		                {string: 1, fret: 16, color: "orange"},
    
		                {string: 2, fret: 12, color: "green"},
		                {string: 2, fret: 13, color: "yellow"},
		                {string: 2, fret: 15, color: "purple"},
    
		                {string: 3, fret: 13, color: "orange"},
		                {string: 3, fret: 14, color: "red"},
    
		                {string: 4, fret: 12, color: "purple"},
		                {string: 4, fret: 14, color: "blue"},
		                {string: 4, fret: 16, color: "silver"},
    
		                {string: 5, fret: 12, color: "red"},
		                {string: 5, fret: 14, color: "green"},
		                {string: 5, fret: 15, color: "yellow"},
    
		                {string: 6, fret: 12, color: "blue"},
		                {string: 6, fret: 14, color: "silver"},
		                {string: 6, fret: 16, color: "orange"}
		            ]
		        },
				{   
		            title: "3. Mel-min - Position 3 (5th fret/2ond Pos.)",
		            notes: [
		                {string: 1, fret: 2, color: "silver"},
		                {string: 1, fret: 4, color: "orange"},
		                {string: 1, fret: 5, color: "red"},
    
		                {string: 2, fret: 3, color: "purple"},
		                {string: 2, fret: 5, color: "blu"},
    
		                {string: 3, fret: 2, color: "red"},
		                {string: 3, fret: 4, color: "green"},
						{string: 3, fret: 5, color: "yellow"},
    
		                {string: 4, fret: 2, color: "blue"},
		                {string: 4, fret: 4, color: "silver"},
		                {string: 4, fret: 6, color: "orange"},
    
		                {string: 5, fret: 2, color: "green"},
		                {string: 5, fret: 3, color: "yellow"},
		                {string: 5, fret: 5, color: "purple"},
    
		                {string: 6, fret: 2, color: "silver"},
		                {string: 6, fret: 4, color: "orange"},
		                {string: 6, fret: 5, color: "red"}
		            ]
		        },
				{
		            title: "4. A Mel-min - Position 4 (5th fret/3rd Pos.)",
		            notes: [
		                {string: 1, fret: 4, color: "orange"},
		                {string: 1, fret: 5, color: "red"},
		                {string: 1, fret: 7, color: "green"},
    
		                {string: 2, fret: 5, color: "blue"},
		                {string: 2, fret: 7, color: "silver"},
    
		                {string: 3, fret: 4, color: "green"},
		                {string: 3, fret: 5, color: "yellow"},
		                {string: 3, fret: 7, color: "purple"},
    
		                {string: 4, fret: 4, color: "silver"},
		                {string: 4, fret: 6, color: "orange"},
		                {string: 4, fret: 7, color: "red"},
    
		                {string: 5, fret: 3, color: "yellow"},
		                {string: 5, fret: 5, color: "purple"},
		                {string: 5, fret: 7, color: "blue"},
    
		                {string: 6, fret: 4, color: "orange"},
		                {string: 6, fret: 5, color: "red"},
		                {string: 6, fret: 7, color: "green"}
		            ]
		        },
				{ 
		            title: "5. A Mel-min - Position 5 (7th fret/7th pos.)",
		            notes: [
		                {string: 1, fret: 7, color: "green"},
		                {string: 1, fret: 8, color: "yellow"},
		                {string: 1, fret: 10, color: "purple"},
    
		                {string: 2, fret: 7, color: "silver"},
		                {string: 2, fret: 9, color: "orange"},
						{string: 2, fret: 10, color: "red"},
			
						{string: 3, fret: 7, color: "purple"},
		                {string: 3, fret: 9, color: "blue"},
    
		                {string: 4, fret: 7, color: "red"},
		                {string: 4, fret: 9, color: "green"},
						{string: 4, fret: 10, color: "yellow"},
    
		                {string: 5, fret: 7, color: "blue"},
		                {string: 5, fret: 9, color: "silver"},
						{string: 5, fret: 11, color: "orange"},
			
		                {string: 6, fret: 7, color: "green"},
		                {string: 6, fret: 8, color: "yellow"},
		                {string: 6, fret: 10, color: "purple"}
			        ]
			    }
			],
			"EMLmn": [
			    {
				title: "1. E Mel-min - Position 1 (7th fret/3rd Pos.)",notes: [
		                {string: 1, fret: 3, color: "yellow"},
		                {string: 1, fret: 5, color: "purple"},
		                {string: 1, fret: 7, color: "blue"},

		                {string: 2, fret: 4, color: "orange"},
		                {string: 2, fret: 5, color: "red"},
		                {string: 2, fret: 7, color: "green"},

		                {string: 3, fret: 4, color: "blue"},
		                {string: 3, fret: 6, color: "silver"},

		                {string: 4, fret: 4, color: "green"},
		                {string: 4, fret: 5, color: "yellow"},
		                {string: 4, fret: 7, color: "purple"},

		                {string: 5, fret: 4, color: "silver"},
		                {string: 5, fret: 6, color: "orange"},
		                {string: 5, fret: 7, color: "red"},

		                {string: 6, fret: 3, color: "yellow"},
		                {string: 6, fret: 5, color: "purple"},
		                {string: 6, fret: 7, color: "blue"}
		            ]
		        },
			    {
		            title: "2. E Mel-min - Position 2 (7th fret/7th Pos.)",
		            notes: [
		                {string: 1, fret: 7, color: "blue"},
		                {string: 1, fret: 9, color: "silver"},
		                {string: 1, fret: 11, color: "orange"},

		                {string: 2, fret: 7, color: "green"},
		                {string: 2, fret: 8, color: "yellow"},
		                {string: 2, fret: 10, color: "purple"},

		                {string: 3, fret: 8, color: "orange"},
		                {string: 3, fret: 9, color: "red"},

		                {string: 4, fret: 7, color: "purple"},
		                {string: 4, fret: 9, color: "blue"},
		                {string: 4, fret: 11, color: "silver"},

		                {string: 5, fret: 7, color: "red"},
		                {string: 5, fret: 9, color: "green"},
		                {string: 5, fret: 10, color: "yellow"},

		                {string: 6, fret: 7, color: "blue"},
		                {string: 6, fret: 9, color: "silver"},
		                {string: 6, fret: 11, color: "orange"}
		            ]
		        },
				{   
		            title: "3. E Mel-min - Position 3 (12th fret/9th Pos.)",
		            notes: [
		                {string: 1, fret: 9, color: "silver"},
		                {string: 1, fret: 11, color: "orange"},
		                {string: 1, fret: 12, color: "red"},

		                {string: 2, fret: 10, color: "purple"},
		                {string: 2, fret: 12, color: "blue"},

		                {string: 3, fret: 9, color: "red"},
		                {string: 3, fret: 11, color: "green"},
						{string: 3, fret: 12, color: "yellow"},

		                {string: 4, fret: 9, color: "blue"},
		                {string: 4, fret: 11, color: "silver"},
		                {string: 4, fret: 13, color: "orange"},

		                {string: 5, fret: 9, color: "green"},
		                {string: 5, fret: 10, color: "yellow"},
		                {string: 5, fret: 12, color: "purple"},

		                {string: 6, fret: 9, color: "silver"},
		                {string: 6, fret: 11, color: "orange"},
		                {string: 6, fret: 12, color: "red"}
		            ]
		        },
				{
		            title: "4. E Mel-min - Position 4 (12th fret/10th Pos.)",
		            notes: [
		                {string: 1, fret: 11, color: "orange"},
		                {string: 1, fret: 12, color: "red"},
		                {string: 1, fret: 14, color: "green"},

		                {string: 2, fret: 12, color: "blue"},
		                {string: 2, fret: 14, color: "silver"},

		                {string: 3, fret: 11, color: "green"},
		                {string: 3, fret: 12, color: "yellow"},
		                {string: 3, fret: 14, color: "purple"},

		                {string: 4, fret: 11, color: "silver"},
		                {string: 4, fret: 13, color: "orange"},
		                {string: 4, fret: 14, color: "red"},

		                {string: 5, fret: 10, color: "yellow"},
		                {string: 5, fret: 12, color: "purple"},
		                {string: 5, fret: 14, color: "blue"},

		                {string: 6, fret: 11, color: "orange"},
		                {string: 6, fret: 12, color: "red"},
		                {string: 6, fret: 14, color: "green"}
		            ]
		        },
				{ 
		            title: "5. E Mel-min - Position 5 (2ond fret/2ond pos.)",
		            notes: [
		                {string: 1, fret: 2, color: "green"},
		                {string: 1, fret: 3, color: "yellow"},
		                {string: 1, fret: 5, color: "purple"},

		                {string: 2, fret: 2, color: "silver"},
		                {string: 2, fret: 4, color: "orange"},
						{string: 2, fret: 5, color: "red"},
	
						{string: 3, fret: 2, color: "purple"},
		                {string: 3, fret: 4, color: "blue"},

		                {string: 4, fret: 2, color: "red"},
		                {string: 4, fret: 4, color: "green"},
						{string: 4, fret: 5, color: "yellow"},

		                {string: 5, fret: 2, color: "blue"},
		                {string: 5, fret: 4, color: "silver"},
						{string: 5, fret: 6, color: "orange"},
	
		                {string: 6, fret: 2, color: "green"},
		                {string: 6, fret: 3, color: "yellow"},
		                {string: 6, fret: 5, color: "purple"}
			        ]
			    }
			],
			"BMLmn": [
			    {
		            title: "1. B Mel-min - Position 1 (14th fret/10th Pos.)",
				    notes: [
		                {string: 1, fret: 10, color: "yellow"},
		                {string: 1, fret: 12, color: "purple"},
		                {string: 1, fret: 14, color: "blue"},

		                {string: 2, fret: 11, color: "orange"},
		                {string: 2, fret: 12, color: "red"},
		                {string: 2, fret: 14, color: "green"},

		                {string: 3, fret: 11, color: "blue"},
		                {string: 3, fret: 13, color: "silver"},

		                {string: 4, fret: 11, color: "green"},
		                {string: 4, fret: 12, color: "yellow"},
		                {string: 4, fret: 14, color: "purple"},

		                {string: 5, fret: 11, color: "silver"},
		                {string: 5, fret: 13, color: "orange"},
		                {string: 5, fret: 14, color: "red"},

		                {string: 6, fret: 10, color: "yellow"},
		                {string: 6, fret: 12, color: "purple"},
		                {string: 6, fret: 14, color: "blue"}
		            ]
		        },
			    {
		            title: "2. B Mel-min - Position 2 (2ond fret/2ond Pos.)",
		            notes: [
		                {string: 1, fret: 2, color: "blue"},
		                {string: 1, fret: 4, color: "silver"},
		                {string: 1, fret: 6, color: "orange"},

		                {string: 2, fret: 2, color: "green"},
		                {string: 2, fret: 3, color: "yellow"},
		                {string: 2, fret: 5, color: "purple"},

		                {string: 3, fret: 3, color: "orange"},
		                {string: 3, fret: 4, color: "red"},

		                {string: 4, fret: 2, color: "purple"},
		                {string: 4, fret: 4, color: "blue"},
		                {string: 4, fret: 6, color: "silver"},

		                {string: 5, fret: 2, color: "red"},
		                {string: 5, fret: 4, color: "green"},
		                {string: 5, fret: 5, color: "yellow"},

		                {string: 6, fret: 2, color: "blue"},
		                {string: 6, fret: 4, color: "silver"},
		                {string: 6, fret: 6, color: "orange"}
		            ]
		        },
				{   
		            title: "3. B Mel-min - Position 3 (7th fret/4th Pos.)",
		            notes: [
		                {string: 1, fret: 4, color: "silver"},
		                {string: 1, fret: 5, color: "orange"},
		                {string: 1, fret: 7, color: "red"},

		                {string: 2, fret: 5, color: "purple"},
		                {string: 2, fret: 7, color: "blue"},

		                {string: 3, fret: 4, color: "red"},
		                {string: 3, fret: 6, color: "green"},
						{string: 3, fret: 7, color: "yellow"},

		                {string: 4, fret: 4, color: "blue"},
		                {string: 4, fret: 6, color: "silver"},
		                {string: 4, fret: 8, color: "orange"},

		                {string: 5, fret: 4, color: "green"},
		                {string: 5, fret: 5, color: "yellow"},
		                {string: 5, fret: 7, color: "purple"},

		                {string: 6, fret: 4, color: "silver"},
		                {string: 6, fret: 6, color: "orange"},
		                {string: 6, fret: 7, color: "red"}
		            ]
		        },
				{
		            title: "4. B Mel-min - Position 4 (7th fret/5th Pos.)",
		            notes: [
		                {string: 1, fret: 6, color: "orange"},
		                {string: 1, fret: 7, color: "red"},
		                {string: 1, fret: 9, color: "green"},

		                {string: 2, fret: 7, color: "blue"},
		                {string: 2, fret: 9, color: "silver"},

		                {string: 3, fret: 6, color: "green"},
		                {string: 3, fret: 7, color: "yellow"},
		                {string: 3, fret: 9, color: "purple"},

		                {string: 4, fret: 6, color: "silver"},
		                {string: 4, fret: 8, color: "orange"},
		                {string: 4, fret: 9, color: "red"},

		                {string: 5, fret: 5, color: "yellow"},
		                {string: 5, fret: 7, color: "purple"},
		                {string: 5, fret: 9, color: "blue"},

		                {string: 6, fret: 6, color: "orange"},
		                {string: 6, fret: 7, color: "red"},
		                {string: 6, fret: 9, color: "green"}
		            ]
		        },
				{ 
		            title: "5. B Mel-min - Position 5 (9th fret/9th pos.)",
		            notes: [
		                {string: 1, fret: 9, color: "green"},
		                {string: 1, fret: 10, color: "yellow"},
		                {string: 1, fret: 12, color: "purple"},

		                {string: 2, fret: 9, color: "silver"},
		                {string: 2, fret: 11, color: "orange"},
						{string: 2, fret: 12, color: "red"},

						{string: 3, fret: 9, color: "purple"},
		                {string: 3, fret: 11, color: "blue"},

		                {string: 4, fret: 9, color: "red"},
		                {string: 4, fret: 11, color: "green"},
						{string: 4, fret: 12, color: "yellow"},

		                {string: 5, fret: 9, color: "blue"},
		                {string: 5, fret: 11, color: "silver"},
						{string: 5, fret: 13, color: "orange"},

		                {string: 6, fret: 9, color: "green"},
		                {string: 6, fret: 10, color: "yellow"},
		                {string: 6, fret: 12, color: "purple"}
			        ]
			    }
			],
			"F#MLmn": [
			    {
		            title: "1. F# Mel-min - Position 1 (9th fret/5th Pos.)",
					notes: [
		                {string: 1, fret: 5, color: "yellow"},
		                {string: 1, fret: 7, color: "purple"},
		                {string: 1, fret: 9, color: "blue"},

		                {string: 2, fret: 6, color: "orange"},
		                {string: 2, fret: 7, color: "red"},
		                {string: 2, fret: 9, color: "green"},

		                {string: 3, fret: 6, color: "blue"},
		                {string: 3, fret: 8, color: "silver"},

		                {string: 4, fret: 6, color: "green"},
		                {string: 4, fret: 7, color: "yellow"},
		                {string: 4, fret: 9, color: "purple"},

		                {string: 5, fret: 6, color: "silver"},
		                {string: 5, fret: 8, color: "orange"},
		                {string: 5, fret: 9, color: "red"},

		                {string: 6, fret: 5, color: "yellow"},
		                {string: 6, fret: 7, color: "purple"},
		                {string: 6, fret: 9, color: "blue"}
		            ]
		        },
			    {
		            title: "2. F# Mel-min - Position 2 (9th fret/9th Pos.)",
		            notes: [
		                {string: 1, fret: 9, color: "blue"},
		                {string: 1, fret: 11, color: "silver"},
		                {string: 1, fret: 13, color: "orange"},

		                {string: 2, fret: 9, color: "green"},
		                {string: 2, fret: 10, color: "yellow"},
		                {string: 2, fret: 12, color: "purple"},

		                {string: 3, fret: 10, color: "orange"},
		                {string: 3, fret: 11, color: "red"},

		                {string: 4, fret: 9, color: "purple"},
		                {string: 4, fret: 11, color: "blue"},
		                {string: 4, fret: 13, color: "silver"},

		                {string: 5, fret: 9, color: "red"},
		                {string: 5, fret: 11, color: "green"},
		                {string: 5, fret: 12, color: "yellow"},

		                {string: 6, fret: 9, color: "blue"},
		                {string: 6, fret: 11, color: "silver"},
		                {string: 6, fret: 13, color: "orange"}
		            ]
		        },
				{   
		            title: "3. F# Mel-min - Position 3 (14th fret/11th Pos.)",
		            notes: [
		                {string: 1, fret: 11, color: "silver"},
		                {string: 1, fret: 13, color: "orange"},
		                {string: 1, fret: 14, color: "red"},

		                {string: 2, fret: 12, color: "purple"},
		                {string: 2, fret: 14, color: "blue"},

		                {string: 3, fret: 11, color: "red"},
		                {string: 3, fret: 13, color: "green"},
						{string: 3, fret: 14, color: "yellow"},

		                {string: 4, fret: 11, color: "blue"},
		                {string: 4, fret: 13, color: "silver"},
		                {string: 4, fret: 15, color: "orange"},

		                {string: 5, fret: 11, color: "green"},
		                {string: 5, fret: 12, color: "yellow"},
		                {string: 5, fret: 14, color: "purple"},

		                {string: 6, fret: 11, color: "silver"},
		                {string: 6, fret: 13, color: "orange"},
		                {string: 6, fret: 14, color: "red"}
		            ]
		        },
				{
		            title: "4. F# Mel-min - Position 4 (14th fret/12th Pos.)",
		            notes: [
		                {string: 1, fret: 13, color: "orange"},
		                {string: 1, fret: 14, color: "red"},
		                {string: 1, fret: 16, color: "green"},

		                {string: 2, fret: 14, color: "blue"},
		                {string: 2, fret: 16, color: "silver"},

		                {string: 3, fret: 13, color: "green"},
		                {string: 3, fret: 14, color: "yellow"},
		                {string: 3, fret: 16, color: "purple"},

		                {string: 4, fret: 13, color: "silver"},
		                {string: 4, fret: 15, color: "orange"},
		                {string: 4, fret: 16, color: "red"},

		                {string: 5, fret: 12, color: "yellow"},
		                {string: 5, fret: 14, color: "purple"},
		                {string: 5, fret: 16, color: "blue"},

		                {string: 6, fret: 13, color: "orange"},
		                {string: 6, fret: 14, color: "red"},
		                {string: 6, fret: 16, color: "green"}
		            ]
		        },
				{ 
		            title: "5. F# Mel-min - Position 5 (4th fret/4th pos.)",
		            notes: [
		                {string: 1, fret: 4, color: "green"},
		                {string: 1, fret: 5, color: "yellow"},
		                {string: 1, fret: 7, color: "purple"},

		                {string: 2, fret: 4, color: "silver"},
		                {string: 2, fret: 6, color: "orange"},
						{string: 2, fret: 7, color: "red"},
		
						{string: 3, fret: 4, color: "purple"},
		                {string: 3, fret: 6, color: "blue"},

		                {string: 4, fret: 4, color: "red"},
		                {string: 4, fret: 6, color: "green"},
						{string: 4, fret: 7, color: "yellow"},

		                {string: 5, fret: 4, color: "blue"},
		                {string: 5, fret: 6, color: "silver"},
						{string: 5, fret: 8, color: "orange"},
		
		                {string: 6, fret: 4, color: "green"},
		                {string: 6, fret: 5, color: "yellow"},
		                {string: 6, fret: 7, color: "purple"}
			        ]
			    }
			],
			"C#MLmn": [
			    {
		            title: "1. C# Mel-min - Position 1 (16th fret/12th Pos.)",
					notes: [
		                {string: 1, fret: 12, color: "yellow"},
		                {string: 1, fret: 14, color: "purple"},
		                {string: 1, fret: 16, color: "blue"},

		                {string: 2, fret: 13, color: "orange"},
		                {string: 2, fret: 14, color: "red"},
		                {string: 2, fret: 16, color: "green"},

		                {string: 3, fret: 13, color: "blue"},
		                {string: 3, fret: 15, color: "silver"},

		                {string: 4, fret: 13, color: "green"},
		                {string: 4, fret: 14, color: "yellow"},
		                {string: 4, fret: 16, color: "purple"},

		                {string: 5, fret: 13, color: "silver"},
		                {string: 5, fret: 15, color: "orange"},
		                {string: 5, fret: 16, color: "red"},

		                {string: 6, fret: 12, color: "yellow"},
		                {string: 6, fret: 14, color: "purple"},
		                {string: 6, fret: 16, color: "blue"}
		            ]
		        },
			    {
		            title: "2. C# Mel-min - Position 2 (4th fret/4th Pos.)",
		            notes: [
		                {string: 1, fret: 4, color: "blue"},
		                {string: 1, fret: 6, color: "silver"},
		                {string: 1, fret: 8, color: "orange"},

		                {string: 2, fret: 4, color: "green"},
		                {string: 2, fret: 5, color: "yellow"},
		                {string: 2, fret: 7, color: "purple"},

		                {string: 3, fret: 5, color: "orange"},
		                {string: 3, fret: 6, color: "red"},

		                {string: 4, fret: 4, color: "purple"},
		                {string: 4, fret: 6, color: "blue"},
		                {string: 4, fret: 8, color: "silver"},

		                {string: 5, fret: 4, color: "red"},
		                {string: 5, fret: 6, color: "green"},
		                {string: 5, fret: 7, color: "yellow"},

		                {string: 6, fret: 4, color: "blue"},
		                {string: 6, fret: 6, color: "silver"},
		                {string: 6, fret: 8, color: "orange"}
		            ]
		        },
				{   
		            title: "3. C# Mel-min - Position 3 (9th fret/6th Pos.)",
		            notes: [
		                {string: 1, fret: 6, color: "silver"},
		                {string: 1, fret: 8, color: "orange"},
		                {string: 1, fret: 9, color: "red"},

		                {string: 2, fret: 7, color: "purple"},
		                {string: 2, fret: 9, color: "blue"},

		                {string: 3, fret: 6, color: "red"},
		                {string: 3, fret: 8, color: "green"},
						{string: 3, fret: 9, color: "yellow"},

		                {string: 4, fret: 6, color: "blue"},
		                {string: 4, fret: 8, color: "silver"},
		                {string: 4, fret: 10, color: "orange"},

		                {string: 5, fret: 6, color: "green"},
		                {string: 5, fret: 7, color: "yellow"},
		                {string: 5, fret: 9, color: "purple"},

		                {string: 6, fret: 6, color: "silver"},
		                {string: 6, fret: 8, color: "orange"},
		                {string: 6, fret: 9, color: "red"}
		            ]
		        },
				{
		            title: "4. C# Mel-min - Position 4 9th fret/7th Pos.)",
		            notes: [
		                {string: 1, fret: 8, color: "orange"},
		                {string: 1, fret: 9, color: "red"},
		                {string: 1, fret: 11, color: "green"},

		                {string: 2, fret: 9, color: "blue"},
		                {string: 2, fret: 11, color: "silver"},

		                {string: 3, fret: 8, color: "green"},
		                {string: 3, fret: 9, color: "yellow"},
		                {string: 3, fret: 11, color: "purple"},

		                {string: 4, fret: 8, color: "silver"},
		                {string: 4, fret: 10, color: "orange"},
		                {string: 4, fret: 11, color: "red"},

		                {string: 5, fret: 7, color: "yellow"},
		                {string: 5, fret: 9, color: "purple"},
		                {string: 5, fret: 11, color: "blue"},

		                {string: 6, fret: 8, color: "orange"},
		                {string: 6, fret: 9, color: "red"},
		                {string: 6, fret: 11, color: "green"}
		            ]
		        },
				{ 
		            title: "5. C# Mel-min - Position 5 11th fret/11th pos.)",
		            notes: [
		                {string: 1, fret: 11, color: "green"},
		                {string: 1, fret: 12, color: "yellow"},
		                {string: 1, fret: 14, color: "purple"},

		                {string: 2, fret: 11, color: "silver"},
		                {string: 2, fret: 13, color: "orange"},
						{string: 2, fret: 14, color: "red"},
		
						{string: 3, fret: 11, color: "purple"},
		                {string: 3, fret: 13, color: "blue"},

		                {string: 4, fret: 11, color: "red"},
		                {string: 4, fret: 13, color: "green"},
						{string: 4, fret: 14, color: "yellow"},

		                {string: 5, fret: 11, color: "blue"},
		                {string: 5, fret: 13, color: "silver"},
						{string: 5, fret: 15, color: "orange"},
		
		                {string: 6, fret: 11, color: "green"},
		                {string: 6, fret: 12, color: "yellow"},
		                {string: 6, fret: 14, color: "purple"}
			        ]
			    }
			],
			"G#MLmn": [
			    {
			            title: "1. G# Mel-min - Position 1 (11th fret/7th Pos.)",
		
			            notes: [
			                {string: 1, fret: 7, color: "yellow"},
			                {string: 1, fret: 9, color: "purple"},
			                {string: 1, fret: 11, color: "blue"},
    
			                {string: 2, fret: 8, color: "orange"},
			                {string: 2, fret: 9, color: "red"},
			                {string: 2, fret: 11, color: "green"},
    
			                {string: 3, fret: 8, color: "blue"},
			                {string: 3, fret: 10, color: "silver"},
    
			                {string: 4, fret: 8, color: "green"},
			                {string: 4, fret: 9, color: "yellow"},
			                {string: 4, fret: 11, color: "purple"},
    
			                {string: 5, fret: 8, color: "silver"},
			                {string: 5, fret: 10, color: "orange"},
			                {string: 5, fret: 11, color: "red"},
    
			                {string: 6, fret: 7, color: "yellow"},
			                {string: 6, fret: 9, color: "purple"},
			                {string: 6, fret: 11, color: "blue"}
			            ]
			        },
				    {
			            title: "2. G# Mel-min - Position 2 (11th fret/11th Pos.)",
			            notes: [
			                {string: 1, fret: 11, color: "blue"},
			                {string: 1, fret: 13, color: "silver"},
			                {string: 1, fret: 15, color: "orange"},
    
			                {string: 2, fret: 11, color: "green"},
			                {string: 2, fret: 12, color: "yellow"},
			                {string: 2, fret: 14, color: "purple"},
    
			                {string: 3, fret: 12, color: "orange"},
			                {string: 3, fret: 13, color: "red"},
    
			                {string: 4, fret: 11, color: "purple"},
			                {string: 4, fret: 13, color: "blue"},
			                {string: 4, fret: 15, color: "silver"},
    
			                {string: 5, fret: 11, color: "red"},
			                {string: 5, fret: 13, color: "green"},
			                {string: 5, fret: 14, color: "yellow"},
    
			                {string: 6, fret: 11, color: "blue"},
			                {string: 6, fret: 13, color: "silver"},
			                {string: 6, fret: 15, color: "orange"}
			            ]
			        },
					{   
			            title: "3. G# Mel-min - Position 3 (4th fret/1st Pos.)",
			            notes: [
			                {string: 1, fret: 1, color: "silver"},
			                {string: 1, fret: 3, color: "orange"},
			                {string: 1, fret: 4, color: "red"},
    
			                {string: 2, fret: 2, color: "purple"},
			                {string: 2, fret: 4, color: "blue"},
    
			                {string: 3, fret: 1, color: "red"},
			                {string: 3, fret: 3, color: "green"},
							{string: 3, fret: 4, color: "yellow"},
    
			                {string: 4, fret: 1, color: "blue"},
			                {string: 4, fret: 2, color: "silver"},
			                {string: 4, fret: 5, color: "orange"},
    
			                {string: 5, fret: 1, color: "green"},
			                {string: 5, fret: 2, color: "yellow"},
			                {string: 5, fret: 4, color: "purple"},
    
			                {string: 6, fret: 1, color: "silver"},
			                {string: 6, fret: 3, color: "orange"},
			                {string: 6, fret: 4, color: "red"}
			            ]
			        },
					{
			            title: "4. G# Mel-min - Position 4 4th fret/2ond Pos.)",
			            notes: [
			                {string: 1, fret: 3, color: "orange"},
			                {string: 1, fret: 4, color: "red"},
			                {string: 1, fret: 6, color: "green"},
    
			                {string: 2, fret: 4, color: "blue"},
			                {string: 2, fret: 6, color: "silver"},
    
			                {string: 3, fret: 3, color: "green"},
			                {string: 3, fret: 4, color: "yellow"},
			                {string: 3, fret: 6, color: "purple"},
    
			                {string: 4, fret: 3, color: "silver"},
			                {string: 4, fret: 5, color: "orange"},
			                {string: 4, fret: 6, color: "red"},
    
			                {string: 5, fret: 2, color: "yellow"},
			                {string: 5, fret: 4, color: "purple"},
			                {string: 5, fret: 6, color: "blue"},
    
			                {string: 6, fret: 3, color: "orange"},
			                {string: 6, fret: 4, color: "red"},
			                {string: 6, fret: 6, color: "green"}
			            ]
			        },
					{ 
			            title: "5. 6G# Mel-min - Position 5 1st fret/6th pos.)",
			            notes: [
			                {string: 1, fret: 6, color: "green"},
			                {string: 1, fret: 7, color: "yellow"},
			                {string: 1, fret: 9, color: "purple"},
    
			                {string: 2, fret: 6, color: "silver"},
			                {string: 2, fret: 8, color: "orange"},
							{string: 2, fret: 9, color: "red"},
			
							{string: 3, fret: 6, color: "purple"},
			                {string: 3, fret: 8, color: "blue"},
    
			                {string: 4, fret: 6, color: "red"},
			                {string: 4, fret: 8, color: "green"},
							{string: 4, fret: 9, color: "yellow"},
    
			                {string: 5, fret: 6, color: "blue"},
			                {string: 5, fret: 8, color: "silver"},
							{string: 5, fret: 10, color: "orange"},
			
			                {string: 6, fret: 6, color: "green"},
			                {string: 6, fret: 7, color: "yellow"},
			                {string: 6, fret: 9, color: "purple"}
				        ]
				    }
				],
				"D#MLmn": [
				    {
				            title: "1. D# Mel-min - Position 1 (6th fret/2ond Pos.)",
						    notes: [
				                {string: 1, fret: 2, color: "yellow"},
				                {string: 1, fret: 4, color: "purple"},
				                {string: 1, fret: 6, color: "blue"},
    
				                {string: 2, fret: 3, color: "orange"},
				                {string: 2, fret: 4, color: "red"},
				                {string: 2, fret: 6, color: "green"},
    
				                {string: 3, fret: 3, color: "blue"},
				                {string: 3, fret: 5, color: "silver"},
    
				                {string: 4, fret: 3, color: "green"},
				                {string: 4, fret: 4, color: "yellow"},
				                {string: 4, fret: 6, color: "purple"},
    
				                {string: 5, fret: 3, color: "silver"},
				                {string: 5, fret: 5, color: "orange"},
				                {string: 5, fret: 6, color: "red"},
    
				                {string: 6, fret: 2, color: "yellow"},
				                {string: 6, fret: 4, color: "purple"},
				                {string: 6, fret: 6, color: "blue"}
				            ]
				        },
					    {
				            title: "2. D# Mel-min - Position 2 (6th fret/6th Pos.)",
				            notes: [
				                {string: 1, fret: 6, color: "blue"},
				                {string: 1, fret: 8, color: "silver"},
				                {string: 1, fret: 10, color: "orange"},
    
				                {string: 2, fret: 6, color: "green"},
				                {string: 2, fret: 7, color: "yellow"},
				                {string: 2, fret: 9, color: "purple"},
    
				                {string: 3, fret: 7, color: "orange"},
				                {string: 3, fret: 8, color: "red"},
    
				                {string: 4, fret: 6, color: "purple"},
				                {string: 4, fret: 8, color: "blue"},
				                {string: 4, fret: 10, color: "silver"},
    
				                {string: 5, fret: 6, color: "red"},
				                {string: 5, fret: 8, color: "green"},
				                {string: 5, fret: 9, color: "yellow"},
    
				                {string: 6, fret: 6, color: "blue"},
				                {string: 6, fret: 9, color: "silver"},
				                {string: 6, fret: 10, color: "orange"}
				            ]
				        },
						{   
				            title: "3. D# Mel-min - Position 3 (11th fret/8th Pos.)",
				            notes: [
				                {string: 1, fret: 8, color: "silver"},
				                {string: 1, fret: 10, color: "orange"},
				                {string: 1, fret: 11, color: "red"},
    
				                {string: 2, fret: 9, color: "purple"},
				                {string: 2, fret: 11, color: "blue"},
    
				                {string: 3, fret: 8, color: "red"},
				                {string: 3, fret: 10, color: "green"},
								{string: 3, fret: 11, color: "yellow"},
    
				                {string: 4, fret: 8, color: "blue"},
				                {string: 4, fret: 10, color: "silver"},
				                {string: 4, fret: 12, color: "orange"},
    
				                {string: 5, fret: 8, color: "green"},
				                {string: 5, fret: 9, color: "yellow"},
				                {string: 5, fret: 11, color: "purple"},
    
				                {string: 6, fret: 8, color: "silver"},
				                {string: 6, fret: 10, color: "orange"},
				                {string: 6, fret: 11, color: "red"}
				            ]
				        },
						{
				            title: "4. D# Mel-min - Position 4 11th fret/9th Pos.)",
				            notes: [
				                {string: 1, fret: 10, color: "orange"},
				                {string: 1, fret: 11, color: "red"},
				                {string: 1, fret: 13, color: "green"},
    
				                {string: 2, fret: 11, color: "blue"},
				                {string: 2, fret: 13, color: "silver"},
    
				                {string: 3, fret: 10, color: "green"},
				                {string: 3, fret: 11, color: "yellow"},
				                {string: 3, fret: 13, color: "purple"},
    
				                {string: 4, fret: 10, color: "silver"},
				                {string: 4, fret: 12, color: "orange"},
				                {string: 4, fret: 13, color: "red"},
    
				                {string: 5, fret: 9, color: "yellow"},
				                {string: 5, fret: 11, color: "purple"},
				                {string: 5, fret: 13, color: "blue"},
    
				                {string: 6, fret: 10, color: "orange"},
				                {string: 6, fret: 11, color: "red"},
				                {string: 6, fret: 13, color: "green"}
				            ]
				        },
						{ 
				            title: "5. D# Mel-min - Position 5 1st fret/1st pos.)",
				            notes: [
				                {string: 1, fret: 1, color: "green"},
				                {string: 1, fret: 2, color: "yellow"},
				                {string: 1, fret: 4, color: "purple"},
    
				                {string: 2, fret: 1, color: "silver"},
				                {string: 2, fret: 3, color: "orange"},
								{string: 2, fret: 4, color: "red"},
			
								{string: 3, fret: 1, color: "purple"},
				                {string: 3, fret: 3, color: "blue"},
    
				                {string: 4, fret: 1, color: "red"},
				                {string: 4, fret: 3, color: "green"},
								{string: 4, fret: 4, color: "yellow"},
    
				                {string: 5, fret: 1, color: "blue"},
				                {string: 5, fret: 3, color: "silver"},
								{string: 5, fret: 5, color: "orange"},
			
				                {string: 6, fret: 1, color: "green"},
				                {string: 6, fret: 2, color: "yellow"},
				                {string: 6, fret: 4, color: "purple"}
					        ]
					    }
					],
					"A#MLmn": [
					    {
				            title: "1. A# Mel-min - Position 1 (13th fret/9th Pos.)",
						    notes: [
				                {string: 1, fret: 9, color: "yellow"},
				                {string: 1, fret: 11, color: "purple"},
				                {string: 1, fret: 13, color: "blue"},

				                {string: 2, fret: 10, color: "orange"},
				                {string: 2, fret: 11, color: "red"},
				                {string: 2, fret: 13, color: "green"},

				                {string: 3, fret: 10, color: "blue"},
				                {string: 3, fret: 12, color: "silver"},

				                {string: 4, fret: 10, color: "green"},
				                {string: 4, fret: 11, color: "yellow"},
				                {string: 4, fret: 13, color: "purple"},

				                {string: 5, fret: 10, color: "silver"},
				                {string: 5, fret: 12, color: "orange"},
				                {string: 5, fret: 13, color: "red"},

				                {string: 6, fret: 9, color: "yellow"},
				                {string: 6, fret: 11, color: "purple"},
				                {string: 6, fret: 13, color: "blue"}
				            ]
				        },
					    {
				            title: "2. A# Mel-min - Position 2 (1st fret/1st Pos.)",
				            notes: [
				                {string: 1, fret: 1, color: "blue"},
				                {string: 1, fret: 3, color: "silver"},
				                {string: 1, fret: 5, color: "orange"},

				                {string: 2, fret: 1, color: "green"},
				                {string: 2, fret: 2, color: "yellow"},
				                {string: 2, fret: 4, color: "purple"},

				                {string: 3, fret: 2, color: "orange"},
				                {string: 3, fret: 3, color: "red"},

				                {string: 4, fret: 1, color: "purple"},
				                {string: 4, fret: 3, color: "blue"},
				                {string: 4, fret: 5, color: "silver"},

				                {string: 5, fret: 1, color: "red"},
				                {string: 5, fret: 3, color: "green"},
				                {string: 5, fret: 4, color: "yellow"},

				                {string: 6, fret: 1, color: "blue"},
				                {string: 6, fret: 3, color: "silver"},
				                {string: 6, fret: 5, color: "orange"}
				            ]
				        },
						{   
				            title: "3. A# Mel-min - Position 3 (6th fret/3rd Pos.)",
				            notes: [
				                {string: 1, fret: 3, color: "silver"},
				                {string: 1, fret: 5, color: "orange"},
				                {string: 1, fret: 6, color: "red"},

				                {string: 2, fret: 4, color: "purple"},
				                {string: 2, fret: 6, color: "blue"},

				                {string: 3, fret: 3, color: "red"},
				                {string: 3, fret: 5, color: "green"},
								{string: 3, fret: 6, color: "yellow"},

				                {string: 4, fret: 3, color: "blue"},
				                {string: 4, fret: 5, color: "silver"},
				                {string: 4, fret: 7, color: "orange"},

				                {string: 5, fret: 3, color: "green"},
				                {string: 5, fret: 4, color: "yellow"},
				                {string: 5, fret: 6, color: "purple"},

				                {string: 6, fret: 3, color: "silver"},
				                {string: 6, fret: 5, color: "orange"},
				                {string: 6, fret: 6, color: "red"}
				            ]
				        },
						{
				            title: "4. A# Mel-min - Position 4 6th fret/4th Pos.)",
				            notes: [
				                {string: 1, fret: 5, color: "orange"},
				                {string: 1, fret: 6, color: "red"},
				                {string: 1, fret: 8, color: "green"},

				                {string: 2, fret: 6, color: "blue"},
				                {string: 2, fret: 8, color: "silver"},

				                {string: 3, fret: 5, color: "green"},
				                {string: 3, fret: 6, color: "yellow"},
				                {string: 3, fret: 8, color: "purple"},

				                {string: 4, fret: 5, color: "silver"},
				                {string: 4, fret: 7, color: "orange"},
				                {string: 4, fret: 8, color: "red"},

				                {string: 5, fret: 4, color: "yellow"},
				                {string: 5, fret: 6, color: "purple"},
				                {string: 5, fret: 8, color: "blue"},

				                {string: 6, fret: 5, color: "orange"},
				                {string: 6, fret: 6, color: "red"},
				                {string: 6, fret: 8, color: "green"}
				            ]
				        },
						{ 
				            title: "5. A# Mel-min - Position 5 8th fret/th pos.)",
				            notes: [
				                {string: 1, fret: 8, color: "green"},
				                {string: 1, fret: 9, color: "yellow"},
				                {string: 1, fret: 11, color: "purple"},

				                {string: 2, fret: 8, color: "silver"},
				                {string: 2, fret: 10, color: "orange"},
								{string: 2, fret: 11, color: "red"},
		
								{string: 3, fret: 8, color: "purple"},
				                {string: 3, fret: 10, color: "blue"},

				                {string: 4, fret: 8, color: "red"},
				                {string: 4, fret: 10, color: "green"},
								{string: 4, fret: 11, color: "yellow"},

				                {string: 5, fret: 8, color: "blue"},
				                {string: 5, fret: 10, color: "silver"},
								{string: 5, fret: 12, color: "orange"},
		
				                {string: 6, fret: 8, color: "green"},
				                {string: 6, fret: 9, color: "yellow"},
				                {string: 6, fret: 11, color: "purple"}
					        ]
					    }
					],
					"FMLmn": [
					    {
				            title: "1. F Mel-min - Position 1 (8th fret/4th Pos.)",
						    notes: [
				                {string: 1, fret: 4, color: "yellow"},
				                {string: 1, fret: 6, color: "purple"},
				                {string: 1, fret: 8, color: "blue"},

				                {string: 2, fret: 5, color: "orange"},
				                {string: 2, fret: 6, color: "red"},
				                {string: 2, fret: 8, color: "green"},

				                {string: 3, fret: 5, color: "blue"},
				                {string: 3, fret: 7, color: "silver"},

				                {string: 4, fret: 5, color: "green"},
				                {string: 4, fret: 6, color: "yellow"},
				                {string: 4, fret: 8, color: "purple"},

				                {string: 5, fret: 5, color: "silver"},
				                {string: 5, fret: 7, color: "orange"},
				                {string: 5, fret: 8, color: "red"},

				                {string: 6, fret: 4, color: "yellow"},
				                {string: 6, fret: 6, color: "purple"},
				                {string: 6, fret: 8, color: "blue"}
				            ]
				        },
					    {
				            title: "2. F Mel-min - Position 2 (8th fret/8th Pos.)",
				            notes: [
				                {string: 1, fret: 8, color: "blue"},
				                {string: 1, fret: 10, color: "silver"},
				                {string: 1, fret: 12, color: "orange"},

				                {string: 2, fret: 8, color: "green"},
				                {string: 2, fret: 9, color: "yellow"},
				                {string: 2, fret: 11, color: "purple"},

				                {string: 3, fret: 9, color: "orange"},
				                {string: 3, fret: 10, color: "red"},

				                {string: 4, fret: 8, color: "purple"},
				                {string: 4, fret: 10, color: "blue"},
				                {string: 4, fret: 12, color: "silver"},

				                {string: 5, fret: 8, color: "red"},
				                {string: 5, fret: 10, color: "green"},
				                {string: 5, fret: 11, color: "yellow"},

				                {string: 6, fret: 8, color: "blue"},
				                {string: 6, fret: 10, color: "silver"},
				                {string: 6, fret: 12, color: "orange"}
				            ]
				        },
						{   
				            title: "3. F Mel-min - Position 3 (13th fret/10th Pos.)",
				            notes: [
				                {string: 1, fret: 10, color: "silver"},
				                {string: 1, fret: 12, color: "orange"},
				                {string: 1, fret: 13, color: "red"},

				                {string: 2, fret: 11, color: "purple"},
				                {string: 2, fret: 13, color: "blue"},

				                {string: 3, fret: 10, color: "red"},
				                {string: 3, fret: 12, color: "green"},
								{string: 3, fret: 13, color: "yellow"},

				                {string: 4, fret: 10, color: "blue"},
				                {string: 4, fret: 12, color: "silver"},
				                {string: 4, fret: 14, color: "orange"},

				                {string: 5, fret: 10, color: "green"},
				                {string: 5, fret: 11, color: "yellow"},
				                {string: 5, fret: 13, color: "purple"},

				                {string: 6, fret: 10, color: "silver"},
				                {string: 6, fret: 12, color: "orange"},
				                {string: 6, fret: 13, color: "red"}
				            ]
				        },
						{
				            title: "4. F Mel-min - Position 4 13th fret/11th Pos.)",
				            notes: [
				                {string: 1, fret: 12, color: "orange"},
				                {string: 1, fret: 14, color: "red"},
				                {string: 1, fret: 15, color: "green"},

				                {string: 2, fret: 13, color: "blue"},
				                {string: 2, fret: 15, color: "silver"},

				                {string: 3, fret: 12, color: "green"},
				                {string: 3, fret: 13, color: "yellow"},
				                {string: 3, fret: 15, color: "purple"},

				                {string: 4, fret: 12, color: "silver"},
				                {string: 4, fret: 14, color: "orange"},
				                {string: 4, fret: 15, color: "red"},

				                {string: 5, fret: 11, color: "yellow"},
				                {string: 5, fret: 13, color: "purple"},
				                {string: 5, fret: 15, color: "blue"},

				                {string: 6, fret: 12, color: "orange"},
				                {string: 6, fret: 13, color: "red"},
				                {string: 6, fret: 15, color: "green"}
				            ]
				        },
						{ 
				            title: "5. F Mel-min - Position 5 3rd fret/3rd pos.)",
				            notes: [
				                {string: 1, fret: 3, color: "green"},
				                {string: 1, fret: 4, color: "yellow"},
				                {string: 1, fret: 6, color: "purple"},

				                {string: 2, fret: 3, color: "silver"},
				                {string: 2, fret: 5, color: "orange"},
								{string: 2, fret: 6, color: "red"},
		
								{string: 3, fret: 3, color: "purple"},
				                {string: 3, fret: 5, color: "blue"},

				                {string: 4, fret: 3, color: "red"},
				                {string: 4, fret: 5, color: "green"},
								{string: 4, fret: 6, color: "yellow"},

				                {string: 5, fret: 3, color: "blue"},
				                {string: 5, fret: 5, color: "silver"},
								{string: 5, fret: 7, color: "orange"},
		
				                {string: 6, fret: 3, color: "green"},
				                {string: 6, fret: 4, color: "yellow"},
				                {string: 6, fret: 6, color: "purple"}
					        ]
					    }
					],
					"CMLmn": [
					    {
				            title: "1. C Mel-min - Position 1 (15th fret/11th Pos.)",
							notes: [
				                {string: 1, fret: 11, color: "yellow"},
				                {string: 1, fret: 13, color: "purple"},
				                {string: 1, fret: 15, color: "blue"},

				                {string: 2, fret: 12, color: "orange"},
				                {string: 2, fret: 13, color: "red"},
				                {string: 2, fret: 15, color: "green"},

				                {string: 3, fret: 12, color: "blue"},
				                {string: 3, fret: 14, color: "silver"},

				                {string: 4, fret: 12, color: "green"},
				                {string: 4, fret: 13, color: "yellow"},
				                {string: 4, fret: 15, color: "purple"},

				                {string: 5, fret: 12, color: "silver"},
				                {string: 5, fret: 14, color: "orange"},
				                {string: 5, fret: 15, color: "red"},

				                {string: 6, fret: 11, color: "yellow"},
				                {string: 6, fret: 13, color: "purple"},
				                {string: 6, fret: 15, color: "blue"}
				            ]
				        },
					    {
				            title: "2. C Mel-min - Position 2 (3rd fret/3rd Pos.)",
				            notes: [
				                {string: 1, fret: 3, color: "blue"},
				                {string: 1, fret: 5, color: "silver"},
				                {string: 1, fret: 7, color: "orange"},

				                {string: 2, fret: 3, color: "green"},
				                {string: 2, fret: 4, color: "yellow"},
				                {string: 2, fret: 6, color: "purple"},

				                {string: 3, fret: 4, color: "orange"},
				                {string: 3, fret: 5, color: "red"},

				                {string: 4, fret: 3, color: "purple"},
				                {string: 4, fret: 5, color: "blue"},
				                {string: 4, fret: 7, color: "silver"},

				                {string: 5, fret: 3, color: "red"},
				                {string: 5, fret: 5, color: "green"},
				                {string: 5, fret: 6, color: "yellow"},

				                {string: 6, fret: 3, color: "blue"},
				                {string: 6, fret: 5, color: "silver"},
				                {string: 6, fret: 7, color: "orange"}
				            ]
				        },
						{   
				            title: "3. C Mel-min - Position 3 (8th fret/5th Pos.)",
				            notes: [
				                {string: 1, fret: 5, color: "silver"},
				                {string: 1, fret: 7, color: "orange"},
				                {string: 1, fret: 8, color: "red"},

				                {string: 2, fret: 6, color: "purple"},
				                {string: 2, fret: 8, color: "blue"},

				                {string: 3, fret: 5, color: "red"},
				                {string: 3, fret: 7, color: "green"},
								{string: 3, fret: 8, color: "yellow"},

				                {string: 4, fret: 5, color: "blue"},
				                {string: 4, fret: 7, color: "silver"},
				                {string: 4, fret: 9, color: "orange"},

				                {string: 5, fret: 5, color: "green"},
				                {string: 5, fret: 6, color: "yellow"},
				                {string: 5, fret: 8, color: "purple"},

				                {string: 6, fret: 5, color: "silver"},
				                {string: 6, fret: 7, color: "orange"},
				                {string: 6, fret: 8, color: "red"}
				            ]
				        },
						{
				            title: "4. C Mel-min - Position 4 8th fret/6th Pos.)",
				            notes: [
				                {string: 1, fret: 7, color: "orange"},
				                {string: 1, fret: 8, color: "red"},
				                {string: 1, fret: 10, color: "green"},

				                {string: 2, fret: 8, color: "blue"},
				                {string: 2, fret: 10, color: "silver"},

				                {string: 3, fret: 7, color: "green"},
				                {string: 3, fret: 8, color: "yellow"},
				                {string: 3, fret: 10, color: "purple"},

				                {string: 4, fret: 7, color: "silver"},
				                {string: 4, fret: 9, color: "orange"},
				                {string: 4, fret: 10, color: "red"},

				                {string: 5, fret: 6, color: "yellow"},
				                {string: 5, fret: 8, color: "purple"},
				                {string: 5, fret: 10, color: "blue"},

				                {string: 6, fret: 7, color: "orange"},
				                {string: 6, fret: 8, color: "red"},
				                {string: 6, fret: 10, color: "green"}
				            ]
				        },
						{ 
				            title: "5. C Mel-min - Position 5 10th fret/10th pos.)",
				            notes: [
				                {string: 1, fret: 10, color: "green"},
				                {string: 1, fret: 11, color: "yellow"},
				                {string: 1, fret: 13, color: "purple"},

				                {string: 2, fret: 10, color: "silver"},
				                {string: 2, fret: 12, color: "orange"},
								{string: 2, fret: 13, color: "red"},
		
								{string: 3, fret: 10, color: "purple"},
				                {string: 3, fret: 12, color: "blue"},

				                {string: 4, fret: 10, color: "red"},
				                {string: 4, fret: 12, color: "green"},
								{string: 4, fret: 13, color: "yellow"},

				                {string: 5, fret: 10, color: "blue"},
				                {string: 5, fret: 12, color: "silver"},
								{string: 5, fret: 14, color: "orange"},
		
				                {string: 6, fret: 10, color: "green"},
				                {string: 6, fret: 11, color: "yellow"},
				                {string: 6, fret: 13, color: "purple"}
					        ]
					    }
					],
					"GMLmn": [
					    {
					            title: "1. G Mel-min - Position 1 (10th fret/6th Pos.)",
							    notes: [
					                {string: 1, fret: 6, color: "yellow"},
					                {string: 1, fret: 8, color: "purple"},
					                {string: 1, fret: 10, color: "blue"},
    
					                {string: 2, fret: 7, color: "orange"},
					                {string: 2, fret: 8, color: "red"},
					                {string: 2, fret: 10, color: "green"},
    
					                {string: 3, fret: 7, color: "blue"},
					                {string: 3, fret: 9, color: "silver"},
    
					                {string: 4, fret: 7, color: "green"},
					                {string: 4, fret: 8, color: "yellow"},
					                {string: 4, fret: 10, color: "purple"},
    
					                {string: 5, fret: 7, color: "silver"},
					                {string: 5, fret: 9, color: "orange"},
					                {string: 5, fret: 10, color: "red"},
    
					                {string: 6, fret: 6, color: "yellow"},
					                {string: 6, fret: 8, color: "purple"},
					                {string: 6, fret: 10, color: "blue"}
					            ]
					        },
						    {
					            title: "2. G Mel-min - Position 2 (10th fret 10th Pos.)",
					            notes: [
					                {string: 1, fret: 10, color: "blue"},
					                {string: 1, fret: 12, color: "silver"},
					                {string: 1, fret: 14, color: "orange"},
    
					                {string: 2, fret: 10, color: "green"},
					                {string: 2, fret: 11, color: "yellow"},
					                {string: 2, fret: 13, color: "purple"},
    
					                {string: 3, fret: 11, color: "orange"},
					                {string: 3, fret: 12, color: "red"},
    
					                {string: 4, fret: 10, color: "purple"},
					                {string: 4, fret: 12, color: "blue"},
					                {string: 4, fret: 14, color: "silver"},
    
					                {string: 5, fret: 10, color: "red"},
					                {string: 5, fret: 12, color: "green"},
					                {string: 5, fret: 13, color: "yellow"},
    
					                {string: 6, fret: 10, color: "blue"},
					                {string: 6, fret: 12, color: "silver"},
					                {string: 6, fret: 14, color: "orange"}
					            ]
					        },
							{   
					            title: "3. G Mel-min - Position 3 (15th fret/12th Pos.)",
					            notes: [
					                {string: 1, fret: 12, color: "silver"},
					                {string: 1, fret: 14, color: "orange"},
					                {string: 1, fret: 15, color: "red"},
    
					                {string: 2, fret: 13, color: "purple"},
					                {string: 2, fret: 15, color: "blue"},
    
					                {string: 3, fret: 12, color: "red"},
					                {string: 3, fret: 14, color: "green"},
									{string: 3, fret: 15, color: "yellow"},
    
					                {string: 4, fret: 12, color: "blue"},
					                {string: 4, fret: 14, color: "silver"},
					                {string: 4, fret: 16, color: "orange"},
    
					                {string: 5, fret: 12, color: "green"},
					                {string: 5, fret: 13, color: "yellow"},
					                {string: 5, fret: 15, color: "purple"},
    
					                {string: 6, fret: 12, color: "silver"},
					                {string: 6, fret: 14, color: "orange"},
					                {string: 6, fret: 15, color: "red"}
					            ]
					        },
							{
					            title: "4. G Mel-min - Position 4 3rd fret/1st Pos.)",
					            notes: [
					                {string: 1, fret: 2, color: "orange"},
					                {string: 1, fret: 3, color: "red"},
					                {string: 1, fret: 5, color: "green"},
    
					                {string: 2, fret: 3, color: "blue"},
					                {string: 2, fret: 5, color: "silver"},
    
					                {string: 3, fret: 2, color: "green"},
					                {string: 3, fret: 3, color: "yellow"},
					                {string: 3, fret: 5, color: "purple"},
    
					                {string: 4, fret: 2, color: "silver"},
					                {string: 4, fret: 4, color: "orange"},
					                {string: 4, fret: 5, color: "red"},
    
					                {string: 5, fret: 2, color: "yellow"},
					                {string: 5, fret: 3, color: "purple"},
					                {string: 5, fret: 5, color: "blue"},
    
					                {string: 6, fret: 2, color: "orange"},
					                {string: 6, fret: 3, color: "red"},
					                {string: 6, fret: 5, color: "green"}
					            ]
					        },
							{ 
					            title: "5. G Mel-min - Position 5 5th fret 5th pos.)",
					            notes: [
					                {string: 1, fret: 5, color: "green"},
					                {string: 1, fret: 6, color: "yellow"},
					                {string: 1, fret: 8, color: "purple"},
    
					                {string: 2, fret: 5, color: "silver"},
					                {string: 2, fret: 7, color: "orange"},
									{string: 2, fret: 8, color: "red"},
			
									{string: 3, fret: 5, color: "purple"},
					                {string: 3, fret: 7, color: "blue"},
    
					                {string: 4, fret: 5, color: "red"},
					                {string: 4, fret: 7, color: "green"},
									{string: 4, fret: 8, color: "yellow"},
    
					                {string: 5, fret: 5, color: "blue"},
					                {string: 5, fret: 7, color: "silver"},
									{string: 5, fret: 9, color: "orange"},
			
					                {string: 6, fret: 5, color: "green"},
					                {string: 6, fret: 6, color: "yellow"},
					                {string: 6, fret: 8, color: "purple"}
						        ]
						    }
						],
						"DMLmn": [
						    {
					            title: "1. D Mel-min - Position 1 (1st fret/6th Pos.)",
							    notes: [
					                {string: 1, fret: 1, color: "yellow"},
					                {string: 1, fret: 3, color: "purple"},
					                {string: 1, fret: 5, color: "blue"},

					                {string: 2, fret: 2, color: "orange"},
					                {string: 2, fret: 3, color: "red"},
					                {string: 2, fret: 5, color: "green"},

					                {string: 3, fret: 2, color: "blue"},
					                {string: 3, fret: 4, color: "silver"},

					                {string: 4, fret: 2, color: "green"},
					                {string: 4, fret: 3, color: "yellow"},
					                {string: 4, fret: 5, color: "purple"},

					                {string: 5, fret: 2, color: "silver"},
					                {string: 5, fret: 4, color: "orange"},
					                {string: 5, fret: 5, color: "red"},

					                {string: 6, fret: 1, color: "yellow"},
					                {string: 6, fret: 3, color: "purple"},
					                {string: 6, fret: 5, color: "blue"}
					            ]
					        },
						    {
					            title: "2. D Mel-min - Position 2 (5th fret 5th Pos.)",
					            notes: [
					                {string: 1, fret: 5, color: "blue"},
					                {string: 1, fret: 7, color: "silver"},
					                {string: 1, fret: 9, color: "orange"},

					                {string: 2, fret: 5, color: "green"},
					                {string: 2, fret: 6, color: "yellow"},
					                {string: 2, fret: 8, color: "purple"},

					                {string: 3, fret: 6, color: "orange"},
					                {string: 3, fret: 7, color: "red"},

					                {string: 4, fret: 5, color: "purple"},
					                {string: 4, fret: 7, color: "blue"},
					                {string: 4, fret: 9, color: "silver"},

					                {string: 5, fret: 5, color: "red"},
					                {string: 5, fret: 7, color: "green"},
					                {string: 5, fret: 8, color: "yellow"},

					                {string: 6, fret: 5, color: "blue"},
					                {string: 6, fret: 7, color: "silver"},
					                {string: 6, fret: 9, color: "orange"}
					            ]
					        },
							{   
					            title: "3. D Mel-min - Position 3 (10th fret 7th Pos.)",
					            notes: [
					                {string: 1, fret: 7, color: "silver"},
					                {string: 1, fret: 9, color: "orange"},
					                {string: 1, fret: 10, color: "red"},

					                {string: 2, fret: 8, color: "purple"},
					                {string: 2, fret: 10, color: "blue"},

					                {string: 3, fret: 7, color: "red"},
					                {string: 3, fret: 9, color: "green"},
									{string: 3, fret: 10, color: "yellow"},

					                {string: 4, fret: 7, color: "blue"},
					                {string: 4, fret: 9, color: "silver"},
					                {string: 4, fret: 11, color: "orange"},

					                {string: 5, fret: 7, color: "green"},
					                {string: 5, fret: 8, color: "yellow"},
					                {string: 5, fret: 10, color: "purple"},

					                {string: 6, fret: 7, color: "silver"},
					                {string: 6, fret: 9, color: "orange"},
					                {string: 6, fret: 10, color: "red"}
					            ]
					        },
							{
					            title: "4. D Mel-min - Position 4 10th fret/8th Pos.)",
					            notes: [
					                {string: 1, fret: 9, color: "orange"},
					                {string: 1, fret: 10, color: "red"},
					                {string: 1, fret: 12, color: "green"},

					                {string: 2, fret: 10, color: "blue"},
					                {string: 2, fret: 12, color: "silver"},

					                {string: 3, fret: 9, color: "green"},
					                {string: 3, fret: 10, color: "yellow"},
					                {string: 3, fret: 12, color: "purple"},

					                {string: 4, fret: 9, color: "silver"},
					                {string: 4, fret: 11, color: "orange"},
					                {string: 4, fret: 12, color: "red"},

					                {string: 5, fret: 8, color: "yellow"},
					                {string: 5, fret: 10, color: "purple"},
					                {string: 5, fret: 12, color: "blue"},

					                {string: 6, fret: 9, color: "orange"},
					                {string: 6, fret: 10, color: "red"},
					                {string: 6, fret: 12, color: "green"}
					            ]
					        },
							{ 
					            title: "5. D Mel-min - Position 5 12th fret 12th pos.)",
					            notes: [
					                {string: 1, fret: 12, color: "green"},
					                {string: 1, fret: 13, color: "yellow"},
					                {string: 1, fret: 15, color: "purple"},

					                {string: 2, fret: 12, color: "silver"},
					                {string: 2, fret: 14, color: "orange"},
									{string: 2, fret: 15, color: "red"},
		
									{string: 3, fret: 12, color: "purple"},
					                {string: 3, fret: 14, color: "blue"},

					                {string: 4, fret: 12, color: "red"},
					                {string: 4, fret: 14, color: "green"},
									{string: 4, fret: 15, color: "yellow"},

					                {string: 5, fret: 12, color: "blue"},
					                {string: 5, fret: 14, color: "silver"},
									{string: 5, fret: 16, color: "orange"},
		
					                {string: 6, fret: 12, color: "green"},
					                {string: 6, fret: 13, color: "yellow"},
					                {string: 6, fret: 15, color: "purple"}
					        ]
					    }
					],
					"AHMmn": [
					    {
					            title: "1. A Harm-min - Position 1 (12th fret/8th Pos.)",
							    notes: [
					                {string: 1, fret: 8, color: "yellow"},
					                {string: 1, fret: 10, color: "purple"},
					                {string: 1, fret: 12, color: "blue"},

					                {string: 2, fret: 9, color: "orange"},
					                {string: 2, fret: 10, color: "red"},
					                {string: 2, fret: 12, color: "green"},

					                {string: 3, fret: 9, color: "blue"},
					                {string: 3, fret: 10, color: "silver"},

					                {string: 4, fret: 9, color: "green"},
					                {string: 4, fret: 10, color: "yellow"},
					                {string: 4, fret: 12, color: "purple"},

					                {string: 5, fret: 8, color: "silver"},
					                {string: 5, fret: 11, color: "orange"},
					                {string: 5, fret: 12, color: "red"},

					                {string: 6, fret: 8, color: "yellow"},
					                {string: 6, fret: 10, color: "purple"},
					                {string: 6, fret: 12, color: "blue"}
					            ]
					        },
						    {
					            title: "2. A Harm-min - Position 2 (12th fret 12th Pos.)",
					            notes: [
					                {string: 1, fret: 12, color: "blue"},
					                {string: 1, fret: 13, color: "silver"},
					                {string: 1, fret: 16, color: "orange"},

					                {string: 2, fret: 12, color: "green"},
					                {string: 2, fret: 13, color: "yellow"},
					                {string: 2, fret: 15, color: "purple"},

					                {string: 3, fret: 13, color: "orange"},
					                {string: 3, fret: 14, color: "red"},

					                {string: 4, fret: 12, color: "purple"},
					                {string: 4, fret: 14, color: "blue"},
					                {string: 4, fret: 15, color: "silver"},

					                {string: 5, fret: 12, color: "red"},
					                {string: 5, fret: 14, color: "green"},
					                {string: 5, fret: 15, color: "yellow"},

					                {string: 6, fret: 12, color: "blue"},
					                {string: 6, fret: 13, color: "silver"},
					                {string: 6, fret: 16, color: "orange"}
					            ]
					        },
							{   
					            title: "3. A Harm-min - Position 3 (5th fret 1st Pos.)",
					            notes: [
					                {string: 1, fret: 1, color: "silver"},
					                {string: 1, fret: 4, color: "orange"},
					                {string: 1, fret: 5, color: "red"},

					                {string: 2, fret: 1, color: "yellow"},
					                {string: 2, fret: 3, color: "purple"},
									{string: 2, fret: 5, color: "blue"},

					                {string: 3, fret: 1, color: "orange"},
					                {string: 3, fret: 2, color: "red"},
									{string: 3, fret: 4, color: "green"},

					                {string: 4, fret: 2, color: "blue"},
					                {string: 4, fret: 3, color: "silver"},

					                {string: 5, fret: 2, color: "green"},
					                {string: 5, fret: 3, color: "yellow"},
									{string: 5, fret: 5, color: "purple"},

					                {string: 6, fret: 1, color: "silver"},
					                {string: 6, fret: 4, color: "orange"},
					                {string: 6, fret: 5, color: "red"}
					            ]
					        },
							{
					             title: "4. A Harm-min - Position 4 (5th fret/4th Pos.)",
								 notes: [
					                {string: 1, fret: 4, color: "orange"},
					                {string: 1, fret: 5, color: "red"},
					                {string: 1, fret: 7, color: "green"},

					                {string: 2, fret: 5, color: "blue"},
					                {string: 2, fret: 6, color: "silver"},

					                {string: 3, fret: 4, color: "green"},
					                {string: 3, fret: 5, color: "yellow"},
					                {string: 3, fret: 7, color: "purple"},

					                {string: 4, fret: 6, color: "orange"},
					                {string: 4, fret: 7, color: "red"},

					                {string: 5, fret: 5, color: "purple"},
					                {string: 5, fret: 7, color: "blue"},
					                {string: 5, fret: 8, color: "silver"},

					                {string: 6, fret: 5, color: "red"},
					                {string: 6, fret: 7, color: "green"},
					                {string: 6, fret: 8, color: "yellow"}
					            ]
					        },
							{ 
					            title: "5. A Harm-min - Position 5 (7th fret 7th pos.)",
					            notes: [
					                {string: 1, fret: 7, color: "green"},
					                {string: 1, fret: 8, color: "yellow"},
					                {string: 1, fret: 10, color: "purple"},

					                {string: 2, fret: 9, color: "orange"},
									{string: 2, fret: 10, color: "red"},

									{string: 3, fret: 7, color: "purple"},
					                {string: 3, fret: 9, color: "blue"},
									{string: 3, fret: 10, color: "silver"},

					                {string: 4, fret: 7, color: "red"},
					                {string: 4, fret: 9, color: "green"},
									{string: 4, fret: 10, color: "yellow"},

					                {string: 5, fret: 7, color: "blue"},
					                {string: 5, fret: 8, color: "silver"},
									{string: 5, fret: 11, color: "orange"},

					                {string: 6, fret: 7, color: "green"},
					                {string: 6, fret: 8, color: "yellow"},
					                {string: 6, fret: 10, color: "purple"}
					        ]
					    }
					],
					"EHMmn": [
					    {
					            title: "1. E Harm-min - Position 1 (7th fret/3rd Pos.)",
							    notes: [
					                {string: 1, fret: 3, color: "yellow"},
					                {string: 1, fret: 5, color: "purple"},
					                {string: 1, fret: 7, color: "blue"},

					                {string: 2, fret: 4, color: "orange"},
					                {string: 2, fret: 5, color: "red"},
					                {string: 2, fret: 7, color: "green"},

					                {string: 3, fret: 4, color: "blue"},
					                {string: 3, fret: 5, color: "silver"},

					                {string: 4, fret: 4, color: "green"},
					                {string: 4, fret: 5, color: "yellow"},
					                {string: 4, fret: 7, color: "purple"},

					                {string: 5, fret: 3, color: "silver"},
					                {string: 5, fret: 6, color: "orange"},
					                {string: 5, fret: 7, color: "red"},

					                {string: 6, fret: 3, color: "yellow"},
					                {string: 6, fret: 5, color: "purple"},
					                {string: 6, fret: 7, color: "blue"}
					            ]
					        },
						    {
					            title: "2. E Harm-min - Position 2 (7th fret 7th Pos.)",
					            notes: [
					                {string: 1, fret: 7, color: "blue"},
					                {string: 1, fret: 8, color: "silver"},
					                {string: 1, fret: 11, color: "orange"},

					                {string: 2, fret: 7, color: "green"},
					                {string: 2, fret: 8, color: "yellow"},
					                {string: 2, fret: 10, color: "purple"},

					                {string: 3, fret: 8, color: "orange"},
					                {string: 3, fret: 9, color: "red"},

					                {string: 4, fret: 7, color: "purple"},
					                {string: 4, fret: 9, color: "blue"},
					                {string: 4, fret: 10, color: "silver"},

					                {string: 5, fret: 7, color: "red"},
					                {string: 5, fret: 9, color: "green"},
					                {string: 5, fret: 10, color: "yellow"},

					                {string: 6, fret: 7, color: "blue"},
					                {string: 6, fret: 8, color: "silver"},
					                {string: 6, fret: 11, color: "orange"}
					            ]
					        },
							{   
					            title: "3. E Harm-min - Position 3 (12th fret 8th Pos.)",
					            notes: [
					                {string: 1, fret: 8, color: "silver"},
					                {string: 1, fret: 11, color: "orange"},
					                {string: 1, fret: 12, color: "red"},

					                {string: 2, fret: 8, color: "yellow"},
					                {string: 2, fret: 10, color: "purple"},
									{string: 2, fret: 12, color: "blue"},

					                {string: 3, fret: 8, color: "orange"},
					                {string: 3, fret: 9, color: "red"},
									{string: 3, fret: 11, color: "green"},

					                {string: 4, fret: 9, color: "blue"},
					                {string: 4, fret: 10, color: "silver"},

					                {string: 5, fret: 9, color: "green"},
					                {string: 5, fret: 10, color: "yellow"},
									{string: 5, fret: 12, color: "purple"},

					                {string: 6, fret: 8, color: "silver"},
					                {string: 6, fret: 11, color: "orange"},
					                {string: 6, fret: 12, color: "red"}
					            ]
					        },
							{
					             title: "4. E Harm-min - Position 4 (12th fret 11th Pos.)",
								 notes: [
					                {string: 1, fret: 11, color: "orange"},
					                {string: 1, fret: 12, color: "red"},
					                {string: 1, fret: 14, color: "green"},

					                {string: 2, fret: 12, color: "blue"},
					                {string: 2, fret: 13, color: "silver"},

					                {string: 3, fret: 11, color: "green"},
					                {string: 3, fret: 12, color: "yellow"},
					                {string: 3, fret: 14, color: "purple"},

					                {string: 4, fret: 13, color: "orange"},
					                {string: 4, fret: 14, color: "red"},

					                {string: 5, fret: 12, color: "purple"},
					                {string: 5, fret: 14, color: "blue"},
					                {string: 5, fret: 15, color: "silver"},

					                {string: 6, fret: 12, color: "red"},
					                {string: 6, fret: 14, color: "green"},
					                {string: 6, fret: 15, color: "yellow"}
					            ]
					        },
							{ 
					            title: "5. E Harm-min - Position 5 (2ond fret 2ond pos.)",
					            notes: [
					                {string: 1, fret: 2, color: "green"},
					                {string: 1, fret: 3, color: "yellow"},
					                {string: 1, fret: 5, color: "purple"},

					                {string: 2, fret: 4, color: "orange"},
									{string: 2, fret: 5, color: "red"},

									{string: 3, fret: 2, color: "purple"},
					                {string: 3, fret: 4, color: "blue"},
									{string: 3, fret: 5, color: "silver"},

					                {string: 4, fret: 2, color: "red"},
					                {string: 4, fret: 4, color: "green"},
									{string: 4, fret: 5, color: "yellow"},

					                {string: 5, fret: 2, color: "blue"},
					                {string: 5, fret: 3, color: "silver"},
									{string: 5, fret: 6, color: "orange"},

					                {string: 6, fret: 2, color: "green"},
					                {string: 6, fret: 3, color: "yellow"},
					                {string: 6, fret: 5, color: "purple"}
					        ]
					    }
					],
					"BHMmn": [
					    {
					            title: "1. B Harm-min - Position 1 (14th fret/10 Pos.)",
							    notes: [
					                {string: 1, fret: 10, color: "yellow"},
					                {string: 1, fret: 12, color: "purple"},
					                {string: 1, fret: 14, color: "blue"},

					                {string: 2, fret: 11, color: "orange"},
					                {string: 2, fret: 12, color: "red"},
					                {string: 2, fret: 14, color: "green"},

					                {string: 3, fret: 11, color: "blue"},
					                {string: 3, fret: 12, color: "silver"},

					                {string: 4, fret: 11, color: "green"},
					                {string: 4, fret: 12, color: "yellow"},
					                {string: 4, fret: 14, color: "purple"},

					                {string: 5, fret: 10, color: "silver"},
					                {string: 5, fret: 13, color: "orange"},
					                {string: 5, fret: 14, color: "red"},

					                {string: 6, fret: 10, color: "yellow"},
					                {string: 6, fret: 12, color: "purple"},
					                {string: 6, fret: 14, color: "blue"}
					            ]
					        },
						    {
					            title: "2. B Harm-min - Position 2 (2ond fret 2ond Pos.)",
					            notes: [
					                {string: 1, fret: 2, color: "blue"},
					                {string: 1, fret: 3, color: "silver"},
					                {string: 1, fret: 6, color: "orange"},

					                {string: 2, fret: 2, color: "green"},
					                {string: 2, fret: 3, color: "yellow"},
					                {string: 2, fret: 5, color: "purple"},

					                {string: 3, fret: 3, color: "orange"},
					                {string: 3, fret: 4, color: "red"},

					                {string: 4, fret: 2, color: "purple"},
					                {string: 4, fret: 4, color: "blue"},
					                {string: 4, fret: 5, color: "silver"},

					                {string: 5, fret: 2, color: "red"},
					                {string: 5, fret: 4, color: "green"},
					                {string: 5, fret: 5, color: "yellow"},

					                {string: 6, fret: 2, color: "blue"},
					                {string: 6, fret: 3, color: "silver"},
					                {string: 6, fret: 6, color: "orange"}
					            ]
					        },
							{   
					            title: "3. B Harm-min - Position 3 (7th fret 3rd Pos.)",
					            notes: [
					                {string: 1, fret: 3, color: "silver"},
					                {string: 1, fret: 6, color: "orange"},
					                {string: 1, fret: 7, color: "red"},

					                {string: 2, fret: 3, color: "yellow"},
					                {string: 2, fret: 5, color: "purple"},
									{string: 2, fret: 7, color: "blue"},

					                {string: 3, fret: 3, color: "orange"},
					                {string: 3, fret: 4, color: "red"},
									{string: 3, fret: 6, color: "green"},

					                {string: 4, fret: 4, color: "blue"},
					                {string: 4, fret: 5, color: "silver"},

					                {string: 5, fret: 4, color: "green"},
					                {string: 5, fret: 5, color: "yellow"},
									{string: 5, fret: 7, color: "purple"},

					                {string: 6, fret: 3, color: "silver"},
					                {string: 6, fret: 6, color: "orange"},
					                {string: 6, fret: 7, color: "red"}
					            ]
					        },
							{
					             title: "4. B Harm-min - Position 4 (7th fret 6th Pos.)",
								 notes: [
					                {string: 1, fret: 6, color: "orange"},
					                {string: 1, fret: 7, color: "red"},
					                {string: 1, fret: 9, color: "green"},

					                {string: 2, fret: 7, color: "blue"},
					                {string: 2, fret: 8, color: "silver"},

					                {string: 3, fret: 6, color: "green"},
					                {string: 3, fret: 7, color: "yellow"},
					                {string: 3, fret: 9, color: "purple"},

					                {string: 4, fret: 8, color: "orange"},
					                {string: 4, fret: 9, color: "red"},

					                {string: 5, fret: 7, color: "purple"},
					                {string: 5, fret: 9, color: "blue"},
					                {string: 5, fret: 10, color: "silver"},

					                {string: 6, fret: 7, color: "red"},
					                {string: 6, fret: 9, color: "green"},
					                {string: 6, fret: 10, color: "yellow"}
					            ]
					        },
							{ 
					            title: "5. B Harm-min - Position 5 (9th fret 9th pos.)",
					            notes: [
					                {string: 1, fret: 9, color: "green"},
					                {string: 1, fret: 10, color: "yellow"},
					                {string: 1, fret: 12, color: "purple"},

					                {string: 2, fret: 11, color: "orange"},
									{string: 2, fret: 12, color: "red"},

									{string: 3, fret: 9, color: "purple"},
					                {string: 3, fret: 11, color: "blue"},
									{string: 3, fret: 12, color: "silver"},

					                {string: 4, fret: 9, color: "red"},
					                {string: 4, fret: 11, color: "green"},
									{string: 4, fret: 12, color: "yellow"},

					                {string: 5, fret: 9, color: "blue"},
					                {string: 5, fret: 10, color: "silver"},
									{string: 5, fret: 13, color: "orange"},

					                {string: 6, fret: 9, color: "green"},
					                {string: 6, fret: 10, color: "yellow"},
					                {string: 6, fret: 12, color: "purple"}
					        ]
					    }
					],
					"F#HMmn": [
					    {
					            title: "1. F# Harm-min - Position 1 (9th fret/5th Pos.)",
							    notes: [
					                {string: 1, fret: 5, color: "yellow"},
					                {string: 1, fret: 7, color: "purple"},
					                {string: 1, fret: 9, color: "blue"},

					                {string: 2, fret: 6, color: "orange"},
					                {string: 2, fret: 7, color: "red"},
					                {string: 2, fret: 9, color: "green"},

					                {string: 3, fret: 6, color: "blue"},
					                {string: 3, fret: 7, color: "silver"},

					                {string: 4, fret: 6, color: "green"},
					                {string: 4, fret: 7, color: "yellow"},
					                {string: 4, fret: 9, color: "purple"},

					                {string: 5, fret: 6, color: "silver"},
					                {string: 5, fret: 8, color: "orange"},
					                {string: 5, fret: 9, color: "red"},

					                {string: 6, fret: 5, color: "yellow"},
					                {string: 6, fret: 7, color: "purple"},
					                {string: 6, fret: 9, color: "blue"}
					            ]
					        },
						    {
					            title: "2. F# Harm-min - Position 2 (9th fret 9th Pos.)",
					            notes: [
					                {string: 1, fret: 9, color: "blue"},
					                {string: 1, fret: 10, color: "silver"},
					                {string: 1, fret: 13, color: "orange"},

					                {string: 2, fret: 9, color: "green"},
					                {string: 2, fret: 10, color: "yellow"},
					                {string: 2, fret: 12, color: "purple"},

					                {string: 3, fret: 10, color: "orange"},
					                {string: 3, fret: 11, color: "red"},

					                {string: 4, fret: 9, color: "purple"},
					                {string: 4, fret: 11, color: "blue"},
					                {string: 4, fret: 12, color: "silver"},

					                {string: 5, fret: 9, color: "red"},
					                {string: 5, fret: 11, color: "green"},
					                {string: 5, fret: 12, color: "yellow"},

					                {string: 6, fret: 9, color: "blue"},
					                {string: 6, fret: 10, color: "silver"},
					                {string: 6, fret: 13, color: "orange"}
					            ]
					        },
							{   
					            title: "3. F# Harm-min - Position 3 (14th fret 10th Pos.)",
					            notes: [
					                {string: 1, fret: 10, color: "silver"},
					                {string: 1, fret: 13, color: "orange"},
					                {string: 1, fret: 14, color: "red"},

					                {string: 2, fret: 10, color: "yellow"},
					                {string: 2, fret: 12, color: "purple"},
									{string: 2, fret: 14, color: "blue"},

					                {string: 3, fret: 10, color: "orange"},
					                {string: 3, fret: 11, color: "red"},
									{string: 3, fret: 13, color: "green"},

					                {string: 4, fret: 11, color: "blue"},
					                {string: 4, fret: 12, color: "silver"},

					                {string: 5, fret: 11, color: "green"},
					                {string: 5, fret: 12, color: "yellow"},
									{string: 5, fret: 14, color: "purple"},

					                {string: 6, fret: 10, color: "silver"},
					                {string: 6, fret: 13, color: "orange"},
					                {string: 6, fret: 14, color: "red"}
					            ]
					        },
							{
					             title: "4. F# Harm-min - Position 4 (2ond fret 1st Pos.)",
								 notes: [
					                {string: 1, fret: 1, color: "orange"},
					                {string: 1, fret: 2, color: "red"},
					                {string: 1, fret: 4, color: "green"},

					                {string: 2, fret: 2, color: "blue"},
					                {string: 2, fret: 3, color: "silver"},

					                {string: 3, fret: 1, color: "green"},
					                {string: 3, fret: 2, color: "yellow"},
					                {string: 3, fret: 4, color: "purple"},

					                {string: 4, fret: 3, color: "orange"},
					                {string: 4, fret: 4, color: "red"},

					                {string: 5, fret: 2, color: "purple"},
					                {string: 5, fret: 4, color: "blue"},
					                {string: 5, fret: 5, color: "silver"},

					                {string: 6, fret: 2, color: "red"},
					                {string: 6, fret: 4, color: "green"},
					                {string: 6, fret: 5, color: "yellow"}
					            ]
					        },
							{ 
					            title: "5. F# Harm-min - Position 5 (4th fret 4th pos.)",
					            notes: [
					                {string: 1, fret: 4, color: "green"},
					                {string: 1, fret: 5, color: "yellow"},
					                {string: 1, fret: 7, color: "purple"},

					                {string: 2, fret: 6, color: "orange"},
									{string: 2, fret: 7, color: "red"},

									{string: 3, fret: 4, color: "purple"},
					                {string: 3, fret: 6, color: "blue"},
									{string: 3, fret: 7, color: "silver"},

					                {string: 4, fret: 4, color: "red"},
					                {string: 4, fret: 6, color: "green"},
									{string: 4, fret: 7, color: "yellow"},

					                {string: 5, fret: 4, color: "blue"},
					                {string: 5, fret: 5, color: "silver"},
									{string: 5, fret: 8, color: "orange"},

					                {string: 6, fret: 4, color: "green"},
					                {string: 6, fret: 5, color: "yellow"},
					                {string: 6, fret: 7, color: "purple"}
						        ]
						    }
						],
						"C#HMmn": [
						    {
						            title: "1. C# Harm-min - Position 1 (16th fret/12th Pos.)",
								    notes: [
						                {string: 1, fret: 12, color: "yellow"},
						                {string: 1, fret: 14, color: "purple"},
						                {string: 1, fret: 16, color: "blue"},

						                {string: 2, fret: 13, color: "orange"},
						                {string: 2, fret: 14, color: "red"},
						                {string: 2, fret: 16, color: "green"},

						                {string: 3, fret: 13, color: "blue"},
						                {string: 3, fret: 14, color: "silver"},

						                {string: 4, fret: 13, color: "green"},
						                {string: 4, fret: 14, color: "yellow"},
						                {string: 4, fret: 16, color: "purple"},

						                {string: 5, fret: 12, color: "silver"},
						                {string: 5, fret: 15, color: "orange"},
						                {string: 5, fret: 16, color: "red"},

						                {string: 6, fret: 12, color: "yellow"},
						                {string: 6, fret: 14, color: "purple"},
						                {string: 6, fret: 16, color: "blue"}
						            ]
						        },
							    {
						            title: "2. C# Harm-min - Position 2 (4th fret 4th Pos.)",
						            notes: [
						                {string: 1, fret: 4, color: "blue"},
						                {string: 1, fret: 5, color: "silver"},
						                {string: 1, fret: 8, color: "orange"},

						                {string: 2, fret: 4, color: "green"},
						                {string: 2, fret: 5, color: "yellow"},
						                {string: 2, fret: 7, color: "purple"},

						                {string: 3, fret: 5, color: "orange"},
						                {string: 3, fret: 6, color: "red"},

						                {string: 4, fret: 4, color: "purple"},
						                {string: 4, fret: 6, color: "blue"},
						                {string: 4, fret: 7, color: "silver"},

						                {string: 5, fret: 4, color: "red"},
						                {string: 5, fret: 6, color: "green"},
						                {string: 5, fret: 7, color: "yellow"},

						                {string: 6, fret: 4, color: "blue"},
						                {string: 6, fret: 5, color: "silver"},
						                {string: 6, fret: 8, color: "orange"}
						            ]
						        },
								{   
						            title: "3. C# Harm-min - Position 3 (9th fret 5th Pos.)",
						            notes: [
						                {string: 1, fret: 5, color: "silver"},
						                {string: 1, fret: 8, color: "orange"},
						                {string: 1, fret: 9, color: "red"},

						                {string: 2, fret: 5, color: "yellow"},
						                {string: 2, fret: 7, color: "purple"},
										{string: 2, fret: 9, color: "blue"},

						                {string: 3, fret: 5, color: "orange"},
						                {string: 3, fret: 6, color: "red"},
										{string: 3, fret: 8, color: "green"},

						                {string: 4, fret: 6, color: "blue"},
						                {string: 4, fret: 7, color: "silver"},

						                {string: 5, fret: 6, color: "green"},
						                {string: 5, fret: 7, color: "yellow"},
										{string: 5, fret: 9, color: "purple"},

						                {string: 6, fret: 5, color: "silver"},
						                {string: 6, fret: 8, color: "orange"},
						                {string: 6, fret: 9, color: "red"}
						            ]
						        },
								{
						            title: "4. C# Harm-min - Position 4 (9th fret/8th Pos.)",
		
						            notes: [
						                {string: 1, fret: 8, color: "orange"},
						                {string: 1, fret: 9, color: "red"},
						                {string: 1, fret: 11, color: "green"},

						                {string: 2, fret: 9, color: "blue"},
						                {string: 2, fret: 10, color: "silver"},

						                {string: 3, fret: 8, color: "green"},
						                {string: 3, fret: 9, color: "yellow"},
						                {string: 3, fret: 11, color: "purple"},

						                {string: 4, fret: 10, color: "orange"},
						                {string: 4, fret: 11, color: "red"},

						                {string: 5, fret: 9, color: "purple"},
						                {string: 5, fret: 11, color: "blue"},
						                {string: 5, fret: 12, color: "silver"},

						                {string: 6, fret: 9, color: "red"},
						                {string: 6, fret: 11, color: "green"},
						                {string: 6, fret: 12, color: "yellow"}
						            ]
						        },
								{ 
						            title: "5. C# Harm-min - Position 5 (11th fret 11th pos.)",
						            notes: [
						                {string: 1, fret: 11, color: "green"},
						                {string: 1, fret: 12, color: "yellow"},
						                {string: 1, fret: 14, color: "purple"},

						                {string: 2, fret: 13, color: "orange"},
										{string: 2, fret: 14, color: "red"},

										{string: 3, fret: 11, color: "purple"},
						                {string: 3, fret: 13, color: "blue"},
										{string: 3, fret: 14, color: "silver"},

						                {string: 4, fret: 11, color: "red"},
						                {string: 4, fret: 13, color: "green"},
										{string: 4, fret: 14, color: "yellow"},

						                {string: 5, fret: 11, color: "blue"},
						                {string: 5, fret: 12, color: "silver"},
										{string: 5, fret: 15, color: "orange"},

						                {string: 6, fret: 11, color: "green"},
						                {string: 6, fret: 12, color: "yellow"},
						                {string: 6, fret: 14, color: "purple"}
						        ]
						    }
						],
						"C#HMmn": [
						    {
						            title: "1. C# Harm-min - Position 1 (16th fret/12th Pos.)",
								    notes: [
						                {string: 1, fret: 12, color: "yellow"},
						                {string: 1, fret: 14, color: "purple"},
						                {string: 1, fret: 16, color: "blue"},

						                {string: 2, fret: 13, color: "orange"},
						                {string: 2, fret: 14, color: "red"},
						                {string: 2, fret: 16, color: "green"},

						                {string: 3, fret: 13, color: "blue"},
						                {string: 3, fret: 14, color: "silver"},

						                {string: 4, fret: 13, color: "green"},
						                {string: 4, fret: 14, color: "yellow"},
						                {string: 4, fret: 16, color: "purple"},

						                {string: 5, fret: 12, color: "silver"},
						                {string: 5, fret: 15, color: "orange"},
						                {string: 5, fret: 16, color: "red"},

						                {string: 6, fret: 12, color: "yellow"},
						                {string: 6, fret: 14, color: "purple"},
						                {string: 6, fret: 16, color: "blue"}
						            ]
						        },
							    {
						            title: "2. C# Harm-min - Position 2 (4th fret 4th Pos.)",
						            notes: [
						                {string: 1, fret: 4, color: "blue"},
						                {string: 1, fret: 5, color: "silver"},
						                {string: 1, fret: 8, color: "orange"},

						                {string: 2, fret: 4, color: "green"},
						                {string: 2, fret: 5, color: "yellow"},
						                {string: 2, fret: 7, color: "purple"},

						                {string: 3, fret: 5, color: "orange"},
						                {string: 3, fret: 6, color: "red"},

						                {string: 4, fret: 4, color: "purple"},
						                {string: 4, fret: 6, color: "blue"},
						                {string: 4, fret: 7, color: "silver"},

						                {string: 5, fret: 4, color: "red"},
						                {string: 5, fret: 6, color: "green"},
						                {string: 5, fret: 7, color: "yellow"},

						                {string: 6, fret: 4, color: "blue"},
						                {string: 6, fret: 5, color: "silver"},
						                {string: 6, fret: 8, color: "orange"}
						            ]
						        },
								{   
						            title: "3. C# Harm-min - Position 3 (9th fret 5th Pos.)",
						            notes: [
						                {string: 1, fret: 5, color: "silver"},
						                {string: 1, fret: 8, color: "orange"},
						                {string: 1, fret: 9, color: "red"},

						                {string: 2, fret: 5, color: "yellow"},
						                {string: 2, fret: 7, color: "purple"},
										{string: 2, fret: 9, color: "blue"},

						                {string: 3, fret: 5, color: "orange"},
						                {string: 3, fret: 6, color: "red"},
										{string: 3, fret: 8, color: "green"},

						                {string: 4, fret: 6, color: "blue"},
						                {string: 4, fret: 7, color: "silver"},

						                {string: 5, fret: 6, color: "green"},
						                {string: 5, fret: 7, color: "yellow"},
										{string: 5, fret: 9, color: "purple"},

						                {string: 6, fret: 5, color: "silver"},
						                {string: 6, fret: 8, color: "orange"},
						                {string: 6, fret: 9, color: "red"}
						            ]
						        },
								{
						            title: "4. C# Harm-min - Position 4 (9th fret/8th Pos.)",
								    notes: [
						                {string: 1, fret: 8, color: "orange"},
						                {string: 1, fret: 9, color: "red"},
						                {string: 1, fret: 11, color: "green"},

						                {string: 2, fret: 9, color: "blue"},
						                {string: 2, fret: 10, color: "silver"},

						                {string: 3, fret: 8, color: "green"},
						                {string: 3, fret: 9, color: "yellow"},
						                {string: 3, fret: 11, color: "purple"},

						                {string: 4, fret: 10, color: "orange"},
						                {string: 4, fret: 11, color: "red"},

						                {string: 5, fret: 9, color: "purple"},
						                {string: 5, fret: 11, color: "blue"},
						                {string: 5, fret: 12, color: "silver"},

						                {string: 6, fret: 9, color: "red"},
						                {string: 6, fret: 11, color: "green"},
						                {string: 6, fret: 12, color: "yellow"}
						            ]
						        },
								{ 
						            title: "5. C# Harm-min - Position 5 (11th fret 11th pos.)",
						            notes: [
						                {string: 1, fret: 11, color: "green"},
						                {string: 1, fret: 12, color: "yellow"},
						                {string: 1, fret: 14, color: "purple"},

						                {string: 2, fret: 13, color: "orange"},
										{string: 2, fret: 14, color: "red"},

										{string: 3, fret: 11, color: "purple"},
						                {string: 3, fret: 13, color: "blue"},
										{string: 3, fret: 14, color: "silver"},

						                {string: 4, fret: 11, color: "red"},
						                {string: 4, fret: 13, color: "green"},
										{string: 4, fret: 14, color: "yellow"},

						                {string: 5, fret: 11, color: "blue"},
						                {string: 5, fret: 12, color: "silver"},
										{string: 5, fret: 15, color: "orange"},

						                {string: 6, fret: 11, color: "green"},
						                {string: 6, fret: 12, color: "yellow"},
						                {string: 6, fret: 14, color: "purple"}
						        ]
						    }
						],
						"G#HMmn": [
						    {
						            title: "1. G# Harm-min - Position 1 (11th fret/7th Pos.)",
								    notes: [
						                {string: 1, fret: 7, color: "yellow"},
						                {string: 1, fret: 9, color: "purple"},
						                {string: 1, fret: 11, color: "blue"},

						                {string: 2, fret: 8, color: "orange"},
						                {string: 2, fret: 9, color: "red"},
						                {string: 2, fret: 11, color: "green"},

						                {string: 3, fret: 8, color: "blue"},
						                {string: 3, fret: 9, color: "silver"},

						                {string: 4, fret: 8, color: "green"},
						                {string: 4, fret: 9, color: "yellow"},
						                {string: 4, fret: 11, color: "purple"},

						                {string: 5, fret: 7, color: "silver"},
						                {string: 5, fret: 10, color: "orange"},
						                {string: 5, fret: 11, color: "red"},

						                {string: 6, fret: 7, color: "yellow"},
						                {string: 6, fret: 9, color: "purple"},
						                {string: 6, fret: 11, color: "blue"}
						            ]
						        },
							    {
						            title: "2. G# Harm-min - Position 2 (11th fret 11th Pos.)",
						            notes: [
						                {string: 1, fret: 11, color: "blue"},
						                {string: 1, fret: 12, color: "silver"},
						                {string: 1, fret: 15, color: "orange"},

						                {string: 2, fret: 11, color: "green"},
						                {string: 2, fret: 12, color: "yellow"},
						                {string: 2, fret: 14, color: "purple"},

						                {string: 3, fret: 12, color: "orange"},
						                {string: 3, fret: 13, color: "red"},

						                {string: 4, fret: 11, color: "purple"},
						                {string: 4, fret: 13, color: "blue"},
						                {string: 4, fret: 14, color: "silver"},

						                {string: 5, fret: 11, color: "red"},
						                {string: 5, fret: 13, color: "green"},
						                {string: 5, fret: 14, color: "yellow"},

						                {string: 6, fret: 11, color: "blue"},
						                {string: 6, fret: 12, color: "silver"},
						                {string: 6, fret: 15, color: "orange"}
						            ]
						        },
								{   
						            title: "3. G# Harm-min - Position 3 (16th fret 12th Pos.)",
						            notes: [
						                {string: 1, fret: 12, color: "silver"},
						                {string: 1, fret: 15, color: "orange"},
						                {string: 1, fret: 16, color: "red"},

						                {string: 2, fret: 12, color: "yellow"},
						                {string: 2, fret: 14, color: "purple"},
										{string: 2, fret: 16, color: "blue"},

						                {string: 3, fret: 12, color: "orange"},
						                {string: 3, fret: 13, color: "red"},
										{string: 3, fret: 15, color: "green"},

						                {string: 4, fret: 13, color: "blue"},
						                {string: 4, fret: 14, color: "silver"},

						                {string: 5, fret: 13, color: "green"},
						                {string: 5, fret: 14, color: "yellow"},
										{string: 5, fret: 16, color: "purple"},

						                {string: 6, fret: 12, color: "silver"},
						                {string: 6, fret: 15, color: "orange"},
						                {string: 6, fret: 16, color: "red"}
						            ]
						        },
								{
						            title: "4. G# Harm-min - Position 4 (4th fret/3rd Pos.)",
									notes: [
						                {string: 1, fret: 3, color: "orange"},
						                {string: 1, fret: 4, color: "red"},
						                {string: 1, fret: 6, color: "green"},

						                {string: 2, fret: 4, color: "blue"},
						                {string: 2, fret: 5, color: "silver"},

						                {string: 3, fret: 3, color: "green"},
						                {string: 3, fret: 4, color: "yellow"},
						                {string: 3, fret: 6, color: "purple"},

						                {string: 4, fret: 5, color: "orange"},
						                {string: 4, fret: 6, color: "red"},

						                {string: 5, fret: 4, color: "purple"},
						                {string: 5, fret: 6, color: "blue"},
						                {string: 5, fret: 7, color: "silver"},

						                {string: 6, fret: 4, color: "red"},
						                {string: 6, fret: 6, color: "green"},
						                {string: 6, fret: 7, color: "yellow"}
						            ]
						        },
								{ 
						            title: "5. G# Harm-min - Position 5 (6th fret 6th pos.)",
						            notes: [
						                {string: 1, fret: 6, color: "green"},
						                {string: 1, fret: 7, color: "yellow"},
						                {string: 1, fret: 9, color: "purple"},

						                {string: 2, fret: 8, color: "orange"},
										{string: 2, fret: 9, color: "red"},

										{string: 3, fret: 6, color: "purple"},
						                {string: 3, fret: 8, color: "blue"},
										{string: 3, fret: 9, color: "silver"},

						                {string: 4, fret: 6, color: "red"},
						                {string: 4, fret: 8, color: "green"},
										{string: 4, fret: 9, color: "yellow"},

						                {string: 5, fret: 6, color: "blue"},
						                {string: 5, fret: 7, color: "silver"},
										{string: 5, fret: 10, color: "orange"},

						                {string: 6, fret: 6, color: "green"},
						                {string: 6, fret: 7, color: "yellow"},
						                {string: 6, fret: 9, color: "purple"}
						        ]
						    }
						],
						"D#HMmn": [
						    {
						            title: "1. D# Harm-min - Position 1 (6th fret/2ond Pos.)",
								    notes: [
						                {string: 1, fret: 2, color: "yellow"},
						                {string: 1, fret: 4, color: "purple"},
						                {string: 1, fret: 6, color: "blue"},

						                {string: 2, fret: 3, color: "orange"},
						                {string: 2, fret: 4, color: "red"},
						                {string: 2, fret: 6, color: "green"},

						                {string: 3, fret: 3, color: "blue"},
						                {string: 3, fret: 4, color: "silver"},

						                {string: 4, fret: 3, color: "green"},
						                {string: 4, fret: 4, color: "yellow"},
						                {string: 4, fret: 6, color: "purple"},

						                {string: 5, fret: 2, color: "silver"},
						                {string: 5, fret: 5, color: "orange"},
						                {string: 5, fret: 6, color: "red"},

						                {string: 6, fret: 2, color: "yellow"},
						                {string: 6, fret: 4, color: "purple"},
						                {string: 6, fret: 6, color: "blue"}
						            ]
						        },
							    {
						            title: "2. D# Harm-min - Position 2 (6th fret 6th Pos.)",
						            notes: [
						                {string: 1, fret: 6, color: "blue"},
						                {string: 1, fret: 7, color: "silver"},
						                {string: 1, fret: 10, color: "orange"},

						                {string: 2, fret: 6, color: "green"},
						                {string: 2, fret: 7, color: "yellow"},
						                {string: 2, fret: 9, color: "purple"},

						                {string: 3, fret: 7, color: "orange"},
						                {string: 3, fret: 8, color: "red"},

						                {string: 4, fret: 6, color: "purple"},
						                {string: 4, fret: 8, color: "blue"},
						                {string: 4, fret: 9, color: "silver"},

						                {string: 5, fret: 6, color: "red"},
						                {string: 5, fret: 8, color: "green"},
						                {string: 5, fret: 9, color: "yellow"},

						                {string: 6, fret: 6, color: "blue"},
						                {string: 6, fret: 7, color: "silver"},
						                {string: 6, fret: 10, color: "orange"}
						            ]
						        },
								{   
						            title: "3. D# Harm-min - Position 3 (11th fret 7th Pos.)",
						            notes: [
						                {string: 1, fret: 7, color: "silver"},
						                {string: 1, fret: 10, color: "orange"},
						                {string: 1, fret: 11, color: "red"},

						                {string: 2, fret: 7, color: "yellow"},
						                {string: 2, fret: 9, color: "purple"},
										{string: 2, fret: 11, color: "blue"},

						                {string: 3, fret: 7, color: "orange"},
						                {string: 3, fret: 8, color: "red"},
										{string: 3, fret: 10, color: "green"},

						                {string: 4, fret: 8, color: "blue"},
						                {string: 4, fret: 9, color: "silver"},

						                {string: 5, fret: 8, color: "green"},
						                {string: 5, fret: 9, color: "yellow"},
										{string: 5, fret: 11, color: "purple"},

						                {string: 6, fret: 7, color: "silver"},
						                {string: 6, fret: 10, color: "orange"},
						                {string: 6, fret: 11, color: "red"}
						            ]
						        },
								{
						            title: "4. D# Harm-min - Position 4 (11th fret/10 Pos.)",
								    notes: [
						                {string: 1, fret: 10, color: "orange"},
						                {string: 1, fret: 11, color: "red"},
						                {string: 1, fret: 13, color: "green"},

						                {string: 2, fret: 11, color: "blue"},
						                {string: 2, fret: 12, color: "silver"},

						                {string: 3, fret: 10, color: "green"},
						                {string: 3, fret: 11, color: "yellow"},
						                {string: 3, fret: 13, color: "purple"},

						                {string: 4, fret: 12, color: "orange"},
						                {string: 4, fret: 13, color: "red"},

						                {string: 5, fret: 11, color: "purple"},
						                {string: 5, fret: 13, color: "blue"},
						                {string: 5, fret: 14, color: "silver"},

						                {string: 6, fret: 11, color: "red"},
						                {string: 6, fret: 13, color: "green"},
						                {string: 6, fret: 14, color: "yellow"}
						            ]
						        },
								{ 
						            title: "5. D# Harm-min - Position 5 (1st fret 1st pos.)",
						            notes: [
						                {string: 1, fret: 1, color: "green"},
						                {string: 1, fret: 2, color: "yellow"},
						                {string: 1, fret: 4, color: "purple"},

						                {string: 2, fret: 3, color: "orange"},
										{string: 2, fret: 4, color: "red"},

										{string: 3, fret: 1, color: "purple"},
						                {string: 3, fret: 3, color: "blue"},
										{string: 3, fret: 4, color: "silver"},

						                {string: 4, fret: 1, color: "red"},
						                {string: 4, fret: 3, color: "green"},
										{string: 4, fret: 4, color: "yellow"},

						                {string: 5, fret: 1, color: "blue"},
						                {string: 5, fret: 2, color: "silver"},
										{string: 5, fret: 5, color: "orange"},

						                {string: 6, fret: 1, color: "green"},
						                {string: 6, fret: 2, color: "yellow"},
						                {string: 6, fret: 4, color: "purple"}
						        ]
						    }
						],
						"A#HMmn": [
						    {
						            title: "1. A# Harm-min - Position 1 (13th fret/9th Pos.)",
								    notes: [
						                {string: 1, fret: 9, color: "yellow"},
						                {string: 1, fret: 11, color: "purple"},
						                {string: 1, fret: 13, color: "blue"},

						                {string: 2, fret: 10, color: "orange"},
						                {string: 2, fret: 11, color: "red"},
						                {string: 2, fret: 13, color: "green"},

						                {string: 3, fret: 10, color: "blue"},
						                {string: 3, fret: 11, color: "silver"},

						                {string: 4, fret: 10, color: "green"},
						                {string: 4, fret: 11, color: "yellow"},
						                {string: 4, fret: 13, color: "purple"},

						                {string: 5, fret: 9, color: "silver"},
						                {string: 5, fret: 12, color: "orange"},
						                {string: 5, fret: 13, color: "red"},

						                {string: 6, fret: 9, color: "yellow"},
						                {string: 6, fret: 11, color: "purple"},
						                {string: 6, fret: 13, color: "blue"}
						            ]
						        },
							    {
						            title: "2. A# Harm-min - Position 2 (1st fret 1st Pos.)",
						            notes: [
						                {string: 1, fret: 1, color: "blue"},
						                {string: 1, fret: 2, color: "silver"},
						                {string: 1, fret: 5, color: "orange"},

						                {string: 2, fret: 1, color: "green"},
						                {string: 2, fret: 2, color: "yellow"},
						                {string: 2, fret: 4, color: "purple"},

						                {string: 3, fret: 2, color: "orange"},
						                {string: 3, fret: 3, color: "red"},

						                {string: 4, fret: 1, color: "purple"},
						                {string: 4, fret: 3, color: "blue"},
						                {string: 4, fret: 4, color: "silver"},

						                {string: 5, fret: 1, color: "red"},
						                {string: 5, fret: 3, color: "green"},
						                {string: 5, fret: 4, color: "yellow"},

						                {string: 6, fret: 1, color: "blue"},
						                {string: 6, fret: 2, color: "silver"},
						                {string: 6, fret: 5, color: "orange"}
						            ]
						        },
								{   
						            title: "3. A# Harm-min - Position 3 (6th fret 2ond Pos.)",
						            notes: [
						                {string: 1, fret: 2, color: "silver"},
						                {string: 1, fret: 5, color: "orange"},
						                {string: 1, fret: 6, color: "red"},

						                {string: 2, fret: 2, color: "yellow"},
						                {string: 2, fret: 4, color: "purple"},
										{string: 2, fret: 6, color: "blue"},

						                {string: 3, fret: 2, color: "orange"},
						                {string: 3, fret: 3, color: "red"},
										{string: 3, fret: 5, color: "green"},

						                {string: 4, fret: 3, color: "blue"},
						                {string: 4, fret: 4, color: "silver"},

						                {string: 5, fret: 3, color: "green"},
						                {string: 5, fret: 4, color: "yellow"},
										{string: 5, fret: 6, color: "purple"},

						                {string: 6, fret: 2, color: "silver"},
						                {string: 6, fret: 5, color: "orange"},
						                {string: 6, fret: 6, color: "red"}
						            ]
						        },
								{
						            title: "4. A# Harm-min - Position 4 (6th fret/5 Pos.)",
								    notes: [
						                {string: 1, fret: 5, color: "orange"},
						                {string: 1, fret: 6, color: "red"},
						                {string: 1, fret: 8, color: "green"},

						                {string: 2, fret: 6, color: "blue"},
						                {string: 2, fret: 7, color: "silver"},

						                {string: 3, fret: 5, color: "green"},
						                {string: 3, fret: 6, color: "yellow"},
						                {string: 3, fret: 8, color: "purple"},

						                {string: 4, fret: 7, color: "orange"},
						                {string: 4, fret: 8, color: "red"},

						                {string: 5, fret: 6, color: "purple"},
						                {string: 5, fret: 8, color: "blue"},
						                {string: 5, fret: 9, color: "silver"},

						                {string: 6, fret: 6, color: "red"},
						                {string: 6, fret: 8, color: "green"},
						                {string: 6, fret: 9, color: "yellow"}
						            ]
						        },
								{ 
						            title: "5. A# Harm-min - Position 5 (8th fret *th pos.)",
						            notes: [
						                {string: 1, fret: 8, color: "green"},
						                {string: 1, fret: 9, color: "yellow"},
						                {string: 1, fret: 11, color: "purple"},

						                {string: 2, fret: 10, color: "orange"},
										{string: 2, fret: 11, color: "red"},

										{string: 3, fret: 8, color: "purple"},
						                {string: 3, fret: 10, color: "blue"},
										{string: 3, fret: 11, color: "silver"},

						                {string: 4, fret: 8, color: "red"},
						                {string: 4, fret: 10, color: "green"},
										{string: 4, fret: 11, color: "yellow"},

						                {string: 5, fret: 8, color: "blue"},
						                {string: 5, fret: 9, color: "silver"},
										{string: 5, fret: 12, color: "orange"},

						                {string: 6, fret: 8, color: "green"},
						                {string: 6, fret: 9, color: "yellow"},
						                {string: 6, fret: 11, color: "purple"}
						        ]
						    }
						],
						"FHMmn": [
						    {
						            title: "1. F Harm-min - Position 1 (8th fret/4th Pos.)",
								    notes: [
						                {string: 1, fret: 4, color: "yellow"},
						                {string: 1, fret: 6, color: "purple"},
						                {string: 1, fret: 8, color: "blue"},

						                {string: 2, fret: 5, color: "orange"},
						                {string: 2, fret: 6, color: "red"},
						                {string: 2, fret: 8, color: "green"},

						                {string: 3, fret: 5, color: "blue"},
						                {string: 3, fret: 6, color: "silver"},

						                {string: 4, fret: 5, color: "green"},
						                {string: 4, fret: 6, color: "yellow"},
						                {string: 4, fret: 8, color: "purple"},

						                {string: 5, fret: 4, color: "silver"},
						                {string: 5, fret: 7, color: "orange"},
						                {string: 5, fret: 8, color: "red"},

						                {string: 6, fret: 4, color: "yellow"},
						                {string: 6, fret: 6, color: "purple"},
						                {string: 6, fret: 8, color: "blue"}
						            ]
						        },
							    {
						            title: "2. F Harm-min - Position 2 (8th fret 8th Pos.)",
						            notes: [
						                {string: 1, fret: 8, color: "blue"},
						                {string: 1, fret: 9, color: "silver"},
						                {string: 1, fret: 12, color: "orange"},

						                {string: 2, fret: 8, color: "green"},
						                {string: 2, fret: 9, color: "yellow"},
						                {string: 2, fret: 11, color: "purple"},

						                {string: 3, fret: 9, color: "orange"},
						                {string: 3, fret: 10, color: "red"},

						                {string: 4, fret: 8, color: "purple"},
						                {string: 4, fret: 10, color: "blue"},
						                {string: 4, fret: 11, color: "silver"},

						                {string: 5, fret: 8, color: "red"},
						                {string: 5, fret: 10, color: "green"},
						                {string: 5, fret: 11, color: "yellow"},

						                {string: 6, fret: 8, color: "blue"},
						                {string: 6, fret: 9, color: "silver"},
						                {string: 6, fret: 12, color: "orange"}
						            ]
						        },
								{   
						            title: "3. F Harm-min - Position 3 (13th fret 9th Pos.)",
						            notes: [
						                {string: 1, fret: 9, color: "silver"},
						                {string: 1, fret: 12, color: "orange"},
						                {string: 1, fret: 13, color: "red"},

						                {string: 2, fret: 9, color: "yellow"},
						                {string: 2, fret: 11, color: "purple"},
										{string: 2, fret: 13, color: "blue"},

						                {string: 3, fret: 9, color: "orange"},
						                {string: 3, fret: 10, color: "red"},
										{string: 3, fret: 12, color: "green"},

						                {string: 4, fret: 10, color: "blue"},
						                {string: 4, fret: 11, color: "silver"},

						                {string: 5, fret: 10, color: "green"},
						                {string: 5, fret: 11, color: "yellow"},
										{string: 5, fret: 13, color: "purple"},

						                {string: 6, fret: 9, color: "silver"},
						                {string: 6, fret: 12, color: "orange"},
						                {string: 6, fret: 13, color: "red"}
						            ]
						        },
								{
						            title: "4. F Harm-min - Position 4 (13th fret/12th Pos.)",
									notes: [
						                {string: 1, fret: 12, color: "orange"},
						                {string: 1, fret: 13, color: "red"},
						                {string: 1, fret: 15, color: "green"},

						                {string: 2, fret: 13, color: "blue"},
						                {string: 2, fret: 14, color: "silver"},

						                {string: 3, fret: 12, color: "green"},
						                {string: 3, fret: 13, color: "yellow"},
						                {string: 3, fret: 15, color: "purple"},

						                {string: 4, fret: 14, color: "orange"},
						                {string: 4, fret: 15, color: "red"},

						                {string: 5, fret: 13, color: "purple"},
						                {string: 5, fret: 15, color: "blue"},
						                {string: 5, fret: 16, color: "silver"},

						                {string: 6, fret: 13, color: "red"},
						                {string: 6, fret: 15, color: "green"},
						                {string: 6, fret: 16, color: "yellow"}
						            ]
						        },
								{ 
						            title: "5. F Harm-min - Position 5 (3rd fret 3rd pos.)",
						            notes: [
						                {string: 1, fret: 3, color: "green"},
						                {string: 1, fret: 4, color: "yellow"},
						                {string: 1, fret: 6, color: "purple"},

						                {string: 2, fret: 5, color: "orange"},
										{string: 2, fret: 6, color: "red"},

										{string: 3, fret: 3, color: "purple"},
						                {string: 3, fret: 5, color: "blue"},
										{string: 3, fret: 6, color: "silver"},

						                {string: 4, fret: 3, color: "red"},
						                {string: 4, fret: 5, color: "green"},
										{string: 4, fret: 6, color: "yellow"},

						                {string: 5, fret: 3, color: "blue"},
						                {string: 5, fret: 4, color: "silver"},
										{string: 5, fret: 7, color: "orange"},

						                {string: 6, fret: 3, color: "green"},
						                {string: 6, fret: 4, color: "yellow"},
						                {string: 6, fret: 6, color: "purple"}
						        ]
						    }
						],
						"CHMmn": [
						    {
						            title: "1. C Harm-min - Position 1 (15th fret/11th Pos.)",
								    notes: [
						                {string: 1, fret: 11, color: "yellow"},
						                {string: 1, fret: 13, color: "purple"},
						                {string: 1, fret: 15, color: "blue"},

						                {string: 2, fret: 12, color: "orange"},
						                {string: 2, fret: 13, color: "red"},
						                {string: 2, fret: 15, color: "green"},

						                {string: 3, fret: 12, color: "blue"},
						                {string: 3, fret: 13, color: "silver"},

						                {string: 4, fret: 12, color: "green"},
						                {string: 4, fret: 13, color: "yellow"},
						                {string: 4, fret: 15, color: "purple"},

						                {string: 5, fret: 11, color: "silver"},
						                {string: 5, fret: 14, color: "orange"},
						                {string: 5, fret: 15, color: "red"},

						                {string: 6, fret: 11, color: "yellow"},
						                {string: 6, fret: 13, color: "purple"},
						                {string: 6, fret: 15, color: "blue"}
						            ]
						        },
							    {
						            title: "2. C Harm-min - Position 2 (3rd fret 3rd Pos.)",
						            notes: [
						                {string: 1, fret: 3, color: "blue"},
						                {string: 1, fret: 4, color: "silver"},
						                {string: 1, fret: 7, color: "orange"},

						                {string: 2, fret: 3, color: "green"},
						                {string: 2, fret: 4, color: "yellow"},
						                {string: 2, fret: 6, color: "purple"},

						                {string: 3, fret: 4, color: "orange"},
						                {string: 3, fret: 5, color: "red"},

						                {string: 4, fret: 3, color: "purple"},
						                {string: 4, fret: 5, color: "blue"},
						                {string: 4, fret: 6, color: "silver"},

						                {string: 5, fret: 3, color: "red"},
						                {string: 5, fret: 5, color: "green"},
						                {string: 5, fret: 6, color: "yellow"},

						                {string: 6, fret: 3, color: "blue"},
						                {string: 6, fret: 4, color: "silver"},
						                {string: 6, fret: 7, color: "orange"}
						            ]
						        },
								{   
						            title: "3. C Harm-min - Position 3 (8th fret 4th Pos.)",
						            notes: [
						                {string: 1, fret: 4, color: "silver"},
						                {string: 1, fret: 7, color: "orange"},
						                {string: 1, fret: 8, color: "red"},

						                {string: 2, fret: 4, color: "yellow"},
						                {string: 2, fret: 6, color: "purple"},
										{string: 2, fret: 8, color: "blue"},

						                {string: 3, fret: 4, color: "orange"},
						                {string: 3, fret: 5, color: "red"},
										{string: 3, fret: 7, color: "green"},

						                {string: 4, fret: 5, color: "blue"},
						                {string: 4, fret: 6, color: "silver"},

						                {string: 5, fret: 5, color: "green"},
						                {string: 5, fret: 6, color: "yellow"},
										{string: 5, fret: 8, color: "purple"},

						                {string: 6, fret: 4, color: "silver"},
						                {string: 6, fret: 7, color: "orange"},
						                {string: 6, fret: 8, color: "red"}
						            ]
						        },
								{
						             title: "4. C Harm-min - Position 4 (8th fret/7th Pos.)",
									 notes: [
						                {string: 1, fret: 7, color: "orange"},
						                {string: 1, fret: 8, color: "red"},
						                {string: 1, fret: 10, color: "green"},

						                {string: 2, fret: 8, color: "blue"},
						                {string: 2, fret: 9, color: "silver"},

						                {string: 3, fret: 7, color: "green"},
						                {string: 3, fret: 8, color: "yellow"},
						                {string: 3, fret: 10, color: "purple"},

						                {string: 4, fret: 9, color: "orange"},
						                {string: 4, fret: 10, color: "red"},

						                {string: 5, fret: 8, color: "purple"},
						                {string: 5, fret: 10, color: "blue"},
						                {string: 5, fret: 11, color: "silver"},

						                {string: 6, fret: 8, color: "red"},
						                {string: 6, fret: 10, color: "green"},
						                {string: 6, fret: 11, color: "yellow"}
						            ]
						        },
								{ 
						            title: "5. C Harm-min - Position 5 (10th fret 10th pos.)",
						            notes: [
						                {string: 1, fret: 10, color: "green"},
						                {string: 1, fret: 11, color: "yellow"},
						                {string: 1, fret: 13, color: "purple"},

						                {string: 2, fret: 12, color: "orange"},
										{string: 2, fret: 13, color: "red"},

										{string: 3, fret: 10, color: "purple"},
						                {string: 3, fret: 12, color: "blue"},
										{string: 3, fret: 13, color: "silver"},

						                {string: 4, fret: 10, color: "red"},
						                {string: 4, fret: 12, color: "green"},
										{string: 4, fret: 13, color: "yellow"},

						                {string: 5, fret: 10, color: "blue"},
						                {string: 5, fret: 11, color: "silver"},
										{string: 5, fret: 14, color: "orange"},

						                {string: 6, fret: 10, color: "green"},
						                {string: 6, fret: 11, color: "yellow"},
						                {string: 6, fret: 13, color: "purple"}
						        ]
						    }
						],
						"GHMmn": [
						    {
						            title: "1. G Harm-min - Position 1 (10th fret/6th Pos.)",
								    notes: [
						                {string: 1, fret: 6, color: "yellow"},
						                {string: 1, fret: 8, color: "purple"},
						                {string: 1, fret: 10, color: "blue"},

						                {string: 2, fret: 7, color: "orange"},
						                {string: 2, fret: 8, color: "red"},
						                {string: 2, fret: 10, color: "green"},

						                {string: 3, fret: 7, color: "blue"},
						                {string: 3, fret: 8, color: "silver"},

						                {string: 4, fret: 7, color: "green"},
						                {string: 4, fret: 8, color: "yellow"},
						                {string: 4, fret: 10, color: "purple"},

						                {string: 5, fret: 6, color: "silver"},
						                {string: 5, fret: 9, color: "orange"},
						                {string: 5, fret: 10, color: "red"},

						                {string: 6, fret: 6, color: "yellow"},
						                {string: 6, fret: 8, color: "purple"},
						                {string: 6, fret: 10, color: "blue"}
						            ]
						        },
							    {
						            title: "2. G Harm-min - Position 2 (10th fret 10th Pos.)",
						            notes: [
						                {string: 1, fret: 10, color: "blue"},
						                {string: 1, fret: 11, color: "silver"},
						                {string: 1, fret: 14, color: "orange"},

						                {string: 2, fret: 10, color: "green"},
						                {string: 2, fret: 11, color: "yellow"},
						                {string: 2, fret: 13, color: "purple"},

						                {string: 3, fret: 11, color: "orange"},
						                {string: 3, fret: 12, color: "red"},

						                {string: 4, fret: 10, color: "purple"},
						                {string: 4, fret: 11, color: "blue"},
						                {string: 4, fret: 12, color: "silver"},

						                {string: 5, fret: 10, color: "red"},
						                {string: 5, fret: 12, color: "green"},
						                {string: 5, fret: 13, color: "yellow"},

						                {string: 6, fret: 10, color: "blue"},
						                {string: 6, fret: 11, color: "silver"},
						                {string: 6, fret: 14, color: "orange"}
						            ]
						        },
								{   
						            title: "3. G Harm-min - Position 3 (15th fret 11th Pos.)",
						            notes: [
						                {string: 1, fret: 11, color: "silver"},
						                {string: 1, fret: 14, color: "orange"},
						                {string: 1, fret: 15, color: "red"},

						                {string: 2, fret: 11, color: "yellow"},
						                {string: 2, fret: 13, color: "purple"},
										{string: 2, fret: 15, color: "blue"},

						                {string: 3, fret: 11, color: "orange"},
						                {string: 3, fret: 12, color: "red"},
										{string: 3, fret: 14, color: "green"},

						                {string: 4, fret: 12, color: "blue"},
						                {string: 4, fret: 13, color: "silver"},

						                {string: 5, fret: 12, color: "green"},
						                {string: 5, fret: 13, color: "yellow"},
										{string: 5, fret: 15, color: "purple"},

						                {string: 6, fret: 11, color: "silver"},
						                {string: 6, fret: 14, color: "orange"},
						                {string: 6, fret: 15, color: "red"}
						            ]
						        },
								{
						             title: "4. G Harm-min - Position 4 (3rd fret/2ond Pos.)",
									 notes: [
						                {string: 1, fret: 2, color: "orange"},
						                {string: 1, fret: 3, color: "red"},
						                {string: 1, fret: 5, color: "green"},

						                {string: 2, fret: 3, color: "blue"},
						                {string: 2, fret: 4, color: "silver"},

						                {string: 3, fret: 2, color: "green"},
						                {string: 3, fret: 3, color: "yellow"},
						                {string: 3, fret: 5, color: "purple"},

						                {string: 4, fret: 4, color: "orange"},
						                {string: 4, fret: 5, color: "red"},

						                {string: 5, fret: 3, color: "purple"},
						                {string: 5, fret: 5, color: "blue"},
						                {string: 5, fret: 6, color: "silver"},

						                {string: 6, fret: 3, color: "red"},
						                {string: 6, fret: 5, color: "green"},
						                {string: 6, fret: 6, color: "yellow"}
						            ]
						        },
								{ 
						            title: "5. G Harm-min - Position 5 (5th fret 5th pos.)",
						            notes: [
						                {string: 1, fret: 5, color: "green"},
						                {string: 1, fret: 6, color: "yellow"},
						                {string: 1, fret: 8, color: "purple"},

						                {string: 2, fret: 7, color: "orange"},
										{string: 2, fret: 8, color: "red"},

										{string: 3, fret: 5, color: "purple"},
						                {string: 3, fret: 7, color: "blue"},
										{string: 3, fret: 8, color: "silver"},

						                {string: 4, fret: 5, color: "red"},
						                {string: 4, fret: 7, color: "green"},
										{string: 4, fret: 8, color: "yellow"},

						                {string: 5, fret: 5, color: "blue"},
						                {string: 5, fret: 6, color: "silver"},
										{string: 5, fret: 9, color: "orange"},

						                {string: 6, fret: 5, color: "green"},
						                {string: 6, fret: 6, color: "yellow"},
						                {string: 6, fret: 8, color: "purple"}
								]
						    }
						],
						"DHMmn": [
						    {
						            title: "1. D Harm-min - Position 1 (5th fret/1st Pos.)",
								    notes: [
						                {string: 1, fret: 1, color: "yellow"},
						                {string: 1, fret: 3, color: "purple"},
						                {string: 1, fret: 5, color: "blue"},

						                {string: 2, fret: 2, color: "orange"},
						                {string: 2, fret: 3, color: "red"},
						                {string: 2, fret: 5, color: "green"},

						                {string: 3, fret: 2, color: "blue"},
						                {string: 3, fret: 3, color: "silver"},

						                {string: 4, fret: 2, color: "green"},
						                {string: 4, fret: 3, color: "yellow"},
						                {string: 4, fret: 5, color: "purple"},

						                {string: 5, fret: 1, color: "silver"},
						                {string: 5, fret: 4, color: "orange"},
						                {string: 5, fret: 5, color: "red"},

						                {string: 6, fret: 1, color: "yellow"},
						                {string: 6, fret: 3, color: "purple"},
						                {string: 6, fret: 5, color: "blue"}
						            ]
						        },
							    {
						            title: "2. D Harm-min - Position 2 (5th fret 5th Pos.)",
						            notes: [
						                {string: 1, fret: 5, color: "blue"},
						                {string: 1, fret: 6, color: "silver"},
						                {string: 1, fret: 9, color: "orange"},

						                {string: 2, fret: 5, color: "green"},
						                {string: 2, fret: 6, color: "yellow"},
						                {string: 2, fret: 8, color: "purple"},

						                {string: 3, fret: 6, color: "orange"},
						                {string: 3, fret: 7, color: "red"},

						                {string: 4, fret: 5, color: "purple"},
						                {string: 4, fret: 7, color: "blue"},
						                {string: 4, fret: 8, color: "silver"},

						                {string: 5, fret: 5, color: "red"},
						                {string: 5, fret: 7, color: "green"},
						                {string: 5, fret: 8, color: "yellow"},

						                {string: 6, fret: 5, color: "blue"},
						                {string: 6, fret: 6, color: "silver"},
						                {string: 6, fret: 9, color: "orange"}
						            ]
						        },
								{   
						            title: "3. D Harm-min - Position 3 (10th fret 6th Pos.)",
						            notes: [
						                {string: 1, fret: 6, color: "silver"},
						                {string: 1, fret: 9, color: "orange"},
						                {string: 1, fret: 10, color: "red"},

						                {string: 2, fret: 6, color: "yellow"},
						                {string: 2, fret: 8, color: "purple"},
										{string: 2, fret: 10, color: "blue"},

						                {string: 3, fret: 6, color: "orange"},
						                {string: 3, fret: 7, color: "red"},
										{string: 3, fret: 9, color: "green"},

						                {string: 4, fret: 7, color: "blue"},
						                {string: 4, fret: 8, color: "silver"},

						                {string: 5, fret: 7, color: "green"},
						                {string: 5, fret: 8, color: "yellow"},
										{string: 5, fret: 10, color: "purple"},

						                {string: 6, fret: 6, color: "silver"},
						                {string: 6, fret: 9, color: "orange"},
						                {string: 6, fret: 10, color: "red"}
						            ]
						        },
								{
						             title: "4. D Harm-min - Position 4 (10th fret/9th Pos.)",
									 notes: [
						                {string: 1, fret: 9, color: "orange"},
						                {string: 1, fret: 10, color: "red"},
						                {string: 1, fret: 12, color: "green"},

						                {string: 2, fret: 10, color: "blue"},
						                {string: 2, fret: 11, color: "silver"},

						                {string: 3, fret: 9, color: "green"},
						                {string: 3, fret: 10, color: "yellow"},
						                {string: 3, fret: 12, color: "purple"},

						                {string: 4, fret: 11, color: "orange"},
						                {string: 4, fret: 12, color: "red"},

						                {string: 5, fret: 10, color: "purple"},
						                {string: 5, fret: 12, color: "blue"},
						                {string: 5, fret: 13, color: "silver"},

						                {string: 6, fret: 10, color: "red"},
						                {string: 6, fret: 12, color: "green"},
						                {string: 6, fret: 13, color: "yellow"}
						            ]
						        },
								{ 
						            title: "5. D Harm-min - Position 5 (12th fret 12th pos.)",
						            notes: [
						                {string: 1, fret: 12, color: "green"},
						                {string: 1, fret: 13, color: "yellow"},
						                {string: 1, fret: 15, color: "purple"},

						                {string: 2, fret: 14, color: "orange"},
										{string: 2, fret: 15, color: "red"},

										{string: 3, fret: 12, color: "purple"},
						                {string: 3, fret: 14, color: "blue"},
										{string: 3, fret: 15, color: "silver"},

						                {string: 4, fret: 12, color: "red"},
						                {string: 4, fret: 14, color: "green"},
										{string: 4, fret: 15, color: "yellow"},

						                {string: 5, fret: 12, color: "blue"},
						                {string: 5, fret: 13, color: "silver"},
										{string: 5, fret: 16, color: "orange"},

						                {string: 6, fret: 12, color: "green"},
						                {string: 6, fret: 13, color: "yellow"},
						                {string: 6, fret: 15, color: "purple"}
							        ]
							    }
							],
						    "AmPent": [
						        {   
						            title: "Am pentatonic - Position 1 (5th fret)",
						            notes: [
						                {string: 1, fret: 5, color: "red"},
						                {string: 1, fret: 8, color: "green"},
            
										{string: 2, fret: 5, color: "blue"},
						                {string: 2, fret: 8, color: "silver"},
            
										{string: 3, fret: 5, color: "green"},
						                {string: 3, fret: 7, color: "yellow"},
            
										{string: 4, fret: 5, color: "silver"},
						                {string: 4, fret: 7, color: "red"},
            
										{string: 5, fret: 5, color: "yellow"},
						                {string: 5, fret: 7, color: "blue"},
            
										{string: 6, fret: 5, color: "red"},
						                {string: 6, fret: 8, color: "green"}
						            ]
						        },
						        {   
						            title: "Am pentatonic - Position 2 (7th fret)",
						            notes: [
						                {string: 1, fret: 8, color: "green"},
						                {string: 1, fret: 10, color: "yellow"},
            
										{string: 2, fret: 8, color: "silver"},
						                {string: 2, fret: 10, color: "red"},
            
										{string: 3, fret: 7, color: "yellow"},
						                {string: 3, fret: 9, color: "blue"},
            
										{string: 4, fret: 7, color: "red"},
						                {string: 4, fret: 10, color: "green"},
            
										{string: 5, fret: 7, color: "blue"},
						                {string: 5, fret: 10, color: "silver"},
            
										{string: 6, fret: 8, color: "green"},
						                {string: 6, fret: 10, color: "yellow"}
						            ]
						        },
						        {
						            title: "Am pentatonic - Position 3 (12th fret)",
						            notes: [
						                {string: 1, fret: 10, color: "yellow"},
						                {string: 1, fret: 12, color: "blue"},
            
										{string: 2, fret: 10, color: "red"},
						                {string: 2, fret: 13, color: "green"},
            
										{string: 3, fret: 9, color: "blue"},
						                {string: 3, fret: 12, color: "silver"},
            
										{string: 4, fret: 10, color: "green"},
						                {string: 4, fret: 12, color: "yellow"},
            
										{string: 5, fret: 10, color: "silver"},
						                {string: 5, fret: 12, color: "red"},
            
										{string: 6, fret: 10, color: "yellow"},
						                {string: 6, fret: 12, color: "blue"}
						            ]
						        },
						        { 
						            title: "Am pentatonic - Position 4 (12 fret)",
						            notes: [
						                {string: 1, fret: 12, color: "blue"},
						                {string: 1, fret: 15, color: "silver"},
            
										{string: 2, fret: 13, color: "green"},
						                {string: 2, fret: 15, color: "yellow"},
            
										{string: 3, fret: 12, color: "silver"},
						                {string: 3, fret: 14, color: "red"},
            
										{string: 4, fret: 12, color: "yellow"},
						                {string: 4, fret: 14, color: "blue"},
            
										{string: 5, fret: 12, color: "red"},
						                {string: 5, fret: 15, color: "green"},
            
										{string: 6, fret: 12, color: "blue"},
						                {string: 6, fret: 15, color: "silver"}
						            ]
						        },
						        {
						            title: "Am pentatonic - Position 5 (5th fret)",
						            notes: [
						                {string: 1, fret: 3, color: "silver"},
						                {string: 1, fret: 5, color: "red"},
            
										{string: 2, fret: 3, color: "yellow"},
						                {string: 2, fret: 5, color: "blue"},
            
										{string: 3, fret: 2, color: "red"},
						                {string: 3, fret: 5, color: "green"},
            
										{string: 4, fret: 2, color: "blue"},
						                {string: 4, fret: 5, color: "silver"},
            
										{string: 5, fret: 3, color: "green"},
						                {string: 5, fret: 5, color: "yellow"},
            
										{string: 6, fret: 3, color: "silver"},
						                {string: 6, fret: 5, color: "red"}
							        ]
							    }
							],
						    "EmPent": [
						        {   
						            title: "Em pentatonic - Position 1 (5th fret)",
						            notes: [
						                {string: 1, fret: 12, color: "red"},
						                {string: 1, fret: 15, color: "green"},

										{string: 2, fret: 12, color: "blue"},
						                {string: 2, fret: 15, color: "silver"},

										{string: 3, fret: 12, color: "green"},
						                {string: 3, fret: 14, color: "yellow"},

										{string: 4, fret: 12, color: "silver"},
						                {string: 4, fret: 14, color: "red"},

										{string: 5, fret: 12, color: "yellow"},
						                {string: 5, fret: 14, color: "blue"},

										{string: 6, fret: 12, color: "red"},
						                {string: 6, fret: 15, color: "green"}
						            ]
						        },
						        {   
						            title: "Em pentatonic - Position 2 (2ond fret)",
						            notes: [
						                {string: 1, fret: 3, color: "green"},
						                {string: 1, fret: 5, color: "yellow"},

										{string: 2, fret: 3, color: "silver"},
						                {string: 2, fret: 5, color: "red"},

										{string: 3, fret: 2, color: "yellow"},
						                {string: 3, fret: 4, color: "blue"},

										{string: 4, fret: 2, color: "red"},
						                {string: 4, fret: 5, color: "green"},

										{string: 5, fret: 2, color: "blue"},
						                {string: 5, fret: 5, color: "silver"},

										{string: 6, fret: 3, color: "green"},
						                {string: 6, fret: 5, color: "yellow"}
						            ]
						        },
						        {
						            title: "Em pentatonic - Position 3 (7th fret)",
						            notes: [
						                {string: 1, fret: 5, color: "yellow"},
						                {string: 1, fret: 7, color: "blue"},

										{string: 2, fret: 5, color: "red"},
						                {string: 2, fret: 8, color: "green"},

										{string: 3, fret: 4, color: "blue"},
						                {string: 3, fret: 7, color: "silver"},

										{string: 4, fret: 5, color: "green"},
						                {string: 4, fret: 7, color: "yellow"},

										{string: 5, fret: 5, color: "silver"},
						                {string: 5, fret: 7, color: "red"},

										{string: 6, fret: 5, color: "yellow"},
						                {string: 6, fret: 7, color: "blue"}
						            ]
						        },
						        { 
						            title: "Em pentatonic - Position 4 (7th fret)",
						            notes: [
						                {string: 1, fret: 7, color: "blue"},
						                {string: 1, fret: 10, color: "silver"},

										{string: 2, fret: 8, color: "green"},
						                {string: 2, fret: 10, color: "yellow"},

										{string: 3, fret: 7, color: "silver"},
						                {string: 3, fret: 9, color: "red"},

										{string: 4, fret: 7, color: "yellow"},
						                {string: 4, fret: 9, color: "blue"},

										{string: 5, fret: 7, color: "red"},
						                {string: 5, fret: 10, color: "green"},

										{string: 6, fret: 7, color: "blue"},
						                {string: 6, fret: 10, color: "silver"}
						            ]
						        },
						        {
						            title: "Em pentatonic - Position 5 (12th fret)",
						            notes: [
						                {string: 1, fret: 10, color: "silver"},
						                {string: 1, fret: 12, color: "red"},

										{string: 2, fret: 10, color: "yellow"},
						                {string: 2, fret: 12, color: "blue"},

										{string: 3, fret: 9, color: "red"},
						                {string: 3, fret: 12, color: "green"},

										{string: 4, fret: 9, color: "blue"},
						                {string: 4, fret: 12, color: "silver"},

										{string: 5, fret: 10, color: "green"},
						                {string: 5, fret: 12, color: "yellow"},

										{string: 6, fret: 10, color: "silver"},
						                {string: 6, fret: 12, color: "red"}
							        ]
							    }
							],
							"BmPent": [
							    {   
							        title: "Bm pentatonic - Position 1 (7th fret)",
							        notes: [
							            {string: 1, fret: 7, color: "red"},
							            {string: 1, fret: 10, color: "green"},

										{string: 2, fret: 7, color: "blue"},
							            {string: 2, fret: 10, color: "silver"},

										{string: 3, fret: 7, color: "green"},
							            {string: 3, fret: 9, color: "yellow"},

										{string: 4, fret: 7, color: "silver"},
							            {string: 4, fret: 9, color: "red"},

										{string: 5, fret: 7, color: "yellow"},
							            {string: 5, fret: 9, color: "blue"},

										{string: 6, fret: 7, color: "red"},
							            {string: 6, fret: 10, color: "green"}
							        ]
							    },
							    {   
							        title: "Bm pentatonic - Position 2 (9th fret)",
							        notes: [
							            {string: 1, fret: 10, color: "green"},
							            {string: 1, fret: 12, color: "yellow"},

										{string: 2, fret: 10, color: "silver"},
							            {string: 2, fret: 12, color: "red"},

										{string: 3, fret: 9, color: "yellow"},
							            {string: 3, fret: 11, color: "blue"},

										{string: 4, fret: 9, color: "red"},
							            {string: 4, fret: 12, color: "green"},

										{string: 5, fret: 9, color: "blue"},
							            {string: 5, fret: 12, color: "silver"},

										{string: 6, fret: 10, color: "green"},
							            {string: 6, fret: 12, color: "yellow"}
							        ]
							    },
							    {
							        title: "Bm pentatonic - Position 3 (14th fret)",
							        notes: [
							            {string: 1, fret: 12, color: "yellow"},
							            {string: 1, fret: 14, color: "blue"},

										{string: 2, fret: 12, color: "red"},
							            {string: 2, fret: 15, color: "green"},

										{string: 3, fret: 11, color: "blue"},
							            {string: 3, fret: 14, color: "silver"},

										{string: 4, fret: 12, color: "green"},
							            {string: 4, fret: 14, color: "yellow"},

										{string: 5, fret: 12, color: "silver"},
							            {string: 5, fret: 14, color: "red"},

										{string: 6, fret: 12, color: "yellow"},
							            {string: 6, fret: 14, color: "blue"}
							        ]
							    },
							    { 
							        title: "Bm pentatonic - Position 4 (2ond fret)",
							        notes: [
							            {string: 1, fret: 2, color: "blue"},
							            {string: 1, fret: 5, color: "silver"},

										{string: 2, fret: 3, color: "green"},
							            {string: 2, fret: 5, color: "yellow"},

										{string: 3, fret: 2, color: "silver"},
							            {string: 3, fret: 4, color: "red"},

										{string: 4, fret: 2, color: "yellow"},
							            {string: 4, fret: 4, color: "blue"},

										{string: 5, fret: 2, color: "red"},
							            {string: 5, fret: 5, color: "green"},

										{string: 6, fret: 2, color: "blue"},
							            {string: 6, fret: 5, color: "silver"}
							        ]
							    },
							    {
							        title: "Bm pentatonic - Position 5 (2ond fret)",
							        notes: [
							            {string: 1, fret: 5, color: "silver"},
							            {string: 1, fret: 7, color: "red"},

										{string: 2, fret: 5, color: "yellow"},
							            {string: 2, fret: 7, color: "blue"},

										{string: 3, fret: 4, color: "red"},
							            {string: 3, fret: 7, color: "green"},

										{string: 4, fret: 4, color: "blue"},
							            {string: 4, fret: 7, color: "silver"},

										{string: 5, fret: 5, color: "green"},
							            {string: 5, fret: 7, color: "yellow"},

										{string: 6, fret: 5, color: "silver"},
							            {string: 6, fret: 7, color: "red"}
							        ]
							    }
							],
							"F#mPent": [
							    {   
							        title: "F#m pentatonic - Position 1 (2ond fret)",
							        notes: [
							            {string: 1, fret: 2, color: "red"},
							            {string: 1, fret: 5, color: "green"},

										{string: 2, fret: 2, color: "blue"},
							            {string: 2, fret: 5, color: "silver"},

										{string: 3, fret: 2, color: "green"},
							            {string: 3, fret: 4, color: "yellow"},

										{string: 4, fret: 2, color: "silver"},
							            {string: 4, fret: 4, color: "red"},

										{string: 5, fret: 2, color: "yellow"},
							            {string: 5, fret: 4, color: "blue"},

										{string: 6, fret: 2, color: "red"},
							            {string: 6, fret: 5, color: "green"}
							        ]
							    },
							    {   
							        title: "F#m pentatonic - Position 2 (4th fret)",
							        notes: [
							            {string: 1, fret: 5, color: "green"},
							            {string: 1, fret: 7, color: "yellow"},

										{string: 2, fret: 5, color: "silver"},
							            {string: 2, fret: 7, color: "red"},

										{string: 3, fret: 4, color: "yellow"},
							            {string: 3, fret: 6, color: "blue"},

										{string: 4, fret: 4, color: "red"},
							            {string: 4, fret: 7, color: "green"},

										{string: 5, fret: 4, color: "blue"},
							            {string: 5, fret: 7, color: "silver"},

										{string: 6, fret: 5, color: "green"},
							            {string: 6, fret: 7, color: "yellow"}
							        ]
							    },
							    {
							        title: "F#m pentatonic - Position 3 (9th fret)",
							        notes: [
							            {string: 1, fret: 7, color: "yellow"},
							            {string: 1, fret: 9, color: "blue"},

										{string: 2, fret: 7, color: "red"},
							            {string: 2, fret: 10, color: "green"},

										{string: 3, fret: 6, color: "blue"},
							            {string: 3, fret: 9, color: "silver"},

										{string: 4, fret: 7, color: "green"},
							            {string: 4, fret: 9, color: "yellow"},

										{string: 5, fret: 7, color: "silver"},
							            {string: 5, fret: 9, color: "red"},

										{string: 6, fret: 7, color: "yellow"},
							            {string: 6, fret: 9, color: "blue"}
							        ]
							    },
							    { 
							        title: "F#m pentatonic - Position 4 (9th fret)",
							        notes: [
							            {string: 1, fret: 9, color: "blue"},
							            {string: 1, fret: 12, color: "silver"},

										{string: 2, fret: 10, color: "green"},
							            {string: 2, fret: 12, color: "yellow"},

										{string: 3, fret: 9, color: "silver"},
							            {string: 3, fret: 11, color: "red"},

										{string: 4, fret: 9, color: "yellow"},
							            {string: 4, fret: 11, color: "blue"},

										{string: 5, fret: 9, color: "red"},
							            {string: 5, fret: 12, color: "green"},

										{string: 6, fret: 9, color: "blue"},
							            {string: 6, fret: 12, color: "silver"}
							        ]
							    },
							    {
							        title: "F#m pentatonic - Position 5 (14th fret)",
							        notes: [
							            {string: 1, fret: 12, color: "silver"},
							            {string: 1, fret: 14, color: "red"},

										{string: 2, fret: 12, color: "yellow"},
							            {string: 2, fret: 14, color: "blue"},

										{string: 3, fret: 11, color: "red"},
							            {string: 3, fret: 14, color: "green"},

										{string: 4, fret: 11, color: "blue"},
							            {string: 4, fret: 14, color: "silver"},

										{string: 5, fret: 12, color: "green"},
							            {string: 5, fret: 14, color: "yellow"},

										{string: 6, fret: 12, color: "silver"},
							            {string: 6, fret: 14, color: "red"}
							        ]
							    }
							],
							"C#mPent": [
							    {   
							        title: "C#m pentatonic - Position 1 (9th fret)",
							        notes: [
							            {string: 1, fret: 9, color: "red"},
							            {string: 1, fret: 12, color: "green"},

										{string: 2, fret: 9, color: "blue"},
							            {string: 2, fret: 12, color: "silver"},

										{string: 3, fret: 9, color: "green"},
							            {string: 3, fret: 11, color: "yellow"},

										{string: 4, fret: 9, color: "silver"},
							            {string: 4, fret: 11, color: "red"},

										{string: 5, fret: 9, color: "yellow"},
							            {string: 5, fret: 11, color: "blue"},

										{string: 6, fret: 9, color: "red"},
							            {string: 6, fret: 12, color: "green"}
							        ]
							    },
							    {   
							        title: "C#m pentatonic - Position 2 (11th fret)",
							        notes: [
							            {string: 1, fret: 12, color: "green"},
							            {string: 1, fret: 14, color: "yellow"},

										{string: 2, fret: 12, color: "silver"},
							            {string: 2, fret: 14, color: "red"},

										{string: 3, fret: 11, color: "yellow"},
							            {string: 3, fret: 13, color: "blue"},

										{string: 4, fret: 11, color: "red"},
							            {string: 4, fret: 14, color: "green"},

										{string: 5, fret: 11, color: "blue"},
							            {string: 5, fret: 14, color: "silver"},

										{string: 6, fret: 12, color: "green"},
							            {string: 6, fret: 14, color: "yellow"}
							        ]
							    },
							    {
							        title: "C#m pentatonic - Position 3 (4th fret)",
							        notes: [
							            {string: 1, fret: 2, color: "yellow"},
							            {string: 1, fret: 4, color: "blue"},

										{string: 2, fret: 2, color: "red"},
							            {string: 2, fret: 5, color: "green"},

										{string: 3, fret: 1, color: "blue"},
							            {string: 3, fret: 4, color: "silver"},

										{string: 4, fret: 2, color: "green"},
							            {string: 4, fret: 4, color: "yellow"},

										{string: 5, fret: 2, color: "silver"},
							            {string: 5, fret: 4, color: "red"},

										{string: 6, fret: 2, color: "yellow"},
							            {string: 6, fret: 4, color: "blue"}
							        ]
							    },
							    { 
							        title: "C#m pentatonic - Position 4 (4th fret)",
							        notes: [
							            {string: 1, fret: 4, color: "blue"},
							            {string: 1, fret: 7, color: "silver"},

										{string: 2, fret: 5, color: "green"},
							            {string: 2, fret: 7, color: "yellow"},

										{string: 3, fret: 4, color: "silver"},
							            {string: 3, fret: 6, color: "red"},

										{string: 4, fret: 4, color: "yellow"},
							            {string: 4, fret: 6, color: "blue"},

										{string: 5, fret: 4, color: "red"},
							            {string: 5, fret: 7, color: "green"},

										{string: 6, fret: 4, color: "blue"},
							            {string: 6, fret: 7, color: "silver"}
							        ]
							    },
							    {
							        title: "C#m pentatonic - Position 5 (9th fret)",
							        notes: [
							            {string: 1, fret: 7, color: "silver"},
							            {string: 1, fret: 9, color: "red"},

										{string: 2, fret: 7, color: "yellow"},
							            {string: 2, fret: 9, color: "blue"},

										{string: 3, fret: 6, color: "red"},
							            {string: 3, fret: 9, color: "green"},

										{string: 4, fret: 6, color: "blue"},
							            {string: 4, fret: 9, color: "silver"},

										{string: 5, fret: 7, color: "green"},
							            {string: 5, fret: 9, color: "yellow"},

										{string: 6, fret: 7, color: "silver"},
							            {string: 6, fret: 9, color: "red"}        
									]
							    }
							],
							"C#mPent": [
							    {   
							        title: "C#m pentatonic - Position 1 (9th fret)",
							        notes: [
							            {string: 1, fret: 9, color: "red"},
							            {string: 1, fret: 12, color: "green"},

										{string: 2, fret: 9, color: "blue"},
							            {string: 2, fret: 12, color: "silver"},

										{string: 3, fret: 9, color: "green"},
							            {string: 3, fret: 11, color: "yellow"},

										{string: 4, fret: 9, color: "silver"},
							            {string: 4, fret: 11, color: "red"},

										{string: 5, fret: 9, color: "yellow"},
							            {string: 5, fret: 11, color: "blue"},

										{string: 6, fret: 9, color: "red"},
							            {string: 6, fret: 12, color: "green"}
							        ]
							    },
							    {   
							        title: "C#m pentatonic - Position 2 (11th fret)",
							        notes: [
							            {string: 1, fret: 12, color: "green"},
							            {string: 1, fret: 14, color: "yellow"},

										{string: 2, fret: 12, color: "silver"},
							            {string: 2, fret: 14, color: "red"},

										{string: 3, fret: 11, color: "yellow"},
							            {string: 3, fret: 13, color: "blue"},

										{string: 4, fret: 11, color: "red"},
							            {string: 4, fret: 14, color: "green"},

										{string: 5, fret: 11, color: "blue"},
							            {string: 5, fret: 14, color: "silver"},

										{string: 6, fret: 12, color: "green"},
							            {string: 6, fret: 14, color: "yellow"}
							        ]
							    },
							    {
							        title: "C#m pentatonic - Position 3 (4th fret)",
							        notes: [
							            {string: 1, fret: 2, color: "yellow"},
							            {string: 1, fret: 4, color: "blue"},

										{string: 2, fret: 2, color: "red"},
							            {string: 2, fret: 5, color: "green"},

										{string: 3, fret: 1, color: "blue"},
							            {string: 3, fret: 4, color: "silver"},

										{string: 4, fret: 2, color: "green"},
							            {string: 4, fret: 4, color: "yellow"},

										{string: 5, fret: 2, color: "silver"},
							            {string: 5, fret: 4, color: "red"},

										{string: 6, fret: 2, color: "yellow"},
							            {string: 6, fret: 4, color: "blue"}
							        ]
							    },
							    { 
							        title: "C#m pentatonic - Position 4 (4th fret)",
							        notes: [
							            {string: 1, fret: 4, color: "blue"},
							            {string: 1, fret: 7, color: "silver"},

										{string: 2, fret: 5, color: "green"},
							            {string: 2, fret: 7, color: "yellow"},

										{string: 3, fret: 4, color: "silver"},
							            {string: 3, fret: 6, color: "red"},

										{string: 4, fret: 4, color: "yellow"},
							            {string: 4, fret: 6, color: "blue"},

										{string: 5, fret: 4, color: "red"},
							            {string: 5, fret: 7, color: "green"},

										{string: 6, fret: 4, color: "blue"},
							            {string: 6, fret: 7, color: "silver"}
							        ]
							    },
							    {
							        title: "C#m pentatonic - Position 5 (9th fret)",
							        notes: [
							            {string: 1, fret: 7, color: "silver"},
							            {string: 1, fret: 9, color: "red"},

										{string: 2, fret: 7, color: "yellow"},
							            {string: 2, fret: 9, color: "blue"},

										{string: 3, fret: 6, color: "red"},
							            {string: 3, fret: 9, color: "green"},

										{string: 4, fret: 6, color: "blue"},
							            {string: 4, fret: 9, color: "silver"},

										{string: 5, fret: 7, color: "green"},
							            {string: 5, fret: 9, color: "yellow"},

										{string: 6, fret: 7, color: "silver"},
							            {string: 6, fret: 9, color: "red"}
							        ]
							    }
							],
							"F#mPent": [
							    {   
							        title: "F#m pentatonic - Position 1 (2ond fret)",
							        notes: [
							            {string: 1, fret: 2, color: "red"},
							            {string: 1, fret: 5, color: "green"},

										{string: 2, fret: 2, color: "blue"},
							            {string: 2, fret: 5, color: "silver"},

										{string: 3, fret: 2, color: "green"},
							            {string: 3, fret: 4, color: "yellow"},

										{string: 4, fret: 2, color: "silver"},
							            {string: 4, fret: 4, color: "red"},

										{string: 5, fret: 2, color: "yellow"},
							            {string: 5, fret: 4, color: "blue"},

										{string: 6, fret: 2, color: "red"},
							            {string: 6, fret: 5, color: "green"}
							        ]
							    },
							    {   
							        title: "F#m pentatonic - Position 2 (4th fret)",
							        notes: [
							            {string: 1, fret: 5, color: "green"},
							            {string: 1, fret: 7, color: "yellow"},

										{string: 2, fret: 5, color: "silver"},
							            {string: 2, fret: 7, color: "red"},

										{string: 3, fret: 4, color: "yellow"},
							            {string: 3, fret: 6, color: "blue"},

										{string: 4, fret: 4, color: "red"},
							            {string: 4, fret: 7, color: "green"},

										{string: 5, fret: 4, color: "blue"},
							            {string: 5, fret: 7, color: "silver"},

										{string: 6, fret: 5, color: "green"},
							            {string: 6, fret: 7, color: "yellow"}
							        ]
							    },
							    {
							        title: "F#m pentatonic - Position 3 (9th fret)",
							        notes: [
							            {string: 1, fret: 7, color: "yellow"},
							            {string: 1, fret: 9, color: "blue"},

										{string: 2, fret: 7, color: "red"},
							            {string: 2, fret: 10, color: "green"},

										{string: 3, fret: 6, color: "blue"},
							            {string: 3, fret: 9, color: "silver"},

										{string: 4, fret: 7, color: "green"},
							            {string: 4, fret: 9, color: "yellow"},

										{string: 5, fret: 7, color: "silver"},
							            {string: 5, fret: 9, color: "red"},

										{string: 6, fret: 7, color: "yellow"},
							            {string: 6, fret: 9, color: "blue"}
							        ]
							    },
							    { 
							        title: "F#m pentatonic - Position 4 (9th fret)",
							        notes: [
							            {string: 1, fret: 9, color: "blue"},
							            {string: 1, fret: 12, color: "silver"},

										{string: 2, fret: 10, color: "green"},
							            {string: 2, fret: 12, color: "yellow"},

										{string: 3, fret: 9, color: "silver"},
							            {string: 3, fret: 11, color: "red"},

										{string: 4, fret: 9, color: "yellow"},
							            {string: 4, fret: 11, color: "blue"},

										{string: 5, fret: 9, color: "red"},
							            {string: 5, fret: 12, color: "green"},

										{string: 6, fret: 9, color: "blue"},
							            {string: 6, fret: 12, color: "silver"}
							        ]
							    },
							    {
							        title: "F#m pentatonic - Position 5 (14th fret)",
							        notes: [
							            {string: 1, fret: 12, color: "silver"},
							            {string: 1, fret: 14, color: "red"},

										{string: 2, fret: 12, color: "yellow"},
							            {string: 2, fret: 14, color: "blue"},

										{string: 3, fret: 11, color: "red"},
							            {string: 3, fret: 14, color: "green"},

										{string: 4, fret: 11, color: "blue"},
							            {string: 4, fret: 14, color: "silver"},

										{string: 5, fret: 12, color: "green"},
							            {string: 5, fret: 14, color: "yellow"},

										{string: 6, fret: 12, color: "silver"},
							            {string: 6, fret: 14, color: "red"}
							        ]
							    }
							],
							"G#mPent": [
							    {   
							        title: "G#m pentatonic - Position 1 (4th fret)",
							        notes: [
							            {string: 1, fret: 4, color: "red"},
							            {string: 1, fret: 7, color: "green"},

										{string: 2, fret: 4, color: "blue"},
							            {string: 2, fret: 7, color: "silver"},

										{string: 3, fret: 4, color: "green"},
							            {string: 3, fret: 6, color: "yellow"},

										{string: 4, fret: 4, color: "silver"},
							            {string: 4, fret: 6, color: "red"},

										{string: 5, fret: 4, color: "yellow"},
							            {string: 5, fret: 6, color: "blue"},

										{string: 6, fret: 4, color: "red"},
							            {string: 6, fret: 7, color: "green"}
							        ]
							    },
							    {   
							        title: "G#m pentatonic - Position 2 (6th fret)",
							        notes: [
							            {string: 1, fret: 7, color: "green"},
							            {string: 1, fret: 9, color: "yellow"},

										{string: 2, fret: 7, color: "silver"},
							            {string: 2, fret: 9, color: "red"},

										{string: 3, fret: 6, color: "yellow"},
							            {string: 3, fret: 8, color: "blue"},

										{string: 4, fret: 6, color: "red"},
							            {string: 4, fret: 9, color: "green"},

										{string: 5, fret: 6, color: "blue"},
							            {string: 5, fret: 9, color: "silver"},

										{string: 6, fret: 7, color: "green"},
							            {string: 6, fret: 9, color: "yellow"}
							        ]
							    },
							    {
							        title: "G#m pentatonic - Position 3 (11th fret)",
							        notes: [
							            {string: 1, fret: 9, color: "yellow"},
							            {string: 1, fret: 11, color: "blue"},

										{string: 2, fret: 9, color: "red"},
							            {string: 2, fret: 12, color: "green"},

										{string: 3, fret: 8, color: "blue"},
							            {string: 3, fret: 11, color: "silver"},

										{string: 4, fret: 9, color: "green"},
							            {string: 4, fret: 11, color: "yellow"},

										{string: 5, fret: 9, color: "silver"},
							            {string: 5, fret: 11, color: "red"},

										{string: 6, fret: 9, color: "yellow"},
							            {string: 6, fret: 11, color: "blue"}
							        ]
							    },
							    { 
							        title: "G#m pentatonic - Position 4 (11th fret)",
							        notes: [
							            {string: 1, fret: 11, color: "blue"},
							            {string: 1, fret: 14, color: "silver"},

										{string: 2, fret: 12, color: "green"},
							            {string: 2, fret: 14, color: "yellow"},

										{string: 3, fret: 11, color: "silver"},
							            {string: 3, fret: 13, color: "red"},

										{string: 4, fret: 11, color: "yellow"},
							            {string: 4, fret: 13, color: "blue"},

										{string: 5, fret: 11, color: "red"},
							            {string: 5, fret: 14, color: "green"},

										{string: 6, fret: 11, color: "blue"},
							            {string: 6, fret: 14, color: "silver"}
							        ]
							    },
							    {
							        title: "G#m pentatonic - Position 5 (1st fret)",
							        notes: [
							            {string: 1, fret: 2, color: "silver"},
							            {string: 1, fret: 4, color: "red"},

										{string: 2, fret: 2, color: "yellow"},
							            {string: 2, fret: 4, color: "blue"},

										{string: 3, fret: 1, color: "red"},
							            {string: 3, fret: 4, color: "green"},

										{string: 4, fret: 1, color: "blue"},
							            {string: 4, fret: 4, color: "silver"},

										{string: 5, fret: 2, color: "green"},
							            {string: 5, fret: 4, color: "yellow"},

										{string: 6, fret: 2, color: "silver"},
							            {string: 6, fret: 4, color: "red"}
							        ]
							    }
							],
							"D#mPent": [
							    {   
							        title: "D#m pentatonic - Position 1 (11th fret)",
							        notes: [
							            {string: 1, fret: 11, color: "red"},
							            {string: 1, fret: 14, color: "green"},

										{string: 2, fret: 11, color: "blue"},
							            {string: 2, fret: 14, color: "silver"},

										{string: 3, fret: 11, color: "green"},
							            {string: 3, fret: 13, color: "yellow"},

										{string: 4, fret: 11, color: "silver"},
							            {string: 4, fret: 13, color: "red"},

										{string: 5, fret: 11, color: "yellow"},
							            {string: 5, fret: 13, color: "blue"},

										{string: 6, fret: 11, color: "red"},
							            {string: 6, fret: 14, color: "green"}
							        ]
							    },
							    {   
							        title: "D#m pentatonic - Position 2 (1st fret)",
							        notes: [
							            {string: 1, fret: 7, color: "green"},
							            {string: 1, fret: 9, color: "yellow"},

										{string: 2, fret: 7, color: "silver"},
							            {string: 2, fret: 9, color: "red"},

										{string: 3, fret: 6, color: "yellow"},
							            {string: 3, fret: 8, color: "blue"},

										{string: 4, fret: 6, color: "red"},
							            {string: 4, fret: 9, color: "green"},

										{string: 5, fret: 6, color: "blue"},
							            {string: 5, fret: 9, color: "silver"},

										{string: 6, fret: 7, color: "green"},
							            {string: 6, fret: 9, color: "yellow"}
							        ]
							    },
							    {
							        title: "D#m pentatonic - Position 3 (6th fret)",
							        notes: [
							            {string: 1, fret: 4, color: "yellow"},
							            {string: 1, fret: 6, color: "blue"},

										{string: 2, fret: 4, color: "red"},
							            {string: 2, fret: 7, color: "green"},

										{string: 3, fret: 3, color: "blue"},
							            {string: 3, fret: 6, color: "silver"},

										{string: 4, fret: 4, color: "green"},
							            {string: 4, fret: 6, color: "yellow"},

										{string: 5, fret: 4, color: "silver"},
							            {string: 5, fret: 6, color: "red"},

										{string: 6, fret: 4, color: "yellow"},
							            {string: 6, fret: 6, color: "blue"}
							        ]
							    },
							    { 
							        title: "D#m pentatonic - Position 4 (6th fret)",
							        notes: [
							            {string: 1, fret: 6, color: "blue"},
							            {string: 1, fret: 9, color: "silver"},

										{string: 2, fret: 7, color: "green"},
							            {string: 2, fret: 9, color: "yellow"},

										{string: 3, fret: 6, color: "silver"},
							            {string: 3, fret: 8, color: "red"},

										{string: 4, fret: 6, color: "yellow"},
							            {string: 4, fret: 8, color: "blue"},

										{string: 5, fret: 6, color: "red"},
							            {string: 5, fret: 9, color: "green"},

										{string: 6, fret: 6, color: "blue"},
							            {string: 6, fret: 9, color: "silver"}
							        ]
							    },
							    {
							        title: "D#m pentatonic - Position 5 (11th fret)",
							        notes: [
							            {string: 1, fret: 9, color: "silver"},
							            {string: 1, fret: 11, color: "red"},

										{string: 2, fret: 9, color: "yellow"},
							            {string: 2, fret: 11, color: "blue"},

										{string: 3, fret: 8, color: "red"},
							            {string: 3, fret: 11, color: "green"},

										{string: 4, fret: 8, color: "blue"},
							            {string: 4, fret: 11, color: "silver"},

										{string: 5, fret: 9, color: "green"},
							            {string: 5, fret: 11, color: "yellow"},

										{string: 6, fret: 9, color: "silver"},
							            {string: 6, fret: 11, color: "red"}
							        ]
							    }
							],
							"G#mPent": [
							    {   
							        title: "G#m pentatonic - Position 1 (4th fret)",
							        notes: [
							            {string: 1, fret: 4, color: "red"},
							            {string: 1, fret: 7, color: "green"},

										{string: 2, fret: 4, color: "blue"},
							            {string: 2, fret: 7, color: "silver"},

										{string: 3, fret: 4, color: "green"},
							            {string: 3, fret: 6, color: "yellow"},

										{string: 4, fret: 4, color: "silver"},
							            {string: 4, fret: 6, color: "red"},

										{string: 5, fret: 4, color: "yellow"},
							            {string: 5, fret: 6, color: "blue"},

										{string: 6, fret: 4, color: "red"},
							            {string: 6, fret: 7, color: "green"}
							        ]
							    },
							    {   
							        title: "G#m pentatonic - Position 2 (6th fret)",
							        notes: [
							            {string: 1, fret: 7, color: "green"},
							            {string: 1, fret: 9, color: "yellow"},

										{string: 2, fret: 7, color: "silver"},
							            {string: 2, fret: 9, color: "red"},

										{string: 3, fret: 6, color: "yellow"},
							            {string: 3, fret: 8, color: "blue"},

										{string: 4, fret: 6, color: "red"},
							            {string: 4, fret: 9, color: "green"},

										{string: 5, fret: 6, color: "blue"},
							            {string: 5, fret: 9, color: "silver"},

										{string: 6, fret: 7, color: "green"},
							            {string: 6, fret: 9, color: "yellow"}
							        ]
							    },
							    {
							        title: "G#m pentatonic - Position 3 (11th fret)",
							        notes: [
							            {string: 1, fret: 9, color: "yellow"},
							            {string: 1, fret: 11, color: "blue"},

										{string: 2, fret: 9, color: "red"},
							            {string: 2, fret: 12, color: "green"},

										{string: 3, fret: 8, color: "blue"},
							            {string: 3, fret: 11, color: "silver"},

										{string: 4, fret: 9, color: "green"},
							            {string: 4, fret: 11, color: "yellow"},

										{string: 5, fret: 9, color: "silver"},
							            {string: 5, fret: 11, color: "red"},

										{string: 6, fret: 9, color: "yellow"},
							            {string: 6, fret: 11, color: "blue"}
							        ]
							    },
							    { 
							        title: "G#m pentatonic - Position 4 (11th fret)",
							        notes: [
							            {string: 1, fret: 11, color: "blue"},
							            {string: 1, fret: 14, color: "silver"},

										{string: 2, fret: 12, color: "green"},
							            {string: 2, fret: 14, color: "yellow"},

										{string: 3, fret: 11, color: "silver"},
							            {string: 3, fret: 13, color: "red"},

										{string: 4, fret: 11, color: "yellow"},
							            {string: 4, fret: 13, color: "blue"},

										{string: 5, fret: 11, color: "red"},
							            {string: 5, fret: 14, color: "green"},

										{string: 6, fret: 11, color: "blue"},
							            {string: 6, fret: 14, color: "silver"}
							        ]
							    },
							    {
							        title: "G#m pentatonic - Position 5 (1st fret)",
							        notes: [
							            {string: 1, fret: 2, color: "silver"},
							            {string: 1, fret: 4, color: "red"},

										{string: 2, fret: 2, color: "yellow"},
							            {string: 2, fret: 4, color: "blue"},

										{string: 3, fret: 1, color: "red"},
							            {string: 3, fret: 4, color: "green"},

										{string: 4, fret: 1, color: "blue"},
							            {string: 4, fret: 4, color: "silver"},

										{string: 5, fret: 2, color: "green"},
							            {string: 5, fret: 4, color: "yellow"},

										{string: 6, fret: 2, color: "silver"},
							            {string: 6, fret: 4, color: "red"}
							        ]
							    }
							],
							"D#mPent": [
							    {   
							        title: "D#m pentatonic - Position 1 (11th fret)",
							        notes: [
							            {string: 1, fret: 11, color: "red"},
							            {string: 1, fret: 14, color: "green"},

										{string: 2, fret: 11, color: "blue"},
							            {string: 2, fret: 14, color: "silver"},

										{string: 3, fret: 11, color: "green"},
							            {string: 3, fret: 13, color: "yellow"},

										{string: 4, fret: 11, color: "silver"},
							            {string: 4, fret: 13, color: "red"},

										{string: 5, fret: 11, color: "yellow"},
							            {string: 5, fret: 13, color: "blue"},

										{string: 6, fret: 11, color: "red"},
							            {string: 6, fret: 14, color: "green"}
							        ]
							    },
							    {   
							        title: "D#m pentatonic - Position 2 (1st fret)",
							        notes: [
							            {string: 1, fret: 2, color: "green"},
							            {string: 1, fret: 4, color: "yellow"},

										{string: 2, fret: 2, color: "silver"},
							            {string: 2, fret: 4, color: "red"},

										{string: 3, fret: 1, color: "yellow"},
							            {string: 3, fret: 3, color: "blue"},

										{string: 4, fret: 1, color: "red"},
							            {string: 4, fret: 4, color: "green"},

										{string: 5, fret: 1, color: "blue"},
							            {string: 5, fret: 4, color: "silver"},

										{string: 6, fret: 2, color: "green"},
							            {string: 6, fret: 4, color: "yellow"}
							        ]
							    },
							    {
							        title: "D#m pentatonic - Position 3 (6th fret)",
							        notes: [
							            {string: 1, fret: 4, color: "yellow"},
							            {string: 1, fret: 6, color: "blue"},

										{string: 2, fret: 4, color: "red"},
							            {string: 2, fret: 7, color: "green"},

										{string: 3, fret: 3, color: "blue"},
							            {string: 3, fret: 6, color: "silver"},

										{string: 4, fret: 4, color: "green"},
							            {string: 4, fret: 6, color: "yellow"},

										{string: 5, fret: 4, color: "silver"},
							            {string: 5, fret: 6, color: "red"},

										{string: 6, fret: 4, color: "yellow"},
							            {string: 6, fret: 6, color: "blue"}
							        ]
							    },
							    { 
							        title: "D#m pentatonic - Position 4 (6th fret)",
							        notes: [
							            {string: 1, fret: 6, color: "blue"},
							            {string: 1, fret: 9, color: "silver"},

										{string: 2, fret: 7, color: "green"},
							            {string: 2, fret: 9, color: "yellow"},

										{string: 3, fret: 6, color: "silver"},
							            {string: 3, fret: 8, color: "red"},

										{string: 4, fret: 6, color: "yellow"},
							            {string: 4, fret: 8, color: "blue"},

										{string: 5, fret: 6, color: "red"},
							            {string: 5, fret: 9, color: "green"},

										{string: 6, fret: 6, color: "blue"},
							            {string: 6, fret: 9, color: "silver"}
							        ]
							    },
							    {
							        title: "D#m pentatonic - Position 5 (11th fret)",
							        notes: [
							            {string: 1, fret: 9, color: "silver"},
							            {string: 1, fret: 11, color: "red"},

										{string: 2, fret: 9, color: "yellow"},
							            {string: 2, fret: 11, color: "blue"},

										{string: 3, fret: 8, color: "red"},
							            {string: 3, fret: 11, color: "green"},

										{string: 4, fret: 8, color: "blue"},
							            {string: 4, fret: 11, color: "silver"},

										{string: 5, fret: 9, color: "green"},
							            {string: 5, fret: 11, color: "yellow"},

										{string: 6, fret: 9, color: "silver"},
							            {string: 6, fret: 11, color: "red"}
							        ]
							    }
							],
							"A#mPent": [
							    {   
							        title: "A#m pentatonic - Position 1 (6th fret)",
							        notes: [
							            {string: 1, fret: 6, color: "red"},
							            {string: 1, fret: 9, color: "green"},

										{string: 2, fret: 6, color: "blue"},
							            {string: 2, fret: 9, color: "silver"},

										{string: 3, fret: 6, color: "green"},
							            {string: 3, fret: 8, color: "yellow"},

										{string: 4, fret: 6, color: "silver"},
							            {string: 4, fret: 8, color: "red"},

										{string: 5, fret: 6, color: "yellow"},
							            {string: 5, fret: 8, color: "blue"},

										{string: 6, fret: 6, color: "red"},
							            {string: 6, fret: 9, color: "green"}
							        ]
							    },
							    {   
							        title: "A#m pentatonic - Position 2 (8th fret)",
							        notes: [
							            {string: 1, fret: 9, color: "green"},
							            {string: 1, fret: 11, color: "yellow"},

										{string: 2, fret: 9, color: "silver"},
							            {string: 2, fret: 11, color: "red"},

										{string: 3, fret: 8, color: "yellow"},
							            {string: 3, fret: 10, color: "blue"},

										{string: 4, fret: 8, color: "red"},
							            {string: 4, fret: 11, color: "green"},

										{string: 5, fret: 8, color: "blue"},
							            {string: 5, fret: 11, color: "silver"},

										{string: 6, fret: 9, color: "green"},
							            {string: 6, fret: 11, color: "yellow"}
							        ]
							    },
							    {
							        title: "A#m pentatonic - Position 3 (13th fret)",
							        notes: [
							            {string: 1, fret: 11, color: "yellow"},
							            {string: 1, fret: 13, color: "blue"},

										{string: 2, fret: 11, color: "red"},
							            {string: 2, fret: 14, color: "green"},

										{string: 3, fret: 10, color: "blue"},
							            {string: 3, fret: 13, color: "silver"},

										{string: 4, fret: 11, color: "green"},
							            {string: 4, fret: 13, color: "yellow"},

										{string: 5, fret: 11, color: "silver"},
							            {string: 5, fret: 13, color: "red"},

							     		{string: 6, fret: 11, color: "yellow"},
							            {string: 6, fret: 13, color: "blue"}
							        ]
							    },
							    {
							        title: "A#m pentatonic - Position 4 (1st fret)",
							        notes: [
							            {string: 1, fret: 1, color: "blue"},
							            {string: 1, fret: 4, color: "silver"},

										{string: 2, fret: 2, color: "green"},
							            {string: 2, fret: 4, color: "yellow"},

										{string: 3, fret: 1, color: "silver"},
							            {string: 3, fret: 3, color: "red"},

										{string: 4, fret: 1, color: "yellow"},
							            {string: 4, fret: 3, color: "blue"},

										{string: 5, fret: 1, color: "red"},
							            {string: 5, fret: 4, color: "green"},

										{string: 6, fret: 1, color: "blue"},
							            {string: 6, fret: 4, color: "silver"}
							        ]
							    },
							    {
							        title: "A#m pentatonic - Position 5 (6th fret)",
							        notes: [
							            {string: 1, fret: 4, color: "silver"},
							            {string: 1, fret: 6, color: "red"},

										{string: 2, fret: 4, color: "yellow"},
							            {string: 2, fret: 6, color: "blue"},

										{string: 3, fret: 3, color: "red"},
							            {string: 3, fret: 6, color: "green"},

										{string: 4, fret: 3, color: "blue"},
							            {string: 4, fret: 6, color: "silver"},

										{string: 5, fret: 4, color: "green"},
							            {string: 5, fret: 6, color: "yellow"},

										{string: 6, fret: 4, color: "silver"},
							            {string: 6, fret: 6, color: "red"}
							        ]
							    }
							],
							"FmPent": [
							    {   
							        title: "Fm pentatonic - Position 1 (1st fret)",
							        notes: [
							            {string: 1, fret: 1, color: "red"},
							            {string: 1, fret: 4, color: "green"},

										{string: 2, fret: 1, color: "blue"},
							            {string: 2, fret: 3, color: "silver"},

										{string: 3, fret: 1, color: "green"},
							            {string: 3, fret: 3, color: "yellow"},

										{string: 4, fret: 1, color: "silver"},
							            {string: 4, fret: 3, color: "red"},

										{string: 5, fret: 1, color: "yellow"},
							            {string: 5, fret: 3, color: "blue"},

										{string: 6, fret: 1, color: "red"},
							            {string: 6, fret: 4, color: "green"}
							        ]
							    },
							    {   
							        title: "Fm pentatonic - Position 2 (3rd fret)",
							        notes: [
							            {string: 1, fret: 4, color: "green"},
							            {string: 1, fret: 6, color: "yellow"},

										{string: 2, fret: 4, color: "silver"},
							            {string: 2, fret: 6, color: "red"},

										{string: 3, fret: 3, color: "yellow"},
							            {string: 3, fret: 5, color: "blue"},

										{string: 4, fret: 3, color: "red"},
							            {string: 4, fret: 6, color: "green"},

										{string: 5, fret: 3, color: "blue"},
							            {string: 5, fret: 6, color: "silver"},

										{string: 6, fret: 4, color: "green"},
							            {string: 6, fret: 6, color: "yellow"}
							        ]
							    },
							    {
							        title: "Fm pentatonic - Position 3 (8th fret)",
							        notes: [
							            {string: 1, fret: 6, color: "yellow"},
							            {string: 1, fret: 8, color: "blue"},

										{string: 2, fret: 6, color: "red"},
							            {string: 2, fret: 9, color: "green"},

										{string: 3, fret: 5, color: "blue"},
							            {string: 3, fret: 8, color: "silver"},

										{string: 4, fret: 6, color: "green"},
							            {string: 4, fret: 8, color: "yellow"},

										{string: 5, fret: 6, color: "silver"},
							            {string: 5, fret: 8, color: "red"},

										{string: 6, fret: 6, color: "yellow"},
							            {string: 6, fret: 8, color: "blue"}
							        ]
							    },
							    { 
							        title: "Fm pentatonic - Position 4 (8th fret)",
							        notes: [
							            {string: 1, fret: 8, color: "blue"},
							            {string: 1, fret: 11, color: "silver"},

										{string: 2, fret: 9, color: "green"},
							            {string: 2, fret: 11, color: "yellow"},

										{string: 3, fret: 8, color: "silver"},
							            {string: 3, fret: 10, color: "red"},

										{string: 4, fret: 8, color: "yellow"},
							            {string: 4, fret: 10, color: "blue"},

										{string: 5, fret: 8, color: "red"},
							            {string: 5, fret: 11, color: "green"},

										{string: 6, fret: 8, color: "blue"},
							            {string: 6, fret: 11, color: "silver"}
							        ]
							    },
							    {
							        title: "Fm pentatonic - Position 5 (13th fret)",
							        notes: [
							            {string: 1, fret: 11, color: "silver"},
							            {string: 1, fret: 13, color: "red"},

										{string: 2, fret: 11, color: "yellow"},
							            {string: 2, fret: 13, color: "blue"},

										{string: 3, fret: 10, color: "red"},
							            {string: 3, fret: 13, color: "green"},

										{string: 4, fret: 10, color: "blue"},
							            {string: 4, fret: 13, color: "silver"},

										{string: 5, fret: 11, color: "green"},
							            {string: 5, fret: 13, color: "yellow"},

										{string: 6, fret: 11, color: "silver"},
							            {string: 6, fret: 13, color: "red"}
							        ]
							    }
							],
							"CmPent": [
							    {   
							        title: "Cm pentatonic - Position 1 (8th fret)",
							        notes: [
							            {string: 1, fret: 8, color: "red"},
							            {string: 1, fret: 11, color: "green"},

										{string: 2, fret: 8, color: "blue"},
							            {string: 2, fret: 11, color: "silver"},

										{string: 3, fret: 8, color: "green"},
							            {string: 3, fret: 10, color: "yellow"},

										{string: 4, fret: 8, color: "silver"},
							            {string: 4, fret: 10, color: "red"},

										{string: 5, fret: 8, color: "yellow"},
							            {string: 5, fret: 10, color: "blue"},

										{string: 6, fret: 8, color: "red"},
							            {string: 6, fret: 11, color: "green"}
							        ]
							    },
							    {   
							        title: "Cm pentatonic - Position 2 (10th fret)",
							        notes: [
							            {string: 1, fret: 11, color: "green"},
							            {string: 1, fret: 13, color: "yellow"},

										{string: 2, fret: 11, color: "silver"},
							            {string: 2, fret: 13, color: "red"},

										{string: 3, fret: 10, color: "yellow"},
							            {string: 3, fret: 12, color: "blue"},

										{string: 4, fret: 10, color: "red"},
							            {string: 4, fret: 13, color: "green"},

										{string: 5, fret: 10, color: "blue"},
							            {string: 5, fret: 13, color: "silver"},

										{string: 6, fret: 11, color: "green"},
							            {string: 6, fret: 13, color: "yellow"}
							        ]
							    },
							    {
							        title: "Cm pentatonic - Position 3 (15th fret)",
							        notes: [
							            {string: 1, fret: 13, color: "yellow"},
							            {string: 1, fret: 15, color: "blue"},

										{string: 2, fret: 13, color: "red"},
							            {string: 2, fret: 16, color: "green"},

										{string: 3, fret: 12, color: "blue"},
							            {string: 3, fret: 15, color: "silver"},

										{string: 4, fret: 13, color: "green"},
							            {string: 4, fret: 15, color: "yellow"},

										{string: 5, fret: 13, color: "silver"},
							            {string: 5, fret: 15, color: "red"},

										{string: 6, fret: 13, color: "yellow"},
							            {string: 6, fret: 15, color: "blue"}
							        ]
							    },
							    { 
							        title: "Cm pentatonic - Position 4 (3rd fret)",
							        notes: [
							            {string: 1, fret: 3, color: "blue"},
							            {string: 1, fret: 6, color: "silver"},

										{string: 2, fret: 4, color: "green"},
							            {string: 2, fret: 6, color: "yellow"},

										{string: 3, fret: 3, color: "silver"},
							            {string: 3, fret: 5, color: "red"},

										{string: 4, fret: 3, color: "yellow"},
							            {string: 4, fret: 5, color: "blue"},

										{string: 5, fret: 3, color: "red"},
							            {string: 5, fret: 6, color: "green"},

										{string: 6, fret: 3, color: "blue"},
							            {string: 6, fret: 6, color: "silver"}
							        ]
							    },
							    {
							        title: "Cm pentatonic - Position 5 (8th fret)",
							        notes: [
							            {string: 1, fret: 6, color: "silver"},
							            {string: 1, fret: 8, color: "red"},

										{string: 2, fret: 6, color: "yellow"},
							            {string: 2, fret: 8, color: "blue"},

										{string: 3, fret: 5, color: "red"},
							            {string: 3, fret: 8, color: "green"},

										{string: 4, fret: 5, color: "blue"},
							            {string: 4, fret: 8, color: "silver"},

										{string: 5, fret: 6, color: "green"},
							            {string: 5, fret: 8, color: "yellow"},

										{string: 6, fret: 6, color: "silver"},
							            {string: 6, fret: 8, color: "red"}
							        ]
							    }
							],
							"GmPent": [
							    {   
							        title: "Gm pentatonic - Position 1 (3rd fret)",
							        notes: [
							            {string: 1, fret: 3, color: "red"},
							            {string: 1, fret: 6, color: "green"},

										{string: 2, fret: 3, color: "blue"},
							            {string: 2, fret: 6, color: "silver"},

										{string: 3, fret: 3, color: "green"},
							            {string: 3, fret: 5, color: "yellow"},

										{string: 4, fret: 3, color: "silver"},
							            {string: 4, fret: 5, color: "red"},

										{string: 5, fret: 3, color: "yellow"},
							            {string: 5, fret: 5, color: "blue"},

										{string: 6, fret: 3, color: "red"},
							            {string: 6, fret: 6, color: "green"}
							        ]
							    },
							    {   
							        title: "Gm pentatonic - Position 2 (5th fret)",
							        notes: [
							            {string: 1, fret: 6, color: "green"},
							            {string: 1, fret: 8, color: "yellow"},

										{string: 2, fret: 6, color: "silver"},
							            {string: 2, fret: 8, color: "red"},

										{string: 3, fret: 5, color: "yellow"},
							            {string: 3, fret: 7, color: "blue"},

										{string: 4, fret: 5, color: "red"},
							            {string: 4, fret: 8, color: "green"},

										{string: 5, fret: 5, color: "blue"},
							            {string: 5, fret: 8, color: "silver"},

										{string: 6, fret: 6, color: "green"},
							            {string: 6, fret: 8, color: "yellow"}
							        ]
							    },
							    {
							        title: "Gm pentatonic - Position 3 (10th fret)",
							        notes: [
							            {string: 1, fret: 8, color: "yellow"},
							            {string: 1, fret: 10, color: "blue"},

										{string: 2, fret: 8, color: "red"},
							            {string: 2, fret: 10, color: "green"},

										{string: 3, fret: 7, color: "blue"},
							            {string: 3, fret: 10, color: "silver"},

										{string: 4, fret: 8, color: "green"},
							            {string: 4, fret: 10, color: "yellow"},

										{string: 5, fret: 8, color: "silver"},
							            {string: 5, fret: 10, color: "red"},

										{string: 6, fret: 8, color: "yellow"},
							            {string: 6, fret: 10, color: "blue"}
							        ]
							    },
							    { 
							        title: "Gm pentatonic - Position 4 (10th fret)",
							        notes: [
							            {string: 1, fret: 10, color: "blue"},
							            {string: 1, fret: 13, color: "silver"},

										{string: 2, fret: 11, color: "green"},
							            {string: 2, fret: 13, color: "yellow"},

										{string: 3, fret: 10, color: "silver"},
							            {string: 3, fret: 12, color: "red"},

										{string: 4, fret: 10, color: "yellow"},
							            {string: 4, fret: 12, color: "blue"},

										{string: 5, fret: 10, color: "red"},
							            {string: 5, fret: 13, color: "green"},

										{string: 6, fret: 10, color: "blue"},
							            {string: 6, fret: 13, color: "silver"}
							        ]
							    },
							    {
							        title: "Gm pentatonic - Position 5 (15th fret)",
							        notes: [
							            {string: 1, fret: 13, color: "silver"},
							            {string: 1, fret: 15, color: "red"},

										{string: 2, fret: 13, color: "yellow"},
							            {string: 2, fret: 15, color: "blue"},

										{string: 3, fret: 12, color: "red"},
							            {string: 3, fret: 15, color: "green"},

										{string: 4, fret: 12, color: "blue"},
							            {string: 4, fret: 15, color: "silver"},

										{string: 5, fret: 13, color: "green"},
							            {string: 5, fret: 15, color: "yellow"},

										{string: 6, fret: 13, color: "silver"},
							            {string: 6, fret: 15, color: "red"}
							        ]
							    }
							],
							"DmPent": [
							    {   
							        title: "Dm pentatonic - Position 1 (10 fret)",
							        notes: [
							            {string: 1, fret: 10, color: "red"},
							            {string: 1, fret: 13, color: "green"},

										{string: 2, fret: 10, color: "blue"},
							            {string: 2, fret: 13, color: "silver"},

										{string: 3, fret: 10, color: "green"},
							            {string: 3, fret: 12, color: "yellow"},

										{string: 4, fret: 10, color: "silver"},
							            {string: 4, fret: 12, color: "red"},

										{string: 5, fret: 10, color: "yellow"},
							            {string: 5, fret: 12, color: "blue"},

										{string: 6, fret: 10, color: "red"},
							            {string: 6, fret: 13, color: "green"}
							        ]
							    },
							    {   
							        title: "Dm pentatonic - Position 2 (12th fret)",
							        notes: [
							            {string: 1, fret: 13, color: "green"},
							            {string: 1, fret: 15, color: "yellow"},

										{string: 2, fret: 13, color: "silver"},
							            {string: 2, fret: 15, color: "red"},

										{string: 3, fret: 12, color: "yellow"},
							            {string: 3, fret: 14, color: "blue"},

										{string: 4, fret: 12, color: "red"},
							            {string: 4, fret: 15, color: "green"},

										{string: 5, fret: 12, color: "blue"},
							            {string: 5, fret: 15, color: "silver"},

										{string: 6, fret: 13, color: "green"},
							            {string: 6, fret: 15, color: "yellow"}
							        ]
							    },
							    {
							        title: "Dm pentatonic - Position 3 (5th fret)",
							        notes: [
							            {string: 1, fret: 3, color: "yellow"},
							            {string: 1, fret: 5, color: "blue"},

										{string: 2, fret: 3, color: "red"},
							            {string: 2, fret: 6, color: "green"},

										{string: 3, fret: 2, color: "blue"},
							            {string: 3, fret: 5, color: "silver"},

										{string: 4, fret: 3, color: "green"},
							            {string: 4, fret: 5, color: "yellow"},

										{string: 5, fret: 3, color: "silver"},
							            {string: 5, fret: 5, color: "red"},

										{string: 6, fret: 3, color: "yellow"},
							            {string: 6, fret: 5, color: "blue"}
							        ]
							    },
							    { 
							        title: "Dm pentatonic - Position 4 (5 fret)",
							        notes: [
							            {string: 1, fret: 5, color: "blue"},
							            {string: 1, fret: 8, color: "silver"},

										{string: 2, fret: 6, color: "green"},
							            {string: 2, fret: 8, color: "yellow"},

										{string: 3, fret: 5, color: "silver"},
							            {string: 3, fret: 7, color: "red"},

										{string: 4, fret: 5, color: "yellow"},
							            {string: 4, fret: 7, color: "blue"},

										{string: 5, fret: 5, color: "red"},
							            {string: 5, fret: 8, color: "green"},

										{string: 6, fret: 5, color: "blue"},
							            {string: 6, fret: 8, color: "silver"}
							        ]
							    },
							    {
							        title: "Dm pentatonic - Position 5 (10th fret)",
							        notes: [
							            {string: 1, fret: 8, color: "silver"},
							            {string: 1, fret: 10, color: "red"},

										{string: 2, fret: 8, color: "yellow"},
							            {string: 2, fret: 10, color: "blue"},

										{string: 3, fret: 7, color: "red"},
							            {string: 3, fret: 10, color: "green"},

										{string: 4, fret: 7, color: "blue"},
							            {string: 4, fret: 10, color: "silver"},

										{string: 5, fret: 8, color: "green"},
							            {string: 5, fret: 10, color: "yellow"},

										{string: 6, fret: 8, color: "silver"},
							            {string: 6, fret: 10, color: "red"}
							    ]
							 }
							],
							"CPent": [
							    {   
							        title: "CM pentatonic - Position 1 (8th fret)",
							        notes: [
							            {string: 1, fret: 8, color: "red"},
							            {string: 1, fret: 10, color: "green"},
    
										{string: 2, fret: 8, color: "blue"},
							            {string: 2, fret: 10, color: "silver"},
    
										{string: 3, fret: 7, color: "green"},
							            {string: 3, fret: 9, color: "yellow"},
    
										{string: 4, fret: 7, color: "silver"},
							            {string: 4, fret: 10, color: "red"},
    
										{string: 5, fret: 7, color: "yellow"},
							            {string: 5, fret: 10, color: "blue"},
    
										{string: 6, fret: 8, color: "red"},
							            {string: 6, fret: 10, color: "green"}
							        ]
							    },
							    {   
							        title: "CM pentatonic - Position 2 (10th fret)",
							        notes: [
							            {string: 1, fret: 10, color: "green"},
							            {string: 1, fret: 12, color: "yellow"},
    
										{string: 2, fret: 10, color: "silver"},
							            {string: 2, fret: 13, color: "red"},
    
										{string: 3, fret: 9, color: "yellow"},
							            {string: 3, fret: 12, color: "blue"},
    
										{string: 4, fret: 10, color: "red"},
							            {string: 4, fret: 12, color: "green"},
    
										{string: 5, fret: 10, color: "blue"},
							            {string: 5, fret: 12, color: "silver"},
    
										{string: 6, fret: 10, color: "green"},
							            {string: 6, fret: 12, color: "yellow"}
							        ]
							    },
							    {
							        title: "CM pentatonic - Position 3 (15th fret)",
							        notes: [
							            {string: 1, fret: 12, color: "yellow"},
							            {string: 1, fret: 15, color: "blue"},
    
										{string: 2, fret: 13, color: "red"},
							            {string: 2, fret: 15, color: "green"},
    
										{string: 3, fret: 12, color: "blue"},
							            {string: 3, fret: 14, color: "silver"},
    
										{string: 4, fret: 12, color: "green"},
							            {string: 4, fret: 14, color: "yellow"},
    
										{string: 5, fret: 12, color: "silver"},
							            {string: 5, fret: 15, color: "red"},
    
										{string: 6, fret: 12, color: "yellow"},
							            {string: 6, fret: 15, color: "blue"}
							        ]
							    },
							    { 
							        title: "CM pentatonic - Position 4 (3rd fret)",
							        notes: [
							            {string: 1, fret: 3, color: "blue"},
							            {string: 1, fret: 5, color: "silver"},
    
										{string: 2, fret: 3, color: "green"},
							            {string: 2, fret: 5, color: "yellow"},
    
										{string: 3, fret: 2, color: "silver"},
							            {string: 3, fret: 5, color: "red"},
    
										{string: 4, fret: 2, color: "yellow"},
							            {string: 4, fret: 5, color: "blue"},
    
										{string: 5, fret: 3, color: "red"},
							            {string: 5, fret: 5, color: "green"},
    
										{string: 6, fret: 3, color: "blue"},
							            {string: 6, fret: 5, color: "silver"}
							        ]
							    },
							    {
							        title: "CM pentatonic - Position 5 (5th fret)",
							        notes: [
							            {string: 1, fret: 5, color: "silver"},
							            {string: 1, fret: 8, color: "red"},
    
										{string: 2, fret: 5, color: "yellow"},
							            {string: 2, fret: 8, color: "blue"},
    
										{string: 3, fret: 5, color: "red"},
							            {string: 3, fret: 7, color: "green"},
    
										{string: 4, fret: 5, color: "blue"},
							            {string: 4, fret: 7, color: "silver"},
    
										{string: 5, fret: 5, color: "green"},
							            {string: 5, fret: 7, color: "yellow"},
    
										{string: 6, fret: 5, color: "silver"},
							            {string: 6, fret: 8, color: "red"}
							        ]
							    }
							],
							"GPent": [
							    {
							        title: "G pentatonic - Position 1 (3rd fret)",
							        notes: [
							            {string: 1, fret: 3, color: "red"},
							            {string: 1, fret: 5, color: "green"},
        
										{string: 2, fret: 3, color: "blue"},
							            {string: 2, fret: 5, color: "silver"},
        
										{string: 3, fret: 2, color: "green"},
							            {string: 3, fret: 4, color: "yellow"},
        
										{string: 4, fret: 2, color: "silver"},
							            {string: 4, fret: 5, color: "red"},
        
										{string: 5, fret: 2, color: "yellow"},
							            {string: 5, fret: 5, color: "blue"},
        
										{string: 6, fret: 3, color: "red"},
							            {string: 6, fret: 5, color: "green"}
							        ]
							    },
							    {   
							        title: "G pentatonic - Position 2 (5th fret)",
							        notes: [
							            {string: 1, fret: 5, color: "green"},
							            {string: 1, fret: 7, color: "yellow"},
        
										{string: 2, fret: 5, color: "silver"},
							            {string: 2, fret: 8, color: "red"},
        
										{string: 3, fret: 4, color: "yellow"},
							            {string: 3, fret: 7, color: "blue"},
        
										{string: 4, fret: 5, color: "red"},
							            {string: 4, fret: 7, color: "green"},
        
										{string: 5, fret: 5, color: "blue"},
							            {string: 5, fret: 7, color: "silver"},
        
										{string: 6, fret: 5, color: "green"},
							            {string: 6, fret: 7, color: "yellow"}
							        ]
							    },
							    {
							        title: "G pentatonic - Position 3 (10th fret)",
							        notes: [
							            {string: 1, fret: 7, color: "yellow"},
							            {string: 1, fret: 10, color: "blue"},
        
										{string: 2, fret: 8, color: "red"},
							            {string: 2, fret: 10, color: "green"},
        
										{string: 3, fret: 7, color: "blue"},
							            {string: 3, fret: 9, color: "silver"},
        
										{string: 4, fret: 7, color: "green"},
							            {string: 4, fret: 9, color: "yellow"},
        
										{string: 5, fret: 7, color: "silver"},
							            {string: 5, fret: 10, color: "red"},
        
										{string: 6, fret: 7, color: "yellow"},
							            {string: 6, fret: 10, color: "blue"}
							        ]
							    },
							    { 
							        title: "G pentatonic - Position 4 (10th fret)",
							        notes: [
							            {string: 1, fret: 10, color: "blue"},
							            {string: 1, fret: 12, color: "silver"},
        
										{string: 2, fret: 10, color: "green"},
							            {string: 2, fret: 12, color: "yellow"},
        
										{string: 3, fret: 9, color: "silver"},
							            {string: 3, fret: 12, color: "red"},
        
										{string: 4, fret: 9, color: "yellow"},
							            {string: 4, fret: 12, color: "blue"},
        
										{string: 5, fret: 10, color: "red"},
							            {string: 5, fret: 12, color: "green"},
        
										{string: 6, fret: 10, color: "blue"},
							            {string: 6, fret: 12, color: "silver"}
							        ]
							    },
							    {
							        title: "G pentatonic - Position 5 (15th fret)",
							        notes: [
							            {string: 1, fret: 12, color: "silver"},
							            {string: 1, fret: 15, color: "red"},
        
										{string: 2, fret: 12, color: "yellow"},
							            {string: 2, fret: 15, color: "blue"},
        
										{string: 3, fret: 12, color: "red"},
							            {string: 3, fret: 14, color: "green"},
        
										{string: 4, fret: 12, color: "blue"},
							            {string: 4, fret: 14, color: "silver"},
        
										{string: 5, fret: 12, color: "green"},
							            {string: 5, fret: 14, color: "yellow"},
        
										{string: 6, fret: 12, color: "silver"},
							            {string: 6, fret: 15, color: "red"}
							        ]
							    }
							],
								"DPent": [
								    {
								        title: "D pentatonic - Position 1 (10 fret)",
								        notes: [
								            {string: 1, fret: 10, color: "red"},
								            {string: 1, fret: 12, color: "green"},

											{string: 2, fret: 10, color: "blue"},
								            {string: 2, fret: 12, color: "silver"},

											{string: 3, fret: 9, color: "green"},
								            {string: 3, fret: 11, color: "yellow"},

											{string: 4, fret: 9, color: "silver"},
								            {string: 4, fret: 12, color: "red"},

											{string: 5, fret: 9, color: "yellow"},
								            {string: 5, fret: 12, color: "blue"},

											{string: 6, fret: 10, color: "red"},
								            {string: 6, fret: 12, color: "green"}
								        ]
								    },
								    {   
								        title: "D pentatonic - Position 2 (12th fret)",
								        notes: [
								            {string: 1, fret: 10, color: "green"},
								            {string: 1, fret: 12, color: "yellow"},

											{string: 2, fret: 10, color: "silver"},
								            {string: 2, fret: 12, color: "red"},

											{string: 3, fret: 9, color: "yellow"},
								            {string: 3, fret: 11, color: "blue"},

											{string: 4, fret: 9, color: "red"},
								            {string: 4, fret: 12, color: "green"},

											{string: 5, fret: 9, color: "blue"},
								            {string: 5, fret: 12, color: "silver"},

											{string: 6, fret: 10, color: "green"},
								            {string: 6, fret: 12, color: "yellow"}
								        ]
								    },
								    {
								        title: "D pentatonic - Position 3 (5th fret)",
								        notes: [
								            {string: 1, fret: 2, color: "yellow"},
								            {string: 1, fret: 5, color: "blue"},

											{string: 2, fret: 3, color: "red"},
								            {string: 2, fret: 5, color: "green"},

											{string: 3, fret: 2, color: "blue"},
								            {string: 3, fret: 4, color: "silver"},

											{string: 4, fret: 2, color: "green"},
								            {string: 4, fret: 4, color: "yellow"},

											{string: 5, fret: 2, color: "silver"},
								            {string: 5, fret: 5, color: "red"},

											{string: 6, fret: 2, color: "yellow"},
								            {string: 6, fret: 5, color: "blue"}
								        ]
								    },
								    { 
								        title: "D pentatonic - Position 4 (5th fret)",
								        notes: [
								            {string: 1, fret: 5, color: "blue"},
								            {string: 1, fret: 7, color: "silver"},

											{string: 2, fret: 5, color: "green"},
								            {string: 2, fret: 7, color: "yellow"},

											{string: 3, fret: 4, color: "silver"},
								            {string: 3, fret: 7, color: "red"},

											{string: 4, fret: 4, color: "yellow"},
								            {string: 4, fret: 7, color: "blue"},

											{string: 5, fret: 5, color: "red"},
								            {string: 5, fret: 7, color: "green"},

											{string: 6, fret: 5, color: "blue"},
								            {string: 6, fret: 7, color: "silver"}
								        ]
								    },
								    {
								        title: "D pentatonic - Position 5 (10th fret)",
								        notes: [
								            {string: 1, fret: 7, color: "silver"},
								            {string: 1, fret: 10, color: "red"},

											{string: 2, fret: 7, color: "yellow"},
								            {string: 2, fret: 10, color: "blue"},

											{string: 3, fret: 7, color: "red"},
								            {string: 3, fret: 9, color: "green"},

											{string: 4, fret: 7, color: "blue"},
								            {string: 4, fret: 9, color: "silver"},

											{string: 5, fret: 7, color: "green"},
								            {string: 5, fret: 9, color: "yellow"},

											{string: 6, fret: 7, color: "silver"},
								            {string: 6, fret: 10, color: "red"}
								        ]
								    }
								],
								"APent": [
								    {
								        title: "A pentatonic - Position 1 (5 fret)",
								        notes: [
								            {string: 1, fret: 5, color: "red"},
								            {string: 1, fret: 7, color: "green"},

											{string: 2, fret: 5, color: "blue"},
								            {string: 2, fret: 7, color: "silver"},

											{string: 3, fret: 4, color: "green"},
								            {string: 3, fret: 6, color: "yellow"},

											{string: 4, fret: 4, color: "silver"},
								            {string: 4, fret: 7, color: "red"},

											{string: 5, fret: 4, color: "yellow"},
								            {string: 5, fret: 7, color: "blue"},

											{string: 6, fret: 5, color: "red"},
								            {string: 6, fret: 7, color: "green"}
								        ]
								    },
								    {   
								        title: "A pentatonic - Position 2 (7th fret)",
								        notes: [
								            {string: 1, fret: 7, color: "green"},
								            {string: 1, fret: 9, color: "yellow"},

											{string: 2, fret: 7, color: "silver"},
								            {string: 2, fret: 10, color: "red"},

											{string: 3, fret: 6, color: "yellow"},
								            {string: 3, fret: 9, color: "blue"},

											{string: 4, fret: 7, color: "red"},
								            {string: 4, fret: 9, color: "green"},

											{string: 5, fret: 7, color: "blue"},
								            {string: 5, fret: 9, color: "silver"},

											{string: 6, fret: 7, color: "green"},
								            {string: 6, fret: 9, color: "yellow"}
								        ]
								    },
								    {
								        title: "A pentatonic - Position 3 (12th fret)",
								        notes: [
								            {string: 1, fret: 9, color: "yellow"},
								            {string: 1, fret: 12, color: "blue"},

											{string: 2, fret: 10, color: "red"},
								            {string: 2, fret: 12, color: "green"},

											{string: 3, fret: 9, color: "blue"},
								            {string: 3, fret: 11, color: "silver"},

											{string: 4, fret: 9, color: "green"},
								            {string: 4, fret: 11, color: "yellow"},

											{string: 5, fret: 9, color: "silver"},
								            {string: 5, fret: 12, color: "red"},

											{string: 6, fret: 9, color: "yellow"},
								            {string: 6, fret: 12, color: "blue"}
								        ]
								    },
								    { 
								        title: "A pentatonic - Position 4 (12th fret)",
								        notes: [
								            {string: 1, fret: 12, color: "blue"},
								            {string: 1, fret: 14, color: "silver"},

											{string: 2, fret: 12, color: "green"},
								            {string: 2, fret: 14, color: "yellow"},

											{string: 3, fret: 11, color: "silver"},
								            {string: 3, fret: 14, color: "red"},

											{string: 4, fret: 11, color: "yellow"},
								            {string: 4, fret: 14, color: "blue"},

											{string: 5, fret: 12, color: "red"},
								            {string: 5, fret: 14, color: "green"},

											{string: 6, fret: 12, color: "blue"},
								            {string: 6, fret: 14, color: "silver"}
								        ]
								    },
								    {
								        title: "A pentatonic - Position 5 (12th fret)",
								        notes: [
								            {string: 1, fret: 2, color: "silver"},
								            {string: 1, fret: 5, color: "red"},

											{string: 2, fret: 2, color: "yellow"},
								            {string: 2, fret: 5, color: "blue"},

											{string: 3, fret: 2, color: "red"},
								            {string: 3, fret: 4, color: "green"},

											{string: 4, fret: 2, color: "blue"},
								            {string: 4, fret: 4, color: "silver"},

											{string: 5, fret: 2, color: "green"},
								            {string: 5, fret: 4, color: "yellow"},

											{string: 6, fret: 2, color: "silver"},
								            {string: 6, fret: 5, color: "red"}
								        ]
								    }
								],
								"EPent": [
						{
						    			title: "E pentatonic - Position 1 (12 fret)",
								        notes: [
								            {string: 1, fret: 12, color: "red"},
								            {string: 1, fret: 14, color: "green"},

								            {string: 2, fret: 12, color: "blue"},
								            {string: 2, fret: 14, color: "silver"},

								            {string: 3, fret: 11, color: "green"},
								            {string: 3, fret: 13, color: "yellow"},

								            {string: 4, fret: 11, color: "silver"},
								            {string: 4, fret: 14, color: "red"},

								            {string: 5, fret: 11, color: "yellow"},
								            {string: 5, fret: 14, color: "blue"},

								            {string: 6, fret: 12, color: "red"},
								            {string: 6, fret: 14, color: "green"}
								        ]
								    },
								    {   
								        title: "E pentatonic - Position 2 (2 fret)",
								        notes: [
								            {string: 1, fret: 2, color: "green"},
								            {string: 1, fret: 4, color: "yellow"},

								            {string: 2, fret: 2, color: "silver"},
								            {string: 2, fret: 5, color: "red"},

								            {string: 3, fret: 1, color: "yellow"},
								            {string: 3, fret: 4, color: "blue"},

								            {string: 4, fret: 2, color: "red"},
								            {string: 4, fret: 4, color: "green"},

								            {string: 5, fret: 2, color: "blue"},
								            {string: 5, fret: 4, color: "silver"},

								            {string: 6, fret: 2, color: "green"},
								            {string: 6, fret: 4, color: "yellow"}
								        ]
								    },
								    {   	
								        title: "E pentatonic - Position 3 (7th fret)",
								        notes: [
								            {string: 1, fret: 4, color: "yellow"},
								            {string: 1, fret: 7, color: "blue"},

								            {string: 2, fret: 5, color: "red"},
								            {string: 2, fret: 7, color: "green"},

								            {string: 3, fret: 4, color: "blue"},
								            {string: 3, fret: 6, color: "silver"},

								            {string: 4, fret: 4, color: "green"},
								            {string: 4, fret: 6, color: "yellow"},

								            {string: 5, fret: 4, color: "silver"},
								            {string: 5, fret: 7, color: "red"},

								            {string: 6, fret: 4, color: "yellow"},
								            {string: 6, fret: 7, color: "blue"}
								        ]
								    },
								    {   
								        title: "E pentatonic - Position 4  (7th fret)",
								        notes: [
								            {string: 1, fret: 7, color: "blue"},
								            {string: 1, fret: 9, color: "silver"},

								            {string: 2, fret: 7, color: "green"},
								            {string: 2, fret: 9, color: "yellow"},

								            {string: 3, fret: 6, color: "silver"},
								            {string: 3, fret: 9, color: "red"},

								            {string: 4, fret: 6, color: "yellow"},
								            {string: 4, fret: 9, color: "blue"},

								            {string: 5, fret: 7, color: "red"},
								            {string: 5, fret: 9, color: "green"},

								            {string: 6, fret: 7, color: "blue"},
								            {string: 6, fret: 9, color: "silver"}
								        ]
									},
								    {   
								        title: "E Major - Position 5 (12 fret)",
								        notes: [
								            {string: 1, fret: 9, color: "silver"},
								            {string: 1, fret: 12, color: "red"},

								            {string: 2, fret: 9, color: "yellow"},
								            {string: 2, fret: 12, color: "blue"},

								            {string: 3, fret: 9, color: "red"},
								            {string: 3, fret: 11, color: "green"},

								            {string: 4, fret: 9, color: "blue"},
								            {string: 4, fret: 11, color: "silver"},

								            {string: 5, fret: 9, color: "green"},
								            {string: 5, fret: 11, color: "yellow"},

								            {string: 6, fret: 9, color: "silver"},
								            {string: 6, fret: 12, color: "red"}
								        ]
								    }
								],
					      "BPent": [
						           {
					        		   title: "B pentatonic - Position 1 (7th fret)",
								        notes: [
								            {string: 1, fret: 7, color: "red"},
								            {string: 1, fret: 9, color: "green"},

								            {string: 2, fret: 7, color: "blue"},
								            {string: 2, fret: 9, color: "silver"},

								            {string: 3, fret: 6, color: "green"},
								            {string: 3, fret: 8, color: "yellow"},

								            {string: 4, fret: 6, color: "silver"},
								            {string: 4, fret: 9, color: "red"},

								            {string: 5, fret: 6, color: "yellow"},
								            {string: 5, fret: 9, color: "blue"},

								            {string: 6, fret: 7, color: "red"},
								            {string: 6, fret: 9, color: "green"}
								        ]
								    },
								    {   
								        title: "B pentatonic - Position 2 (9th fret)",
								        notes: [
								            {string: 1, fret: 9, color: "green"},
								            {string: 1, fret: 11, color: "yellow"},

								            {string: 2, fret: 9, color: "silver"},
								            {string: 2, fret: 12, color: "red"},

								            {string: 3, fret: 8, color: "yellow"},
								            {string: 3, fret: 11, color: "blue"},

								            {string: 4, fret: 9, color: "red"},
								            {string: 4, fret: 11, color: "green"},

								            {string: 5, fret: 9, color: "blue"},
								            {string: 5, fret: 11, color: "silver"},

								            {string: 6, fret: 9, color: "green"},
								            {string: 6, fret: 11, color: "yellow"}
								        ]
								    },
								    {   	
								        title: "B pentatonic - Position 3 (14th fret)",
								        notes: [
								            {string: 1, fret: 11, color: "yellow"},
								            {string: 1, fret: 14, color: "blue"},

								            {string: 2, fret: 11, color: "red"},
								            {string: 2, fret: 14, color: "green"},

								            {string: 3, fret: 11, color: "blue"},
								            {string: 3, fret: 13, color: "silver"},

								            {string: 4, fret: 11, color: "green"},
								            {string: 4, fret: 13, color: "yellow"},

								            {string: 5, fret: 11, color: "silver"},
								            {string: 5, fret: 14, color: "red"},

								            {string: 6, fret: 11, color: "yellow"},
								            {string: 6, fret: 14, color: "blue"}
								        ]
								    },
								    {   
								        title: "B pentatonic - Position 4  (2ond fret)",
								        notes: [
								            {string: 1, fret: 2, color: "blue"},
								            {string: 1, fret: 4, color: "silver"},

								            {string: 2, fret: 2, color: "green"},
								            {string: 2, fret: 4, color: "yellow"},

								            {string: 3, fret: 1, color: "silver"},
								            {string: 3, fret: 4, color: "red"},

								            {string: 4, fret: 1, color: "yellow"},
								            {string: 4, fret: 4, color: "blue"},

								            {string: 5, fret: 2, color: "red"},
								            {string: 5, fret: 4, color: "green"},

								            {string: 6, fret: 2, color: "blue"},
								            {string: 6, fret: 4, color: "silver"}
								        ]
									},
								    {   
								        title: "B pentatonic - Position 5 (7 fret)",
								        notes: [
								            {string: 1, fret: 4, color: "silver"},
								            {string: 1, fret: 7, color: "red"},

								            {string: 2, fret: 4, color: "yellow"},
								            {string: 2, fret: 7, color: "blue"},

								            {string: 3, fret: 4, color: "red"},
								            {string: 3, fret: 6, color: "green"},

								            {string: 4, fret: 4, color: "blue"},
								            {string: 4, fret: 6, color: "silver"},

								            {string: 5, fret: 4, color: "green"},
								            {string: 5, fret: 6, color: "yellow"},

								            {string: 6, fret: 4, color: "silver"},
								            {string: 6, fret: 7, color: "red"}
								        ]
								    }
								],
					"F#Pent": [
					    {
					        title: "F# pentatonic - Position 1 (2ond fret)",
								        notes: [
								            {string: 1, fret: 2, color: "red"},
								            {string: 1, fret: 4, color: "green"},

								            {string: 2, fret: 2, color: "blue"},
								            {string: 2, fret: 4, color: "silver"},

								            {string: 3, fret: 1, color: "green"},
								            {string: 3, fret: 3, color: "yellow"},

								            {string: 4, fret: 1, color: "silver"},
								            {string: 4, fret: 4, color: "red"},

								            {string: 5, fret: 1, color: "yellow"},
								            {string: 5, fret: 4, color: "blue"},

								            {string: 6, fret: 2, color: "red"},
								            {string: 6, fret: 4, color: "green"}
								        ]
								    },
								    {   
								        title: "F# pentatonic - Position 2 (4th fret)",
								        notes: [
								            {string: 1, fret: 4, color: "green"},
								            {string: 1, fret: 6, color: "yellow"},

								            {string: 2, fret: 4, color: "silver"},
								            {string: 2, fret: 7, color: "red"},

								            {string: 3, fret: 3, color: "yellow"},
								            {string: 3, fret: 6, color: "blue"},

								            {string: 4, fret: 4, color: "red"},
								            {string: 4, fret: 6, color: "green"},

								            {string: 5, fret: 4, color: "blue"},
								            {string: 5, fret: 6, color: "silver"},

								            {string: 6, fret: 4, color: "green"},
								            {string: 6, fret: 6, color: "yellow"}
								        ]
								    },
								    {   	
								        title: "F# pentatonic - Position 3 (9th fret)",
								        notes: [
								            {string: 1, fret: 6, color: "yellow"},
								            {string: 1, fret: 9, color: "blue"},

								            {string: 2, fret: 7, color: "red"},
								            {string: 2, fret: 9, color: "green"},

								            {string: 3, fret: 6, color: "blue"},
								            {string: 3, fret: 8, color: "silver"},

								            {string: 4, fret: 6, color: "green"},
								            {string: 4, fret: 8, color: "yellow"},

								            {string: 5, fret: 6, color: "silver"},
								            {string: 5, fret: 9, color: "red"},

								            {string: 6, fret: 6, color: "yellow"},
								            {string: 6, fret: 9, color: "blue"}
								        ]
								    },
								    {   
								        title: "F# pentatonic - Position 4  (9th fret)",
								        notes: [
								            {string: 1, fret: 9, color: "blue"},
								            {string: 1, fret: 11, color: "silver"},

								            {string: 2, fret: 9, color: "green"},
								            {string: 2, fret: 11, color: "yellow"},

								            {string: 3, fret: 8, color: "silver"},
								            {string: 3, fret: 11, color: "red"},

								            {string: 4, fret: 8, color: "yellow"},
								            {string: 4, fret: 11, color: "blue"},

								            {string: 5, fret: 9, color: "red"},
								            {string: 5, fret: 11, color: "green"},

								            {string: 6, fret: 9, color: "blue"},
								            {string: 6, fret: 11, color: "silver"}
								        ]
									},
								    {   
								        title: "F# pentatonic - Position 5 (14 fret)",
								        notes: [
								            {string: 1, fret: 11, color: "silver"},
								            {string: 1, fret: 14, color: "red"},

								            {string: 2, fret: 11, color: "yellow"},
								            {string: 2, fret: 14, color: "blue"},

								            {string: 3, fret: 11, color: "red"},
								            {string: 3, fret: 13, color: "green"},

								            {string: 4, fret: 11, color: "blue"},
								            {string: 4, fret: 13, color: "silver"},

								            {string: 5, fret: 11, color: "green"},
								            {string: 5, fret: 13, color: "yellow"},

								            {string: 6, fret: 11, color: "silver"},
								            {string: 6, fret: 14, color: "red"}
								        ]
								    }
								],
					"C#Pent": [
					    {
					        title: "C# pentatonic - Position 1 (9th fret)",
								        notes: [
								            {string: 1, fret: 9, color: "red"},
								            {string: 1, fret: 11, color: "green"},

								            {string: 2, fret: 9, color: "blue"},
								            {string: 2, fret: 11, color: "silver"},

								            {string: 3, fret: 8, color: "green"},
								            {string: 3, fret: 10, color: "yellow"},

								            {string: 4, fret: 8, color: "silver"},
								            {string: 4, fret: 11, color: "red"},

								            {string: 5, fret: 8, color: "yellow"},
								            {string: 5, fret: 11, color: "blue"},

								            {string: 6, fret: 9, color: "red"},
								            {string: 6, fret: 11, color: "green"}
								        ]
								    },
								    {   
								        title: "C# pentatonic - Position 2 11th fret)",
								        notes: [
								            {string: 1, fret: 11, color: "green"},
								            {string: 1, fret: 13, color: "yellow"},

								            {string: 2, fret: 11, color: "silver"},
								            {string: 2, fret: 14, color: "red"},

								            {string: 3, fret: 10, color: "yellow"},
								            {string: 3, fret: 13, color: "blue"},

								            {string: 4, fret: 11, color: "red"},
								            {string: 4, fret: 13, color: "green"},

								            {string: 5, fret: 11, color: "blue"},
								            {string: 5, fret: 13, color: "silver"},

								            {string: 6, fret: 11, color: "green"},
								            {string: 6, fret: 13, color: "yellow"}
								        ]
								    },
								    {   	
								        title: "C# pentatonic - Position 3 (4th fret)",
								        notes: [
								            {string: 1, fret: 1, color: "yellow"},
								            {string: 1, fret: 4, color: "blue"},

								            {string: 2, fret: 1, color: "red"},
								            {string: 2, fret: 4, color: "green"},

								            {string: 3, fret: 1, color: "blue"},
								            {string: 3, fret: 3, color: "silver"},

								            {string: 4, fret: 1, color: "green"},
								            {string: 4, fret: 3, color: "yellow"},

								            {string: 5, fret: 2, color: "silver"},
								            {string: 5, fret: 4, color: "red"},

								            {string: 6, fret: 1, color: "yellow"},
								            {string: 6, fret: 4, color: "blue"}
								        ]
								    },
								    {   
								        title: "C# pentatonic - Position 4  (4th fret)",
								        notes: [
								            {string: 1, fret: 4, color: "blue"},
								            {string: 1, fret: 6, color: "silver"},

								            {string: 2, fret: 4, color: "green"},
								            {string: 2, fret: 6, color: "yellow"},

								            {string: 3, fret: 3, color: "silver"},
								            {string: 3, fret: 6, color: "red"},

								            {string: 4, fret: 3, color: "yellow"},
								            {string: 4, fret: 6, color: "blue"},

								            {string: 5, fret: 4, color: "red"},
								            {string: 5, fret: 6, color: "green"},

								            {string: 6, fret: 4, color: "blue"},
								            {string: 6, fret: 6, color: "silver"}
								        ]
									},
								    {   
								        title: "C# pentatonic - Position 5 (9th fret)",
								        notes: [
								            {string: 1, fret: 6, color: "silver"},
								            {string: 1, fret: 9, color: "red"},

								            {string: 2, fret: 6, color: "yellow"},
								            {string: 2, fret: 9, color: "blue"},

								            {string: 3, fret: 6, color: "red"},
								            {string: 3, fret: 8, color: "green"},

								            {string: 4, fret: 6, color: "blue"},
								            {string: 4, fret: 8, color: "silver"},

								            {string: 5, fret: 6, color: "green"},
								            {string: 5, fret: 8, color: "yellow"},

								            {string: 6, fret: 6, color: "silver"},
								            {string: 6, fret: 9, color: "red"}
								        ]
								    }
								],
								"G#Pent": [
								    {
					        			title: "G# pentatonic - Position 1 (4th fret)",
								        notes: [
								            {string: 1, fret: 4, color: "red"},
								            {string: 1, fret: 6, color: "green"},

								            {string: 2, fret: 3, color: "blue"},
								            {string: 2, fret: 6, color: "silver"},

								            {string: 3, fret: 3, color: "green"},
								            {string: 3, fret: 5, color: "yellow"},

								            {string: 4, fret: 3, color: "silver"},
								            {string: 4, fret: 6, color: "red"},

								            {string: 5, fret: 3, color: "yellow"},
								            {string: 5, fret: 6, color: "blue"},

								            {string: 6, fret: 4, color: "red"},
								            {string: 6, fret: 6, color: "green"}
								        ]
								    },
								    {   
								        title: "G# pentatonic - Position 2 (6th fret)",
								        notes: [
								            {string: 1, fret: 6, color: "green"},
								            {string: 1, fret: 8, color: "yellow"},

								            {string: 2, fret: 6, color: "silver"},
								            {string: 2, fret: 9, color: "red"},

								            {string: 3, fret: 5, color: "yellow"},
								            {string: 3, fret: 8, color: "blue"},

								            {string: 4, fret: 6, color: "red"},
								            {string: 4, fret: 8, color: "green"},

								            {string: 5, fret: 6, color: "blue"},
								            {string: 5, fret: 8, color: "silver"},

								            {string: 6, fret: 6, color: "green"},
								            {string: 6, fret: 8, color: "yellow"}
								        ]
								    },
								    {   	
								        title: "G# pentatonic - Position 3 (11th fret)",
								        notes: [
								            {string: 1, fret: 8, color: "yellow"},
								            {string: 1, fret: 11, color: "blue"},

								            {string: 2, fret: 9, color: "red"},
								            {string: 2, fret: 11, color: "green"},

								            {string: 3, fret: 8, color: "blue"},
								            {string: 3, fret: 10, color: "silver"},

								            {string: 4, fret: 8, color: "green"},
								            {string: 4, fret: 10, color: "yellow"},

								            {string: 5, fret: 8, color: "silver"},
								            {string: 5, fret: 11, color: "red"},

								            {string: 6, fret: 8, color: "yellow"},
								            {string: 6, fret: 11, color: "blue"}
								        ]
								    },
								    {   
								        title: "G# pentatonic - Position 4  (11th fret)",
								        notes: [
								            {string: 1, fret: 11, color: "blue"},
								            {string: 1, fret: 13, color: "silver"},

								            {string: 2, fret: 11, color: "green"},
								            {string: 2, fret: 13, color: "yellow"},

								            {string: 3, fret: 10, color: "silver"},
								            {string: 3, fret: 13, color: "red"},

								            {string: 4, fret: 10, color: "yellow"},
								            {string: 4, fret: 13, color: "blue"},

								            {string: 5, fret: 11, color: "red"},
								            {string: 5, fret: 13, color: "green"},

								            {string: 6, fret: 11, color: "blue"},
								            {string: 6, fret: 13, color: "silver"}
								        ]
									},
								    {   
								        title: "G# pentatonic - Position 5 (4th fret)",
								        notes: [
								            {string: 1, fret: 1, color: "silver"},
								            {string: 1, fret: 4, color: "red"},

								            {string: 2, fret: 1, color: "yellow"},
								            {string: 2, fret: 4, color: "blue"},

								            {string: 3, fret: 1, color: "red"},
								            {string: 3, fret: 3, color: "green"},

								            {string: 4, fret: 1, color: "blue"},
								            {string: 4, fret: 3, color: "silver"},

								            {string: 5, fret: 1, color: "green"},
								            {string: 5, fret: 3, color: "yellow"},

								            {string: 6, fret: 1, color: "silver"},
								            {string: 6, fret: 4, color: "red"}
								        ]
								    }
								],
								"c#Pent": [
								    {   
								        title: "D#M pentatonic - Position 1 (11th fret)",
								        notes: [
								            {string: 1, fret: 4, color: "red"},
								            {string: 1, fret: 6, color: "green"},

											{string: 2, fret: 4, color: "blue"},
								            {string: 2, fret: 6, color: "silver"},

											{string: 3, fret: 3, color: "green"},
								            {string: 3, fret: 6, color: "yellow"},

											{string: 4, fret: 3, color: "silver"},
								            {string: 4, fret: 6, color: "red"},

											{string: 5, fret: 3, color: "yellow"},
								            {string: 5, fret: 6, color: "blue"},

											{string: 6, fret: 4, color: "red"},
								            {string: 6, fret: 6, color: "green"}
								        ]
								    },
								    {   
								        title: "D#m pentatonic - Position 2 (6th fret)",
								        notes: [
								            {string: 1, fret: 6, color: "green"},
								            {string: 1, fret: 8, color: "yellow"},

											{string: 2, fret: 6, color: "silver"},
								            {string: 2, fret: 9, color: "red"},

											{string: 3, fret: 5, color: "yellow"},
								            {string: 3, fret: 8, color: "blue"},

											{string: 4, fret: 6, color: "red"},
								            {string: 4, fret: 8, color: "green"},

											{string: 5, fret: 6, color: "blue"},
								            {string: 5, fret: 8, color: "silver"},

											{string: 6, fret: 6, color: "green"},
								            {string: 6, fret: 8, color: "yellow"}
								        ]
								    },
								    {
								        title: "D#M pentatonic - Position 3 (11th fret)",
								        notes: [
								            {string: 1, fret: 8, color: "yellow"},
								            {string: 1, fret: 11, color: "blue"},

											{string: 2, fret: 9, color: "red"},
								            {string: 2, fret: 11, color: "green"},

											{string: 3, fret: 8, color: "blue"},
								            {string: 3, fret: 10, color: "silver"},

											{string: 4, fret: 8, color: "green"},
								            {string: 4, fret: 10, color: "yellow"},

											{string: 5, fret: 8, color: "silver"},
								            {string: 5, fret: 11, color: "red"},

											{string: 6, fret: 8, color: "yellow"},
								            {string: 6, fret: 11, color: "blue"}
								        ]
								    },
								    { 
								        title: "D#M pentatonic - Position 4 (11th fret)",
								        notes: [
								            {string: 1, fret: 11, color: "blue"},
								            {string: 1, fret: 13, color: "silver"},

											{string: 2, fret: 11, color: "green"},
								            {string: 2, fret: 13, color: "yellow"},

											{string: 3, fret: 10, color: "silver"},
								            {string: 3, fret: 13, color: "red"},

											{string: 4, fret: 10, color: "yellow"},
								            {string: 4, fret: 13, color: "blue"},

											{string: 5, fret: 11, color: "red"},
								            {string: 5, fret: 13, color: "green"},

											{string: 6, fret: 11, color: "blue"},
								            {string: 6, fret: 13, color: "silver"}
								        ]
								    },
								    {
								        title: "D#M pentatonic - Position 5 (4th fret)",
								        notes: [
								            {string: 1, fret: 1, color: "silver"},
								            {string: 1, fret: 4, color: "red"},

											{string: 2, fret: 1, color: "yellow"},
								            {string: 2, fret: 4, color: "blue"},

											{string: 3, fret: 1, color: "red"},
								            {string: 3, fret: 3, color: "green"},

											{string: 4, fret: 1, color: "blue"},
								            {string: 4, fret: 3, color: "silver"},

											{string: 5, fret: 1, color: "green"},
								            {string: 5, fret: 3, color: "yellow"},

											{string: 6, fret: 1, color: "silver"},
								            {string: 6, fret: 4, color: "red"}
								        ]
								    }
								],
					"A#Pent": [
					    {
					        title: "A# pentatonic - Position 1 (6th fret)",
								        notes: [
								            {string: 1, fret: 6, color: "red"},
								            {string: 1, fret: 8, color: "green"},

								            {string: 2, fret: 6, color: "blue"},
								            {string: 2, fret: 8, color: "silver"},

								            {string: 3, fret: 5, color: "green"},
								            {string: 3, fret: 7, color: "yellow"},

								            {string: 4, fret: 5, color: "silver"},
								            {string: 4, fret: 8, color: "red"},

								            {string: 5, fret: 5, color: "yellow"},
								            {string: 5, fret: 8, color: "blue"},

								            {string: 6, fret: 6, color: "red"},
								            {string: 6, fret: 8, color: "green"}
								        ]
								    },
								    {   
								        title: "A# pentatonic - Position 2 (8th fret)",
								        notes: [
								            {string: 1, fret: 8, color: "green"},
								            {string: 1, fret: 10, color: "yellow"},

								            {string: 2, fret: 8, color: "silver"},
								            {string: 2, fret: 11, color: "red"},

								            {string: 3, fret: 7, color: "yellow"},
								            {string: 3, fret: 10, color: "blue"},

								            {string: 4, fret: 8, color: "red"},
								            {string: 4, fret: 10, color: "green"},

								            {string: 5, fret: 8, color: "blue"},
								            {string: 5, fret: 10, color: "silver"},

								            {string: 6, fret: 8, color: "green"},
								            {string: 6, fret: 10, color: "yellow"}
								        ]
								    },
								    {   	
								        title: "A# pentatonic - Position 3 (13th fret)",
								        notes: [
								            {string: 1, fret: 10, color: "yellow"},
								            {string: 1, fret: 13, color: "blue"},

								            {string: 2, fret: 11, color: "red"},
								            {string: 2, fret: 13, color: "green"},

								            {string: 3, fret: 10, color: "blue"},
								            {string: 3, fret: 12, color: "silver"},

								            {string: 4, fret: 10, color: "green"},
								            {string: 4, fret: 12, color: "yellow"},

								            {string: 5, fret: 10, color: "silver"},
								            {string: 5, fret: 13, color: "red"},

								            {string: 6, fret: 10, color: "yellow"},
								            {string: 6, fret: 13, color: "blue"}
								        ]
								    },
								    {   
								        title: "A# pentatonic - Position 4  (13th fret)",
								        notes: [
								            {string: 1, fret: 13, color: "blue"},
								            {string: 1, fret: 15, color: "silver"},

								            {string: 2, fret: 13, color: "green"},
								            {string: 2, fret: 15, color: "yellow"},

								            {string: 3, fret: 12, color: "silver"},
								            {string: 3, fret: 15, color: "red"},

								            {string: 4, fret: 12, color: "yellow"},
								            {string: 4, fret: 15, color: "blue"},

								            {string: 5, fret: 13, color: "red"},
								            {string: 5, fret: 15, color: "green"},

								            {string: 6, fret: 13, color: "blue"},
								            {string: 6, fret: 15, color: "silver"}
								        ]
									},
								    {   
								        title: "A# pentatonic - Position 5 (6th fret)",
								        notes: [
								            {string: 1, fret: 3, color: "silver"},
								            {string: 1, fret: 6, color: "red"},

								            {string: 2, fret: 3, color: "yellow"},
								            {string: 2, fret: 6, color: "blue"},

								            {string: 3, fret: 3, color: "red"},
								            {string: 3, fret: 5, color: "green"},

								            {string: 4, fret: 3, color: "blue"},
								            {string: 4, fret: 5, color: "silver"},

								            {string: 5, fret: 3, color: "green"},
								            {string: 5, fret: 5, color: "yellow"},

								            {string: 6, fret: 3, color: "silver"},
								            {string: 6, fret: 6, color: "red"}
					        ]
					    }
					],
					"FPent": [
					    {
					        title: "F pentatonic - Position 1 (13th fret)",
								        notes: [
								            {string: 1, fret: 13, color: "red"},
								            {string: 1, fret: 15, color: "green"},

								            {string: 2, fret: 13, color: "blue"},
								            {string: 2, fret: 15, color: "silver"},

								            {string: 3, fret: 12, color: "green"},
								            {string: 3, fret: 14, color: "yellow"},

								            {string: 4, fret: 12, color: "silver"},
								            {string: 4, fret: 15, color: "red"},

								            {string: 5, fret: 12, color: "yellow"},
								            {string: 5, fret: 15, color: "blue"},

								            {string: 6, fret: 13, color: "red"},
								            {string: 6, fret: 15, color: "green"}
								        ]
								    },
								    {   
								        title: "F pentatonic - Position 2 (3rd fret)",
								        notes: [
								            {string: 1, fret: 3, color: "green"},
								            {string: 1, fret: 5, color: "yellow"},

								            {string: 2, fret: 3, color: "silver"},
								            {string: 2, fret: 6, color: "red"},

								            {string: 3, fret: 2, color: "yellow"},
								            {string: 3, fret: 5, color: "blue"},

								            {string: 4, fret: 3, color: "red"},
								            {string: 4, fret: 5, color: "green"},

								            {string: 5, fret: 3, color: "blue"},
								            {string: 5, fret: 5, color: "silver"},

								            {string: 6, fret: 3, color: "green"},
								            {string: 6, fret: 5, color: "yellow"}
								        ]
								    },
								    {   	
								        title: "F pentatonic - Position 3 (8th fret)",
								        notes: [
								            {string: 1, fret: 5, color: "yellow"},
								            {string: 1, fret: 8, color: "blue"},

								            {string: 2, fret: 5, color: "red"},
								            {string: 2, fret: 8, color: "green"},

								            {string: 3, fret: 5, color: "blue"},
								            {string: 3, fret: 7, color: "silver"},

								            {string: 4, fret: 5, color: "green"},
								            {string: 4, fret: 7, color: "yellow"},

								            {string: 5, fret: 5, color: "silver"},
								            {string: 5, fret: 8, color: "red"},

								            {string: 6, fret: 5, color: "yellow"},
								            {string: 6, fret: 8, color: "blue"}
								        ]
								    },
								    {   
								        title: "F pentatonic - Position 4  (8th fret)",
								        notes: [
								            {string: 1, fret: 8, color: "blue"},
								            {string: 1, fret: 10, color: "silver"},

								            {string: 2, fret: 8, color: "green"},
								            {string: 2, fret: 10, color: "yellow"},

								            {string: 3, fret: 7, color: "silver"},
								            {string: 3, fret: 10, color: "red"},

								            {string: 4, fret: 7, color: "yellow"},
								            {string: 4, fret: 10, color: "blue"},

								            {string: 5, fret: 8, color: "red"},
								            {string: 5, fret: 10, color: "green"},

								            {string: 6, fret: 8, color: "blue"},
								            {string: 6, fret: 10, color: "silver"}
								        ]
									},
								    {   
								        title: "F pentatonic - Position 5 (13th fret)",
								        notes: [
								            {string: 1, fret: 10, color: "silver"},
								            {string: 1, fret: 13, color: "red"},

								            {string: 2, fret: 10, color: "yellow"},
								            {string: 2, fret: 13, color: "blue"},

								            {string: 3, fret: 10, color: "red"},
								            {string: 3, fret: 12, color: "green"},

								            {string: 4, fret: 10, color: "blue"},
								            {string: 4, fret: 12, color: "silver"},

								            {string: 5, fret: 10, color: "green"},
								            {string: 5, fret: 12, color: "yellow"},

								            {string: 6, fret: 10, color: "silver"},
								            {string: 6, fret: 13, color: "red"}

							        ]
							    }
							],
							    "ABlues": [
							        {   
							            title: "1. A Blues - Scale 1 (5th fret)",
							            notes: [
							                {string: 1, fret: 5, color: "red"},
							                {string: 1, fret: 8, color: "yellow"},
                
											{string: 2, fret: 5, color: "blue"},
							                {string: 2, fret: 8, color: "orange"},
                
											{string: 3, fret: 5, color: "yellow"},
							                {string: 3, fret: 7, color: "purple"},
											{string: 3, fret: 8, color: "darkblue"},
                
											{string: 4, fret: 5, color: "orange"},
							                {string: 4, fret: 7, color: "red"},
                
											{string: 5, fret: 5, color: "purple"},
											{string: 5, fret: 6, color: "darkblue"},
							                {string: 5, fret: 7, color: "blue"},
                
											{string: 6, fret: 5, color: "red"},
							                {string: 6, fret: 8, color: "yellow"}
							            ]
							        },
							        {   
							            title: "2. A Blues  - Scale 2 (7th fret)",
							            notes: [
							                {string: 1, fret: 8, color: "yellow"},
							                {string: 1, fret: 10, color: "purple"},
											{string: 1, fret: 11, color: "darkblue"},
                
											{string: 2, fret: 8, color: "orange"},
							                {string: 2, fret: 10, color: "red"},
                
											{string: 3, fret: 7, color: "purple"},
							                {string: 3, fret: 8, color: "darkblue"},
											{string: 3, fret: 9, color: "blue"},
                
											{string: 4, fret: 7, color: "red"},
							                {string: 4, fret: 10, color: "yellow"},
                
											{string: 5, fret: 7, color: "blue"},
							                {string: 5, fret: 10, color: "orange"},
                
											{string: 6, fret: 8, color: "yellow"},
							                {string: 6, fret: 10, color: "purple"},
											{string: 6, fret: 11, color: "darkblue"}
							            ]
							        },
							        {
							            title: "3. A Blues  - Scale 3 (12th fret)",
							            notes: [
							                {string: 1, fret: 10, color: "purple"},
							                {string: 1, fret: 11, color: "darkblue"},
											{string: 1, fret: 12, color: "blue"},
                
											{string: 2, fret: 10, color: "red"},
							                {string: 2, fret: 13, color: "yellow"},
                
											{string: 3, fret: 9,  color: "blue"},
							                {string: 3, fret: 12, color: "orange"},
                
											{string: 4, fret: 10, color: "yellow"},
							                {string: 4, fret: 12, color: "purple"},
											{string: 4, fret: 13, color: "darkblue"},
                
											{string: 5, fret: 10, color: "orange"},
							                {string: 5, fret: 12, color: "red"},
                
											{string: 6, fret: 10, color: "purple"},
							                {string: 6, fret: 11, color: "darkblue"},
											{string: 6, fret: 12, color: "blue"}
							            ]
							        },
							        { 
							            title: "4. A Blues  - Scale 4 (12 fret)",
							            notes: [
							                {string: 1, fret: 12, color: "blue"},
							                {string: 1, fret: 15, color: "orange"},
                
											{string: 2, fret: 13, color: "yellow"},
							                {string: 2, fret: 15, color: "purple"},
											{string: 2, fret: 16, color: "darkblue"},
                
											{string: 3, fret: 12, color: "orange"},
							                {string: 3, fret: 14, color: "red"},
                
											{string: 4, fret: 12, color: "purple"},
							                {string: 4, fret: 13, color: "darkblue"},
											{string: 4, fret: 14, color: "blue"},
                
											{string: 5, fret: 12, color: "red"},
							                {string: 5, fret: 15, color: "yellow"},
                
											{string: 6, fret: 12, color: "blue"},
							                {string: 6, fret: 15, color: "orange"}
							            ]
							        },
							        {
							            title: "5. A Blues  - Scale 5 (5th fret)",
							            notes: [
							                {string: 1, fret: 3, color: "orange"},
							                {string: 1, fret: 5, color: "red"},
                
											{string: 2, fret: 3, color: "purple"},
							                {string: 2, fret: 4, color: "blue"},
											{string: 2, fret: 5, color: "darkblue"},
                
											{string: 3, fret: 2, color: "red"},
							                {string: 3, fret: 5, color: "yellow"},
                
											{string: 4, fret: 2, color: "blue"},
							                {string: 4, fret: 5, color: "orange"},
                
											{string: 5, fret: 3, color: "yellow"},
							                {string: 5, fret: 5, color: "purple"},
											{string: 5, fret: 6, color: "darkblue"},
                
											{string: 6, fret: 3, color: "orange"},
							                {string: 6, fret: 5, color: "red"}
							        ]
							    }
							],
								"EBlues": [
							        {   
							            title: "1. E Blues - Scale 1 (12th fret)",
							            notes: [
							                {string: 1, fret: 12, color: "red"},
							                {string: 1, fret: 15, color: "yellow"},
            
											{string: 2, fret: 12, color: "blue"},
							                {string: 2, fret: 15, color: "orange"},
            
											{string: 3, fret: 12, color: "yellow"},
							                {string: 3, fret: 14, color: "purple"},
											{string: 3, fret: 15, color: "darkblue"},
            
											{string: 4, fret: 12, color: "orange"},
							                {string: 4, fret: 14, color: "red"},
            
											{string: 5, fret: 12, color: "purple"},
											{string: 5, fret: 13, color: "darkblue"},
							                {string: 5, fret: 14, color: "blue"},
            
											{string: 6, fret: 12, color: "red"},
							                {string: 6, fret: 15, color: "yellow"}
							            ]
							        },
							        {   
							            title: "2. E Blues  - Scale 2 (2ond fret)",
							            notes: [
							                {string: 1, fret: 3, color: "yellow"},
							                {string: 1, fret: 5, color: "purple"},
											{string: 1, fret: 6, color: "darkblue"},
            
											{string: 2, fret: 3, color: "orange"},
							                {string: 2, fret: 5, color: "red"},
            
											{string: 3, fret: 2, color: "purple"},
							                {string: 3, fret: 3, color: "darkblue"},
											{string: 3, fret: 4, color: "blue"},
            
											{string: 4, fret: 2, color: "red"},
							                {string: 4, fret: 5, color: "yellow"},
            
											{string: 5, fret: 2, color: "blue"},
							                {string: 5, fret: 5, color: "orange"},
            
											{string: 6, fret: 3, color: "yellow"},
							                {string: 6, fret: 5, color: "purple"},
											{string: 6, fret: 6, color: "darkblue"}
							            ]
							        },
							        {
							            title: "3. E Blues  - Scale 3 (4th fret)",
							            notes: [
							                {string: 1, fret: 5, color: "purple"},
							                {string: 1, fret: 6, color: "darkblue"},
											{string: 1, fret: 7, color: "blue"},
            
											{string: 2, fret: 5, color: "red"},
							                {string: 2, fret: 8, color: "yellow"},
            
											{string: 3, fret: 4, color: "blue"},
							                {string: 3, fret: 7, color: "orange"},
            
											{string: 4, fret: 5, color: "yellow"},
							                {string: 4, fret: 7, color: "purple"},
											{string: 4, fret: 8, color: "darkblue"},
            
											{string: 5, fret: 5, color: "orange"},
							                {string: 5, fret: 7, color: "red"},
            
											{string: 6, fret: 5, color: "purple"},
							                {string: 6, fret: 6, color: "darkblue"},
											{string: 6, fret: 7, color: "blue"}
							            ]
							        },
							        { 
							            title: "4. E Blues  - Scale 4 (7th fret)",
							            notes: [
							                {string: 1, fret: 7, color: "blue"},
							                {string: 1, fret: 10, color: "orange"},
            
											{string: 2, fret: 8, color: "yellow"},
							                {string: 2, fret: 10, color: "purple"},
											{string: 2, fret: 11, color: "darkblue"},
            
											{string: 3, fret: 7, color: "orange"},
							                {string: 3, fret: 9, color: "red"},
            
											{string: 4, fret: 7, color: "purple"},
							                {string: 4, fret: 8, color: "darkblue"},
											{string: 4, fret: 9, color: "blue"},
            
											{string: 5, fret: 7, color: "red"},
							                {string: 5, fret: 10, color: "yellow"},
            
											{string: 6, fret: 7, color: "blue"},
							                {string: 6, fret: 10, color: "orange"}
							            ]
							        },
							        {
							            title: "5. E Blues  - Scale 5 (12th fret)",
							            notes: [
							                {string: 1, fret: 10, color: "orange"},
							                {string: 1, fret: 12, color: "red"},
            
											{string: 2, fret: 10, color: "purple"},
							                {string: 2, fret: 11, color: "darkblue"},
											{string: 2, fret: 12, color: "blue"},
            
											{string: 3, fret: 9, color: "red"},
							                {string: 3, fret: 12, color: "yellow"},
            
											{string: 4, fret: 9, color: "blue"},
							                {string: 4, fret: 12, color: "orange"},
            
											{string: 5, fret: 10, color: "yellow"},
							                {string: 5, fret: 12, color: "purple"},
											{string: 5, fret: 13, color: "darkblue"},
            
											{string: 6, fret: 10, color: "silver"},
							                {string: 6, fret: 12, color: "red"}
								        ]
								    }
								],
									"BBlues": [
								        {   
								            title: "1. B Blues - Scale 1 (7th fret)",
								            notes: [
								                {string: 1, fret: 7, color: "red"},
								                {string: 1, fret: 10, color: "yellow"},
                
												{string: 2, fret: 7, color: "blue"},
								                {string: 2, fret: 10, color: "orange"},
                
												{string: 3, fret: 7, color: "yellow"},
								                {string: 3, fret: 9, color: "purple"},
												{string: 3, fret: 10, color: "darkblue"},
                
												{string: 4, fret: 7, color: "orange"},
								                {string: 4, fret: 9, color: "red"},
                
												{string: 5, fret: 7, color: "purple"},
												{string: 5, fret: 8, color: "darkblue"},
								                {string: 5, fret: 9, color: "blue"},
                
												{string: 6, fret: 7, color: "red"},
								                {string: 6, fret: 10, color: "yellow"}
								            ]
								        },
								        {   
								            title: "2. B Blues  - Scale 2 (9th fret)",
								            notes: [
								                {string: 1, fret: 10, color: "yellow"},
								                {string: 1, fret: 12, color: "purple"},
												{string: 1, fret: 13, color: "darkblue"},
                
												{string: 2, fret: 10, color: "orange"},
								                {string: 2, fret: 12, color: "red"},
                
												{string: 3, fret: 9, color: "purple"},
								                {string: 3, fret: 10, color: "darkblue"},
												{string: 3, fret: 11, color: "blue"},
                
												{string: 4, fret: 9, color: "red"},
								                {string: 4, fret: 12, color: "yellow"},
                
												{string: 5, fret: 9, color: "blue"},
								                {string: 5, fret: 12, color: "orange"},
                
												{string: 6, fret: 10, color: "yellow"},
								                {string: 6, fret: 12, color: "purple"},
												{string: 6, fret: 13, color: "darkblue"}
								            ]
								        },
								        {
								            title: "3. B Blues  - Scale 3 (14th fret)",
								            notes: [
								                {string: 1, fret: 12, color: "purple"},
								                {string: 1, fret: 13, color: "darkblue"},
												{string: 1, fret: 14, color: "blue"},
                
												{string: 2, fret: 12, color: "red"},
								                {string: 2, fret: 15, color: "yellow"},
                
												{string: 3, fret: 11, color: "blue"},
								                {string: 3, fret: 14, color: "orange"},
                
												{string: 4, fret: 12, color: "yellow"},
								                {string: 4, fret: 14, color: "purple"},
												{string: 4, fret: 15, color: "darkblue"},
                
												{string: 5, fret: 12, color: "orange"},
								                {string: 5, fret: 14, color: "red"},
                
												{string: 6, fret: 12, color: "purple"},
								                {string: 6, fret: 13, color: "darkblue"},
												{string: 6, fret: 14, color: "blue"}
								            ]
								        },
								        { 
								            title: "4. B Blues  - Scale 4 (2ond fret)",
								            notes: [
								                {string: 1, fret: 2, color: "blue"},
								                {string: 1, fret: 5, color: "orange"},
                
												{string: 2, fret: 3, color: "yellow"},
								                {string: 2, fret: 5, color: "purple"},
												{string: 2, fret: 6, color: "darkblue"},
                
												{string: 3, fret: 2, color: "orange"},
								                {string: 3, fret: 4, color: "red"},
                
												{string: 4, fret: 2, color: "purple"},
								                {string: 4, fret: 3, color: "darkblue"},
												{string: 4, fret: 4, color: "blue"},
                
												{string: 5, fret: 2, color: "red"},
								                {string: 5, fret: 5, color: "yellow"},
                
												{string: 6, fret: 2, color: "blue"},
								                {string: 6, fret: 5, color: "orange"}
								            ]
								        },
								        {
								            title: "5. E Blues  - Scale 5 (7th fret)",
								            notes: [
								                {string: 1, fret: 5, color: "orange"},
								                {string: 1, fret: 7, color: "red"},
                
												{string: 2, fret: 5, color: "purple"},
								                {string: 2, fret: 6, color: "darkblue"},
												{string: 2, fret: 7, color: "blue"},
                
												{string: 3, fret: 4, color: "red"},
								                {string: 3, fret: 7, color: "yellow"},
                
												{string: 4, fret: 4, color: "blue"},
								                {string: 4, fret: 7, color: "orange"},
                
												{string: 5, fret: 5, color: "yellow"},
								                {string: 5, fret: 7, color: "purple"},
												{string: 5, fret: 8, color: "darkblue"},
                
												{string: 6, fret: 5, color: "silver"},
								                {string: 6, fret: 7, color: "red"}
								        ]
								    }
								],
									"F#Blues": [
								        {   
								            title: "1. F# Blues - Scale 1 (2ond fret)",
								            notes: [
								                {string: 1, fret: 2, color: "red"},
								                {string: 1, fret: 5, color: "yellow"},
            
												{string: 2, fret: 2, color: "blue"},
								                {string: 2, fret: 5, color: "orange"},
            
												{string: 3, fret: 2, color: "yellow"},
								                {string: 3, fret: 4, color: "purple"},
												{string: 3, fret: 5, color: "darkblue"},
            
												{string: 4, fret: 2, color: "orange"},
								                {string: 4, fret: 4, color: "red"},
            
												{string: 5, fret: 2, color: "purple"},
												{string: 5, fret: 3, color: "darkblue"},
								                {string: 5, fret: 4, color: "blue"},
            
												{string: 6, fret: 2, color: "red"},
								                {string: 6, fret: 5, color: "yellow"}
								            ]
								        },
								        {   
								            title: "2. F# Blues  - Scale 2 (4th fret)",
								            notes: [
								                {string: 1, fret: 5, color: "yellow"},
								                {string: 1, fret: 7, color: "purple"},
												{string: 1, fret: 8, color: "darkblue"},
            
												{string: 2, fret: 5, color: "orange"},
								                {string: 2, fret: 7, color: "red"},
            
												{string: 3, fret: 4, color: "purple"},
								                {string: 3, fret: 5, color: "darkblue"},
												{string: 3, fret: 6, color: "blue"},
            
												{string: 4, fret: 4, color: "red"},
								                {string: 4, fret: 7, color: "yellow"},
            
												{string: 5, fret: 4, color: "blue"},
								                {string: 5, fret: 7, color: "orange"},
            
												{string: 6, fret: 5, color: "yellow"},
								                {string: 6, fret: 7, color: "purple"},
												{string: 6, fret: 8, color: "darkblue"}
								            ]
								        },
								        {
								            title: "3. F# Blues  - Scale 3 (9th fret)",
								            notes: [
								                {string: 1, fret: 7, color: "purple"},
								                {string: 1, fret: 8, color: "darkblue"},
												{string: 1, fret: 9, color: "blue"},
            
												{string: 2, fret: 7, color: "red"},
								                {string: 2, fret: 10, color: "yellow"},
            
												{string: 3, fret: 6, color: "blue"},
								                {string: 3, fret: 9, color: "orange"},
            
												{string: 4, fret: 7, color: "yellow"},
								                {string: 4, fret: 9, color: "purple"},
												{string: 4, fret: 10, color: "darkblue"},
            
												{string: 5, fret: 7, color: "orange"},
								                {string: 5, fret: 9, color: "red"},
            
												{string: 6, fret: 7, color: "purple"},
								                {string: 6, fret: 8, color: "darkblue"},
												{string: 6, fret: 9, color: "blue"}
								            ]
								        },
								        { 
								            title: "4. F# Blues  - Scale 4 (9th fret)",
								            notes: [
								                {string: 1, fret: 9, color: "blue"},
								                {string: 1, fret: 12, color: "orange"},
            
												{string: 2, fret: 10, color: "yellow"},
								                {string: 2, fret: 12, color: "purple"},
												{string: 2, fret: 13, color: "darkblue"},
            
												{string: 3, fret: 9, color: "orange"},
								                {string: 3, fret: 11, color: "red"},
            
												{string: 4, fret: 9, color: "purple"},
								                {string: 4, fret: 10, color: "darkblue"},
												{string: 4, fret: 11, color: "blue"},
            
												{string: 5, fret: 9, color: "red"},
								                {string: 5, fret: 12, color: "yellow"},
            
												{string: 6, fret: 9, color: "blue"},
								                {string: 6, fret: 12, color: "orange"}
								            ]
								        },
								        {
								            title: "5. F# Blues  - Scale 5 (14th fret)",
								            notes: [
								                {string: 1, fret: 10, color: "orange"},
								                {string: 1, fret: 13, color: "red"},
            
												{string: 2, fret: 11, color: "purple"},
								                {string: 2, fret: 12, color: "darkblue"},
												{string: 2, fret: 13, color: "blue"},
            
												{string: 3, fret: 10, color: "red"},
								                {string: 3, fret: 13, color: "yellow"},
            
												{string: 4, fret: 10, color: "blue"},
								                {string: 4, fret: 13, color: "orange"},
            
												{string: 5, fret: 11, color: "yellow"},
								                {string: 5, fret: 13, color: "purple"},
												{string: 5, fret: 14, color: "darkblue"},
            
												{string: 6, fret: 11, color: "silver"},
								                {string: 6, fret: 13, color: "red"}
									        ]
									    }
									],
										"C#Blues": [
									        {   
									            title: "1. C# Blues - Scale 1 (9th fret)",
									            notes: [
									                {string: 1, fret: 9, color: "red"},
									                {string: 1, fret: 12, color: "yellow"},

													{string: 2, fret: 9, color: "blue"},
									                {string: 2, fret: 12, color: "orange"},

													{string: 3, fret: 9, color: "yellow"},
									                {string: 3, fret: 11, color: "purple"},
													{string: 3, fret: 12, color: "darkblue"},

													{string: 4, fret: 9, color: "orange"},
									                {string: 4, fret: 11, color: "red"},

													{string: 5, fret: 9, color: "purple"},
													{string: 5, fret: 10, color: "darkblue"},
									                {string: 5, fret: 11, color: "blue"},

													{string: 6, fret: 9, color: "red"},
									                {string: 6, fret: 12, color: "yellow"}
									            ]
									        },
									        {   
									            title: "2. C# Blues  - Scale 2 (11th fret)",
									            notes: [
									                {string: 1, fret: 12, color: "yellow"},
									                {string: 1, fret: 14, color: "purple"},
													{string: 1, fret: 15, color: "darkblue"},

													{string: 2, fret: 12, color: "orange"},
									                {string: 2, fret: 14, color: "red"},

													{string: 3, fret: 11, color: "purple"},
									                {string: 3, fret: 12, color: "darkblue"},
													{string: 3, fret: 13, color: "blue"},

													{string: 4, fret: 11, color: "red"},
									                {string: 4, fret: 14, color: "yellow"},

													{string: 5, fret: 11, color: "blue"},
									                {string: 5, fret: 14, color: "orange"},

													{string: 6, fret: 12, color: "yellow"},
									                {string: 6, fret: 14, color: "purple"},
													{string: 6, fret: 15, color: "darkblue"}
									            ]
									        },
									        {
									            title: "3. C# Blues  - Scale 3 (4th fret)",
									            notes: [
									                {string: 1, fret: 2, color: "purple"},
									                {string: 1, fret: 3, color: "darkblue"},
													{string: 1, fret: 4, color: "blue"},

													{string: 2, fret: 2, color: "red"},
									                {string: 2, fret: 5, color: "yellow"},

													{string: 3, fret: 2, color: "blue"},
									                {string: 3, fret: 4, color: "orange"},

													{string: 4, fret: 2, color: "yellow"},
									                {string: 4, fret: 4, color: "purple"},
													{string: 4, fret: 5, color: "darkblue"},

													{string: 5, fret: 2, color: "orange"},
									                {string: 5, fret: 4, color: "red"},

													{string: 6, fret: 2, color: "purple"},
									                {string: 6, fret: 3, color: "darkblue"},
													{string: 6, fret: 4, color: "blue"}
									            ]
									        },
									        { 
									            title: "4. C# Blues  - Scale 4 (4th fret)",
									            notes: [
									                {string: 1, fret: 4, color: "blue"},
									                {string: 1, fret: 7, color: "orange"},

													{string: 2, fret: 5, color: "yellow"},
									                {string: 2, fret: 7, color: "purple"},
													{string: 2, fret: 8, color: "darkblue"},

													{string: 3, fret: 4, color: "orange"},
									                {string: 3, fret: 6, color: "red"},

													{string: 4, fret: 4, color: "purple"},
									                {string: 4, fret: 5, color: "darkblue"},
													{string: 4, fret: 6, color: "blue"},

													{string: 5, fret: 4, color: "red"},
									                {string: 5, fret: 7, color: "yellow"},

													{string: 6, fret: 4, color: "blue"},
									                {string: 6, fret: 7, color: "orange"}
									            ]
									        },
									        {
									            title: "5. C# Blues  - Scale 5 (9th fret)",
									            notes: [
									                {string: 1, fret: 7, color: "orange"},
									                {string: 1, fret: 9, color: "red"},

													{string: 2, fret: 7, color: "purple"},
									                {string: 2, fret: 8, color: "darkblue"},
													{string: 2, fret: 9, color: "blue"},

													{string: 3, fret: 6, color: "red"},
									                {string: 3, fret: 9, color: "yellow"},

													{string: 4, fret: 6, color: "blue"},
									                {string: 4, fret: 9, color: "orange"},

													{string: 5, fret: 7, color: "yellow"},
									                {string: 5, fret: 9, color: "purple"},
													{string: 5, fret: 10, color: "darkblue"},

													{string: 6, fret: 7, color: "silver"},
									                {string: 6, fret: 9, color: "red"}
									        ]
									    }
									],
										"G#Blues": [
									        {   
									            title: "1. G# Blues - Scale 1 (4th fret)",
									            notes: [
									                {string: 1, fret: 4, color: "red"},
									                {string: 1, fret: 7, color: "yellow"},

													{string: 2, fret: 4, color: "blue"},
									                {string: 2, fret: 7, color: "orange"},

													{string: 3, fret: 4, color: "yellow"},
									                {string: 3, fret: 6, color: "purple"},
													{string: 3, fret: 7, color: "darkblue"},

													{string: 4, fret: 4, color: "orange"},
									                {string: 4, fret: 6, color: "red"},

													{string: 5, fret: 4, color: "purple"},
													{string: 5, fret: 5, color: "darkblue"},
									                {string: 5, fret: 6, color: "blue"},

													{string: 6, fret: 4, color: "red"},
									                {string: 6, fret: 7, color: "yellow"}
									            ]
									        },
									        {   
									            title: "2. G# Blues  - Scale 2 (6th fret)",
									            notes: [
									                {string: 1, fret: 7, color: "yellow"},
									                {string: 1, fret: 9, color: "purple"},
													{string: 1, fret: 10, color: "darkblue"},

													{string: 2, fret: 7, color: "orange"},
									                {string: 2, fret: 9, color: "red"},

													{string: 3, fret: 6, color: "purple"},
									                {string: 3, fret: 7, color: "darkblue"},
													{string: 3, fret: 8, color: "blue"},

													{string: 4, fret: 6, color: "red"},
									                {string: 4, fret: 9, color: "yellow"},

													{string: 5, fret: 6, color: "blue"},
									                {string: 5, fret: 9, color: "orange"},

													{string: 6, fret: 7, color: "yellow"},
									                {string: 6, fret: 9, color: "purple"},
													{string: 6, fret: 10, color: "darkblue"}
									            ]
									        },
									        {
									            title: "3. G# Blues  - Scale 3 (11th fret)",
									            notes: [
									                {string: 1, fret: 9, color: "purple"},
									                {string: 1, fret: 10, color: "darkblue"},
													{string: 1, fret: 11, color: "blue"},

													{string: 2, fret: 9, color: "red"},
									                {string: 2, fret: 12, color: "yellow"},

													{string: 3, fret: 8, color: "blue"},
									                {string: 3, fret: 11, color: "orange"},

													{string: 4, fret: 9, color: "yellow"},
									                {string: 4, fret: 11, color: "purple"},
													{string: 4, fret: 12, color: "darkblue"},

													{string: 5, fret: 9, color: "orange"},
									                {string: 5, fret: 11, color: "red"},

													{string: 6, fret: 9, color: "purple"},
									                {string: 6, fret: 10, color: "darkblue"},
													{string: 6, fret: 11, color: "blue"}
									            ]
									        },
									        { 
									            title: "4. G# Blues  - Scale 4 (11th fret)",
									            notes: [
									                {string: 1, fret: 11, color: "blue"},
									                {string: 1, fret: 14, color: "orange"},

													{string: 2, fret: 12, color: "yellow"},
									                {string: 2, fret: 14, color: "purple"},
													{string: 2, fret: 15, color: "darkblue"},

													{string: 3, fret: 11, color: "orange"},
									                {string: 3, fret: 13, color: "red"},

													{string: 4, fret: 11, color: "purple"},
									                {string: 4, fret: 12, color: "darkblue"},
													{string: 4, fret: 13, color: "blue"},

													{string: 5, fret: 11, color: "red"},
									                {string: 5, fret: 14, color: "yellow"},

													{string: 6, fret: 11, color: "blue"},
									                {string: 6, fret: 14, color: "orange"}
									            ]
									        },
									        {
									            title: "5. G# Blues  - Scale 5 (4th fret)",
									            notes: [
									                {string: 1, fret: 2, color: "orange"},
									                {string: 1, fret: 4, color: "red"},

													{string: 2, fret: 2, color: "purple"},
									                {string: 2, fret: 3, color: "darkblue"},
													{string: 2, fret: 4, color: "blue"},

													{string: 3, fret: 1, color: "red"},
									                {string: 3, fret: 4, color: "yellow"},

													{string: 4, fret: 1, color: "blue"},
									                {string: 4, fret: 4, color: "orange"},

													{string: 5, fret: 2, color: "yellow"},
									                {string: 5, fret: 4, color: "purple"},
													{string: 5, fret: 5, color: "darkblue"},

													{string: 6, fret: 2, color: "silver"},
									                {string: 6, fret: 4, color: "red"}
									        ]
									    }
									],
										"D#Blues": [
									        {   
									            title: "1. D# Blues - Scale 1 (11th fret)",
									            notes: [
									                {string: 1, fret: 11, color: "red"},
									                {string: 1, fret: 14, color: "yellow"},

													{string: 2, fret: 11, color: "blue"},
									                {string: 2, fret: 14, color: "orange"},

													{string: 3, fret: 11, color: "yellow"},
									                {string: 3, fret: 13, color: "purple"},
													{string: 3, fret: 14, color: "darkblue"},

													{string: 4, fret: 11, color: "orange"},
									                {string: 4, fret: 13, color: "red"},

													{string: 5, fret: 11, color: "purple"},
													{string: 5, fret: 12, color: "darkblue"},
									                {string: 5, fret: 13, color: "blue"},

													{string: 6, fret: 11, color: "red"},
									                {string: 6, fret: 14, color: "yellow"}
									            ]
									        },
									        {   
									            title: "2. D# Blues  - Scale 2 (1st fret)",
									            notes: [
									                {string: 1, fret: 1, color: "yellow"},
									                {string: 1, fret: 4, color: "purple"},
													{string: 1, fret: 5, color: "darkblue"},

													{string: 2, fret: 2, color: "orange"},
									                {string: 2, fret: 4, color: "red"},

													{string: 3, fret: 1, color: "purple"},
									                {string: 3, fret: 2, color: "darkblue"},
													{string: 3, fret: 3, color: "blue"},

													{string: 4, fret: 1, color: "red"},
									                {string: 4, fret: 4, color: "yellow"},

													{string: 5, fret: 1, color: "blue"},
									                {string: 5, fret: 4, color: "orange"},

													{string: 6, fret: 1, color: "yellow"},
									                {string: 6, fret: 4, color: "purple"},
													{string: 6, fret: 5, color: "darkblue"}
									            ]
									        },
									        {
									            title: "3. D# Blues  - Scale 3 (3rd fret)",
									            notes: [
									                {string: 1, fret: 4, color: "purple"},
									                {string: 1, fret: 5, color: "darkblue"},
													{string: 1, fret: 6, color: "blue"},

													{string: 2, fret: 4, color: "red"},
									                {string: 2, fret: 7, color: "yellow"},

													{string: 3, fret: 3, color: "blue"},
									                {string: 3, fret: 6, color: "orange"},

													{string: 4, fret: 4, color: "yellow"},
									                {string: 4, fret: 6, color: "purple"},
													{string: 4, fret: 7, color: "darkblue"},

													{string: 5, fret: 4, color: "orange"},
									                {string: 5, fret: 6, color: "red"},

													{string: 6, fret: 4, color: "purple"},
									                {string: 6, fret: 5, color: "darkblue"},
													{string: 6, fret: 6, color: "blue"}
									            ]
									        },
									        { 
									            title: "4. D# Blues  - Scale 4 (6th fret)",
									            notes: [
									                {string: 1, fret: 6, color: "blue"},
									                {string: 1, fret: 9, color: "orange"},

													{string: 2, fret: 7, color: "yellow"},
									                {string: 2, fret: 9, color: "purple"},
													{string: 2, fret: 10, color: "darkblue"},

													{string: 3, fret: 6, color: "orange"},
									                {string: 3, fret: 8, color: "red"},

													{string: 4, fret: 6, color: "purple"},
									                {string: 4, fret: 7, color: "darkblue"},
													{string: 4, fret: 8, color: "blue"},

													{string: 5, fret: 6, color: "red"},
									                {string: 5, fret: 9, color: "yellow"},

													{string: 6, fret: 6, color: "blue"},
									                {string: 6, fret: 9, color: "orange"}
									            ]
									        },
									        {
									            title: "5. D# Blues  - Scale 5 (11th fret)",
									            notes: [
									                {string: 1, fret: 8, color: "orange"},
									                {string: 1, fret: 11, color: "red"},

													{string: 2, fret: 9, color: "purple"},
									                {string: 2, fret: 10, color: "darkblue"},
													{string: 2, fret: 11, color: "blue"},

													{string: 3, fret: 8, color: "red"},
									                {string: 3, fret: 11, color: "yellow"},

													{string: 4, fret: 8, color: "blue"},
									                {string: 4, fret: 11, color: "orange"},

													{string: 5, fret: 9, color: "yellow"},
									                {string: 5, fret: 11, color: "purple"},
													{string: 5, fret: 12, color: "darkblue"},

													{string: 6, fret: 9, color: "silver"},
									                {string: 6, fret: 11, color: "red"}
									        ]
									    }
									],
										"A#Blues": [
									        {   
									            title: "1. A# Blues - Scale 1 (6th fret)",
									            notes: [
									                {string: 1, fret: 6, color: "red"},
									                {string: 1, fret: 9, color: "yellow"},

													{string: 2, fret: 6, color: "blue"},
									                {string: 2, fret: 9, color: "orange"},

													{string: 3, fret: 6, color: "yellow"},
									                {string: 3, fret: 8, color: "purple"},
													{string: 3, fret: 9, color: "darkblue"},

													{string: 4, fret: 6, color: "orange"},
									                {string: 4, fret: 8, color: "red"},

													{string: 5, fret: 6, color: "purple"},
													{string: 5, fret: 7, color: "darkblue"},
									                {string: 5, fret: 8, color: "blue"},

													{string: 6, fret: 6, color: "red"},
									                {string: 6, fret: 9, color: "yellow"}
									            ]
									        },
									        {   
									            title: "2. A# Blues  - Scale 2 (8th fret)",
									            notes: [
									                {string: 1, fret: 9, color: "yellow"},
									                {string: 1, fret: 11, color: "purple"},
													{string: 1, fret: 12, color: "darkblue"},

													{string: 2, fret: 9, color: "orange"},
									                {string: 2, fret: 11, color: "red"},

													{string: 3, fret: 8, color: "purple"},
									                {string: 3, fret: 9, color: "darkblue"},
													{string: 3, fret: 10, color: "blue"},

													{string: 4, fret: 8, color: "red"},
									                {string: 4, fret: 11, color: "yellow"},

													{string: 5, fret: 8, color: "blue"},
									                {string: 5, fret: 11, color: "orange"},

													{string: 6, fret: 9, color: "yellow"},
									                {string: 6, fret: 11, color: "purple"},
													{string: 6, fret: 12, color: "darkblue"}
									            ]
									        },
									        {
									            title: "3. A# Blues  - Scale 3 (13th fret)",
									            notes: [
									                {string: 1, fret: 11, color: "purple"},
									                {string: 1, fret: 12, color: "darkblue"},
													{string: 1, fret: 13, color: "blue"},

													{string: 2, fret: 11, color: "red"},
									                {string: 2, fret: 14, color: "yellow"},

													{string: 3, fret: 10, color: "blue"},
									                {string: 3, fret: 13, color: "orange"},

													{string: 4, fret: 11, color: "yellow"},
									                {string: 4, fret: 13, color: "purple"},
													{string: 4, fret: 14, color: "darkblue"},

													{string: 5, fret: 11, color: "orange"},
									                {string: 5, fret: 13, color: "red"},

													{string: 6, fret: 11, color: "purple"},
									                {string: 6, fret: 12, color: "darkblue"},
													{string: 6, fret: 13, color: "blue"}
									            ]
									        },
									        { 
									            title: "4. A# Blues  - Scale 4 (1st fret)",
									            notes: [
									                {string: 1, fret: 1, color: "blue"},
									                {string: 1, fret: 4, color: "orange"},

													{string: 2, fret: 2, color: "yellow"},
									                {string: 2, fret: 4, color: "purple"},
													{string: 2, fret: 5, color: "darkblue"},

													{string: 3, fret: 1, color: "orange"},
									                {string: 3, fret: 3, color: "red"},

													{string: 4, fret: 1, color: "purple"},
									                {string: 4, fret: 2, color: "darkblue"},
													{string: 4, fret: 3, color: "blue"},

													{string: 5, fret: 1, color: "red"},
									                {string: 5, fret: 4, color: "yellow"},

													{string: 6, fret: 1, color: "blue"},
									                {string: 6, fret: 4, color: "orange"}
									            ]
									        },
									        {
									            title: "5. A# Blues  - Scale 5 (6th fret)",
									            notes: [
									                {string: 1, fret: 4, color: "orange"},
									                {string: 1, fret: 6, color: "red"},

													{string: 2, fret: 4, color: "purple"},
									                {string: 2, fret: 5, color: "darkblue"},
													{string: 2, fret: 6, color: "blue"},

													{string: 3, fret: 3, color: "red"},
									                {string: 3, fret: 6, color: "yellow"},

													{string: 4, fret: 3, color: "blue"},
									                {string: 4, fret: 6, color: "orange"},

													{string: 5, fret: 4, color: "yellow"},
									                {string: 5, fret: 6, color: "purple"},
													{string: 5, fret: 7, color: "darkblue"},

													{string: 6, fret: 4, color: "silver"},
									                {string: 6, fret: 6, color: "red"}
									        ]
									    }
									],
										"FBlues": [
									        {   
									            title: "1. F Blues - Scale 1 (1st fret)",
									            notes: [
									                {string: 1, fret: 1, color: "red"},
									                {string: 1, fret: 4, color: "yellow"},

													{string: 2, fret: 1, color: "blue"},
									                {string: 2, fret: 4, color: "orange"},

													{string: 3, fret: 1, color: "yellow"},
									                {string: 3, fret: 3, color: "purple"},
													{string: 3, fret: 4, color: "darkblue"},

													{string: 4, fret: 1, color: "orange"},
									                {string: 4, fret: 3, color: "red"},

													{string: 5, fret: 1, color: "purple"},
													{string: 5, fret: 2, color: "darkblue"},
									                {string: 5, fret: 3, color: "blue"},

													{string: 6, fret: 1, color: "red"},
									                {string: 6, fret: 4, color: "yellow"}
									            ]
									        },
									        {   
									            title: "2. F Blues  - Scale 2 (3rd fret)",
									            notes: [
									                {string: 1, fret: 4, color: "yellow"},
									                {string: 1, fret: 6, color: "purple"},
													{string: 1, fret: 7, color: "darkblue"},

													{string: 2, fret: 4, color: "orange"},
									                {string: 2, fret: 6, color: "red"},

													{string: 3, fret: 3, color: "purple"},
									                {string: 3, fret: 4, color: "darkblue"},
													{string: 3, fret: 5, color: "blue"},

													{string: 4, fret: 3, color: "red"},
									                {string: 4, fret: 6, color: "yellow"},

													{string: 5, fret: 3, color: "blue"},
									                {string: 5, fret: 6, color: "orange"},

													{string: 6, fret: 4, color: "yellow"},
									                {string: 6, fret: 6, color: "purple"},
													{string: 6, fret: 7, color: "darkblue"}
									            ]
									        },
									        {
									            title: "3. F Blues  - Scale 3 (8th fret)",
									            notes: [
									                {string: 1, fret: 6, color: "purple"},
									                {string: 1, fret: 7, color: "darkblue"},
													{string: 1, fret: 8, color: "blue"},

													{string: 2, fret: 6, color: "red"},
									                {string: 2, fret: 9, color: "yellow"},

													{string: 3, fret: 5, color: "blue"},
									                {string: 3, fret: 8, color: "orange"},

													{string: 4, fret: 6, color: "yellow"},
									                {string: 4, fret: 8, color: "purple"},
													{string: 4, fret: 9, color: "darkblue"},

													{string: 5, fret: 6, color: "orange"},
									                {string: 5, fret: 8, color: "red"},

													{string: 6, fret: 6, color: "purple"},
									                {string: 6, fret: 7, color: "darkblue"},
													{string: 6, fret: 8, color: "blue"}
									            ]
									        },
									        { 
									            title: "4. F Blues  - Scale 4 (8th fret)",
									            notes: [
									                {string: 1, fret: 8, color: "blue"},
									                {string: 1, fret: 11, color: "orange"},

													{string: 2, fret: 9, color: "yellow"},
									                {string: 2, fret: 11, color: "purple"},
													{string: 2, fret: 12, color: "darkblue"},

													{string: 3, fret: 8, color: "orange"},
									                {string: 3, fret: 10, color: "red"},

													{string: 4, fret: 8, color: "purple"},
									                {string: 4, fret: 9, color: "darkblue"},
													{string: 4, fret: 10, color: "blue"},

													{string: 5, fret: 8, color: "red"},
									                {string: 5, fret: 11, color: "yellow"},

													{string: 6, fret: 8, color: "blue"},
									                {string: 6, fret: 11, color: "orange"}
									            ]
									        },
									        {
									            title: "5. F Blues  - Scale 5 (13th fret)",
									            notes: [
									                {string: 1, fret: 11, color: "orange"},
									                {string: 1, fret: 13, color: "red"},

													{string: 2, fret: 11, color: "purple"},
									                {string: 2, fret: 12, color: "darkblue"},
													{string: 2, fret: 13, color: "blue"},

													{string: 3, fret: 10, color: "red"},
									                {string: 3, fret: 13, color: "yellow"},

													{string: 4, fret: 10, color: "blue"},
									                {string: 4, fret: 13, color: "orange"},

													{string: 5, fret: 11, color: "yellow"},
									                {string: 5, fret: 13, color: "purple"},
													{string: 5, fret: 14, color: "darkblue"},

													{string: 6, fret: 11, color: "silver"},
									                {string: 6, fret: 13, color: "red"}
									        ]
									    }
									],
										"CBlues": [
									        {   
									            title: "1. C Blues - Scale 1 (8th fret)",
									            notes: [
									                {string: 1, fret: 8, color: "red"},
									                {string: 1, fret: 11, color: "yellow"},

													{string: 2, fret: 8, color: "blue"},
									                {string: 2, fret: 11, color: "orange"},

													{string: 3, fret: 8, color: "yellow"},
									                {string: 3, fret: 10, color: "purple"},
													{string: 3, fret: 11, color: "darkblue"},

													{string: 4, fret: 8, color: "orange"},
									                {string: 4, fret: 10, color: "red"},

													{string: 5, fret: 8, color: "purple"},
													{string: 5, fret: 9, color: "darkblue"},
									                {string: 5, fret: 10, color: "blue"},

													{string: 6, fret: 8, color: "red"},
									                {string: 6, fret: 11, color: "yellow"}
									            ]
									        },
									        {   
									            title: "2. C Blues  - Scale 2 (10th fret)",
									            notes: [
									                {string: 1, fret: 11, color: "yellow"},
									                {string: 1, fret: 13, color: "purple"},
													{string: 1, fret: 14, color: "darkblue"},

													{string: 2, fret: 11, color: "orange"},
									                {string: 2, fret: 13, color: "red"},

													{string: 3, fret: 10, color: "purple"},
									                {string: 3, fret: 11, color: "darkblue"},
													{string: 3, fret: 12, color: "blue"},

													{string: 4, fret: 10, color: "red"},
									                {string: 4, fret: 13, color: "yellow"},

													{string: 5, fret: 10, color: "blue"},
									                {string: 5, fret: 13, color: "orange"},

													{string: 6, fret: 11, color: "yellow"},
									                {string: 6, fret: 13, color: "purple"},
													{string: 6, fret: 14, color: "darkblue"}
									            ]
									        },
									        {
									            title: "3. C Blues  - Scale 3 (15th fret)",
									            notes: [
									                {string: 1, fret: 13, color: "purple"},
									                {string: 1, fret: 14, color: "darkblue"},
													{string: 1, fret: 15, color: "blue"},

													{string: 2, fret: 13, color: "red"},
									                {string: 2, fret: 16, color: "yellow"},

													{string: 3, fret: 12, color: "blue"},
									                {string: 3, fret: 15, color: "orange"},

													{string: 4, fret: 13, color: "yellow"},
									                {string: 4, fret: 15, color: "purple"},
													{string: 4, fret: 16, color: "darkblue"},

													{string: 5, fret: 13, color: "orange"},
									                {string: 5, fret: 15, color: "red"},

													{string: 6, fret: 13, color: "purple"},
									                {string: 6, fret: 14, color: "darkblue"},
													{string: 6, fret: 15, color: "blue"}
									            ]
									        },
									        { 
									            title: "4. C Blues  - Scale 4 (3rd fret)",
									            notes: [
									                {string: 1, fret: 3, color: "blue"},
									                {string: 1, fret: 6, color: "orange"},

													{string: 2, fret: 4, color: "yellow"},
									                {string: 2, fret: 6, color: "purple"},
													{string: 2, fret: 7, color: "darkblue"},

													{string: 3, fret: 3, color: "orange"},
									                {string: 3, fret: 5, color: "red"},

													{string: 4, fret: 3, color: "purple"},
									                {string: 4, fret: 4, color: "darkblue"},
													{string: 4, fret: 5, color: "blue"},

													{string: 5, fret: 3, color: "red"},
									                {string: 5, fret: 6, color: "yellow"},

													{string: 6, fret: 3, color: "blue"},
									                {string: 6, fret: 6, color: "orange"}
									            ]
									        },
									        {
									            title: "5. C Blues  - Scale 5 (8th fret)",
									            notes: [
									                {string: 1, fret: 6, color: "orange"},
									                {string: 1, fret: 8, color: "red"},

													{string: 2, fret: 6, color: "purple"},
									                {string: 2, fret: 7, color: "darkblue"},
													{string: 2, fret: 8, color: "blue"},

													{string: 3, fret: 5, color: "red"},
									                {string: 3, fret: 8, color: "yellow"},

													{string: 4, fret: 5, color: "blue"},
									                {string: 4, fret: 8, color: "orange"},

													{string: 5, fret: 6, color: "yellow"},
									                {string: 5, fret: 8, color: "purple"},
													{string: 5, fret: 9, color: "darkblue"},

													{string: 6, fret: 6, color: "silver"},
									                {string: 6, fret: 8, color: "red"}
									        ]
									    }
									],
										"GBlues": [
									        {   
									            title: "1. G Blues - Scale 1 (3rd fret)",
									            notes: [
									                {string: 1, fret: 3, color: "red"},
									                {string: 1, fret: 6, color: "yellow"},

													{string: 2, fret: 3, color: "blue"},
									                {string: 2, fret: 6, color: "orange"},

													{string: 3, fret: 3, color: "yellow"},
									                {string: 3, fret: 5, color: "purple"},
													{string: 3, fret: 6, color: "darkblue"},

													{string: 4, fret: 3, color: "orange"},
									                {string: 4, fret: 5, color: "red"},

													{string: 5, fret: 3, color: "purple"},
													{string: 5, fret: 4, color: "darkblue"},
									                {string: 5, fret: 5, color: "blue"},

													{string: 6, fret: 3, color: "red"},
									                {string: 6, fret: 6, color: "yellow"}
									            ]
									        },
									        {   
									            title: "2. G Blues  - Scale 2 (5th fret)",
									            notes: [
									                {string: 1, fret: 6, color: "yellow"},
									                {string: 1, fret: 8, color: "purple"},
													{string: 1, fret: 9, color: "darkblue"},

													{string: 2, fret: 6, color: "orange"},
									                {string: 2, fret: 8, color: "red"},

													{string: 3, fret: 5, color: "purple"},
									                {string: 3, fret: 6, color: "darkblue"},
													{string: 3, fret: 7, color: "blue"},

													{string: 4, fret: 5, color: "red"},
									                {string: 4, fret: 8, color: "yellow"},

													{string: 5, fret: 5, color: "blue"},
									                {string: 5, fret: 8, color: "orange"},

													{string: 6, fret: 6, color: "yellow"},
									                {string: 6, fret: 8, color: "purple"},
													{string: 6, fret: 9, color: "darkblue"}
									            ]
									        },
									        {
									            title: "3. G Blues  - Scale 3 (10th fret)",
									            notes: [
									                {string: 1, fret: 8, color: "purple"},
									                {string: 1, fret: 9, color: "darkblue"},
													{string: 1, fret: 10, color: "blue"},

													{string: 2, fret: 8, color: "red"},
									                {string: 2, fret: 11, color: "yellow"},

													{string: 3, fret: 7, color: "blue"},
									                {string: 3, fret: 10, color: "orange"},

													{string: 4, fret: 8, color: "yellow"},
									                {string: 4, fret: 10, color: "purple"},
													{string: 4, fret: 11, color: "darkblue"},

													{string: 5, fret: 8, color: "orange"},
									                {string: 5, fret: 10, color: "red"},

													{string: 6, fret: 8, color: "purple"},
									                {string: 6, fret: 9, color: "darkblue"},
													{string: 6, fret: 10, color: "blue"}
									            ]
									        },
									        { 
									            title: "4. G Blues  - Scale 4 (10th fret)",
									            notes: [
									                {string: 1, fret: 10, color: "blue"},
									                {string: 1, fret: 13, color: "orange"},

													{string: 2, fret: 11, color: "yellow"},
									                {string: 2, fret: 13, color: "purple"},
													{string: 2, fret: 14, color: "darkblue"},

													{string: 3, fret: 10, color: "orange"},
									                {string: 3, fret: 12, color: "red"},

													{string: 4, fret: 10, color: "purple"},
									                {string: 4, fret: 11, color: "darkblue"},
													{string: 4, fret: 12, color: "blue"},

													{string: 5, fret: 10, color: "red"},
									                {string: 5, fret: 13, color: "yellow"},

													{string: 6, fret: 10, color: "blue"},
									                {string: 6, fret: 13, color: "orange"}
									            ]
									        },
									        {
									            title: "5. G Blues  - Scale 5 (15th fret)",
									            notes: [
									                {string: 1, fret: 13, color: "orange"},
									                {string: 1, fret: 15, color: "red"},

													{string: 2, fret: 13, color: "purple"},
									                {string: 2, fret: 14, color: "darkblue"},
													{string: 2, fret: 15, color: "blue"},

													{string: 3, fret: 12, color: "red"},
									                {string: 3, fret: 15, color: "yellow"},

													{string: 4, fret: 12, color: "blue"},
									                {string: 4, fret: 15, color: "orange"},

													{string: 5, fret: 13, color: "yellow"},
									                {string: 5, fret: 15, color: "purple"},
													{string: 5, fret: 16, color: "darkblue"},

													{string: 6, fret: 13, color: "silver"},
									                {string: 6, fret: 15, color: "red"}
									        ]
									    }
									],
										"DBlues": [
									        {   
									            title: "1. D Blues - Scale 1 (10 fret)",
									            notes: [
									                {string: 1, fret: 10, color: "red"},
									                {string: 1, fret: 13, color: "yellow"},

													{string: 2, fret: 10, color: "blue"},
									                {string: 2, fret: 13, color: "orange"},

													{string: 3, fret: 10, color: "yellow"},
									                {string: 3, fret: 12, color: "purple"},
													{string: 3, fret: 13, color: "darkblue"},

													{string: 4, fret: 10, color: "orange"},
									                {string: 4, fret: 12, color: "red"},

													{string: 5, fret: 10, color: "purple"},
													{string: 5, fret: 11, color: "darkblue"},
									                {string: 5, fret: 12, color: "blue"},

													{string: 6, fret: 10, color: "red"},
									                {string: 6, fret: 13, color: "yellow"}
									            ]
									        },
									        {   
									            title: "2. D Blues  - Scale 2 (12th fret)",
									            notes: [
									                {string: 1, fret: 13, color: "yellow"},
									                {string: 1, fret: 15, color: "purple"},
													{string: 1, fret: 16, color: "darkblue"},

													{string: 2, fret: 13, color: "orange"},
									                {string: 2, fret: 15, color: "red"},

													{string: 3, fret: 12, color: "purple"},
									                {string: 3, fret: 13, color: "darkblue"},
													{string: 3, fret: 14, color: "blue"},

													{string: 4, fret: 12, color: "red"},
									                {string: 4, fret: 15, color: "yellow"},

													{string: 5, fret: 12, color: "blue"},
									                {string: 5, fret: 15, color: "orange"},

													{string: 6, fret: 13, color: "yellow"},
									                {string: 6, fret: 15, color: "purple"},
													{string: 6, fret: 16, color: "darkblue"}
									            ]
									        },
									        {
									            title: "3. D Blues  - Scale 3 (5th fret)",
									            notes: [
									                {string: 1, fret: 3, color: "purple"},
									                {string: 1, fret: 4, color: "darkblue"},
													{string: 1, fret: 5, color: "blue"},

													{string: 2, fret: 3, color: "red"},
									                {string: 2, fret: 6, color: "yellow"},

													{string: 3, fret: 2, color: "blue"},
									                {string: 3, fret: 5, color: "orange"},

													{string: 4, fret: 3, color: "yellow"},
									                {string: 4, fret: 5, color: "purple"},
													{string: 4, fret: 6, color: "darkblue"},

													{string: 5, fret: 3, color: "orange"},
									                {string: 5, fret: 5, color: "red"},

													{string: 6, fret: 3, color: "purple"},
									                {string: 6, fret: 4, color: "darkblue"},
													{string: 6, fret: 5, color: "blue"}
									            ]
									        },
									        { 
									            title: "4. D Blues  - Scale 4 (5th fret)",
									            notes: [
									                {string: 1, fret: 5, color: "blue"},
									                {string: 1, fret: 8, color: "orange"},

													{string: 2, fret: 6, color: "yellow"},
									                {string: 2, fret: 8, color: "purple"},
													{string: 2, fret: 9, color: "darkblue"},

													{string: 3, fret: 5, color: "orange"},
									                {string: 3, fret: 7, color: "red"},

													{string: 4, fret: 5, color: "purple"},
									                {string: 4, fret: 6, color: "darkblue"},
													{string: 4, fret: 7, color: "blue"},

													{string: 5, fret: 5, color: "red"},
									                {string: 5, fret: 8, color: "yellow"},

													{string: 6, fret: 5, color: "blue"},
									                {string: 6, fret: 8, color: "orange"}
									            ]
									        },
									        {
									            title: "5. D Blues  - Scale 5 (10th fret)",
									            notes: [
									                {string: 1, fret: 8, color: "orange"},
									                {string: 1, fret: 10, color: "red"},

													{string: 2, fret: 8, color: "purple"},
									                {string: 2, fret: 9, color: "darkblue"},
													{string: 2, fret: 10, color: "blue"},

													{string: 3, fret: 7, color: "red"},
									                {string: 3, fret: 10, color: "yellow"},

													{string: 4, fret: 7, color: "blue"},
									                {string: 4, fret: 10, color: "orange"},

													{string: 5, fret: 8, color: "yellow"},
									                {string: 5, fret: 10, color: "purple"},
													{string: 5, fret: 11, color: "darkblue"},

													{string: 6, fret: 8, color: "silver"},
									                {string: 6, fret: 10, color: "red"}
						]
	                }
	            ]
	        };

			const CONFIG = {
			    MAJOR_SCALES: ["C", "G", "D", "A", "E", "B", "F#/Gb", "C#/Db", "G#/Ab", "D#/Eb", "A#/Bb", "F"],
			    MINOR_SCALES: ["Am", "Em", "Bm", "F#m/Gbm", "C#m/Dbm", "G#m/Abm", "D#m/Ebm", "A#m/Bbm", "Fm", "Cm", "Gm", "Dm"],
			    EXTENSIONS: ["M", "m", "Pent", "mPent", "Blues", "MLmn", "HMmn"],
			    EXTENSION_MAP: { 
			        "M": "M", 
			        "m": "m", 
			        "Pent": "Pent", 
			        "mPent": "mPent", 
			        "Blues": "Blues", 
			        "MLmn": "MLmn",
			        "Harm": "HMmn" 
			    },
			    FRET: { X: 50, Y: 100, WIDTH: 1100, HEIGHT: 100 },
			    NUM_FRETS: 24,
			    NUM_STRINGS: 6,
			    CENTER: { X: 350, Y: 360 },
			    RADIUS: { MAJOR: 200, MINOR: 150 },
			    FRET_DOTS: {3: true, 5: true, 7: true, 9: true, 12: true, 15: true, 17: true, 19: true, 21: true, 24: true},
			    STRING_LABELS: ["E", "A", "D", "G", "B", "E"],
				COLORS: {
				    red: 'red', green: 'green', yellow: 'yellow', purple: 'purple',
				    blue: '#69c1ff', darkblue: '#3478a8', silver: 'silver', orange: 'orange', brown: '#8B4513', 
				    pink: '#FF69B4', gold: '#FFD700'
				}
			};

	// Enhanced Audio system setup with EQ and Sustain controls
	        let audioContext;
	        let isAudioInitialized = false;
	        let currentSequence = null;
	        let isPlaying = false;
	        let metronomeSeq = null;
	        let tempo = 120;
	        let volume = 0.7;

			let guitarVolume = 0.7;
	        let currentSound = "cleanGuitar";
	        let currentlyHighlighted = null;

	        // New audio parameters
	        let trebleLevel = 0;  // -12 to +12 dB
	        let bassLevel = 0;    // -12 to +12 dB
	        let sustainLevel = 0.4; // 0 to 1

	        // Audio effects nodes
	        let eqHigh;  // Treble control
	        let eqLow;   // Bass control

	        // Sound presets
	        const SOUND_PRESETS = {
	            cleanGuitar: {
	                name: "Clean Guitar",
	                oscillator: { type: "sawtooth" },
	                envelope: { attack: 0.005, decay: 0.3, sustain: 0.4, release: 10.0 }
	            },
	            electricGuitar: {
	                name: "Electric Guitar", 
	                oscillator: { type: "sawtooth" },
	                envelope: { attack: 0.005, decay: 0.3, sustain: 0.4, release: 10.0 }
	            }
	        };

	        // Initialize audio context and synthesizer with EQ
	        async function initAudio() {
	            if (isAudioInitialized) return;
     
	            try {
	                await Tone.start();
         
	                // Create EQ filters
	                eqHigh = new Tone.EQ3({
	                    high: trebleLevel,    // Treble: affects frequencies above 2500Hz
	                    mid: 0,               // Mid: around 1000Hz (neutral)
	                    low: bassLevel,       // Bass: affects frequencies below 320Hz
	                    highFrequency: 2500,  // Treble frequency cutoff
	                    lowFrequency: 320     // Bass frequency cutoff
	                });
         
	                // Create master volume
	                window.masterVolume = new Tone.Volume(-5);
         
	                // Signal chain: Synth -> EQ -> Volume -> Destination
	                eqHigh.connect(window.masterVolume);
	                window.masterVolume.toDestination();
         
	                createSynth();

	                // Metronome synth (bypasses EQ for consistency)
					window.metronomesynth = new Tone.Synth({
					    oscillator: { type: "sine" },
					    envelope: { attack: 0.001, decay: 0.1, sustain: 0, release: 0.1 }
					}).connect(window.masterVolume);

					// Prime the metronome silently
					window.metronomesynth.volume.value = -60;
					window.metronomesynth.triggerAttackRelease("C6", "32n");
					window.metronomesynth.volume.value = 0;;

	                updateVolume();
	                updateEQ();
	                document.getElementById('soundSelect').value = currentSound;

	                isAudioInitialized = true;
	                console.log("Audio system initialized with EQ");
	            } catch (error) {
	                console.error("Audio initialization failed:", error);
	            }
	        }

	        // Create synth with current sound preset and sustain level
	        function createSynth() {
	            if (window.synth) {
	                window.synth.dispose();
	            }

	            const preset = SOUND_PRESETS[currentSound];
     
	            // Apply sustain level to the preset
	            const modifiedEnvelope = {
	                ...preset.envelope,
	                sustain: sustainLevel  // Override sustain with our control value
	            };
     
	            window.synth = new Tone.PolySynth(Tone.Synth, {
	                oscillator: preset.oscillator,
	                envelope: modifiedEnvelope
	            });
     
	            // Connect to EQ instead of directly to master volume
	            if (eqHigh) {
	                window.synth.connect(eqHigh);
	            } else if (window.masterVolume) {
	                window.synth.connect(window.masterVolume);
	            } else {
	                window.synth.toDestination();
	            }
	        }

	        // Update EQ settings
	        function updateEQ() {
	            if (eqHigh) {
	                eqHigh.high.value = trebleLevel;
	                eqHigh.low.value = bassLevel;
	            }
	        }

	        // Update treble control
	        function updateTreble() {
	            trebleLevel = parseFloat(document.getElementById('trebleSlider').value);
	            document.getElementById('trebleDisplay').textContent = 
	                trebleLevel > 0 ? `+${trebleLevel}` : trebleLevel;
	            updateEQ();
	        }

	        // Update bass control
	        function updateBass() {
	            bassLevel = parseFloat(document.getElementById('bassSlider').value);
	            document.getElementById('bassDisplay').textContent = 
	                bassLevel > 0 ? `+${bassLevel}` : bassLevel;
	            updateEQ();
	        }

	        // Update sustain control
	        function updateSustain() {
	            sustainLevel = parseFloat(document.getElementById('sustainSlider').value);
	            document.getElementById('sustainDisplay').textContent = 
	                Math.round(sustainLevel * 100) + '%';
     
	            // Recreate synth with new sustain value
	            if (isAudioInitialized) {
	                createSynth();
	            }
	        }

	        // Change sound preset
	        function changeSound() {
	            currentSound = document.getElementById('soundSelect').value;
	            if (isAudioInitialized) {
	                createSynth();
	            }
	        }

	        // Reset all audio controls to default
			function resetAudioControls() {
			    document.getElementById('trebleSlider').value = 0;
			    document.getElementById('bassSlider').value = 0;
			    document.getElementById('sustainSlider').value = 0.4;
			    document.getElementById('guitarVolumeSlider').value = 0.7;
			    document.getElementById('metronomeVolumeSlider').value = 0.5;
    
			    trebleLevel = 0;
			    bassLevel = 0;
			    sustainLevel = 0.4;
			    guitarVolume = 0.7;
			    metronomeVolume = 0.5;
    
			    updateTreble();
			    updateBass();
			    updateSustain();
			    updateGuitarVolume();
			    updateMetronomeVolume();
    
			    console.log("Audio controls reset to defaults");
			}

	        // Guitar tuning frequencies
	        const OPEN_STRING_FREQUENCIES = {
	            1: 329.63, 2: 246.94, 3: 196.00, 
	            4: 146.83, 5: 110.00, 6: 82.41
	        };

	        // Convert fret position to frequency
	        function fretToFrequency(string, fret) {
	            const openFreq = OPEN_STRING_FREQUENCIES[string];
	            return openFreq * Math.pow(2, fret / 12);
	        }

	        // Convert frequency to note name
	        function frequencyToNote(frequency) {
	            const A4 = 440;
	            const C0 = A4 * Math.pow(2, -4.75);
	            const h = Math.round(12 * Math.log2(frequency / C0));
	            const octave = Math.floor(h / 12);
	            const n = h % 12;
	            const notes = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
	            return notes[n] + octave;
	        }

	        // Get all notes in current scale sorted by frequency
	        function getScaleNotesWithFrequencies() {
	            if (APP_STATE.selectedScale === "" || APP_STATE.selectedExtension === "") return [];

	            const scaleKey = getScaleKey();
	            const scaleData = SCALE_DATA[scaleKey];
	            if (!scaleData) return [];

	            const position = APP_STATE.scalePositions[scaleKey] || 1;
	            const currentScale = scaleData[position - 1];
	            if (!currentScale) return [];

	            const notesWithFreq = currentScale.notes.map(note => {
	                const freq = fretToFrequency(note.string, note.fret);
	                return {
	                    ...note,
	                    frequency: freq,
	                    noteName: frequencyToNote(freq)
	                };
	            });

	            return notesWithFreq.sort((a, b) => a.frequency - b.frequency);
	        }

	        // Get scale sequence starting from root note
	        function getScaleSequence() {
	            const allNotes = getScaleNotesWithFrequencies();
	            if (allNotes.length === 0) return [];

	            // Remove duplicates by frequency
	            const uniqueNotes = [];
	            const seenFreqs = new Set();
     
	            for (const note of allNotes) {
	                const roundedFreq = Math.round(note.frequency * 10) / 10;
	                if (!seenFreqs.has(roundedFreq)) {
	                    seenFreqs.add(roundedFreq);
	                    uniqueNotes.push(note);
	                }
	            }

	            // Find root note (red color)
	            const rootNote = uniqueNotes.find(note => note.color === 'red');
	            if (!rootNote) return uniqueNotes;

	            // Sort all notes by frequency
	            const sortedNotes = [...uniqueNotes].sort((a, b) => a.frequency - b.frequency);
	            const rootIndex = sortedNotes.findIndex(note => note.color === 'red');

	            // Create sequence: Root Ã¢â€ â€™ Up Ã¢â€ â€™ Down Ã¢â€ â€™ Back to Root
	            const sequence = [];
     
	            // Start at root
	            sequence.push(rootNote);
     
	            // Go up from root to highest
	            for (let i = rootIndex + 1; i < sortedNotes.length; i++) {
	                sequence.push(sortedNotes[i]);
	            }
     
	            // Go down from highest to lowest (skip highest since just played)
	            for (let i = sortedNotes.length - 2; i >= 0; i--) {
	                sequence.push(sortedNotes[i]);
	            }
     
	            // Go back up from lowest to root (skip lowest since just played)
	            for (let i = 1; i <= rootIndex; i++) {
	                sequence.push(sortedNotes[i]);
	            }

	            return sequence;
	        }

			// global once (safe to run multiple times)
			try {
			    Tone.getContext().lookAhead = 0.2;      // schedule a bit early to avoid jank
			    Tone.getContext().updateInterval = 0.03;
			} catch (_) {}

			async function playScale() {
			    if (!isAudioInitialized) await initAudio();
			    await Tone.start();

			    if (isPlaying) { stopAudio(); return; }

			    const scaleSequence = getScaleSequence();
			    if (!scaleSequence || scaleSequence.length === 0) {
			        alert("Please select a scale first!");
			        return;
			    }

			    isPlaying = true;
			    const btn = document.getElementById('playScaleBtn');
			    btn.textContent = "Playing...";
			    btn.disabled = true;

			    Tone.Transport.stop();
			    Tone.Transport.cancel();
			    Tone.Transport.position = 0;
			    Tone.Transport.bpm.value = tempo;

			    const PPQ = Tone.Transport.PPQ || 192;
			    const beatTicks = PPQ;

			    const events = [];
			    let beat = 0;

			    for (let i = 0; i < 4; i++) {
			        events.push({ time: Tone.Ticks(beat * beatTicks), type: "click" });
			        beat += 1;
			    }

			    scaleSequence.forEach((note, i) => {
			        const isLast = i === scaleSequence.length - 1;
			        events.push({ time: Tone.Ticks(beat * beatTicks), type: "noteOn", note, last: isLast });

			        if (isLast) {
			            for (let j = 0; j < 4; j++) {
			                events.push({ time: Tone.Ticks((beat + j) * beatTicks), type: "click" });
			            }
			            beat += 4;
			        } else {
			            beat += 1;
			        }
			    });

			    const part = new Tone.Part((time, ev) => {
			        if (!isPlaying) return;

			        if (ev.type === "click") {
			            window.metronomesynth.triggerAttackRelease("C6", "16n", time);
			        }

			        if (ev.type === "noteOn") {
			            const durSec = ev.last ? Tone.Time("1m").toSeconds() : Tone.Time("4n").toSeconds();
			            window.synth.triggerAttackRelease(ev.note.frequency, durSec, time);
			            window.metronomesynth.triggerAttackRelease("C6", "16n", time);

			            Tone.Draw.schedule(() => { currentlyHighlighted = ev.note; draw(); }, time);
			            Tone.Draw.schedule(() => { currentlyHighlighted = null; draw(); }, time + durSec);
			        }
			    }, events).start(0);

			    Tone.Transport.scheduleOnce(() => {
			        part.dispose();
			        if (isPlaying) stopAudio();
			    }, Tone.Ticks(beat * beatTicks));

			    Tone.Transport.start();
			}


			// Stop all audio - FIXED VERSION
			function stopAudio() {
			    isPlaying = false;

			    // Stop transport
			    Tone.Transport.stop();
			    Tone.Transport.cancel();
			    Tone.Transport.position = 0;

			    // Release synth
			    if (window.synth) {
			        window.synth.releaseAll();
			    }

			    // Stop metronome if running
			    if (metronomeSeq) {
			        metronomeSeq.stop();
			        metronomeSeq.dispose();
			        metronomeSeq = null;
			        document.getElementById('playMetronomeBtn').textContent = "🎯 Metronome";
			    }

			    // Clear highlights
			    currentlyHighlighted = null;
			    draw();

			    // Reset button
			    document.getElementById('playScaleBtn').textContent = "▶ Play Scale";
			    document.getElementById('playScaleBtn').disabled = false;
			}


	        // Metronome function
	        async function toggleMetronome() {
	            if (!isAudioInitialized) {
	                await initAudio();
	            }

	            if (metronomeSeq) {
	                metronomeSeq.stop();
	                metronomeSeq = null;
	                document.getElementById('playMetronomeBtn').textContent = "Ã°Å¸Å½Â¯ Metronome";
	            } else {
	                Tone.Transport.bpm.value = tempo;
         
	                metronomeSeq = new Tone.Sequence((time) => {
	                    window.metronomesynth.triggerAttackRelease("C6", "16n", time);
	                }, [0], "4n").start(0);

	                Tone.Transport.start();
	                document.getElementById('playMetronomeBtn').textContent = "Ã¢ÂÂ¹ Stop";
	            }
	        }

	        // Update tempo
	        function updateTempo() {
	            tempo = document.getElementById('tempoSlider').value;
	            document.getElementById('tempoDisplay').textContent = tempo;
     
	            if (metronomeSeq) {
	                Tone.Transport.bpm.value = tempo;
	            }
	        }

			// Update guitar volume
			function updateGuitarVolume() {
			    guitarVolume = document.getElementById('guitarVolumeSlider').value;
			    document.getElementById('guitarVolumeDisplay').textContent = Math.round(guitarVolume * 100);
    
			    if (window.synth) {
			        const volumeDB = guitarVolume === 0 ? -60 : 20 * Math.log10(guitarVolume);
			        window.synth.volume.value = volumeDB;
			    }
			}

			// Update metronome volume
			function updateMetronomeVolume() {
			    metronomeVolume = document.getElementById('metronomeVolumeSlider').value;
			    document.getElementById('metronomeVolumeDisplay').textContent = Math.round(metronomeVolume * 100);
    
			    if (window.metronomesynth) {
			        const volumeDB = metronomeVolume === 0 ? -60 : 20 * Math.log10(metronomeVolume);
			        window.metronomesynth.volume.value = volumeDB;
			    }
			}

	        // Application state
	        const APP_STATE = {
	            selectedScale: "",
	            selectedExtension: "",
	            selectedScaleIndex: 0,
	            selectedExtensionIndex: 0,
	            scalePositions: {}
	        };

	        // Canvas and context
	        const canvas = document.getElementById('scaleCanvas');
	        const ctx = canvas.getContext('2d');

	        // Utility functions
	        const getColorRGB = (colorName) => CONFIG.COLORS[colorName] || 'white';

	        const getScaleKey = () => {
	            const mappedExtension = CONFIG.EXTENSION_MAP[APP_STATE.selectedExtension] || APP_STATE.selectedExtension;
	            return APP_STATE.selectedScale + mappedExtension;
	        };

	        const getFretSpacing = () => CONFIG.FRET.WIDTH / CONFIG.NUM_FRETS;
	        const getStringSpacing = () => CONFIG.FRET.HEIGHT / (CONFIG.NUM_STRINGS - 1);

	        // Drawing functions
	        const drawBackground = () => {
	            ctx.fillStyle = '#0000ff';
	            ctx.fillRect(0, 0, canvas.width, canvas.height);
	        };

	        const drawFretboard = () => {
	            const fretSpacing = getFretSpacing();
	            const stringSpacing = getStringSpacing();

	            ctx.fillStyle = '#2d1a0a';
	            ctx.fillRect(CONFIG.FRET.X, CONFIG.FRET.Y, CONFIG.FRET.WIDTH, CONFIG.FRET.HEIGHT);

	            ctx.strokeStyle = 'white';
	            ctx.lineWidth = 1;
	            for (let i = 0; i <= CONFIG.NUM_FRETS; i++) {
	                const x = CONFIG.FRET.X + i * fretSpacing;
	                ctx.beginPath();
	                ctx.moveTo(x, CONFIG.FRET.Y);
	                ctx.lineTo(x, CONFIG.FRET.Y + CONFIG.FRET.HEIGHT);
	                ctx.stroke();
	            }

	            for (let i = 0; i < CONFIG.NUM_STRINGS; i++) {
	                const y = CONFIG.FRET.Y + i * stringSpacing;
	                ctx.beginPath();
	                ctx.moveTo(CONFIG.FRET.X, y);
	                ctx.lineTo(CONFIG.FRET.X + CONFIG.FRET.WIDTH, y);
	                ctx.stroke();
	            }

	            ctx.fillStyle = '#888';
	            for (let i = 1; i <= CONFIG.NUM_FRETS; i++) {
	                const x = CONFIG.FRET.X + (i - 0.5) * fretSpacing;
	                if (i === 12) {
	                    const y1 = CONFIG.FRET.Y + 1.5 * stringSpacing;
	                    const y2 = CONFIG.FRET.Y + 3.5 * stringSpacing;
	                    ctx.beginPath();
	                    ctx.arc(x, y1, 5, 0, 2 * Math.PI);
	                    ctx.fill();
	                    ctx.beginPath();
	                    ctx.arc(x, y2, 5, 0, 2 * Math.PI);
	                    ctx.fill();
	                } else if (CONFIG.FRET_DOTS[i]) {
	                    const y = CONFIG.FRET.Y + CONFIG.FRET.HEIGHT / 2;
	                    ctx.beginPath();
	                    ctx.arc(x, y, 5, 0, 2 * Math.PI);
	                    ctx.fill();
	                }
	            }

	            ctx.fillStyle = 'black';
	            ctx.font = '16px Arial';
	            ctx.textAlign = 'center';
	            for (let i = 1; i <= CONFIG.NUM_FRETS; i++) {
	                const x = CONFIG.FRET.X + (i - 0.5) * fretSpacing;
	                const y = CONFIG.FRET.Y + CONFIG.FRET.HEIGHT + 20;
	                ctx.fillText(i.toString(), x, y);
	            }

	            ctx.textAlign = 'right';
	            for (let i = 0; i < CONFIG.NUM_STRINGS; i++) {
	                const y = CONFIG.FRET.Y + i * stringSpacing + 5;
	                ctx.fillText(CONFIG.STRING_LABELS[i], CONFIG.FRET.X - 10, y);
	            }
	        };

			const drawScaleCircle = (scales, radius, startIndex, yOffset = 100) => {
			    ctx.font = '24px Arial';
			    for (let i = 0; i < scales.length; i++) {
			        const isSelected = APP_STATE.selectedScaleIndex === i + startIndex;
			        ctx.fillStyle = isSelected ? 'yellow' : 'black';
			        const angle = i * (2 * Math.PI / scales.length) - Math.PI / 2;
			        let x = CONFIG.CENTER.X + radius * Math.cos(angle);
			        let y = CONFIG.CENTER.Y + radius * Math.sin(angle) + yOffset;
 
			        // Special positioning for "Cm" (index 9 in minor scales)
			        if (startIndex === 13 && i === 9) { // Cm in minor scales
			            y += 30; // Move it down
			        }
			        // Special positioning for "A" (index 3 in major scales)  
			        if (startIndex === 1 && i === 3) { // A in major scales
			            y += 30; // Move it down
			        }
 
			        ctx.textAlign = 'center';
			        ctx.fillText(scales[i], x, y);
			    }
			};

	        const drawMajorScales = () => drawScaleCircle(CONFIG.MAJOR_SCALES, CONFIG.RADIUS.MAJOR, 1);
	        const drawMinorScales = () => drawScaleCircle(CONFIG.MINOR_SCALES, CONFIG.RADIUS.MINOR, 13);

	        const drawScalePositions = () => {
	            if (APP_STATE.selectedScale === "" || APP_STATE.selectedExtension === "") return;

	            const scaleKey = getScaleKey();
	            const scaleData = SCALE_DATA[scaleKey];
	            if (!scaleData) return;

	            const position = APP_STATE.scalePositions[scaleKey] || 1;
	            const currentScale = scaleData[position - 1];
	            if (!currentScale) return;

	            const fretSpacing = getFretSpacing();
	            const stringSpacing = getStringSpacing();

	            for (const note of currentScale.notes) {
	                ctx.fillStyle = getColorRGB(note.color);
	                let dotX, dotY;

	                if (note.fret === 0) {
	                    dotX = CONFIG.FRET.X - 15;
	                    dotY = CONFIG.FRET.Y + (note.string - 1) * stringSpacing;
	                } else if (note.fret > 0 && note.fret <= CONFIG.NUM_FRETS) {
	                    dotX = CONFIG.FRET.X + (note.fret - 0.5) * fretSpacing;
	                    dotY = CONFIG.FRET.Y + (note.string - 1) * stringSpacing;
	                } else {
	                    continue;
	                }

	                ctx.beginPath();
	                ctx.arc(dotX, dotY, 8, 0, 2 * Math.PI);
	                ctx.fill();
         
	                ctx.strokeStyle = 'white';
	                ctx.lineWidth = 1;
	                ctx.stroke();
	            }

	            // Highlight currently playing note
	            if (currentlyHighlighted) {
	                let dotX, dotY;
	                if (currentlyHighlighted.fret === 0) {
	                    dotX = CONFIG.FRET.X - 15;
	                    dotY = CONFIG.FRET.Y + (currentlyHighlighted.string - 1) * stringSpacing;
	                } else if (currentlyHighlighted.fret > 0 && currentlyHighlighted.fret <= CONFIG.NUM_FRETS) {
	                    dotX = CONFIG.FRET.X + (currentlyHighlighted.fret - 0.5) * fretSpacing;
	                    dotY = CONFIG.FRET.Y + (currentlyHighlighted.string - 1) * stringSpacing;
	                }
         
	                if (dotX && dotY) {
	                    ctx.fillStyle = 'yellow';
	                    ctx.beginPath();
	                    ctx.arc(dotX, dotY, 12, 0, 2 * Math.PI);
	                    ctx.fill();
             
	                    ctx.strokeStyle = 'black';
	                    ctx.lineWidth = 3;
	                    ctx.stroke();
	                }
	            }
	        };

			const updateScaleTitle = () => {
			    const titleElement = document.getElementById('scaleTitle');
			    if (APP_STATE.selectedScale !== "" && APP_STATE.selectedExtension !== "") {
			        // Find the full display name from CONFIG
			        let displayName = APP_STATE.selectedScale;
			        if (APP_STATE.selectedScaleIndex > 0) {
			            if (APP_STATE.selectedScaleIndex <= 12) {
			                displayName = CONFIG.MAJOR_SCALES[APP_STATE.selectedScaleIndex - 1];
			            } else {
			                displayName = CONFIG.MINOR_SCALES[APP_STATE.selectedScaleIndex - 13];
			            }
			        }

			        let title = displayName;
			        if (APP_STATE.selectedExtension === 'M') {
			            title += " Major Scale";
			        } else if (APP_STATE.selectedExtension === 'm') {
			            title += " Minor Scale";  
			        } else if (APP_STATE.selectedExtension === 'Blues') {
			            // For Blues scales, remove the 'm' from minor scales
			            if (APP_STATE.selectedScaleIndex > 12) {
			                // It's a minor scale, remove the 'm' for Blues
			                title = title.replace(/m$/, '').replace(/m\//, '/');
			            }
			            title += " Blues";
			        } else {
			            title += " " + APP_STATE.selectedExtension;
			        }
			        titleElement.textContent = title;
			    } else {
			        titleElement.textContent = "";
			    }
			};

	        const updatePositionIndicator = () => {
	            const indicator = document.getElementById('positionIndicator');
	            if (APP_STATE.selectedScale !== "" && APP_STATE.selectedExtension !== "") {
	                const scaleKey = getScaleKey();
	                const scaleData = SCALE_DATA[scaleKey];
	                if (scaleData) {
	                    const position = APP_STATE.scalePositions[scaleKey] || 1;
	                    indicator.textContent = `Scale ${position} of ${scaleData.length}`;
	                } else {
	                    indicator.textContent = "No data available";
	                }
	            } else {
	                indicator.textContent = "";
	            }
	        };

	        const handleExtensionClick = (ext) => {
	            if (APP_STATE.selectedScaleIndex > 0) {
	                const isMajorScale = APP_STATE.selectedScaleIndex <= 12;
	                const isBasicMajor = ext === 'M';
	                const isBasicMinor = ext === 'm';
         
	                // Don't allow basic major extension for minor scales and vice versa
	                if ((isMajorScale && isBasicMinor) || (!isMajorScale && isBasicMajor)) {
	                    return;
	                }
	            }

	            APP_STATE.selectedExtension = ext;
	            APP_STATE.selectedExtensionIndex = CONFIG.EXTENSIONS.indexOf(ext) + 1;
	            const scaleKey = getScaleKey();
	            APP_STATE.scalePositions[scaleKey] = 1;
	        };

	        const checkScaleClick = (mouseX, mouseY) => {
	            for (let i = 0; i < CONFIG.MAJOR_SCALES.length; i++) {
	                const angle = i * (2 * Math.PI / CONFIG.MAJOR_SCALES.length) - Math.PI / 2;
	                const x = CONFIG.CENTER.X + CONFIG.RADIUS.MAJOR * Math.cos(angle);
	                const y = CONFIG.CENTER.Y + CONFIG.RADIUS.MAJOR * Math.sin(angle) + 100;
	                const dist = Math.sqrt((mouseX - x) ** 2 + (mouseY - y) ** 2);
         
	                if (dist < 35) {
	                    const displayName = CONFIG.MAJOR_SCALES[i];
	                    const scaleName = displayName.split('/')[0];
	                    const scaleIndex = i + 1;
             
	                    if (APP_STATE.selectedScale === scaleName && 
	                        APP_STATE.selectedScaleIndex === scaleIndex && 
	                        APP_STATE.selectedExtension !== "") {
	                        const scaleKey = getScaleKey();
	                        if (SCALE_DATA[scaleKey]) {
	                            APP_STATE.scalePositions[scaleKey] = 
	                                ((APP_STATE.scalePositions[scaleKey] || 1) % SCALE_DATA[scaleKey].length) + 1;
	                        }
	                    } else {
	                        APP_STATE.selectedScale = scaleName;
	                        APP_STATE.selectedScaleIndex = scaleIndex;
	                        APP_STATE.selectedExtension = "";
	                        APP_STATE.selectedExtensionIndex = 0;
	                    }
	                    return true;
	                }
	            }

	            for (let i = 0; i < CONFIG.MINOR_SCALES.length; i++) {
	                const angle = i * (2 * Math.PI / CONFIG.MINOR_SCALES.length) - Math.PI / 2;
	                const x = CONFIG.CENTER.X + CONFIG.RADIUS.MINOR * Math.cos(angle);
	                const y = CONFIG.CENTER.Y + CONFIG.RADIUS.MINOR * Math.sin(angle) + 100;
	                const dist = Math.sqrt((mouseX - x) ** 2 + (mouseY - y) ** 2);
         
	                if (dist < 35) {
	                    const displayName = CONFIG.MINOR_SCALES[i];
	                    const scaleName = displayName.split('/')[0].slice(0, -1);
	                    const scaleIndex = i + 13;
             
	                    if (APP_STATE.selectedScale === scaleName && 
	                        APP_STATE.selectedScaleIndex === scaleIndex && 
	                        APP_STATE.selectedExtension !== "") {
	                        const scaleKey = getScaleKey();
	                        if (SCALE_DATA[scaleKey]) {
	                            APP_STATE.scalePositions[scaleKey] = 
	                                ((APP_STATE.scalePositions[scaleKey] || 1) % SCALE_DATA[scaleKey].length) + 1;
	                        }
	                    } else {
	                        APP_STATE.selectedScale = scaleName;
	                        APP_STATE.selectedScaleIndex = scaleIndex;
	                        APP_STATE.selectedExtension = "";
	                        APP_STATE.selectedExtensionIndex = 0;
	                    }
	                    return true;
	                }
	            }
	            return false;
	        };

			const updateExtensionButtons = () => {
			    const buttons = document.querySelectorAll('.extension-btn');
			    buttons.forEach(btn => {
			        const ext = btn.dataset.ext;
			        btn.classList.remove('selected');
			        if (ext === APP_STATE.selectedExtension) {
			            btn.classList.add('selected');
			        }
 
			        // Show/hide buttons based on selected scale type
			        if (APP_STATE.selectedScaleIndex >= 1 && APP_STATE.selectedScaleIndex <= 12) {
			            // Major scale selected - show M, Pent, mPent, Blues
			            if (['M', 'Pent', ].includes(ext)) {
			                btn.style.display = 'block';
			            } else {
			                btn.style.display = 'none';
			            }
			        } else if (APP_STATE.selectedScaleIndex >= 13 && APP_STATE.selectedScaleIndex <= 24) {
			            // Minor scale selected - show m, Pent, mPent, Blues, MLmn, Harm
			            if (['m',  'mPent', 'Blues', 'MLmn', "HMmn"].includes(ext)) {
						    btn.style.display = 'block';
						} else {
						    btn.style.display = 'none';
						}
			        } else {
			            // No scale selected - hide all buttons
			            btn.style.display = 'none';
			        }
			    });
			};

			const draw = () => {
			    drawBackground();
			    drawFretboard();
			    drawMajorScales();
			    drawMinorScales();



			    drawScalePositions();
			    updateScaleTitle();
			    updatePositionIndicator();
			    updateExtensionButtons();
			};

	        canvas.addEventListener('click', (e) => {
	            const rect = canvas.getBoundingClientRect();
	            const scaleX = canvas.width / rect.width;
	            const scaleY = canvas.height / rect.height;
	            const mouseX = (e.clientX - rect.left) * scaleX;
	            const mouseY = (e.clientY - rect.top) * scaleY;
     
	            const scaleClicked = checkScaleClick(mouseX, mouseY);
	            if (scaleClicked) {
	                console.log(`Selected: ${APP_STATE.selectedScale}${APP_STATE.selectedExtension}`);
	            }
     
	            draw();
	        });

	        document.querySelectorAll('.extension-btn').forEach(btn => {
	            btn.addEventListener('click', () => {
	                handleExtensionClick(btn.dataset.ext);
	                draw();
	            });
	        });

	        const init = () => {
	            draw();
	            console.log("Fixed Universal Scale System Ready!");
	        };

	        init();

	        // Enhanced Keyboard shortcuts with all requested functionality and new audio controls
	        document.addEventListener('keydown', function(e) {
	            // Skip if typing in input or select fields
	            if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') {
	                if (e.target.tagName === 'SELECT' && e.code === 'Enter') {
	                    e.preventDefault();
	                    e.target.blur();
	                    changeSound();
	                }
	                return;
	            }

	            // Prevent default for most keyboard shortcuts
	            const preventDefaultKeys = ['Space', 'Tab', 'Escape', 'ArrowUp', 'ArrowDown'];
	            if (preventDefaultKeys.includes(e.code) || 
	                (e.shiftKey && e.metaKey) || 
	                (!e.ctrlKey && !e.metaKey && /^(Digit|Key|Minus|Equal)/.test(e.code))) {
	                e.preventDefault();
	            }

	            // SPACE: Play/Stop scale
	            if (e.code === 'Space') {
	                if (isPlaying) {
	                    stopAudio();
	                } else {
	                    playScale();
	                }
	                return;
	            }

	            // SHIFT + CMD/META + M: Toggle metronome
	            if (e.shiftKey && e.metaKey && e.code === 'KeyM') {
	                toggleMetronome();
	                return;
	            }

	            // SHIFT + T: Focus tempo slider
	            if (e.shiftKey && e.code === 'KeyT') {
	                document.getElementById('tempoSlider').focus();
	                return;
	            }

	            // SHIFT + S: Focus sound selector
	            if (e.shiftKey && e.code === 'KeyS') {
	                var soundSelect = document.getElementById('soundSelect');
	                soundSelect.focus();
	                return;
	            }

	            // SHIFT + R: Reset audio controls
	            if (e.shiftKey && e.code === 'KeyR') {
	                resetAudioControls();
	                return;
	            }

	            // SHIFT + Q/A: Adjust treble
	            if (e.shiftKey && (e.code === 'KeyQ' || e.code === 'KeyA')) {
	                const trebleSlider = document.getElementById('trebleSlider');
	                const current = parseFloat(trebleSlider.value);
	                if (e.code === 'KeyQ') {
	                    trebleSlider.value = Math.min(current + 1, 12);
	                } else {
	                    trebleSlider.value = Math.max(current - 1, -12);
	                }
	                updateTreble();
	                return;
	            }

	            // SHIFT + W/S: Adjust bass
	            if (e.shiftKey && (e.code === 'KeyW' || e.code === 'KeyS')) {
	                const bassSlider = document.getElementById('bassSlider');
	                const current = parseFloat(bassSlider.value);
	                if (e.code === 'KeyW') {
	                    bassSlider.value = Math.min(current + 1, 12);
	                } else {
	                    bassSlider.value = Math.max(current - 1, -12);
	                }
	                updateBass();
	                return;
	            }

	            // SHIFT + E/D: Adjust sustain
	            if (e.shiftKey && (e.code === 'KeyE' || e.code === 'KeyD')) {
	                const sustainSlider = document.getElementById('sustainSlider');
	                const current = parseFloat(sustainSlider.value);
	                if (e.code === 'KeyE') {
	                    sustainSlider.value = Math.min(current + 0.1, 1);
	                } else {
	                    sustainSlider.value = Math.max(current - 0.1, 0);
	                }
	                updateSustain();
	                return;
	            }

	            // UP/DOWN ARROWS: Adjust tempo
	            if (e.code === 'ArrowUp' || e.code === 'ArrowDown') {
	                const tempoSlider = document.getElementById('tempoSlider');
	                const currentTempo = parseInt(tempoSlider.value);
	                const step = 5; // Adjust by 5 BPM
         
	                if (e.code === 'ArrowUp') {
	                    tempoSlider.value = Math.min(currentTempo + step, tempoSlider.max);
	                } else {
	                    tempoSlider.value = Math.max(currentTempo - step, tempoSlider.min);
	                }
	                updateTempo();
	                return;
	            }

	            // ESCAPE: Clear selection
	            if (e.code === 'Escape') {
	                APP_STATE.selectedScale = "";
	                APP_STATE.selectedExtension = "";
	                APP_STATE.selectedScaleIndex = 0;
	                APP_STATE.selectedExtensionIndex = 0;
	                draw();
	                return;
	            }

	            // P: Cycle through positions
	            if (e.code === 'KeyP' && !e.shiftKey && !e.ctrlKey && !e.metaKey) {
	                if (APP_STATE.selectedScale !== "" && APP_STATE.selectedExtension !== "") {
	                    const scaleKey = getScaleKey();
	                    if (SCALE_DATA[scaleKey]) {
	                        APP_STATE.scalePositions[scaleKey] = 
	                            ((APP_STATE.scalePositions[scaleKey] || 1) % SCALE_DATA[scaleKey].length) + 1;
	                        draw();
	                    }
	                }
	                return;
	            }

	            // MAJOR SCALES: 1-9, 0, -, =
	            const majorScaleKeys = {
	                'Digit1': 0,  // C
	                'Digit2': 1,  // G
	                'Digit3': 2,  // D
	                'Digit4': 3,  // A
	                'Digit5': 4,  // E
	                'Digit6': 5,  // B
	                'Digit7': 6,  // F#/Gb
	                'Digit8': 7,  // C#/Db
	                'Digit9': 8,  // G#/Ab
	                'Digit0': 9,  // D#/Eb
	                'Minus': 10,  // A#/Bb
	                'Equal': 11   // F
	            };

	            // MINOR SCALES: Shift + 1-9, 0, -, =
	            const minorScaleKeys = {
	                'Digit1': 0,  // Am
	                'Digit2': 1,  // Em
	                'Digit3': 2,  // Bm
	                'Digit4': 3,  // F#m/Gbm
	                'Digit5': 4,  // C#m/Dbm
	                'Digit6': 5,  // G#m/Abm
	                'Digit7': 6,  // D#m/Ebm
	                'Digit8': 7,  // A#m/Bbm
	                'Digit9': 8,  // Fm
	                'Digit0': 9,  // Cm
	                'Minus': 10,  // Gm
	                'Equal': 11   // Dm
	            };

				// Check for major/minor scale selection
				if (!e.ctrlKey && !e.metaKey && !e.altKey) {
				    if (e.shiftKey && minorScaleKeys.hasOwnProperty(e.code)) {
				        // Select minor scale
				        const index = minorScaleKeys[e.code];
				        const displayName = CONFIG.MINOR_SCALES[index];
				        const scaleName = displayName.split('/')[0].slice(0, -1); // Remove 'm' from end
				        APP_STATE.selectedScale = scaleName;
				        APP_STATE.selectedScaleIndex = index + 13;
				        // Don't clear extension if already set for minor
				        if (APP_STATE.selectedExtension && !['m',  'mPent', 'Blues', "HMmn"].includes(APP_STATE.selectedExtension)) {
				            APP_STATE.selectedExtension = "";
				            APP_STATE.selectedExtensionIndex = 0;
				        }
				        draw();
				        return;
				    } else if (!e.shiftKey && majorScaleKeys.hasOwnProperty(e.code)) {
				        // Select major scale
				        const index = majorScaleKeys[e.code];
				        const displayName = CONFIG.MAJOR_SCALES[index];
				        const scaleName = displayName.split('/')[0];
				        APP_STATE.selectedScale = scaleName;
				        APP_STATE.selectedScaleIndex = index + 1;
				        // Don't clear extension if already set for major
				        if (APP_STATE.selectedExtension && !['M',  'Pent',].includes(APP_STATE.selectedExtension)) {
				            APP_STATE.selectedExtension = "";
				            APP_STATE.selectedExtensionIndex = 0;
				        }
				        draw();
				        return;
				    }
				}

				// EXTENSION KEYS
				const extensionKeys = {
				    'KeyM': 'M',      // M for Major
				    'KeyN': 'm',      // N for minor
				    'KeyO': 'Pent',   // O for Pentatonic
				    'KeyL': 'mPent',  // L for minor Pentatonic
				    'KeyT': 'Blues',  // T for Blues
				    'KeyK': 'MLmn',   // K for Melodic minor
				    'KeyH': "HMmn",   // H for Harmonic minor
				    'KeyP': null      // P is handled separately for positions
				};
				// Check for extension key press
				if (!e.shiftKey && !e.ctrlKey && !e.metaKey && !e.altKey && extensionKeys.hasOwnProperty(e.code)) {
				    const ext = extensionKeys[e.code];
				    if (ext && APP_STATE.selectedScaleIndex > 0) {
				        // Check if extension is compatible with selected scale type
				        const isMajorScale = APP_STATE.selectedScaleIndex <= 12;
				        const isMajorExt = ['M',].includes(ext);
				        const isMinorExt = ['m', 'MLmn', 'mPent', "HMmn"].includes(ext);
				        const isPentatonic = ['Pent', 'M'].includes(ext);
						const isBlues = ext === 'Blues'
 
				        // Allow pentatonic and blues for both, otherwise check compatibility
				       if (isPentatonic || (isMajorScale && isMajorExt) || (!isMajorScale && (isMinorExt || isBlues))) {
				            handleExtensionClick(ext);
				            draw();
				        }
				    }
				    return;
				}

	            // TAB: Navigate audio controls
	            if (e.code === 'Tab') {
	                var audioControls = document.querySelector('.audio-controls');
	                if (audioControls) {
	                    var focusableElements = audioControls.querySelectorAll('button, input, select');
	                    var focusedIndex = Array.from(focusableElements).indexOf(document.activeElement);
             
	                    if (focusedIndex !== -1) {
	                        var nextIndex = e.shiftKey 
	                            ? (focusedIndex - 1 + focusableElements.length) % focusableElements.length
	                            : (focusedIndex + 1) % focusableElements.length;
	                        focusableElements[nextIndex].focus();
	                    }
	                }
	            }
	        });

	        // Optional: Add visual feedback for keyboard shortcuts
	        document.addEventListener('keyup', function(e) {
	            // You can add highlighting effects here if desired
	        });
			// Initialize instructions modal
			const instructionsModal = document.getElementById('instructionsModal');
			const instructionsBtn = document.getElementById('instructionsTitle');
			const closeBtn = document.getElementById('closeInstructions');

			// Show instructions when button clicked
			instructionsBtn.addEventListener('click', function() {
			    instructionsModal.style.display = 'block';
			});

			// Close instructions when X clicked
			closeBtn.addEventListener('click', function() {
			    instructionsModal.style.display = 'none';
			});

			// Close instructions when clicking outside modal
			window.addEventListener('click', function(e) {
			    if (e.target === instructionsModal) {
			        instructionsModal.style.display = 'none';
			    }
			});

			// Also close instructions with Escape key
			document.addEventListener('keydown', function(e) {
			    if (e.code === 'Escape' && instructionsModal.style.display === 'block') {
			        instructionsModal.style.display = 'none';
			        e.stopPropagation(); // Prevent clearing the scale selection
			    }
			});
	    </script>
	</body>
	</html>