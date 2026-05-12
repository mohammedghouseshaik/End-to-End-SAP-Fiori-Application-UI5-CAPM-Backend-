sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"socampmui/test/integration/pages/BooksSetList",
	"socampmui/test/integration/pages/BooksSetObjectPage"
], function (JourneyRunner, BooksSetList, BooksSetObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('socampmui') + '/test/flpSandbox.html#socampmui-tile',
        pages: {
			onTheBooksSetList: BooksSetList,
			onTheBooksSetObjectPage: BooksSetObjectPage
        },
        async: true
    });

    return runner;
});

