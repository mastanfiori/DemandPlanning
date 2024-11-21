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
				return column1 + "  " + "(" + column2 + " )";
				// return column1 + " (<b>" + column2 + "</b>) ";
				// return `${column1} (<b>${column2}</b>)`;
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
        },
		displayIcon: function(value){
			if(value === "X"){
				
				return "sap-icon://message-error";
			}
			else{
				
				return "sap-icon://message-success";
			}
		},
		displayState: function(data){
			if(data === "X"){
				
				return sap.ui.core.ValueState.Error;;
			}
			else{
				
				return sap.ui.core.ValueState.Success;;
			}
		},
		formatZeros: function(value){
			if(value){
				var num = parseFloat(value);
				if(Number.isInteger(num)){
					return num.toString();
				} else {
					return num.toFixed(2).replace(/\.?0+$/, "");
				}
			}
			return value;
		},

		filterUniqueAndNonEmptyData: function(sValue, uniqueValues){
			// debugger;
			if(!sValue || sValue.trim() === ""){
				return null;
			}
			if(uniqueValues[sValue]){
				return null;
			}
			uniqueValues[sValue] = true;
			return sValue;
		}


		// formatDate:function(d){
  		// 	if(d){
    	// 		var s=sap.ui.getCore().getConfiguration().getLanguage();
    	// 		var l=new sap.ui.core.Locale(s);
    	// 		var f=sap.ui.core.format.DateFormat.getDateInstance({style:"medium"},l).format(new Date(d));
      	// 		return f;    
 		// 		 }  
		// },
    };
});