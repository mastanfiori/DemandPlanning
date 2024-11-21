sap.ui.define([
	"sap/ui/core/mvc/Controller",
	"sap/ui/model/odata/ODataModel",
	"sap/ui/model/json/JSONModel",
	"sap/ui/core/Fragment",
	"sap/ui/model/Filter",
	"sap/ui/model/FilterOperator",
	"../model/formatter",
	"sap/ui/export/Spreadsheet",
	"sap/ui/export/library",
	"sap/m/SearchField",
	"sap/ui/table/Column",
	"sap/m/Column",
	"sap/m/ColumnListItem",
	"sap/m/Label",
	"sap/m/Text",
	"sap/ui/model/Sorter",
	"sap/m/Token",
	"sap/ui/core/Element",
	"sap/m/p13n/Engine",
	"sap/m/TablePersoController",
	"ns/deloitte/freeman/r1074/ricef1074demplandash/model/MyPersoService"
	

], function (Controller, ODataModel, JSONModel, Fragment, Filter, FilterOperator, formatter, Spreadsheet, exportLibrary,
	SearchField, UIColumn, MColumn, ColumnListItem, Label, Text, Sorter, Token,
	Element, Engine, TablePersoController, MyPersoService) {
	"use strict";

	//Defect 419809 Start//

	//Defect 419809 End//
	var itemObj, i18nResourceModel;
	var EdmType = exportLibrary.EdmType;
	return Controller.extend("ns.deloitte.freeman.r1074.ricef1074demplandash.controller.Object", {
		formatter: formatter,
		_uniqueValues:{},
		onInit: function () {
			var oRouter = this.getOwnerComponent().getRouter();
			oRouter.getRoute("object").attachPatternMatched(this._onRoutePatternMatched, this);
			i18nResourceModel = this.getOwnerComponent().getModel("i18n").getResourceBundle();
			this.oModel = this.getOwnerComponent().getModel("oNewService");
			this.vhModel = this.getOwnerComponent().getModel("oVHService");
			this._oCustomMaterial = this.byId("multiInput33");
			//Defect 419809 Start//
			// this.createHeaderMenus();
			// this.sCurrentFilterValue = "";
			var filterInput = {
				"FilterInput": ""
			};
			this.getOwnerComponent().getModel("filterModel").setData(filterInput);

			this._oTPC = new TablePersoController({
				table: this.byId("itemtable"),
				persoService: MyPersoService
			}).activate();

			//Defect 419809 End//
			//11oct
			// this._registerForP13n();
			this._uniqueValues = {};
		},
		_onRoutePatternMatched: function (oEvent) {
			// debugger;
			this.EvenID = oEvent.getParameters().arguments.eventId;
			this.RefEventID = oEvent.getParameters().arguments.refId;
			if (this.RefEventID === "Empty") {
				this.RefEventID = "";
			}
			else {

			}
			// this.Status = JSON.parse(atob(oEvent.getParameter("arguments").status));
			this.Status = oEvent.getParameter("arguments").status;

			if (this.Status === "New" || this.Status === "In Progress" || this.Status === "Completed") {
				this.getView().byId("objAttribute7").setText(this.Status);
			}
			else {
				this.Status = JSON.parse(atob(oEvent.getParameter("arguments").status));
				this.getView().byId("objAttribute7").setText(this.Status);
			}

			//Edit and Save buttons Function
			if (this.Status === "New") {
				this.onNavigationCall();
				var displayedit = {
					"mode": "E",
					"comMode": "E",
					"editMode": "E"
				};
				this.getOwnerComponent().getModel("viewModel").setData(displayedit);
			} else if (this.Status === "In Progress") {
				this.onNavigationCom();
				var displayedit = {
					"mode": "D",
					"comMode": "E",
					"editMode": "D"
				};
				this.getOwnerComponent().getModel("viewModel").setData(displayedit);
			}
			else {
				this.onNavigationCom();
				var displayedit = {
					"mode": "D",
					"comMode": "D",
					"editMode": "D"
				};
				this.getOwnerComponent().getModel("viewModel").setData(displayedit);
			}
			// var oOdataModel = new ODataModel("/sap/opu/odata/sap/ZLMD_DEMAND_PLANNING_SRV", true);
			// var oPath = "/ETY_HEADERSet?$expand=HeaderToItemNav&$filter=Refeventid eq '00000001' and Eventid eq '00000002' and Status eq 'X";

		},

		onNavigationCall: function (oEvent) {
			var oPath = "/ETY_HEADERSet";
			var sFilters = [];
			sFilters.push(new sap.ui.model.Filter("Refeventid", sap.ui.model.FilterOperator.EQ, this.RefEventID));
			sFilters.push(new sap.ui.model.Filter("Eventid", sap.ui.model.FilterOperator.EQ, this.EvenID));
			sFilters.push(new sap.ui.model.Filter("Status", sap.ui.model.FilterOperator.EQ, 'X'));
			var payload = {};
			var oSuccess = function (oData) {
				// debugger;
				this.dummyfunction(oData);
				var percentage = oData.results[0].Compestorder;
				payload.Refeventid = oData.results[0].Refeventid;
				payload.Refeventdesc = oData.results[0].Refeventdesc;
				payload.Eventid = oData.results[0].Eventid;
				payload.Eventdesc = oData.results[0].Eventdesc;
				payload.ZZ1_EVENT_FACILITY = oData.results[0].ZZ1_EVENT_FACILITY;
				payload.PLFAZ = oData.results[0].PLFAZ;
				payload.ORT01 = oData.results[0].ORT01;
				payload.PLSEZ = oData.results[0].PLSEZ;
				payload.WERKS = oData.results[0].WERKS;
				payload.Name1 = oData.results[0].Name1;
				payload.Facilitydesc = oData.results[0].Facilitydesc;
				payload.Showcleardate = oData.results[0].Showcleardate;
				payload.Moveindate = oData.results[0].Moveindate;
				payload.Moveoutdate = oData.results[0].Moveoutdate;
				payload.Compestorder = oData.results[0].Compestorder;
				payload.Changeeventsize = oData.results[0].Changeeventsize;
				payload.Status = oData.results[0].Status;
				payload.LockFlag = oData.results[0].LockFlag;
				this.getView().byId("texttotalValue").setText("% of Completed Exhibitor Orders =  " + percentage + "");
				var ItemDataArray = [];
				var itemnewPush = [];
				for (var i = 0; i < oData.results[0].HeaderToItemNav.results.length; i++) {
					var itemObj = {
						"Refeventid": oData.results[0].HeaderToItemNav.results[i].Refeventid,
						"Matnr": oData.results[0].HeaderToItemNav.results[i].Matnr,
						"Matkl": oData.results[0].HeaderToItemNav.results[i].Matkl,
						"WGBEZ": oData.results[0].HeaderToItemNav.results[i].WGBEZ,
						"Extwg": oData.results[0].HeaderToItemNav.results[i].Extwg,
						"EWBEZ": oData.results[0].HeaderToItemNav.results[i].EWBEZ,
						"Matcattypedesc": oData.results[0].HeaderToItemNav.results[i].Matcattypedesc,
						"Matcattype": oData.results[0].HeaderToItemNav.results[i].Matcattype,
						"Owner": oData.results[0].HeaderToItemNav.results[i].Owner,
						"Maktx": oData.results[0].HeaderToItemNav.results[i].Maktx,
						"NewMaterial": oData.results[0].HeaderToItemNav.results[i].NewMaterial,
						"Color": oData.results[0].HeaderToItemNav.results[i].Color,
						"Histquantity": oData.results[0].HeaderToItemNav.results[i].Histquantity,
						"Currquantity": oData.results[0].HeaderToItemNav.results[i].Currquantity,
						"Estquantity": oData.results[0].HeaderToItemNav.results[i].Estquantity,
						"Uom": oData.results[0].HeaderToItemNav.results[i].Uom,
						"Matflag": oData.results[0].HeaderToItemNav.results[i].Matflag,
						"LockQuantity": oData.results[0].HeaderToItemNav.results[i].LockQuantity,
						"Surpquantity": oData.results[0].HeaderToItemNav.results[i].Surpquantity,
						"Opsquantity": oData.results[0].HeaderToItemNav.results[i].Opsquantity,
						"Roundedquantity": oData.results[0].HeaderToItemNav.results[i].Roundedquantity,
						"Rolloverreadydate": oData.results[0].HeaderToItemNav.results[i].Rolloverreadydate
					};
					ItemDataArray.push(itemObj);
					itemnewPush.push(itemObj);
				}
				payload.HeaderToItemNav = ItemDataArray;

				this.getOwnerComponent().getModel("ItemViewModel").setData(payload);
				this.onEventEndDate();
				this.onRolloverDate();
				// this.onEventCloseDate();
				var oCheckInViewModel = new JSONModel({
				});
				oCheckInViewModel.setData(itemnewPush);
				this.getView().setModel(oCheckInViewModel, "CheckInModel");
				var column1 = this.byId("CIitemColumn10");
				column1.setVisible(true);
				var column2 = this.byId("CIitemColumn11");
				column2.setVisible(false);
			}.bind(this);
			var oError = function (error) {

			}.bind(this);
			// debugger;


			this.oModel.read(oPath, {
				filters: sFilters,
				urlParameters: {
					"$expand": "HeaderToItemNav"
				},
				success: oSuccess,
				error: oError
			});
		},

		onNavigationCom: function (oEvent) {
			var oPath = "/ETY_HEADERSet";
			var sFilters = [];
			sFilters.push(new sap.ui.model.Filter("Refeventid", sap.ui.model.FilterOperator.EQ, this.RefEventID));
			sFilters.push(new sap.ui.model.Filter("Eventid", sap.ui.model.FilterOperator.EQ, this.EvenID));
			sFilters.push(new sap.ui.model.Filter("Status", sap.ui.model.FilterOperator.EQ, 'X'));
			var payload = {};
			var oSuccess = function (oData) {
				// debugger;
				this.dummyfunction(oData);
				var percentage = oData.results[0].Compestorder;
				payload.Refeventid = oData.results[0].Refeventid;
				payload.Refeventdesc = oData.results[0].Refeventdesc;
				payload.Eventid = oData.results[0].Eventid;
				payload.Eventdesc = oData.results[0].Eventdesc;
				payload.ZZ1_EVENT_FACILITY = oData.results[0].ZZ1_EVENT_FACILITY;
				payload.PLFAZ = oData.results[0].PLFAZ;
				payload.ORT01 = oData.results[0].ORT01;
				payload.PLSEZ = oData.results[0].PLSEZ;
				payload.WERKS = oData.results[0].WERKS;
				payload.Name1 = oData.results[0].Name1;
				payload.Facilitydesc = oData.results[0].Facilitydesc;
				payload.Showcleardate = oData.results[0].Showcleardate;
				payload.Moveindate = oData.results[0].Moveindate;
				payload.Moveoutdate = oData.results[0].Moveoutdate;
				payload.Compestorder = oData.results[0].Compestorder;
				payload.Changeeventsize = oData.results[0].Changeeventsize;
				payload.Status = oData.results[0].Status;
				payload.LockFlag = oData.results[0].LockFlag;
				this.getView().byId("texttotalValue").setText("% of Completed Exhibitor Orders =  " + percentage + "");
				var ItemDataArray = [];
				var itemnewPush = [];
				for (var i = 0; i < oData.results[0].HeaderToItemNav.results.length; i++) {
					var itemObj = {
						"Refeventid": oData.results[0].HeaderToItemNav.results[i].Refeventid,
						"Matnr": oData.results[0].HeaderToItemNav.results[i].Matnr,
						"Matkl": oData.results[0].HeaderToItemNav.results[i].Matkl,
						"WGBEZ": oData.results[0].HeaderToItemNav.results[i].WGBEZ,
						"Extwg": oData.results[0].HeaderToItemNav.results[i].Extwg,
						"EWBEZ": oData.results[0].HeaderToItemNav.results[i].EWBEZ,
						"Matcattypedesc": oData.results[0].HeaderToItemNav.results[i].Matcattypedesc,
						"Matcattype": oData.results[0].HeaderToItemNav.results[i].Matcattype,
						"Owner": oData.results[0].HeaderToItemNav.results[i].Owner,
						"Maktx": oData.results[0].HeaderToItemNav.results[i].Maktx,
						"NewMaterial": oData.results[0].HeaderToItemNav.results[i].NewMaterial,
						"Color": oData.results[0].HeaderToItemNav.results[i].Color,
						"Histquantity": oData.results[0].HeaderToItemNav.results[i].Histquantity,
						"Currquantity": oData.results[0].HeaderToItemNav.results[i].Currquantity,
						"Estquantity": oData.results[0].HeaderToItemNav.results[i].Estquantity,
						"Uom": oData.results[0].HeaderToItemNav.results[i].Uom,
						"Matflag": oData.results[0].HeaderToItemNav.results[i].Matflag,
						"LockQuantity": oData.results[0].HeaderToItemNav.results[i].LockQuantity,
						"Surpquantity": oData.results[0].HeaderToItemNav.results[i].Surpquantity,
						"Opsquantity": oData.results[0].HeaderToItemNav.results[i].Opsquantity,
						"Roundedquantity": oData.results[0].HeaderToItemNav.results[i].Roundedquantity,
						"Rolloverreadydate": oData.results[0].HeaderToItemNav.results[i].Rolloverreadydate
					};
					ItemDataArray.push(itemObj);
					itemnewPush.push(itemObj);
				}
				payload.HeaderToItemNav = ItemDataArray;
				let qtyDeleteArray = oData.results[0].HeaderToItemNav.results;
				let qtyToRemove = "0.000";
				qtyDeleteArray = qtyDeleteArray.filter(item => item.Estquantity !== qtyToRemove)
				payload.HeaderToItemNav = qtyDeleteArray;
				this.getOwnerComponent().getModel("ItemViewModel").setData(payload);
				this.onEventEndDate();
				this.onRolloverDate();
				// this.onEventCloseDate();
				var oCheckInViewModel = new JSONModel({
				});
				oCheckInViewModel.setData(itemnewPush);
				this.getView().setModel(oCheckInViewModel, "CheckInModel");
				var column1 = this.byId("CIitemColumn10");
				column1.setVisible(false);
				var column2 = this.byId("CIitemColumn11");
				column2.setVisible(true);
			}.bind(this);
			var oError = function (error) {

			}.bind(this);
			// debugger;


			this.oModel.read(oPath, {
				filters: sFilters,
				urlParameters: {
					"$expand": "HeaderToItemNav"
				},
				success: oSuccess,
				error: oError
			});
		},
		onEventEndDate: function () {
			var payload = this.getOwnerComponent().getModel("ItemViewModel").getData();
			if (payload.PLSEZ === "" || payload.PLSEZ === null || payload.PLSEZ === undefined) {
				payload.PLSEZ = new Date();
			}
			this.getOwnerComponent().getModel("ItemViewModel").refresh();
		},

		onRolloverDate: function (oEvent) {
			var payload = this.getOwnerComponent().getModel("ItemViewModel").getData();
			// debugger;
			for (var i = 0; i < payload.HeaderToItemNav.length; i++) {
				if (payload.HeaderToItemNav[i].Rolloverreadydate === null || payload.HeaderToItemNav[i].Rolloverreadydate === undefined || payload.HeaderToItemNav[i].Rolloverreadydate === "") {
					payload.HeaderToItemNav[i].Rolloverreadydate = new Date();
				}
			}
			this.getOwnerComponent().getModel("ItemViewModel").refresh();

		},

		onEventCloseDate: function (oEvent) {
			var payload = this.getOwnerComponent().getModel("ItemViewModel").getData();
			if (payload.Showcleardate === "" || payload.Showcleardate === null || payload.Showcleardate === undefined) {
				payload.Showcleardate = new Date();
			}
			this.getOwnerComponent().getModel("ItemViewModel").refresh();
		},

		onRebindItemTable: function () {
			// debugger;
			// this.getOwnerComponent().getModel("ItemViewModel").refresh();
			this.getView().byId("itemtable").getModel("ItemViewModel").refresh();
		},
		onAfterRendering: function () {
			// this.buttonPress();
		},

		dummyfunction(data) {
			var itemarray = data;
			this.Array = itemarray;

			// this.array = this.getOwnerComponent().getModel("cancelModel").setData(itemarray);
		},

		onPressEdit: function (oEvent) {
			// debugger;
			var edit = this.getOwnerComponent().getModel("viewModel").getData();

			//POC for date Calculation
			var data = this.getOwnerComponent().getModel("ItemViewModel").getData();
			var date2 = data.PLSEZ;
			var date3 = new Date(date2);
			var year1 = date3.getFullYear();
			var month1 = (date3.getMonth() + 1).toString().padStart(2, '0');
			var day1 = date3.getDate().toString().padStart(2, '0');
			var formattedDate2 = `${year1}-${month1}-${day1}`;
			var endDate = new Date(formattedDate2);


			var date = new Date();
			var year = date.getFullYear();
			var month = (date.getMonth() + 1).toString().padStart(2, '0');
			var day = date.getDate().toString().padStart(2, '0');
			var formattedDate = `${year}-${month}-${day}`;
			var todaydate = new Date(formattedDate);

			var timedifference = todaydate - endDate;

			this.daysdifference = timedifference / (1000 * 60 * 60 * 24);

			//POC
			if (this.Status === "Completed") {
				var that = this;

				sap.m.MessageBox.warning("Demand Planning is completed. Do you want to Proceed. ", {
					actions: [sap.m.MessageBox.Action.YES, sap.m.MessageBox.Action.NO],
					onClose: function (oAction) {
						if (oAction === sap.m.MessageBox.Action.YES) {
							that.onEditCall();
							if (that.daysdifference > 10) {
								var edit = that.getOwnerComponent().getModel("viewModel").getData();
								edit.mode = "E";
								edit.comMode = "E";
								edit.editMode = "D";
								that.getOwnerComponent().getModel("viewModel").refresh();
							}
							else {
								var edit = that.getOwnerComponent().getModel("viewModel").getData();
								edit.mode = "E";
								edit.comMode = "E";
								edit.editMode = "E";
								that.getOwnerComponent().getModel("viewModel").refresh();
							}

						}

					}
				});
			}
			else if (this.Status === "In Progress") {
				var that = this;
				that.onEditCall();
				if (this.daysdifference > 10) {
					var edit = that.getOwnerComponent().getModel("viewModel").getData();
					edit.mode = "E";
					edit.comMode = "E";
					edit.editMode = "D";
					that.getOwnerComponent().getModel("viewModel").refresh();
				}
				else {
					var edit = that.getOwnerComponent().getModel("viewModel").getData();
					edit.mode = "E";
					edit.comMode = "E";
					edit.editMode = "E";
					that.getOwnerComponent().getModel("viewModel").refresh();
				}

			}
			else {
				var that = this;
				that.onEditCall();
				var edit = that.getOwnerComponent().getModel("viewModel").getData();
				edit.mode = "E";
				edit.comMode = "E";
				edit.editMode = "E";
				that.getOwnerComponent().getModel("viewModel").refresh();
			}

		},

		onEditCall: function () {
			// debugger;
			sap.ui.core.BusyIndicator.show();
			var obj = this.getOwnerComponent().getModel("ItemViewModel").getData();
			var EventID = obj.Eventid;
			var RefEventID = obj.Refeventid;
			var Status = "X";
			var oPath = "/ETY_HEADERSet";
			var sFilters = [];
			sFilters.push(new sap.ui.model.Filter("Refeventid", sap.ui.model.FilterOperator.EQ, RefEventID));
			sFilters.push(new sap.ui.model.Filter("Eventid", sap.ui.model.FilterOperator.EQ, EventID));
			sFilters.push(new sap.ui.model.Filter("Status", sap.ui.model.FilterOperator.EQ, 'X'));
			// var payload={};
			var oSuccess = function (oData) {
				// debugger;
				obj.HeaderToItemNav = oData.results[0].HeaderToItemNav.results;
				this.getOwnerComponent().getModel("ItemViewModel").refresh();
				this.onEventEndDate();
				this.onRolloverDate();
				var column1 = this.byId("CIitemColumn10");
				column1.setVisible(true);
				var column2 = this.byId("CIitemColumn11");
				column2.setVisible(false);
				sap.ui.core.BusyIndicator.hide();
			}.bind(this);
			var oError = function (error) {
				sap.ui.core.BusyIndicator.hide();
			}.bind(this);

			this.oModel.read(oPath, {
				filters: sFilters,
				urlParameters: {
					"$expand": "HeaderToItemNav"
				},
				success: oSuccess,
				error: oError
			});

		},

		onPressCancel: function (oEvt) {
			// debugger;
			var obj = this.getOwnerComponent().getModel("ItemViewModel").getData().HeaderToItemNav;
			var canceldata = this.Array;
			var obj2 = this.getView().getModel("CheckInModel").getData();
			if (this.Array.results[0].HeaderToItemNav.results.length !== obj2.length) {
				obj2 = this.Array.results[0].HeaderToItemNav.results;
				this.getOwnerComponent().getModel("ItemViewModel").getData().HeaderToItemNav = obj2;
				this.getOwnerComponent().getModel("ItemViewModel").refresh();
				var edit = this.getOwnerComponent().getModel("viewModel").getData();
				edit.mode = "D";
				edit.comMode = "E";
				edit.editMode = "D";
				this.getOwnerComponent().getModel("viewModel").refresh();
				var column1 = this.byId("CIitemColumn10");
				column1.setVisible(false);
				var column2 = this.byId("CIitemColumn11");
				column2.setVisible(true);
			}
			else {
				this.getOwnerComponent().getModel("ItemViewModel").getData().HeaderToItemNav = obj2;
				// this.getOwnerComponent().getModel("ItemViewModel").getData().HeaderToItemNav = this.array;
				this.getOwnerComponent().getModel("ItemViewModel").refresh();
				var edit = this.getOwnerComponent().getModel("viewModel").getData();
				edit.mode = "D";
				edit.comMode = "E";
				edit.editMode = "D";
				this.getOwnerComponent().getModel("viewModel").refresh();
				var column1 = this.byId("CIitemColumn10");
				column1.setVisible(false);
				var column2 = this.byId("CIitemColumn11");
				column2.setVisible(true);
			}

			// var cancel = this.getOwnerComponent().getModel("viewModel").getData();
			// cancel.mode = "D";
			// this.getOwnerComponent().getModel("viewModel").refresh();

		},
		onPressSave: function (oEvt) {
			var payloadData = this.getOwnerComponent().getModel("ItemViewModel").getData();
			payloadData.Status = "X";
			if (payloadData.Showcleardate === "" || payloadData.Showcleardate === null || payloadData.Showcleardate === undefined) {
				payloadData.Showcleardate = new Date();
			}
			else {

			}
			// this.getOwnerComponent().getModel("ItemViewModel").refresh();
			// var oOdataModel = new ODataModel("/sap/opu/odata/sap/ZLMD_DEMAND_PLANNING_SRV", true);
			var sPath = "/ETY_HEADERSet";
			sap.ui.core.BusyIndicator.show();


			var oSuccess = function (oData) {
				// debugger;

				if (oData.Status === "S") {
					sap.m.MessageBox.success("Data Saved Successfully");
					let qtyDeleteArray = oData.HeaderToItemNav.results
					let qtyToRemove = "0.000";
					qtyDeleteArray = qtyDeleteArray.filter(item => item.Estquantity !== qtyToRemove)
					payloadData.HeaderToItemNav = qtyDeleteArray;
					var cancel = this.getOwnerComponent().getModel("viewModel").getData();
					cancel.mode = "D";
					cancel.comMode = "E";
					cancel.editMode = "D";
					this.getOwnerComponent().getModel("viewModel").refresh();
					this.getView().byId("objAttribute7").setText("In Progress");
					this.Status = "In Progress";
					var column1 = this.byId("CIitemColumn10");
					column1.setVisible(false);
					var column2 = this.byId("CIitemColumn11");
					column2.setVisible(true);
					sap.ui.core.BusyIndicator.hide();
				}
				else {
					sap.ui.core.BusyIndicator.hide();
					sap.m.MessageBox.success("Data not Saved Successfully")
				}
				// sap.ui.core.BusyIndicator.hide();
				// this.Array = this.getOwnerComponent().getModel("ItemViewModel").getData().HeaderToItemNav;

			}.bind(this);
			var oError = function (error) {
				sap.ui.core.BusyIndicator.hide();
				sap.m.MessageBox.error("Error occured due to Date field")
				// sap.ui.core.BusyIndicator.hide();

			}.bind(this);
			this.oModel.create(sPath, payloadData, {
				success: oSuccess,
				error: oError
			});

		},

		
		_onNewMaterial: function (oEvent) {
			if (!this._mDialog) {
				this._mDialog = sap.ui.xmlfragment("ns.deloitte.freeman.r1074.ricef1074demplandash.fragments.MaterialVH", this);
				this.getView().addDependent(this._mDialog);
			}

			this._mDialog.open();
		},

		onMaterialValueChange: function (oEvent) {
			// debugger;
			var selectedItem = oEvent.getSource().getAggregation("items"),
				oSelectedItem = oEvent.getParameter("listItem");
			var selectMaterial = oEvent.getParameter("listItem").getBindingContext("oVHService").getObject().Material;
			var payloadData = this.getOwnerComponent().getModel("ItemViewModel").getData().HeaderToItemNav;
			for (var j = 0; j < payloadData.length; j++) {
				if (selectMaterial === payloadData[j].Matnr) {
					// selectedItem.setSelected(false);
					// selectedItem.setSelectedItem(oSelectedItem, false); 
					//selectMaterial.removeSelectionInterval(selectedIndex,selectedIndex);
					oEvent.getParameter("listItem").setSelected(false);
					sap.m.MessageToast.show(selectMaterial + "   is already exsists in Demand Planning Table.")
				}
				else {

				}
			}


		},
		onValueHelpEventDes: function (oEvt) {
			var oBinding = oEvt.getSource().getBinding("items");
			oBinding.filter([]);
			var MaterialArr = [];
			var oMultiInput = this.byId("multiInput33");
			var aContexts = oEvt.getParameter("selectedContexts");
			if (aContexts && aContexts.length > 0) {
				aContexts.forEach(function (oSelectedItem) {
					oMultiInput.addToken(new Token({
						text: oSelectedItem.getObject().Material
					}));
				});
			}
			this._onPost(MaterialArr);
		},
		onValueHelpEventDesSearch: function (oEvent) {
			var Material = oEvent.getParameters().value;
			var matFilter = new sap.ui.model.Filter(
				"Material",
				sap.ui.model.FilterOperator.Contains, Material
			);
			var matdescFilter = new sap.ui.model.Filter(
				"Description",
				sap.ui.model.FilterOperator.Contains, Material
			);
			var combFilter = new sap.ui.model.Filter({
				filters: [matFilter, matdescFilter],
				and: false
			});

			oEvent.getSource().getBinding("items").filter([combFilter]);
		},

		//on Material Value help Post Function
		_onPost: function (oEvent) {
			// debugger;
			var header = this.getOwnerComponent().getModel("ItemViewModel").getData();
			var obj = this.getOwnerComponent().getModel("ItemViewModel").getData().HeaderToItemNav;
			var matData = this.getOwnerComponent().getModel("MatModel").getData();
			var Material = matData.material;
			var eventid = header.Eventid;
			var dFilters = [];
			var rSelectedItems = this._oCustomMaterial.getTokens();
			rSelectedItems.forEach(function (oSelectedItem) {
				dFilters.push(
					new Filter(
						"material",
						FilterOperator.EQ,
						oSelectedItem.getText()
					)

				);
			});
			dFilters.push(new sap.ui.model.Filter("eventid", sap.ui.model.FilterOperator.EQ, eventid));
			// var combFilter = new sap.ui.model.Filter({
			// 	filters:dFilters,
			// 	and:true
			// })
			var dPath = "/AddMaterial";
			var sFilters = [];
			sFilters.push(new sap.ui.model.Filter("material", sap.ui.model.FilterOperator.EQ, Material));
			sFilters.push(new sap.ui.model.Filter("eventid", sap.ui.model.FilterOperator.EQ, eventid));
			var oSuccess = function (oData) {
				// debugger;
				for (var i = 0; oData.results.length > i; i++) {
					var arr = {
						"Refeventid": "00000001",
						"Matnr": oData.results[i].material,
						"Matkl": oData.results[i].MaterialCat,
						"WGBEZ": oData.results[i].wgbez,
						"Extwg": oData.results[i].MatSubCat,
						"EWBEZ": oData.results[i].ewbez,
						"Matcattype": oData.results[i].MatCatType,
						// "Attyp":oData.results[0].MaterialCat,
						"Owner": oData.results[i].Owner,
						"Maktx": oData.results[i].Description,
						"NewMaterial": "X",
						"Color": oData.results[i].Color,
						"Histquantity": "0.000",
						"Currquantity": "0.000",
						"Estquantity": "0.000",
						"Uom": oData.results[i].Uom,
						"Matflag": "",
						"LockQuantity": "0000",
						"Surpquantity": oData.results[i].SurpQuantity,
						"Opsquantity": oData.results[i].OpsQuantity,
						"Roundedquantity": oData.results[i].RoundQuantity,
						"Rolloverreadydate": oData.results[i].Rolloverdate

					};
					if (arr.Rolloverreadydate === null) {
						arr.Rolloverreadydate = new Date();
					}
					// obj.push(arr);
					obj.unshift(arr);
				}

				this.getOwnerComponent().getModel("ItemViewModel").refresh();
				this.onRebindItemTable();
				// this._onCancel();
			}.bind(this);
			var oError = function (error) {
			}.bind(this);
			// sap.ui.core.BusyIndicator.show();
			this.vhModel.read(dPath, {
				success: oSuccess,
				error: oError,
				filters: dFilters

			});
		},

		//On material Value help confirm
		_handleMaterialVHValueHelpConfirm: function (oEvent) {
			// debugger;
			var oSelectedMat = oEvent.getParameter("selectedItem");
			var sMatValue = oSelectedMat.getTitle();
			// var oSelectedObject = oEvt.getParameters().selectedContexts[0].getObject()
			var material = this.getOwnerComponent().getModel("MatModel").getData();
			material.material = sMatValue;
			this.getOwnerComponent().getModel("MatModel").refresh();
		},
		//on Material Value help Search
		_handleMaterialVHValueHelpSearch: function (oEvt) {
			var sValue = oEvt.getParameters().value;
			var oFilter3 = new sap.ui.model.Filter(
				"material",
				sap.ui.model.FilterOperator.Contains, sValue
			);
			var oFilter4 = new sap.ui.model.Filter(
				"Description",
				sap.ui.model.FilterOperator.Contains, sValue
			);
			var combFilter = new sap.ui.model.Filter({
				filters: [oFilter3, oFilter4],
				and: false
			});

			oEvt.getSource().getBinding("items").filter([combFilter]);

		
		},


		//on Item Row Data selection
		onRowSelectionitem: function (oEvt) {
			var selectedItems = oEvt.getSource().getSelectedIndices();
		},
		//on Save Planning Data Function
		_onSaveData: function (oEvent) {
			// debugger;
			var data = this.getOwnerComponent().getModel("ItemViewModel").getData();
			data.Status = "";
			// data.HeaderToItemNav.Matflag = "X";
			this.getOwnerComponent().getModel("ItemViewModel").refresh();

			var sPath = "/ETY_HEADERSet";
			var oSuccess = function (oData) {
				// debugger;
				if (oData.Status === "S") {
					sap.m.MessageBox.success("Demand Planning is Completed.")
					var that = this;
					var edit = that.getOwnerComponent().getModel("viewModel").getData();
					edit.mode = "D";
					edit.comMode = "D";
					edit.editMode = "D";
					that.getOwnerComponent().getModel("viewModel").refresh();
					this.getView().byId("objAttribute7").setText("Completed");
					this.Status = "Completed";
				}
				// sap.ui.core.BusyIndicator.hide();
				// this.Array = this.getOwnerComponent().getModel("ItemViewModel").getData().HeaderToItemNav;
			}.bind(this);
			var oError = function (error) {
				// sap.ui.core.BusyIndicator.hide();

			}.bind(this);
			this.oModel.create(sPath, data, {
				success: oSuccess,
				error: oError
			});



		},
		onQtyChange: function (oEvt) {
			var qtyValue = oEvt.getSource().getValue();
			var objData = this.getOwnerComponent().getModel("ItemViewModel").getData();
			objData.HeaderToItemNav.Estquantity = qtyValue;
			this.getOwnerComponent().getModel("ItemViewModel").refresh();
		},
		onExport: function (oEvent) {
			var aCols, oBinding, oSettings, oSheet, oTable;

			oTable = this.byId("itemtable");
			// oBinding = oTable.getBinding("rows");
			oBinding = oTable.getBinding('items');
			// debugger;
			aCols = this.createColumnConfig();

			oSettings = {
				workbook: { columns: aCols },
				dataSource: oBinding
			};

			oSheet = new Spreadsheet(oSettings);
			oSheet.build()
				.then(function () {
					sap.m.MessageToast.show('Spreadsheet export has finished');
				}).finally(function () {
					oSheet.destroy();
				});
		},
		createColumnConfig: function (oEvt) {
			var aCols = [];

			aCols.push({
				label: 'Material',
				property: 'Matnr',
				type: EdmType.String
			});
			aCols.push({
				label: 'Material Description',
				property: 'Maktx',
				type: EdmType.String
			});
			aCols.push({
				label: 'Color',
				property: 'Color',
				type: EdmType.String
			});


			aCols.push({
				label: 'Material Sub Category',
				type: EdmType.String,
				property: 'Extwg'
			});

			aCols.push({
				label: 'Material Sub Category Description',
				property: 'EWBEZ',
				type: EdmType.String
			});

			aCols.push({
				label: 'Material Category',
				property: 'Matkl',
				type: EdmType.String
			});

			aCols.push({
				label: 'Material Category Description',
				property: 'WGBEZ',
				type: EdmType.String
			});
			aCols.push({
				label: 'Material Category Type',
				property: 'Matcattype',
				type: EdmType.String
			});
			aCols.push({
				label: 'Owner',
				property: 'Owner',
				type: EdmType.String
			});


			aCols.push({
				label: 'Historical Usage Quantity',
				property: 'Histquantity',
				type: EdmType.Number

			});

			aCols.push({
				label: 'Current Order Quantity',
				property: 'Currquantity',
				type: EdmType.Number
			});
			aCols.push({
				label: 'Current Year Estimated Demand',
				property: 'Estquantity',
				type: EdmType.Number
			});
			aCols.push({
				label: 'Forecast Lock Quantity',
				property: 'LockQuantity',
				type: EdmType.Number
			});
			aCols.push({
				label: 'Operation Support Quantity',
				property: 'Surpquantity',
				type: EdmType.Number

			});
			aCols.push({
				label: 'Surplus Quantity',
				property: 'Opsquantity',
				type: EdmType.Number
			});
			aCols.push({
				label: 'Rounded Final Quantity',
				property: 'Roundedquantity',
				type: EdmType.Number
			});
			aCols.push({
				label: 'Rollover Ready Date',
				property: 'Rolloverreadydate',
				type: EdmType.Date
			});

			return aCols;
		},

		buttonPress: function (oEvent) {
			var oView = this.getView(),
				oTable = this.getView().byId("itemtable"),
				sColumnCount = 2 || 0,
				iColumnCount = parseInt(sColumnCount),
				iTotalColumnCount = oTable.getColumns().length;
			if (iColumnCount > iTotalColumnCount) {
				iColumnCount = iTotalColumnCount;
				oView.byId("inputColumn").setValue(iTotalColumnCount);
				sap.m.MessageBox.show("Fixed column count exceeds the total column count. Value in column count input got updated.");
			}
			oTable.setFixedColumnCount(iColumnCount);

		},

		//Defect 419809 Start//
		onColumnPress: function (oEvent) {
			debugger;
			var oTable = this.byId("itemtable");
			var oBinding = oTable.getBinding("items");
			var filInput = this.getOwnerComponent().getModel("filterModel").getData();
			var sCurrentFilterValue = filInput.FilterInput;
			// var sColumnKey = oEvent.getSource().getCustomData()[0].getValue();
			var aCustomData = oEvent.getSource().getCustomData();
			var sColumnKey;
			aCustomData.forEach(function (oCustomData) {
				if (oCustomData.getKey() === "p13nData") {
					var sColumnKeyString = oCustomData.getValue();
					var oColumnKeyObject = JSON.parse(sColumnKeyString);
					sColumnKey = oColumnKeyObject.columnKey;
				}
			});
			var oColumnHeaderMenu = new sap.m.ActionSheet({
				buttons: [
					new sap.m.Button({
						text: "Sort Ascending",
						press: function () {
							var oSorter = new sap.ui.model.Sorter("ItemViewModel>" + sColumnKey, false); // Ascending 
							oBinding.sort(oSorter);
							oColumnHeaderMenu.close();
						}
					}),
					new sap.m.Button({
						text: "Sort Descending",
						press: function () {
							var oSorter = new sap.ui.model.Sorter("ItemViewModel>" + sColumnKey, true); // Descending 
							oBinding.sort(oSorter);
							oColumnHeaderMenu.close();
						}
					}),
					new sap.m.Button({
						text: "Filter...",
						press: function () {
							oColumnHeaderMenu.close();
							var oFilterDialog = new sap.m.Dialog({
								title: "Filter by " + sColumnKey,
								content: [
									new sap.m.Input({
										placeholder: "Enter filter value",
										value: sCurrentFilterValue, // Set the input value to the current filter value
										liveChange: function (oEvent) {
											var sValue = oEvent.getParameter("value");// Create a filter
											var aFilters = [];
											if (sValue) {
												var oFilter = new sap.ui.model.Filter({
													path: sColumnKey,
													operator: sap.ui.model.FilterOperator.Contains, // Adjust this operator if necessary
													value1: sValue
												});
												aFilters.push(oFilter);
											}// Apply the filter
											oBinding.filter(aFilters);
											// Store the current filter value
											filInput.FilterInput = sValue;
											this.getOwnerComponent().getModel("filterModel").refresh();
										}
									})
								],
								beginButton: new sap.m.Button({
									text: "Close",
									press: function () {
										oFilterDialog.close();
									}
								})
							});
							oFilterDialog.open();
						}
					})
				]
			});
			oColumnHeaderMenu.openBy(oEvent.getSource()); // Open ActionSheet next to the column header
		},
		openPersoDialog: function (oEvt) {
			this._oTPC.openDialog();
		},
		

		handleSortButtonPressed: function () {
			if (!this._oDialogSort) {
				this.loadFragment({
					name: "ns.deloitte.freeman.r1074.ricef1074demplandash.fragments.Sort"
				}).then(function(oDialog) {
					this._oDialogSort = oDialog;  
					this.getView().addDependent(this._oDialogSort);          
					oDialog.open();
					
					

				}.bind(this));
			} 
			else {
				this._oDialogSort.open();
				
			}
		},
		handleFilterButtonPressed: function(oEvent){
			this.getOwnerComponent().getModel("ItemViewModel").getData();
			this._resetUniqueValues();
			this._prepareFilterItems();
			if (!this._oDialogFilter) {
				this.loadFragment({
					name: "ns.deloitte.freeman.r1074.ricef1074demplandash.fragments.Filter"
				}).then(function(oDialog) {
					this._oDialogFilter = oDialog;  
					this.getView().addDependent(this._oDialogFilter);   
					      
					oDialog.open();
					
					

				}.bind(this));
			} 
			else {
				this._oDialogFilter.open();
				
			}
		},

		handleSortDialogConfirm: function (oEvent) {
			var oTable = this.byId("itemtable"),
				mParams = oEvent.getParameters(),
				oBinding = oTable.getBinding("items"),
				sPath,
				bDescending;
				// oSorter,
				// aSorters = [];

			sPath = mParams.sortItem.getKey();
			bDescending = mParams.sortDescending;
			// aSorters.push(new Sorter(sPath, bDescending));
			var oSorter = new sap.ui.model.Sorter(sPath,bDescending,false,function(a,b){
				return parseFloat(a)- parseFloat(b);
			});

			oBinding.sort(oSorter);
			
		},
		handleFilterDialogConfirm: function(oEvent){
			var oTable = this.byId("itemtable"),
        mParams = oEvent.getParameters(),
        oBinding = oTable.getBinding("items"),
        aFilters =[];
        if(mParams.filterItems.length>0)
        {
       
        mParams.filterItems.forEach(function(oItem) {
          var Value = oItem.getText(),
            sPath = oItem.getKey(),
            oFilter = new Filter(sPath,FilterOperator.EQ, Value);
          aFilters.push(oFilter);
        });
        }
 
     
 
 
      // apply filter settings
      oBinding.filter(aFilters);
	
		},
		_resetUniqueValues: function(){
			this._uniqueValues={};
		},
		_prepareFilterItems: function(oEvt){
			debugger;
			var oModel = this.getView().getModel("ItemViewModel"); 
			var aData = oModel.getProperty("/HeaderToItemNav");
			 // Define the fields to process 
			 var aFilterFields = ["Matnr", "Maktx", "Color", "Extwg", "EWBEZ", "WGBEZ", "Owner", "Uom","Histquantity","Currquantity","Estquantity",
				"LockQuantity","Surpquantity","Opsquantity","Roundedquantity","Rolloverreadydate"]; 
			 var oUniqueItems = {}; 
			 // Loop through each filter field to collect unique values 
			 aFilterFields.forEach(function(field) {
				 oUniqueItems[field] = {}; // Initialize unique values for this field 
				 aData.forEach(function(item) { 
					if (item[field] && !oUniqueItems[field][item[field]])
						 {
							 oUniqueItems[field][item[field]] = true; 
							 // Mark as unique
							  } 
							});
						 }); 
						 // Prepare arrays for each field to bind to the model 
						 var aUniqueModels = {}; 
						 aFilterFields.forEach(function(field) {
							 aUniqueModels[field] = Object.keys(oUniqueItems[field]).map(function(key) {
								 return { [field]: key }; // Construct object to bind 
								 }); 
								}); // Set processed unique items back to the model or a new model 
								var oUniqueModel= new sap.ui.model.json.JSONModel(aUniqueModels);
								this.getView().setModel(oUniqueModel,"UniqueItemsModel");
		},
		formatFilter: function(sValue){
			return formatter.filterUniqueAndNonEmptyData(sValue, this._uniqueValues);
		}

		
	});

});