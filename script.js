function myFunction() {
	var date = new Date;
	var seconds = date.getSeconds() + '';
	var minutes = date.getMinutes() + '';
	var hour = date.getHours() + '';

	var color = "#";
	if (hour.length != 2) {
		color = color + "0" + hour;
	} else {
		color = color + hour;
	}

	if (minutes.length != 2) {
		color = color + "0" + minutes;
	} else {
		color = color + minutes;
	}

	if (seconds.length != 2) {
		color = color + "0" + seconds;
	} else {
		color = color + seconds;
	}
	return color;
}

window.setInterval(function(){
	var color = myFunction();
	$("body").css("background-color", color);
	document.getElementById("time").innerHTML = color;
}, 1000);