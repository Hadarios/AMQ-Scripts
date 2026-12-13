// ==UserScript==
// @name         Copy metadata button for AnisongDB
// @namespace    https://github.com/Hadarios
// @version      1.0.14
// @description  Adds a button to copy song metadata on AnisongDB
// @author       Hadarios
// @match        https://anisongdb.com
// @match        https://anisongdb.com.
// @icon         https://www.google.com/s2/favicons?sz=64&domaster=anisongdb.com
// @require      https://code.jquery.com/jquery-3.7.1.min.js
// @downloadURL  https://github.com/Hadarios/AMQ-Scripts/raw/master/anisongdbCopySongMetadata.user.js
// @updateURL    https://github.com/Hadarios/AMQ-Scripts/raw/master/anisongdbCopySongMetadata.user.js
// ==/UserScript==

function copyMetadata(event, metadata, attributeName) {
	var x = event.pageX + 10
	var y = event.pageY - 20
	console.log(event)

	navigator.clipboard.writeText(metadata);

	if ($("#qpCopyMetadataPopUp").length != 0) {
		return;
	}

	$('app-clipboard-popup-outlet').append(
		$('<div>Copied</div>')
		.attr(attributeName, '')
		.css('left', `${x}px`)
		.css('top', `${y}px`)
		.attr('id', 'qpCopyMetadataPopUp')
		.addClass('app-clipboard-popup')
	)

	setTimeout(() => {
		$("#qpCopyMetadataPopUp").remove()
	}, 400)
}

function addCopyMetadata() {
    console.log('Adding Copy Metadata button')
    if ($("#qpCopyMetadata").length != 0) {
        console.log('Already added, skipping')
        return;
    }

    var song = $("#song-modal-song-name").text().trim()
    var artist = $("#song-modal-artist").text().trim().substring(3)
    var anime = $("#song-modal-anime-title").text().trim()
	var animeAlt = $(".song-modal-alternate-titles .app-copyable").length !== 0 ? $(".song-modal-alternate-titles .app-copyable").first().text().trim() : anime

    var mp3url = $('.song-modal-link:contains("MP3") a').length !== 0 ? $('.song-modal-link:contains("MP3") a').attr("href") : null;
    var webmurl = $('.song-modal-link:contains("720p") a').length !== 0 ? $('.song-modal-link:contains("720p") a').attr("href") : ($('.song-modal-link:contains("480p") a').length !== 0 ? $('.song-modal-link:contains("480p") a').attr("href") : null);

	var type = $("#song-modal-song-type").text().trim()

    var metadata = `${anime} - ${type} (${song} - ${artist})\n\n${webmurl}\n${mp3url !== null ? mp3url : ''}`
	var metadataEN = `${animeAlt} - ${type} (${song} - ${artist})\n\n${webmurl}\n${mp3url !== null ? mp3url : ''}`
    var songFormatted = `"${song}" by ${artist}`
    var anisongFormatted = `${anime} - ${song} by ${artist}`

    var attributeElement = $('#song-modal-anime-japanese').get(0)
    var attributeName = '_ngcontent-ng-c2837928189'
    if (attributeElement) {
        for(const attribute of attributeElement.attributes) {
            if (attribute.name.startsWith('_ng')) {
                attributeName = attribute.name
                break
            }
        }
    }


	$('.song-modal-section:contains("Links")')
	.prepend(
		$('<div></div>')
//		.css('display', 'flex')
//		.css('justify-content', 'space-between')
		.css('justify-content', 'flex-start')
        .addClass('song-modal-section-header')
		.attr(attributeName, '')
		.attr('id', 'qpCopyMetadataBox')
	)

	$('.song-modal-section:contains("Links") h3').appendTo($('#qpCopyMetadataBox'))

	$('#qpCopyMetadataBox')
	.append(
        $("<div>Copy metadata</div>")
        .attr('id', 'qpCopyMetadata')
        .addClass("app-copyable")
        .attr(attributeName, '')
        .on('click', (event) => {
			copyMetadata(event, metadata, attributeName);
        })
		.on('contextmenu', (event) => {
			copyMetadata(event, metadataEN, attributeName);
			return false;
		})
	)

	$('h3:contains("Song")')
	.addClass("app-copyable")
	.on('click', (event) => {
		copyMetadata(event, songFormatted, attributeName);
	})
	.on('contextmenu', (event) => {
		copyMetadata(event, anisongFormatted, attributeName);
		return false;
	})}

function setup() {
    console.log('Setupping Copy Metadata')
    document.addEventListener("click", (event) => {
        if (!event.target.classList.contains('fa-plus')) return;
        setTimeout(() => {
            addCopyMetadata();
        }, 10);
    });
}

const loadInterval = setInterval(() => {
    if (document.querySelector("#table")) {
        clearInterval(loadInterval);
        setup();
    }
}, 200);