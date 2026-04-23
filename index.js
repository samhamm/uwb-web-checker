console.log('UWB Website Checker extension loaded');

(function uwbLinksChecker() {
  const links = document.querySelectorAll('article a');
  let errorsFound = false;

  function checkLinks(link) {
    const linkText = link.textContent;

    if (linkText === '') {
      console.error('LINK WITH NO TEXT: empty text replaced on page with THIS IS AN EMPTY ANCHOR in a PINK box');
      link.textContent = 'THIS IS AN EMPTY ANCHOR';
      link.style = 'padding: 20px; background-color: pink;';
      errorsFound = true;
    }

    const whitelist = [
      'FAQ',
      'UCAR',
      'CACES',
      'EXPO'
    ];

    if (linkText === linkText.toUpperCase() && !whitelist.includes(linkText) && !typeof(parseInt(linkText.replace('-','') === 'number'))) {
      console.error('LINK WITH ALL CAPS: ', linkText, 'is all caps, is this intended (e.g. "FAQ")? If so 😃. This link has been highlighted in a big yellow box. Note that it may be hidden in an unexpanded menu, or, could be caused by orphaned punctuation.');
      link.style = 'padding: 20px; background-color: yellow;';
      errorsFound = true;
    }

    if (linkText.includes('>>')) {
      console.error('LINK WITH >>: ', linkText, 'has angle brackets in it; it has been highlighted in a big RED box');
      link.style = 'padding: 20px; background-color: red;';
      errorsFound = true;
    }

    if (linkText !== linkText.trim() && linkText.trim() !== 'sample@uwb.edu') {
      console.error('LINK WITH LEADING/TRAILING SPACE: ', linkText, 'has a space at the beginning or end; highlighted in a big BLUE box');
      link.style = 'padding: 20px; background-color: cyan;';
      errorsFound = true;
    }

    if (linkText.includes('facebook')) {
      console.error('CAPITALIZATION: ', 'Facebook should be capitalized. You can search for text to find it.');
      errorsFound = true;
    }

    if (link.href.includes('%20') && !link.href.includes('mailto')) {
      console.log('MIGHT BE OK, MIGHT NOT: There is a link that points to a value containing a space (%20); it has been highlighted in a big GREEN box; note that this might be OK if the destination is a document like a .doc or .pdf with a space in the title. However, if the link is pointing to an ID with a space in it, such as "#Student Information", that could be fixed to "#student-information".');
      link.style = 'padding: 20px; background-color: green;';
      errorsFound = true;
    }
  }
  for (let i = 0; i < links.length; i++) {
    checkLinks(links[i]);
  }
  if (errorsFound){
    console.log('%cPlease review the errors indicated above, and determine if they need to be fixed or if they can be ignored.', 'background-color: red; color: white; padding: 5px; font-weight: 200;');
  } else {
    console.log('%cLink check complete... all looks good!  🎉🎉🎉', 'background-color: green; color: white; padding: 5px; font-weight: 200;');
  }
}());
