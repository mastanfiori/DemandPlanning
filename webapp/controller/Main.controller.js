sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/Fragment",
    "sap/ui/model/json/JSONModel",
    "sap/ui/model/odata/ODataModel",
    "../model/formatter",
    "sap/ui/model/Filter",
	"sap/ui/model/FilterOperator",
    'sap/m/Token',
    "sap/ui/core/UIComponent"
],
    /**
     * @param {typeof sap.ui.core.mvc.Controller} Controller
     */
    function (Controller,Fragment,JSONModel,ODataModel,formatter,Filter,FilterOperator,Token,UIComponent) {
        "use strict";

        return Controller.extend("ns.deloitte.freeman.r1074.ricef1074demplandash.controller.Main", {
            formatter: formatter,
            onInit: function () {
                this._oSmartFilterBar = this.byId("smartFilterBar");
                // debugger;
                this._oCustomMultiInput = this.byId("multiComboBox");
                this._oCustomInput = this.byId("multiInput");
                this._oCustomDescription = this.byId("multiInput2");
                this._oCustomRefEvent = this.byId("multiInput3");
                //on enter in multi input
                var fnValidator = function (args) {
                    var text = args.text;
                    return new Token({ key: text, text: text });
                };
                this._oCustomInput.addValidator(fnValidator);

                var fnValidator2 = function (args) {
                    var text = args.text;
                    return new Token({ key: text, text: text });
                };
                this._oCustomDescription.addValidator(fnValidator2);
                var fnValidator3 = function (args) {
                    var text = args.text;
                    return new Token({ key: text, text: text });
                };
                this._oCustomRefEvent.addValidator(fnValidator3);
                var eventID={
                    "EventID":""
                }
                this.getOwnerComponent().getModel("EventIDModel").setData(eventID);
                // this.onFilterInit();
                this.byId("smartFilterBar").attachInitialized(this.onFilterInit.bind(this));

            //     this._oRouter = UIComponent.getRouterFor(this);
			// this._oRouter.attachRoutePatternMatched(this._handleRouteMatched, this);
            this.vhModel = this.getOwnerComponent().getModel("oVHService");
            },

             //Set Detault Filter Value
             onFilterInit: function (oEvent) {
                // debugger;
                var fromDate =new Date();
                var prevDate = this._manipulateDate(fromDate,60,"sub");
                var toDate = this._manipulateDate(fromDate,30,"add");

                var oDefaultFilter = {
                    "EventStartDate": {
                        "conditionTypeInfo": {
                            "name": "sap.ui.comp.config.condition.DateRangeType",
                            "data": {
                                "operation": "DATERANGE",
                                "value1": prevDate,
                                "value2": toDate,
                                "key": "EventStartDate",
                                "calendarType": "Gregorian"
                            }
                        }
                    }
                };

                var oSmartFilterBar = this.byId("smartFilterBar");
                //Set SmartFilterBar initial values
                oSmartFilterBar.setFilterData(oDefaultFilter);

            },

            _manipulateDate: function (date, days, operation) {
                var dateOffset = (24 * 60 * 60 * 1000) * days;
                var myDate = new Date();
                if (operation === "sub") {
                    myDate.setTime(date.getTime() - dateOffset);
                }

                else if (operation === "add") {
                    myDate.setTime(date.getTime() + dateOffset);
                }

                return myDate;
            },

            _handleRouteMatched: function(){
                //debugger;
                // this.onRebindTable();
                // sap.ui.getCore().byId("table").getBinding("items").refresh();;
            },
           

            onRebindTable: function(oEvent){
                var mBindingParams = oEvent.getParameter("bindingParams"),
                aSelectedItems = this._oCustomMultiInput.getSelectedItems();
                var cSelectedItems = this._oCustomInput.getTokens();
                var dSelectedItems = this._oCustomDescription.getTokens();
                var rSelectedItems = this._oCustomRefEvent.getTokens();
                // bSelectedItems = this._oCustomInput.getValue();
                aSelectedItems.forEach(function(oSelectedItem) {
                    mBindingParams.filters.push(
                        new Filter(
                            "Status",
                            FilterOperator.EQ,
                            oSelectedItem.getText()
                        )
                    );
                });
                cSelectedItems.forEach(function(oSelectedItem) {
                    // debugger;
                    mBindingParams.filters.push(
                        new Filter(
                            "EventID",
                            FilterOperator.EQ,
                            oSelectedItem.getText()
                        )
                    );
                   
                });
                dSelectedItems.forEach(function(oSelectedItem) {
                    // debugger;
                    mBindingParams.filters.push(
                        new Filter(
                            "EventDescription",
                            FilterOperator.EQ,
                            oSelectedItem.getText()
                        )
                    );
                   
                });
                rSelectedItems.forEach(function(oSelectedItem) {
                    // debugger;
                    mBindingParams.filters.push(
                        new Filter(
                            "RefEventId",
                            FilterOperator.EQ,
                            oSelectedItem.getText()
                        )
                    );
                   
                });
                //mBindingParams.sorter = new sap.ui.model.Sorter({ path: "Status", ascending: true});
                // For Input filed 
                // if(bSelectedItems === ""){

                // }
                // else{
                //     mBindingParams.filters.push(
                //         new Filter(
                //             "EventID",
                //             FilterOperator.EQ,
                //             bSelectedItems
                //         )
                //     );
                
                // }
                // this.onFilterInit();
               
            },

            handleValueHelpEvent: function(oEvt){
                
                // var oDataModel = new ODataModel("/sap/opu/odata/sap/ZUI_LMD_DEMAND_VH_V2", true);
                // var sPath = "/EVentIdValueHelp";
                // var oSuccess = function (oData) {
                //     sap.ui.core.BusyIndicator.hide();
                //     debugger;
                //     var EventData = new JSONModel();
                //     EventData.setData(oData.results);
                //     EventData.setSizeLimit(10000000000);
                    
                //     sap.ui.getCore().setModel(EventData, "EventIDModel");
                //     // this.getOwnerComponent().getModel("EventIDModel").setData(oData.results);
    
                // }.bind(this);
                // var oError = function (error) {
                //     sap.ui.core.BusyIndicator.hide();
                // }.bind(this);
                // sap.ui.core.BusyIndicator.show();
                // this.vhModel.read(sPath, {
                //     success: oSuccess,
                //     error: oError,
                    
                // }); 

                // if (!this._mDialog) {
                //     this._mDialog = Fragment.load({
                //         id: this.getView().getId(),
                //         name: "ns.deloitte.freeman.r1074.ricef1074demplandash.fragments.EventIDVH",
                //         controller: this
                //     }).then(function (aDialog) {
                //         //oDialog.setModel(this.getView().getModel("EventIDModel"), "EventIDModel");
                //         return aDialog;
                //     });
                // }
    
                // this._mDialog.then(function (aDialog) {
                //     aDialog.open();
                // }.bind(this));

                if (!this._mDialog) {
                    this._mDialog = sap.ui.xmlfragment("ns.deloitte.freeman.r1074.ricef1074demplandash.fragments.EventIDVH",this );
                    this.getView().addDependent(this._mDialog);
                   }
       
                   this._mDialog.open();
                },
                handleValueHelpEventDes: function(){
                    if (!this._dDialog) {
                        this._dDialog = sap.ui.xmlfragment("ns.deloitte.freeman.r1074.ricef1074demplandash.fragments.EventDescVH",this );
                        this.getView().addDependent(this._dDialog);
                       }
           
                       this._dDialog.open();
                },

                handleValueHelpRefEvent: function(oEvent){
                    if (!this._rDialog) {
                        this._rDialog = sap.ui.xmlfragment("ns.deloitte.freeman.r1074.ricef1074demplandash.fragments.RefEventVH",this );
                        this.getView().addDependent(this._rDialog);
                       }
           
                       this._rDialog.open();
                },

                onProdOrderChange: function(oEvent){
                    var eventId = oEvent.getSource().getValue();
                },
    
    
                onValueHelpEventID: function(oEvt){
                    var oBinding = oEvt.getSource().getBinding("items");
                    oBinding.filter([]);
                    // debugger;
                    var oMultiInput = this.byId("multiInput");
                    var aContexts = oEvt.getParameter("selectedContexts");
                    if(aContexts && aContexts.length > 0){
                        aContexts.forEach(function(oSelectedItem) {
                            oMultiInput.addToken(new Token({
                                text: oSelectedItem.getObject().EventID
                            }));
                        });
                    }                    
                   
                },
                onValueHelprefEvent: function(oEvent){
                    var oBinding = oEvent.getSource().getBinding("items");
                    oBinding.filter([]);
                    // debugger;
                    var oMultiInput = this.byId("multiInput3");
                    var aContexts = oEvent.getParameter("selectedContexts");
                    if(aContexts && aContexts.length > 0){
                        aContexts.forEach(function(oSelectedItem) {
                            oMultiInput.addToken(new Token({
                                text: oSelectedItem.getObject().ReferenceEvent
                            }));
                        });
                    }    
                },
                onValueHelpEventDes: function(oEvt){
                    var oBinding = oEvt.getSource().getBinding("items");
                    oBinding.filter([]);
                    // debugger;
                    var oMultiInput = this.byId("multiInput2");
                    var aContexts = oEvt.getParameter("selectedContexts");
                    if(aContexts && aContexts.length > 0){
                        aContexts.forEach(function(oSelectedItem) {
                            oMultiInput.addToken(new Token({
                                text: oSelectedItem.getObject().EventDescription
                            }));
                        });
                    }                    
                   
                },

                onValueHelpEventIDSearch: function(oEvt){
                    var sValue = oEvt.getParameters().value;
                    var oFilter = new sap.ui.model.Filter(
                                    "EventID",
                        sap.ui.model.FilterOperator.Contains, sValue
                                    );
                        oEvt.getSource().getBinding("items").filter([oFilter]);
                },

                onValueHelpEventDesSearch: function(oEvt){
                    var sValue2 = oEvt.getParameters().value;
                    var oFilter2 = new sap.ui.model.Filter(
                                    "EventDescription",
                        sap.ui.model.FilterOperator.Contains, sValue2
                                    );
                        oEvt.getSource().getBinding("items").filter([oFilter2]);
                },
                onValueHelpREFEventSearch: function(oEvent){
                    var sValue3 = oEvent.getParameters().value;
                    var oFilter3 = new sap.ui.model.Filter(
                                    "ReferenceEvent",
                        sap.ui.model.FilterOperator.Contains, sValue3
                                    );
                        oEvent.getSource().getBinding("items").filter([oFilter3]);
                },
    
                onEnter: function(oEvent){
                    var eventIDValue = oEvent.getSource().getValue();
                    // var binding = oEvent.getParameter("bindingParams");
                    // var oFilter = new sap.ui.model.Filter("EventID", sap.ui.model.FilterOperator.EQ, eventIDValue);
                    // binding.filters.push(oFilter);
                },
    
                onRowSelection: function(oEvt){
                    // debugger;
                   var SlecetedData = oEvt.getSource().getSelectedContexts();
                // var selectedItems = oEvt.getSource().getSelectedIndices();
                  if(SlecetedData.length !== 0){
                    var statusData = oEvt.getSource().getSelectedContexts()[0].getObject().Status;
                    // var statusData = this.getView().byId("table").getContextByIndex(selectedItems[0]).getObject().Status;
                    var EventID = oEvt.getSource().getSelectedContexts()[0].getObject().EventID;
                    var RefEventId = oEvt.getSource().getSelectedContexts()[0].getObject().RefEventId;
                    // if(statusData === "Completed"){
                    //     this.getView().byId("compDemandPlan").setEnabled(false);
                    //     sap.m.MessageBox.warning(" Planning data Completed for this event with reference event ID " + RefEventId + "  Do you want to proceed.", {
                    //         actions: [sap.m.MessageBox.Action.YES,sap.m.MessageBox.Action.NO],
                    //         onClose: function (oAction) {
                    //             if (oAction === sap.m.MessageBox.Action.YES){
                    //                 var that = this;
                    //                 var navData = oEvt.getSource().getSelectedContexts()[0].getObject();
                    //                 var oRouter = sap.ui.core.UIComponent.getRouterFor(that);
                    //                     oRouter.navTo("object", {
                    //                     eventId: navData.EventID,
                    //                     refId: navData.RefEventId,
                    //                     status: navData.Status
                    //                 });
                    //             }
                                
                    //         }
                    //     });
                    // }
                    if(statusData === "New" ){
                        this.getView().byId("compDemandPlan").setEnabled(true);
                        sap.m.MessageBox.warning(" Planning data Not Started for this event with reference event ID " + EventID);
                    }
                    else if(statusData === "In Progress"){
                        this.getView().byId("compDemandPlan").setEnabled(false);
                        var navData = oEvt.getSource().getSelectedContexts()[0].getObject();
                        var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
                            
                        oRouter.navTo("object", {
                            eventId: navData.EventID,
                            refId: navData.RefEventId,
                            status: navData.Status
                        });
    
                       }
                   }
                  
                    //   this.oSelectedIndices =this.getView().byId("table").getSelectedIndices();                  
                },
                onPress:function(oEvent){
                    var Status = oEvent.getSource().getBindingContext().getProperty("Status"),
                        EventID = oEvent.getSource().getBindingContext().getProperty("EventID"),
                        RefEventId = oEvent.getSource().getBindingContext().getProperty("RefEventId");
                        
                    if(Status === "Completed"){
                        // sap.m.MessageBox.warning(" Planning data Completed for this event with reference event ID " + RefEventId + "  Do you want to proceed.", {
                        //     actions: [sap.m.MessageBox.Action.YES,sap.m.MessageBox.Action.NO],
                        //     onClose: function (oAction) {
                        //         if (oAction === sap.m.MessageBox.Action.YES){
                        //             // var navData = oEvt.getSource().getSelectedContexts()[0].getObject();
                                    var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
                                        oRouter.navTo("object", {
                                        eventId: EventID,
                                        refId: RefEventId,
                                        status: Status
                                    });
                        //         }y
                                
                        //     }
                        // });
                    }
                    else if(Status === "New"){
                        // this.getView().byId("compDemandPlan").setEnabled(true);
                        // sap.m.MessageBox.warning(" Planning data Not Started for this event with reference event ID " + EventID);
                    }

                    else{
                        var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
                        
                        oRouter.navTo("object", {
                            eventId: EventID,
                            refId: RefEventId,
                            status: Status
                        });
                    }
                },

                onCompDemand: function(oEvent){
                    // debugger;
                    var headerLength = this.getView().byId("table").getSelectedContexts();
                    // var oSelectedIndices = this.getView().byId("table").getSelectedIndices();
                    // if(oSelectedIndices.length === 0){
                    //     sap.m.MessageToast.show("Please select a Row item");
                    //     return;
                    // }
                    // else{
                        // var lineHeader = this.getView().byId("table").getContextByIndex(oSelectedIndices[0]).getObject();
                        var lineHeader = this.getView().byId("table").getSelectedContexts()[0].getObject();
                        var dataObj={};
                        // var obj = this.getView().byId("table").getContextByIndex(this.oSelectedIndices[i]).getObject();
                        dataObj.EventID = lineHeader.EventID;
                        dataObj.EventDescription = lineHeader.EventDescription;
                        dataObj.EventStartDate = lineHeader.EventStartDate;
                        dataObj.RefEventId = lineHeader.RefEventId;
                        dataObj.Status = lineHeader.Status;
                        dataObj.Forecast = lineHeader.Forecast;
                        dataObj.Plant = lineHeader.Plant;
                        // eventArray.push(dataObj);

                    this.getOwnerComponent().getModel("EventModel").setData(dataObj);
                    // }
                   
                                    
                    if (!this._valueHelpDialogPlant) {
                        this._valueHelpDialogPlant = sap.ui.xmlfragment(
                            "ns.deloitte.freeman.r1074.ricef1074demplandash.fragments.EventRef",
                            this
                        );
                        this.getView().addDependent(this._valueHelpDialogPlant);
                    }
                    this._valueHelpDialogPlant.open();
                    
                },
                onCancel: function(oEvent){
                    this._valueHelpDialogPlant.close();
                },
                onEventReference: function(oEvent){
                    // var oDataModel = new ODataModel("/sap/opu/odata/sap/ZUI_LMD_DEMAND_VH_V2", true);
                    var tPath = "/RefEventValueHelp";
                    var oSuccess = function (oData) {
                        sap.ui.core.BusyIndicator.hide();
                        // debugger;
                        var modelData = new JSONModel();
                        modelData.setData(oData.results);
                        sap.ui.getCore().setModel(modelData, "EventRefModel");
        
                    }.bind(this);
                    var oError = function (error) {
                        sap.ui.core.BusyIndicator.hide();
                    }.bind(this);
                    sap.ui.core.BusyIndicator.show();
                    this.vhModel.read(tPath, {
                        success: oSuccess,
                        error: oError,
                        
                    }); 
    
    
                    if (!this._pDialog) {
                        this._pDialog = Fragment.load({
                            id: this.getView().getId(),
                            name: "ns.deloitte.freeman.r1074.ricef1074demplandash.fragments.EventRefVH",
                            controller: this
                        }).then(function (aDialog) {
                            //oDialog.setModel(this.getView().getModel("EventIDModel"), "EventIDModel");
                            return aDialog;
                        });
                    }
        
                    this._pDialog.then(function (aDialog) {
                        aDialog.open();
                    }.bind(this));
                },
                _handleEventREFValueHelpConfirm: function(oEvent){
                   var oSelectedREFID = oEvent.getParameter("selectedItem");
                    var sREFValue = oSelectedREFID.getTitle();
                    var data = this.getOwnerComponent().getModel("EventModel").getData();
                    data.RefEventId = sREFValue;
                    this.getOwnerComponent().getModel("EventModel").refresh();
                },
    
                onSave: function(oEvt){
                    var navData = this.getOwnerComponent().getModel("EventModel").getData();
                    var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
                    oRouter.navTo("object", {
                        eventId: navData.EventID,
                        refId: navData.RefEventId,
                        status: btoa(JSON.stringify(navData.Status))
                    });
                }
    

                   });
    });
