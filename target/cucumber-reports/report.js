$(document).ready(function() {var formatter = new CucumberHTML.DOMFormatter($('.cucumber-report'));formatter.uri("DashboardWidgets.feature");
formatter.feature({
  "line": 1,
  "name": "Dashboard Widget Tests",
  "description": "",
  "id": "dashboard-widget-tests",
  "keyword": "Feature"
});
formatter.before({
  "duration": 272700,
  "status": "passed"
});
formatter.before({
  "duration": 117800,
  "status": "passed"
});
formatter.scenario({
  "line": 4,
  "name": "I am able to view correct information at Time at Work widget",
  "description": "",
  "id": "dashboard-widget-tests;i-am-able-to-view-correct-information-at-time-at-work-widget",
  "type": "scenario",
  "keyword": "Scenario",
  "tags": [
    {
      "line": 3,
      "name": "@DashboardTimeWidget"
    }
  ]
});
formatter.step({
  "line": 5,
  "name": "I log in with Admin user and I am at Dashboard Page",
  "keyword": "Given "
});
formatter.step({
  "line": 6,
  "name": "I view the Time at work widget at Dashboard Page",
  "keyword": "When "
});
formatter.step({
  "line": 7,
  "name": "I check below values from the widget showing correct values",
  "rows": [
    {
      "cells": [
        "WidgetInfoTitle",
        "ExpectedValue"
      ],
      "line": 8
    },
    {
      "cells": [
        "WidgetTitle",
        "Time at Work"
      ],
      "line": 9
    },
    {
      "cells": [
        "lastpunchedinTime",
        "Not Punched In"
      ],
      "line": 10
    },
    {
      "cells": [
        "currentTime",
        "0h 0m Today"
      ],
      "line": 11
    },
    {
      "cells": [
        "CurrentWeekspan",
        "Feb 23 - Mar 01"
      ],
      "line": 12
    },
    {
      "cells": [
        "TotalWeekHoursmins",
        "0h 0m"
      ],
      "line": 13
    }
  ],
  "keyword": "Then "
});
formatter.match({
  "location": "DashboardCRUDSteps.i_log_in_with_Admin_user_and_I_am_at_Dashboard_Page()"
});
formatter.write("Launching the application URL");
formatter.embedding("image/png", "embedded0.png");
formatter.write("logging in to the application");
formatter.embedding("image/png", "embedded1.png");
formatter.result({
  "duration": 17980910600,
  "status": "passed"
});
formatter.match({
  "location": "DashboardCRUDSteps.i_view_the_Time_at_work_widget_at_Dashboard_Page()"
});
formatter.write("veryfying the title of the widget");
formatter.embedding("image/png", "embedded2.png");
formatter.result({
  "duration": 6059735000,
  "status": "passed"
});
formatter.match({
  "location": "DashboardCRUDSteps.i_check_below_values_from_the_widget_showing_correct_values(DataTable)"
});
formatter.result({
  "duration": 1461331100,
  "status": "passed"
});
formatter.write("closing the application");
formatter.after({
  "duration": 6056134300,
  "status": "passed"
});
formatter.write("closing the application");
formatter.after({
  "duration": 5003790600,
  "status": "passed"
});
});