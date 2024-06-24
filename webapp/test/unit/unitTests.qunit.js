/* global QUnit */
QUnit.config.autostart = false;

sap.ui.getCore().attachInit(function () {
	"use strict";

	sap.ui.require([
		"nsdeloittefreemanr1074/ricef1074_demplandash/test/unit/AllTests"
	], function () {
		QUnit.start();
	});
});
