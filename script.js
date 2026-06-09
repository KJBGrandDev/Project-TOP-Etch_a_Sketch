const gridContainer = document.querySelector('#gridContainer');

function createGrid(gridSize){

    let trailColor = { r: 128, g: 128, b: 128 };

    // Helper function to subtly nudge a single channel (-10, 0, or +10)
    function nudgeChannel(value) {
        const step = (Math.floor(Math.random() * 3) - 1) * 10; // Stepping by 10 makes the color shift noticeable but smooth
        return Math.max(0, Math.min(255, value + step));
    }

    for(let vertical = 0; vertical < gridSize; vertical++){
        const horizonContainer = document.createElement('div');
        horizonContainer.style.display = 'flex';
        horizonContainer.style.flexDirection = 'row';
        horizonContainer.style.justifyContent = 'center';
        // horizonContainer.style.marginBottom = '1px';

        for(let horizon = 0; horizon < gridSize; horizon++){
            const newDiv = document.createElement('div');
            
            newDiv.style.width = '2px';
            newDiv.style.height = '2px';
            // newDiv.style.margin = '1px 1px 0px 1px';
            newDiv.classList.add('grid-div');
            
            // Set the square's unique opacity memory to 0 (completely transparent)
            newDiv.dataset.opacity = "0"; 
            newDiv.style.backgroundColor = 'rgba(255, 255, 255, 0)';

            newDiv.addEventListener('mouseenter', () =>{
                trailColor.r = nudgeChannel(trailColor.r);
                trailColor.g = nudgeChannel(trailColor.g);
                trailColor.b = nudgeChannel(trailColor.b);

                // Paint this specific block the newly calculated color
                newDiv.style.backgroundColor = `rgba(${trailColor.r}, ${trailColor.g}, ${trailColor.b})`;
            });

            newDiv.addEventListener('mouseleave', () => {
                // Read this specific square's opacity memory, and increase it by 0.2 (20% darker)
                let currentOpacity = parseFloat(newDiv.dataset.opacity);
                if (currentOpacity < 1.0) {
                    currentOpacity += 0.05; 
                    newDiv.dataset.opacity = currentOpacity.toString(); // Save it back to memory
                }

                // Lock in the background color permanently at this new opacity level
                // This allows the bright trail to fade nicely into a persistent, darker tinted shade!
                newDiv.style.backgroundColor = `rgba(${trailColor.r}, ${trailColor.g}, ${trailColor.b}, ${currentOpacity})`;
            });

            horizonContainer.appendChild(newDiv)
        }
        gridContainer.appendChild(horizonContainer);
    }
}

const gridSize = prompt('Give me the size of the grid', 'Input num here!');

createGrid(gridSize);