# UWB Website Checker extension for Chrome
## v.0.2

## Installation

In the Chrome extension manager, select the "Load Unpacked" option and navigate to the parent directory of this file. You can then pin the extension if you choose; it has a little crow icon:

![](img/crow-16-293946.png)

## Features

This version of the extension checks for the following:

 - `<a>` elements that contain no text content; many of these are leftovers from Kentico hacks; be mindful to replace any `id=` calues that would be lost when removing these links, since they might be used for in-page navigation or for deeplinking from other pages.
 - Links that are ALL CAPS; no one likes being yelled at.
 - Links that contain multiple `>>` angle brackets; these are superfluous because everyone knows how to use the internet nowadays.
 - Links that contain leading or trailing spaces; these are typical CMS WYSIWYG slop that happens.
 - Links whose targets contain a space are warned. In some cases this is OK, if the link is to a .doc or .pdf with a human-readable filename. However, if the link is to an ID with a space in it, like `#Student Resources` that should be cleaned up to `#student-resources` to prevent insertion of janky `%20` into URLs.

## Use

Upon installation, this extension runs automatically, and outputs its results into the browser's JavaScript console. It uses text substitution and colored highlighting to indicate where there are links with errors or concerns.

## Versions

### 0.2 (this version)

First distributed version of this extension; adds this README file.

### 0.1

Prototype version to get it working and various bugs worked out, when through numerous iterations in this version.