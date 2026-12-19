# OfficeMaster

A responsive, beginner-friendly learning site for Microsoft Word, Excel, and PowerPoint. It runs as a static website; course navigation, lesson search, bookmarks, quizzes, downloadable practice sheets, completion tracking, theme toggle, and printable course certificates work in the browser.

## Run locally

From this directory, start any static web server. For example:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000`. A server is needed because the app loads its local scripts and styles as separate files.

## Progress storage

OfficeMaster does not have a login or account system. Lesson completion, bookmarks, quiz results, theme choice, and certificate name are stored in the browser's local storage on the current device. They remain available in that browser unless its site data is cleared; they do not sync between devices.

## Learning content

The site includes a separate lesson for every listed course topic. Lesson menus and examples are written for common Microsoft 365 and desktop Office interfaces; wording and some menu locations may differ in Office for the web, mobile, or older editions. The lessons teach Microsoft Office and do not include or replace the Office applications.
