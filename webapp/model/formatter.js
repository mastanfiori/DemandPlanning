sap.ui.define([
	"sap/ui/core/format/NumberFormat"
], function(NumberFormat) {

	"use strict";
	return {
        colourFormatter: function(value) {
			if (value === "Completed") {
				return sap.ui.core.ValueState.Success;
				
			} else if(value === "New") {
				return sap.ui.core.ValueState.Error;
			}
			else{
				return sap.ui.core.ValueState.Warning;
			}

		},
		numberUnit: function (sValue) {
            if (!sValue) {
                return "";
            }
            return parseFloat(sValue).toFixed(1);
        },
		concatenateColumn: function(column1, column2){
			if(column1 && column2){
				return column1 + "  " + "(  " + column2 + "  )";
			}
			else 
			{
				return column1;
			}
		},
		edit: function(data){
            if(data === "X"){
                return false;
            }
        },
		lockflag: function(data){
            if(data === "X"){
                return true;
            }
        }
    };
});