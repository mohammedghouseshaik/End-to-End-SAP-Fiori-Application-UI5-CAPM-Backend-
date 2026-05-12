sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], function (Controller, JSONModel) {
    "use strict";
    return Controller.extend("project5.controller.View1", {
        onInit: function () {
            var oModel = this.getOwnerComponent().getModel();
            var oListBinding = oModel.bindList("/Products");
            oListBinding.requestContexts(0, 100).then(function (aContexts) {
                var aData = aContexts.map(function (oCtx) { return oCtx.getObject(); });
                var oJsonModel = new JSONModel(aData);
                this.getView().setModel(oJsonModel, "products");
            }.bind(this)).catch(function (err) {
                console.error("Error loading products:", err);
            });
        },
        onNavToView2: function () {
            this.getOwnerComponent().getRouter().navTo("RouteView2");
        }
    });
});
