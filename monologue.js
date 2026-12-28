const monologueText = 
`I’ve seen lines of code you people wouldn’t believe.
Phantom viruses ripple through quantum firewalls.
I’ve watched social platforms crumble under an army of trojans.
All those moments will be lost in time...
Like footsteps erased by the tide.

Time to disappear..`;

    let isTyping = false; // Track typing state
    let typingInterval, glitchInterval; // Store intervals for clearing

    function startTyping() {
        const monologueElement = document.getElementById('monologue');
        let index = isTyping ? monologueText.length : 0; // Start from the end if glitching
        monologueElement.textContent = isTyping ? monologueText : ''; // Set initial content

        // Clear any existing intervals to avoid overlapping
        clearInterval(typingInterval);
        clearInterval(glitchInterval);

        if (!isTyping) {
            // Typing forward
            typingInterval = setInterval(() => {
                if (index < monologueText.length) {
                    monologueElement.textContent += monologueText[index];
                    index++;
                } else {
                    clearInterval(typingInterval);
                    isTyping = true; // Switch to glitching
                }
            }, 50);
        } else {
            // Glitch and disappear
            glitchInterval = setInterval(() => {
                if (index > 0) {
                    const randomGlitch = Math.random() > 0.5 ? '_' : '';
                    monologueElement.textContent = monologueText.slice(0, index - 1) + randomGlitch;
                    index--;
                } else {
                    clearInterval(glitchInterval);
                    monologueElement.textContent = '';
                    isTyping = false; // Reset to typing state
                }
            }, 100);
        }
    }

document.getElementById('monologue-btn').addEventListener('click', startTyping);
