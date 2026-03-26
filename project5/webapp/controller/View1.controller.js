sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], function (Controller, JSONModel) {
    "use strict";
    return Controller.extend("project5.controller.View1", {
        onInit: function () {
            fetch("/V4/Northwind/Northwind.svc/Products")
                .then(function(response) {
                    return response.json();
                })
                .then(function(data) {
                    var oJsonModel = new JSONModel(data.value);
                    this.getView().setModel(oJsonModel, "products");
                }.bind(this))
                .catch(function(err) {
                    console.error("Error:", err);
                });
        },
        onNavToView2: function () {
            this.getOwnerComponent().getRouter().navTo("RouteView2");
        }
    });
});