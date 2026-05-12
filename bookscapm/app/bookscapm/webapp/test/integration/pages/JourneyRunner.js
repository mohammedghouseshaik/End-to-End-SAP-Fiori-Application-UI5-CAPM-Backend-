sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"fioritile/bookscapm/test/integration/pages/BookSetList",
	"fioritile/bookscapm/test/integration/pages/BookSetObjectPage"
], function (JourneyRunner, BookSetList, BookSetObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('fioritile/bookscapm') + '/test/flp.html#app-preview',
        pages: {
			onTheBookSetList: BookSetList,
			onTheBookSetObjectPage: BookSetObjectPage
        },
        async: true
    });

    return runner;
});

