sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], function (Controller, JSONModel) {
    "use strict";
    return Controller.extend("nwproducts3.controller.View1", {
        onInit: function () {
            var oModel = this.getOwnerComponent().getModel();
            oModel.read("/Products", {
                success: function (oData) {
                    var oJsonModel = new JSONModel(oData.results);
                    this.getView().setModel(oJsonModel, "products");
                }.bind(this),
                error: function (err) {
                    console.error("OData error:", JSON.stringify(err));
                }
            });
        },
        onNavToView2: function () {
            this.getOwnerComponent().getRouter().navTo("RouteView2");
        }
    });
});
