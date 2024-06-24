sap.ui.define([
	"sap/ui/core/mvc/Controller",
	"sap/ui/model/odata/ODataModel",
	"sap/ui/model/json/JSONModel",
	"sap/ui/core/Fragment",
	"sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
	"../model/formatter",
	"sap/ui/export/Spreadsheet",
	"sap/ui/export/library"
], function(Controller,ODataModel,JSONModel,Fragment,Filter,FilterOperator,formatter,Spreadsheet,exportLibrary) {
	"use strict";
	var itemObj;
	var EdmType = exportLibrary.EdmType;
	return Controller.extend("ns.deloitte.freeman.r1074.ricef1074demplandash.controller.Object", {
		formatter: formatter,
		onInit: function() {
			var oRouter = this.getOwnerComponent().getRouter();
			oRouter.getRoute("object").attachPatternMatched(this._onRoutePatternMatched, this);
			this.oModel = this.getOwnerComponent().getModel("oNewService");
			this.vhModel = this.getOwnerComponent().getModel("oVHService");
		},
		_onRoutePatternMatched: function(oEvent){
			// debugger;
			var EvenID = oEvent.getParameters().arguments.eventId;
			this.RefEventID = oEvent.getParameters().arguments.refId;
			// this.Status = JSON.parse(atob(oEvent.getParameter("arguments").status));
			this.Status = oEvent.getParameter("arguments").status;

			if(this.Status === "New" || this.Status === "In Progress" || this.Status === "Completed"){
				this.getView().byId("objAttribute7").setText(this.Status);
			}
			else{
				this.Status = JSON.parse(atob(oEvent.getParameter("arguments").status));
				this.getView().byId("objAttribute7").setText(this.Status);
			}
			
			//Edit and Save buttons Function
			if(this.Status === "New"){
				var displayedit={
					"mode": "E",
					"comMode": "E"
				};
				this.getOwnerComponent().getModel("viewModel").setData(displayedit);
			}else if(this.Status === "In Progress"){
				var displayedit={
					"mode": "D",
					"comMode": "E"
				};
				this.getOwnerComponent().getModel("viewModel").setData(displayedit);
			}
			else{
				var displayedit={
					"mode": "D",
					"comMode": "D"
				};
				this.getOwnerComponent().getModel("viewModel").setData(displayedit);
			}
			// var oOdataModel = new ODataModel("/sap/opu/odata/sap/ZLMD_DEMAND_PLANNING_SRV", true);
			// var oPath = "/ETY_HEADERSet?$expand=HeaderToItemNav&$filter=Refeventid eq '00000001' and Eventid eq '00000002' and Status eq 'X";
			var oPath = "/ETY_HEADERSet";
			var sFilters = [];
			sFilters.push(new sap.ui.model.Filter("Refeventid", sap.ui.model.FilterOperator.EQ, this.RefEventID));
			sFilters.push(new sap.ui.model.Filter("Eventid", sap.ui.model.FilterOperator.EQ, EvenID));
			sFilters.push(new sap.ui.model.Filter("Status", sap.ui.model.FilterOperator.EQ, 'X'));
			var payload={};
			var oSuccess = function (oData) {
				
				this.dummyfunction(oData);
				var percentage = oData.results[0].Compestorder;
				payload.Refeventid = oData.results[0].Refeventid;
				payload.Refeventdesc = oData.results[0].Refeventdesc;
				payload.Eventid = oData.results[0].Eventid;
				payload.Eventdesc = oData.results[0].Eventdesc;
				payload.ZZ1_EVENT_FACILITY = oData.results[0].ZZ1_EVENT_FACILITY;
				payload.PLFAZ = oData.results[0].PLFAZ;
				payload.PLSEZ = oData.results[0].PLSEZ;
				payload.WERKS = oData.results[0].WERKS;
				payload.Compestorder = oData.results[0].Compestorder;
				payload.Changeeventsize = oData.results[0].Changeeventsize;
				payload.Status = oData.results[0].Status;
				payload.LockFlag = oData.results[0].LockFlag;
				this.getView().byId("texttotalValue").setText("% of Completed Exhibitor Orders =  " + percentage + "");
				var ItemDataArray=[];
				var itemnewPush = [];
				for (var i = 0; i < oData.results[0].HeaderToItemNav.results.length; i++){
				var itemObj = {
						"Refeventid" : oData.results[0].HeaderToItemNav.results[i].Refeventid,
						"Matnr" : oData.results[0].HeaderToItemNav.results[i].Matnr,
						"Matkl" : oData.results[0].HeaderToItemNav.results[i].Matkl,
						"WGBEZ" : oData.results[0].HeaderToItemNav.results[i].WGBEZ,
						"Extwg" : oData.results[0].HeaderToItemNav.results[i].Extwg,
						"EWBEZ" : oData.results[0].HeaderToItemNav.results[i].EWBEZ,
						"Matcattype" : oData.results[0].HeaderToItemNav.results[i].Matcattype,
						"Owner" : oData.results[0].HeaderToItemNav.results[i].Owner,
						"Maktx" : oData.results[0].HeaderToItemNav.results[i].Maktx,
						"Color" : oData.results[0].HeaderToItemNav.results[i].Color,
						"Histquantity" : oData.results[0].HeaderToItemNav.results[i].Histquantity,
						"Currquantity" : oData.results[0].HeaderToItemNav.results[i].Currquantity,
						"Estquantity" : oData.results[0].HeaderToItemNav.results[i].Estquantity,
						"Uom" : oData.results[0].HeaderToItemNav.results[i].Uom,
						"Matflag" : oData.results[0].HeaderToItemNav.results[i].Matflag,
						"LockQuantity": oData.results[0].HeaderToItemNav.results[i].LockQuantity
			};
			ItemDataArray.push(itemObj);
			itemnewPush.push(itemObj);
			}
			payload.HeaderToItemNav = ItemDataArray;
			this.getOwnerComponent().getModel("ItemViewModel").setData(payload);
			var oCheckInViewModel = new JSONModel({
            });
            oCheckInViewModel.setData(itemnewPush);
            this.getView().setModel(oCheckInViewModel, "CheckInModel");
			}.bind(this);
			var oError = function (error) {
                
            }.bind(this);
			// debugger;
			
				
			this.oModel.read(oPath,{
				filters: sFilters,
				urlParameters:{
					"$expand":"HeaderToItemNav"
				},
				success: oSuccess,
                error: oError
			});
		},
		
		onRebindItemTable:function(){
			// debugger;
			// this.getOwnerComponent().getModel("ItemViewModel").refresh();
			this.getView().byId("itemtable").getModel("ItemViewModel").refresh();
		},

		dummyfunction(data){
			var itemarray = data;
			this.Array = itemarray;

			// this.array = this.getOwnerComponent().getModel("cancelModel").setData(itemarray);
		},

		onPressEdit: function(oEvent){
			var edit = this.getOwnerComponent().getModel("viewModel").getData();
				
			if(this.Status === "Completed"){
				var that = this;
				sap.m.MessageBox.warning("Demand Planning is completed. Do you want to Proceed. ", {
					actions: [sap.m.MessageBox.Action.YES,sap.m.MessageBox.Action.NO],
					onClose: function (oAction) {
						if (oAction === sap.m.MessageBox.Action.YES) {
							var edit = that.getOwnerComponent().getModel("viewModel").getData();
							edit.mode = "E";
							edit.comMode=  "E";
							that.getOwnerComponent().getModel("viewModel").refresh();
						}
						
					}
				});
			}
			else if(this.Status === "In Progress"){
				var that = this;
				var edit = that.getOwnerComponent().getModel("viewModel").getData();
				edit.mode = "E";
				edit.comMode=  "E";
				that.getOwnerComponent().getModel("viewModel").refresh();
			}
			else{
				var that = this;
				var edit = that.getOwnerComponent().getModel("viewModel").getData();
				edit.mode = "E";
				edit.comMode=  "E";
				that.getOwnerComponent().getModel("viewModel").refresh();
			}
				
		},
		onPressCancel:function(oEvt){
			// debugger;
			var obj = this.getOwnerComponent().getModel("ItemViewModel").getData().HeaderToItemNav;
			var canceldata = this.Array;
			var obj2 = this.getView().getModel("CheckInModel").getData();
			if(this.Array.results[0].HeaderToItemNav.results.length !== obj2.length){
				obj2 = this.Array.results[0].HeaderToItemNav.results;
				this.getOwnerComponent().getModel("ItemViewModel").getData().HeaderToItemNav = obj2;
				this.getOwnerComponent().getModel("ItemViewModel").refresh();
				var edit = this.getOwnerComponent().getModel("viewModel").getData();
							edit.mode = "D";
							edit.comMode = "D";
							this.getOwnerComponent().getModel("viewModel").refresh();
			}
			else{
				this.getOwnerComponent().getModel("ItemViewModel").getData().HeaderToItemNav = obj2;
			// this.getOwnerComponent().getModel("ItemViewModel").getData().HeaderToItemNav = this.array;
			this.getOwnerComponent().getModel("ItemViewModel").refresh();
			var edit = this.getOwnerComponent().getModel("viewModel").getData();
			edit.mode = "D";
			edit.comMode = "D";
							this.getOwnerComponent().getModel("viewModel").refresh();
			}
			
			// var cancel = this.getOwnerComponent().getModel("viewModel").getData();
			// cancel.mode = "D";
			// this.getOwnerComponent().getModel("viewModel").refresh();

		},
		onPressSave:function(oEvt){
			var payloadData = this.getOwnerComponent().getModel("ItemViewModel").getData();
			payloadData.Status = "X";
			this.getOwnerComponent().getModel("ItemViewModel").refresh();
			// var oOdataModel = new ODataModel("/sap/opu/odata/sap/ZLMD_DEMAND_PLANNING_SRV", true);
			var sPath = "/ETY_HEADERSet";
			// debugger;
			// delete Qty field with 0
			let qtyDeleteArray = payloadData.HeaderToItemNav;
			let qtyToRemove = "0.000";
			qtyDeleteArray = qtyDeleteArray.filter(item => item.Estquantity !== qtyToRemove)
			payloadData.HeaderToItemNav = qtyDeleteArray;



			var oSuccess = function (oData) {
				debugger;
				if(oData.Status === "S"){
					sap.m.MessageBox.success("Data Saved Successfully");
					var cancel = this.getOwnerComponent().getModel("viewModel").getData();
					cancel.mode = "D";
					cancel.comMode = "E";
			this.getOwnerComponent().getModel("viewModel").refresh();
				}
				else{
					sap.m.MessageBox.success("Data not Saved Successfully")
				}
                // sap.ui.core.BusyIndicator.hide();
			// this.Array = this.getOwnerComponent().getModel("ItemViewModel").getData().HeaderToItemNav;
			
            }.bind(this);
			var oError = function (error) {
                // sap.ui.core.BusyIndicator.hide();

            }.bind(this);
			this.oModel.create(sPath,payloadData, {
                success: oSuccess,
                error: oError
            });
			
		},

		//New material button
		_onNewMaterial: function(oEvent){
			// debugger;
			//example to push material data in table
			var mat = {
				"material" : ""
			}
			this.getOwnerComponent().getModel("MatModel").setData(mat);
			if (!this._valueHelpDialogMaterial) {
				this._valueHelpDialogMaterial = sap.ui.xmlfragment(
					"ns.deloitte.freeman.r1074.ricef1074demplandash.fragments.Material",
					this
				);
				this.getView().addDependent(this._valueHelpDialogMaterial);
			}
			this._valueHelpDialogMaterial.open();
			
		},
		_onCancel: function(oEvent){
			this._valueHelpDialogMaterial.close();
		},
		// Material Value help
		_onMaterialVH: function(oEvt){
			// var oDataModel = new ODataModel("/sap/opu/odata/sap/ZUI_LMD_DEMAND_VH_V2", true);
			var sPath = "/AddMaterial";
			var oSuccess = function (oData) {
				// sap.ui.core.BusyIndicator.hide();
				// debugger;
				var matData = new JSONModel();
				matData.setData(oData.results);
				sap.ui.getCore().setModel(matData, "MatVHModel");

			}.bind(this);
			var oError = function (error) {
				// sap.ui.core.BusyIndicator.hide();
			}.bind(this);
			// sap.ui.core.BusyIndicator.show();
			this.vhModel.read(sPath, {
				success: oSuccess,
				error: oError
				
			}); 

			if (!this._mDialog) {
				this._mDialog = Fragment.load({
					id: this.getView().getId(),
					name: "ns.deloitte.freeman.r1074.ricef1074demplandash.fragments.MaterialVH",
					controller: this
				}).then(function (aDialog) {
					//oDialog.setModel(this.getView().getModel("EventIDModel"), "EventIDModel");
					return aDialog;
				});
			}

			this._mDialog.then(function (aDialog) {
				aDialog.open();
			}.bind(this));
		},


		//On material Value help confirm
		_handleMaterialVHValueHelpConfirm: function(oEvent){
			// debugger;
			var oSelectedMat = oEvent.getParameter("selectedItem");
			var sMatValue = oSelectedMat.getTitle();
			// var oSelectedObject = oEvt.getParameters().selectedContexts[0].getObject()
			var material = this.getOwnerComponent().getModel("MatModel").getData();
			material.material = sMatValue;
            this.getOwnerComponent().getModel("MatModel").refresh();
		},
		//on Material Value help Search
		_handleMaterialVHValueHelpSearch: function(oEvt){
			var sValue = oEvt.getParameters().value;
            var oFilter = new sap.ui.model.Filter(
                "material",
                sap.ui.model.FilterOperator.Contains, sValue
            );
            oEvt.getSource().getBinding("items").filter([oFilter]);

		},
		//on Material Value help Post Function
		_onPost: function(oEvent){
			var obj = this.getOwnerComponent().getModel("ItemViewModel").getData().HeaderToItemNav;
			var matData = this.getOwnerComponent().getModel("MatModel").getData();
			var Material = matData.material;
			// var oDataModel = new ODataModel("/sap/opu/odata/sap/ZUI_LMD_DEMAND_VH_V2", true);
				var dPath = "/AddMaterial";
				var sFilters = [];
				sFilters.push(new sap.ui.model.Filter("material", sap.ui.model.FilterOperator.EQ, Material));
				var oSuccess = function (oData) {
					// debugger;
					var arr={
						"Refeventid":"00000001",
						"Matnr" : oData.results[0].material,
						"Matkl":oData.results[0].MaterialCat,
						"WGBEZ": oData.results[0].wgbez,
						"Extwg" : oData.results[0].MatSubCat,
						"EWBEZ":oData.results[0].ewbez,
						"Matcattype" : oData.results[0].MatCatType,
						// "Attyp":oData.results[0].MaterialCat,
						"Owner" :  "0000000000000000000000",
						"Maktx" : oData.results[0].Description,
						"Color" : oData.results[0].Color,
						"Histquantity" : "0.000",
						"Currquantity" : "0.000",
						"Estquantity" : "0.000",
						"Uom":oData.results[0].Uom,
						"Matflag": "",
						"LockQuantity":"0000"
						
						
			};
			obj.push(arr);
			this.getOwnerComponent().getModel("ItemViewModel").refresh();
			this.onRebindItemTable();
			this._onCancel();
				}.bind(this);
				var oError = function (error) {
					}.bind(this);
				// sap.ui.core.BusyIndicator.show();
				this.vhModel.read(dPath, {
					success: oSuccess,
					error: oError,
					filters: sFilters
					
				});  
		},


		//on Item Row Data selection
		onRowSelectionitem: function(oEvt){
			var selectedItems = oEvt.getSource().getSelectedIndices();
		},
		//on Save Planning Data Function
		_onSaveData: function(oEvent){
			// debugger;
			var data = this.getOwnerComponent().getModel("ItemViewModel").getData();
			data.Status = "";
			// data.HeaderToItemNav.Matflag = "X";
			this.getOwnerComponent().getModel("ItemViewModel").refresh();
						
			var sPath = "/ETY_HEADERSet";
			var oSuccess = function (oData) {
				if(oData.Status === "S"){
					sap.m.MessageBox.success("Demand Planning is Completed.")
					var that = this;
					var edit = that.getOwnerComponent().getModel("viewModel").getData();
				edit.mode = "D";
				edit.comMode=  "D";
				that.getOwnerComponent().getModel("viewModel").refresh();
				}
                // sap.ui.core.BusyIndicator.hide();
				// this.Array = this.getOwnerComponent().getModel("ItemViewModel").getData().HeaderToItemNav;
            }.bind(this);
			var oError = function (error) {
                // sap.ui.core.BusyIndicator.hide();

            }.bind(this);
			this.oModel.create(sPath,data, {
                success: oSuccess,
                error: oError
            });
			


		},
		onQtyChange: function(oEvt){
			var qtyValue = oEvt.getSource().getValue();
			var objData = this.getOwnerComponent().getModel("ItemViewModel").getData();
			objData.HeaderToItemNav.Estquantity = qtyValue;
			this.getOwnerComponent().getModel("ItemViewModel").refresh();
		},
		onExport: function(oEvent){
			var aCols, oBinding, oSettings, oSheet, oTable;

			oTable = this.byId("itemtable");
			oBinding = oTable.getBinding("rows");
			// debugger;
			aCols = this.createColumnConfig();

			oSettings = {
				workbook: { columns: aCols },
				dataSource: oBinding
			};

			oSheet = new Spreadsheet(oSettings);
			oSheet.build()
				.then(function() {
					sap.m.MessageToast.show('Spreadsheet export has finished');
				}).finally(function() {
					oSheet.destroy();
				});
		},
		createColumnConfig: function(oEvt){
			var aCols = [];

			aCols.push({
				label: 'Material',
				property: ['Matnr', 'Maktx'],
				type: EdmType.String,
				template: '{0}, {1}',
				width: '50'
			});

			aCols.push({
				label: 'Material Category',
				type: EdmType.String,
				property: 'Attyp'
			});

			aCols.push({
				property: 'Extwg',
				type: EdmType.String
			});

			aCols.push({
				property: 'Matcattype',
				type: EdmType.String
			});

			aCols.push({
				property: 'Owner',
				type: EdmType.String
			});

			aCols.push({
				property: 'Color',
				type: EdmType.String
			});

			aCols.push({
				property: 'Histquantity',
				type: EdmType.Number,
				scale:2,
				delimiter: true
			});

			aCols.push({
				property: 'Currquantity',
				type: EdmType.Number,
				scale:2,
				delimiter: true
			});
			aCols.push({
				property: 'Estquantity',
				type: EdmType.Number,
				scale:2,
				delimiter: true
			});

			return aCols;
		}

	});

});