// ==UserScript==
// @name         AMQ No AFK Kick
// @namespace    https://github.com/Hadarios
// @version      1.0.3
// @description  Prevents the game from kicking you
// @author       Hadarios
// @match        https://*.animemusicquiz.com/*
// @require      https://github.com/joske2865/AMQ-Scripts/raw/master/common/amqScriptInfo.js
// @downloadURL  https://github.com/Hadarios/AMQ-Scripts/raw/master/amqNoAFKKick.user.js
// @updateURL    https://github.com/Hadarios/AMQ-Scripts/raw/master/amqNoAFKKick.user.js
// ==/UserScript==

let version = "1.0.3";

// don't load on login page
if (typeof Listener === "undefined") return;

// Wait until the loading screen is hidden and load script
const loadInterval = setInterval(() => {
    if (document.querySelector("#loadingScreen.hidden")) {
        clearInterval(loadInterval);
        setup();
    }
}, 500);


function setup()
{
    // reset timers every minute
    setInterval(() => {
        // call setup again to reset timers
        afkKicker.setup();

        // check if is host before clearing to avoid error
        if (afkKicker.hostAfkWarningTimeout != null)
        {
            afkKicker.clearHostTimeout();
        }
    }, 1 * 60 * 1000);
}

AMQ_addScriptData({
    name: "AMQ No AFK Kick",
    author: "Hadarios",
    version: version,
    link: "https://github.com/Hadarios/AMQ-Scripts/raw/master/amqNoAFKKick.user.js",
    description: `<p>Prevents the game from kicking you</p>`
})
