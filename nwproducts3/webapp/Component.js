sap.ui.define([
    "sap/ui/core/UIComponent",
    "nwproducts3/model/models"
], function (UIComponent, models) {
    "use strict";

    return UIComponent.extend("nwproducts3.Component", {
        metadata: {
            manifest: "json",
            interfaces: [
                "sap.ui.core.IAsyncContentCreation"
            ]
        },

        init: function () {
            UIComponent.prototype.init.apply(this, arguments);
            this.setModel(models.createDeviceModel(), "device");
            this.getRouter().initialize();
        }
    });
});