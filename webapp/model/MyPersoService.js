sap.ui.define([],function(){
    "use strict";


var MyPersoService = { 
    oData: {
         _persoSchemaVersion: "1.0",
          aColumns: [],
          aSorters:[],
          aFilters:[]
         },
          getPersData: function () { 
            var oDeferred = new jQuery.Deferred();
             if (!this._oBundle) {
                 this._oBundle = this.oData;
                 } 
                 oDeferred.resolve(this._oBundle);
                  return oDeferred.promise();
                 },
                  setPersData: function (oBundle) {
                     var oDeferred = new jQuery.Deferred(); 
                     this._oBundle = oBundle; oDeferred.resolve();
                      return oDeferred.promise();
                         },
                          resetPersData: function () { 
                            var oDeferred = new jQuery.Deferred();
                             this._oBundle = null;
                              oDeferred.resolve(); 
                              return oDeferred.promise();
                             } 
                            };
                            return MyPersoService;
                        });