// ==UserScript==
// @name         Copy metadata button for AnisongDB
// @namespace    https://github.com/Hadarios
// @version      1.0.11
// @description  Adds a button to copy song metadata on AnisongDB
// @author       Hadarios
// @match        https://anisongdb.com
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

	$('app-song-table').append(
		$('<div>Copied</div>')
		.attr(attributeName, '')
		.css('left', `${x}px`)
		.css('top', `${y}px`)
		.attr('id', 'qpCopyMetadataPopUp')
		.addClass('clipboardPopUp')
	)

	setTimeout(() => {
		$("#qpCopyMetadataPopUp").remove()
	}, 400)
}

function addCopyMetadata() {
    console.log('Adding Copy Metadata button')
    if ($("#qpCopyMetadata").length != 0) {
        return;
    }

    var song = $("#song-modal-song-name").text().trim()
    var artist = $("#song-modal-artist").text().trim().substring(3)
    var anime = $("#song-modal-anime-japanese").text().trim()
	var animeEN = $("#song-modal-anime-english").text().trim()
    var mp3url = $("#song-modal-mp3-link").length !== 0 ? $("#song-modal-mp3-link").attr("href") : null;
    var webmurl = $("#song-modal-720-link").length !== 0 ? $("#song-modal-720-link").attr("href") : ($("#song-modal-480-link").length !== 0 ? $("#song-modal-480-link").attr("href") : null);
	var type = $("#song-modal-song-type").text().trim()

    var metadata = `${anime} - ${type} (${song} - ${artist})\n\n${webmurl}\n${mp3url !== null ? mp3url : ''}`
	var metadataEN = `${animeEN} - ${type} (${song} - ${artist})\n\n${webmurl}\n${mp3url !== null ? mp3url : ''}`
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
	
	
	$(".song-modal-links")
	.prepend(
		$('<div></div>')
		.css('display', 'flex')
		.css('justify-content', 'space-between')
		.attr(attributeName, '')
		.attr('id', 'qpCopyMetadataBox')
	)
	
	$('.song-modal-links h3').appendTo($('#qpCopyMetadataBox'))
	
	$('#qpCopyMetadataBox')
	.append(
        $("<div>Copy metadata</div>")
        .attr('id', 'qpCopyMetadata')
        .addClass("clickable")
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
	.addClass("clickable")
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
        if (event.target.getAttribute('title') !== 'More information') return;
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