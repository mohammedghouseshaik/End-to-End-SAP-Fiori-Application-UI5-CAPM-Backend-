cat > /home/user/projects/nwproducts3/webapp/controller/View2.controller.js << 'EOF'
sap.ui.define(["sap/ui/core/mvc/Controller"], function (Controller) {
    "use strict";
    return Controller.extend("nwproducts3.controller.View2", {
        onNavBack: function () {
            this.getOwnerComponent().getRouter().navTo("RouteView1");
        }
    });
});
EOF