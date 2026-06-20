// ==UserScript==
// @name         AMQ Copy Playing Song Metadata
// @namespace    https://github.com/Hadarios
// @version      1.0.0
// @description  Adds a button to copy the metadata of the currently playing song during a quiz on AMQ
// @author       Hadarios
// @match        https://*.animemusicquiz.com/*
// @require      https://github.com/joske2865/AMQ-Scripts/raw/master/common/amqScriptInfo.js
// @downloadURL  https://github.com/Hadarios/AMQ-Scripts/raw/master/amqCopyMetadataPlayingSong.user.js
// @updateURL    https://github.com/Hadarios/AMQ-Scripts/raw/master/amqCopyMetadataPlayingSong.user.js
// ==/UserScript==

const version = "1.0.0"

// don't load on login page
if (document.getElementById("startPage")) return;

// Wait until the LOADING... screen is hidden and load script
let loadInterval = setInterval(() => {
    if (document.getElementById("loadingScreen")?.classList.contains("hidden")) {
        setup();
        clearInterval(loadInterval);
    }
}, 500);

function setup() {
    // Add download button to Song Info
	$("#qpSongInfoLinkRow")
		.prepend(
			$("<i></i>")
			.attr('id', 'qpCopySongMetadata')
			.addClass("fa fa-copy")
			.popover({
				content: () => {
						return 'Copy song metadata';
					},
				trigger: "hover",
				placement: "top",
			})
		);

    // add on click event to download button
    $("#qpCopySongMetadata").on("click", function(){
        copySongMetadata();
		$("#qpCopySongMetadata").removeClass('fa-copy').addClass('fa-check');
		setTimeout(() => {
			$("#qpCopySongMetadata").removeClass('fa-check').addClass('fa-copy');
		}, 400);
    });
}

// Declare variables
let artist;
let anime;
let song;
let type;
let urls;

// When answer is revealed, set variables
new Listener("answer results", (result) => {
    setTimeout(function() {
        // Get song info from payload
        artist = result.songInfo.artist;
        anime = result.songInfo.animeNames.romaji;
        song = result.songInfo.songName;
        type = result.songInfo.type === 3 ? "Insert" : (result.songInfo.type === 2 ? "Ending " + result.songInfo.typeNumber : "Opening " + result.songInfo.typeNumber);
        urls = result.songInfo.videoTargetMap;

    }, 200);
}).bindListener();

function copySongMetadata() {
    var mp3url = urls["catbox"]?.["0"]
    var webmurl = urls["catbox"]?.["720"] ?? urls["catbox"]?.["480"]

    var metadata = `${anime} - ${type} (${song} - ${artist})\n\n${videoResolver.formatUrl(webmurl)}\n${mp3url !== null ? videoResolver.formatUrl(mp3url) : ''}`
    navigator.clipboard.writeText(metadata);
}

AMQ_addScriptData({
    name: "AMQ Copy Playing Song Metadata",
    author: "Hadarios",
    version: version,
    link: "https://github.com/Hadarios/AMQ-Scripts/raw/master/copyMetadataPlayingSong.user.js",
    description: `<p>Adds a button to copy the metadata of the currently playing song during a quiz on AMQ</p>`
})
