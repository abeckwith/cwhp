/**
 * @author Anthony Beckwith
 */

const alphabet = "abcdefghijklmnopqrstuvwxyz";

let personCounts = [];
let totalEntries = 0;
let namesLists = [];
let strippedNamesList = [];

let currentLetter = 0;
let currentPersonIndex = 0;

let RECENT_MONTHS_LIMIT = 12; //for recent additions
let RECENT_MONTHS_LIMIT_EDITS = 9; //for recent edits

let recents = false;
//used on three pages:
let signUpURL =
    "https://forms.cloud.microsoft/pages/responsepage.aspx?id=54tqwHmEc02zUZO8m6gpXMWZUW_AkudMvWVRh761HltUNEhIODY2M0FKSVpLR0M4QjJNWDBLSzFJNi4u&route=shorturl";

let recentButton =
    "<center><span class='nice-header headings'>GET EMAIL UPDATES when NEW bios are added:</span>" +
    "<Br><Br><button class='random-button-sm' style='font-size:2.2vw; padding:2.1vw' onclick='window.open(\"" +
    signUpURL +
    '", "blank")\'>SIGN UP</button></center>';

/**
 * Makes sidebar and then loads bio
 * Called when page first loads with no params
 * Also called when page is loaded when person is selected
 **/
function startBio() {
    setMenu(1); //1 = set that one to gray

    //get params from URL:
    p = getParams();
    // console.log(p);

    ltrIndex = 0;
    personIndex = 0;

    lastNameParam = "";
    middleNameParam = "";
    firstNameParam = "";

    //get names of person from URL params:
    if (typeof p[0] !== "undefined") lastNameParam = p[0][1]; //[0] is key, [1] is param
    if (typeof p[1] !== "undefined") middleNameParam = p[1][1];
    if (typeof p[2] !== "undefined") firstNameParam = p[2][1];

    //if there are any names in the URL, find location in list from those names:
    if (lastNameParam + middleNameParam + firstNameParam !== "") {
        info = getLocation(lastNameParam, middleNameParam, firstNameParam);

        ltrIndex = info[0];
        personIndex = info[1];

        ltrIndex = "abcdefghijklmnopqrstuvwxyz".indexOf(
            lastNameParam.charAt(0).toLowerCase(),
        );
    }

    //if something goes wrong, just set to the A bios:
    if (ltrIndex == -1) ltrIndex = 0;

    searching = true;

    //take first letter of last name, which person it is, and make sidebar for that letter/person:
    makeSidebar(ltrIndex, personIndex, false, false, false);

    //set up the page basics:
    init(false, false);

    //bold the person currently selected:
    setBoldInSideBar(bios, ltrIndex, personIndex);

    if (searching) makeBio(ltrIndex, personIndex, false, false, false, false);
}

/**
 * Displays the most recent bios created in Recents page
 * @param {Integer} num number of recents to show
 */
function showRecents(num) {
    recents = true;
    setMenu(6);
    var all_bios = getBios();
    const months = [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December",
    ];

    /*
     * FIRST: RECENT ADDITIONS:
     */
    recentsObjects = [];
    recentCount = 0;

    //go through each A-Z bio list:
    all_bios.forEach((bioLetterList) => {
        //go through each name for this letter:
        bioLetterList.forEach((thename) => {
            //check if has full date - if so, see if recent:
            hasFullDate = thename.dateCreated.substring(0, 2) != "00";
            if (thename.dateCreated == "") thename.dateCreated = "01.01.2009";

            // console.log(thename.lastName + " " + thename.dateCreated)
            if (thename.dateCreated.indexOf("prior to") != -1) {
                year = parseInt(thename.dateCreated.substring(9)); //get the year
                dayNum = 1;
                monthNum = 1;
                thename.dateCreated = "01.01." + year;
            } else if (!hasFullDate) {
                year = parseInt(thename.dateCreated.substring(6));
                dayNum = 1;
                monthNum = 1;
                thename.dateCreated = "01.01." + year;
            }
            //break up date created into components:

            year = parseInt(thename.dateCreated.substring(6));
            dayNum = parseInt(thename.dateCreated.substring(3, 5));
            monthNum = parseInt(thename.dateCreated.substring(0, 2));

            // console.log(dayNum + "/" +)
            // if(dayNum == 0) dayNum = 1;
            // if(monthNum == 0) monthNum = 1;
            //get current month/year:
            currYear = new Date().getUTCFullYear();
            currMonth = new Date().getMonth();

            monthsDifference = (currYear - year) * 12 + currMonth - monthNum;

            //only add to list if within number of months selected:
            if (monthsDifference < RECENT_MONTHS_LIMIT) withinRange = true;
            else withinRange = false;

            if (!thename.workInProgress && withinRange) recentCount++;

            //some titles are two lines - get rid of second line:
            brLoc = thename.title.toLowerCase().indexOf("<br>");
            if (brLoc != -1) strippedTitle = thename.title.substring(0, brLoc);
            else strippedTitle = thename.title;

            //if org, not first name, so don't show a , :
            // if (thename.firstName != "") fnm = ", " + thename.firstName;
            // else fnm = "";

            //get rid of leading zero:
            formattedDate = thename.dateCreated;
            if (thename.dateCreated.charAt(0) == "0")
                formattedDate = "&nbsp;&nbsp;" + formattedDate.substring(1);

            //put together display:
            html_build =
                "<br></i>" +
                formattedDate.replaceAll(".", "/") +
                ":</b>&nbsp;&nbsp;<span class='recents-name'>" +
                "<a href='" +
                getHref(
                    thename.lastName,
                    thename.middleName,
                    thename.firstName,
                ) +
                "'>" +
                thename.firstName.replaceAll("'", "") +
                " " +
                thename.lastName +
                "</a></span>&nbsp;<i> " +
                strippedTitle +
                "</i>";
            wip = thename.workInProgress;
            recentsObjects.push({
                html_build,
                monthNum,
                year,
                dayNum,
                withinRange,
                wip,
            }); //save data to sort before displaying
        });
    });
    topLinks =
        "<div id='recents-links' style='position:fixed;right:2vw'>" +
        "<button class='random-button-sm recents-buttons' onclick='location.href=\"#new-bios\"'>NEW BIOS</button><br>" +
        "<button class='random-button-sm recents-buttons' onclick='location.href=\"#updates\"'>RECENT UPDATES</button><br>" +
        "<button class='random-button-sm recents-buttons' onclick='location.href=\"#all-bios\"'>ALL, BY DATE</button></div><br>";
    html = "";
    signUpURL =
        "https://forms.cloud.microsoft/pages/responsepage.aspx?id=54tqwHmEc02zUZO8m6gpXMWZUW_AkudMvWVRh761HltUNEhIODY2M0FKSVpLR0M4QjJNWDBLSzFJNi4u&route=shorturl";

    html +=
        "<span id='new-bios' class='nice-header2'>" +
        recentButton +
        "<Br>" +
        topLinks +
        "<Center><Br><Br><Br><Br>In the <b>last " +
        RECENT_MONTHS_LIMIT +
        " months</b>, these <b>" +
        recentCount +
        " new profiles </b>" +
        " have been added to our database:</b></span><br></center>";

    /*
     * NEXT: RECENT EDITS
     */
    //SORT ALGORITHM: first by year, then month, then day:
    r = recentsObjects.sort((a, b) => {
        // Primary sort: by age (ascending)
        if (a.year > b.year) return -1;
        if (a.year < b.year) return 1;
        if (parseInt(a.monthNum) < parseInt(b.monthNum)) return 1;
        if (parseInt(a.monthNum) > parseInt(b.monthNum)) return -1;
        if (a.theDate != "none" && b.theDate != "none") {
            if (parseInt(a.dayNum) < parseInt(b.dayNum)) return 1;
            if (parseInt(a.dayNum) > parseInt(b.dayNum)) return -1;
        }

        return 0;
    });

    recentUpdatesObjects = [];
    recentUpdatesCount = 0;

    //go through each A-Z bio list:
    all_bios.forEach((bioLetterList) => {
        //go through each name for this letter:
        bioLetterList.forEach((thename) => {
            hasFullDate = thename.dateEdited.substring(0, 2) != "00";
            if (
                thename.dateEdited != "prior to 2009" &&
                thename.dateEdited != "" &&
                hasFullDate
            ) {
                //GET YEAR:
                year = parseInt(thename.dateEdited.substring(6));
                dayNum = parseInt(thename.dateEdited.substring(3, 5));
                monthNum = parseInt(thename.dateEdited.substring(0, 2));

                currYear = new Date().getUTCFullYear();
                currMonth = new Date().getMonth();

                monthsDifference =
                    (currYear - year) * 12 + currMonth - monthNum;

                //only add to list if within number of months selected: (for now, including all updates)
                if (
                    thename.mostRecentEditNotes != "" ||
                    monthsDifference < RECENT_MONTHS_LIMIT_EDITS
                ) {
                    recentUpdatesCount++;

                    //some titles are two lines - get rid of second line:
                    brLoc = thename.title.toLowerCase().indexOf("<br>");
                    if (brLoc != -1)
                        strippedTitle = thename.title.substring(0, brLoc);
                    else strippedTitle = thename.title;

                    //if org, no first name, so don't show a , :
                    // if (thename.firstName != "") fnm = ", " + thename.firstName;
                    // else fnm = "";

                    //get rid of leading zero:
                    formattedDate = thename.dateEdited;
                    if (thename.dateEdited.charAt(0) == "0")
                        formattedDate =
                            "&nbsp;&nbsp;" + formattedDate.substring(1);
                    if (thename.mostRecentEditNotes !== "")
                        ren =
                            "<span style='padding-bottom:50px'><Br>&nbsp;&nbsp;&nbsp;&nbsp; (" +
                            thename.mostRecentEditNotes
                                .substring(0, 1)
                                .toLowerCase() +
                            thename.mostRecentEditNotes.substring(1) +
                            ")</span>";
                    else ren = "";
                    // html +=
                    html_build =
                        "<br></i>" +
                        formattedDate.replaceAll(".", "/") +
                        ":</b>&nbsp;&nbsp;<span class='recents-name'>" +
                        "<a href='" +
                        getHref(
                            thename.lastName,
                            thename.middleName,
                            thename.firstName,
                        ) +
                        "'>" +
                        thename.firstName +
                        " " +
                        thename.lastName +
                        "</a></span> -<i> &nbsp;" +
                        strippedTitle +
                        "</i>" +
                        ren;
                    recentUpdatesObjects.push({
                        html_build,
                        monthNum,
                        year,
                        dayNum,
                    });
                }
            }
        });
    });
    html2 =
        "<br><Br>Other recent entries can be found under <span id='recents'><a href='info.html'><b>Works in Progress</b> on our Info page</a></span>" +
        "<hr><Center><span id='updates'><Br><Br><Br><Br>These " +
        "profiles have recently had significant <b>edits or updates</b> made to them:" +
        //  in the last " + RECENT_MONTHS_LIMIT_EDITS + " months: " +
        "</span><Br></center>";
    //SORT ALGORITHM: first by year, then month, then day:
    r2 = recentUpdatesObjects.sort((a, b) => {
        // Primary sort: by age (ascending)
        if (a.year > b.year) return -1;
        if (a.year < b.year) return 1;
        if (parseInt(a.monthNum) < parseInt(b.monthNum)) return 1;
        if (parseInt(a.monthNum) > parseInt(b.monthNum)) return -1;
        if (a.theDate != "none" && b.theDate != "none") {
            if (parseInt(a.dayNum) < parseInt(b.dayNum)) return 1;
            if (parseInt(a.dayNum) > parseInt(b.dayNum)) return -1;
        }

        return 0;
    });
    html3 =
        "<br><Center><hr><span id='all-bios' class='nice-header2'><Br><Br><br><Br>ALL BIOS, in reverse order by date:</span><br></center>";

    //PUT TOGETHER DISPLAY:
    //top recents:
    r.forEach((element) => {
        if (element.withinRange && !element.wip) html += element.html_build;
    });
    //updates:
    r2.forEach((element) => {
        html2 += element.html_build;
    });
    //all:
    r.forEach((element) => {
        html3 += element.html_build;
    });

    additional = " </span><Br><br>";
    if (html + html2 != "")
        document.getElementById("recents").innerHTML =
            html + html2 + additional + html3;
    else
        document.getElementById("recents").innerHTML =
            "No new entries in the last " +
            RECENT_MONTHS_LIMIT +
            " months" +
            additional +
            html3;
}

/**
 * Gets 3 parts of name from URL
 * @returns {Array} name parames array
 */
function getParams() {
    var url = window.location;
    let params = new URLSearchParams(url.search);

    p = [];
    for (const param of params) {
        p.push(param);
    }
    fName = p[0];
    mName = p[1];
    lName = p[2];
    return [fName, mName, lName];
}
/**
 * responsive to resize window
 */
function resizeMenu() {
    var x = document.getElementById("myTopnav");
    if (x.className === "topnav") {
        x.className += " responsive";
    } else {
        x.className = "topnav";
    }
}
/**
 * get rid of space or ' inside of a last name, like Del Volpe or O'Reilly
 * so that it sees it as one name
 */
function stripName(nm) {
    pName = nm.replaceAll("'", "");
    pName = pName.replaceAll(" ", "");
    return pName;
}
/**
 * Changes dots to slashes in dates
 * Also eliminates leading zeroes
 * @param dateWithDots
 */
function formatDateSlash(dateWithDots) {
    if (
        dateWithDots.indexOf(".") != -1 &&
        dateWithDots.substring(0, 2) != "00"
    ) {
        sep = dateWithDots.split(".");

        //day: eliminate leading zero:
        if (sep[0].charAt(0) == "0") m = sep[0].charAt(1);
        else m = sep[0];

        //month:eliminate leading zero:
        if (sep[1].charAt(0) == "0") d = sep[1].charAt(1);
        else d = sep[1];
        return m + "/" + d + "/" + sep[2];
    }
    //just 4-digit year:
    if (dateWithDots.substring(0, 2) == "00") return dateWithDots.substring(6);

    //all others (incl. "before 2009")
    return dateWithDots;
}

var popup;

/**
 * generates printable version of bio
 */
function openWin(fileName) {
    if (popup && !popup.closed) {
        popup.focus();
    } else {
        var divText = document.getElementById("bio").outerHTML; //get the div

        //lop off extra line breaks from web version:
        divText = divText.replaceAll("Printable Version", "");
        divText = divText.replaceAll("🖨 ", "");

        divText =
            "Cambridge Women's Heritage Project (https://cwhp.cambridgema.gov/)<br><br>" +
            divText;

        //CREATE POPUP WINDOW:
        popup = window.open("", "", "width=800,height=700");

        //set title for PDF save as:
        popup.document.title = fileName;

        popup.open(divText);
        popup.document.body.innerHTML = divText;
        popup.onload = () => {
            popup.print();
            // Close window after printing (optional)
            popup.onafterprint = () => popup.close();
        };
    }
}

/**
 * Puts together the bio of an individual from the JSON data
 * and places the bio in the bio box to the right of the list of women
 * @param {Integer} letter position in alphabet
 * @param {Integer} indexOfPerson
 * 
 * @param {Boolean} forBook true: all for printable book or false: just regular mode

 */
let person = "";
function makeBio(ltrIndex, indexOfPerson, initial, search, topical, forBook) {
    //get all JSON bios for this letter:
    bios = getBios();

    //GET PERSON JSON:
    person = bios[ltrIndex][indexOfPerson];
    currentLetter = ltrIndex;
    currentPersonIndex = indexOfPerson;
    if(forBook) addTo = "<span style='line-height:100%'>";
    else addTo = "";
    let html = "<div id='bio-container' style='line-height:1.7'>"  + addTo;

    link = getHref(person.lastName, person.middleName, person.firstName);

    //name:

    html += "<div class='name-heading'> <strong><span id='full-name'>";

    //SHOW NAME AT TOP:
    //first deal with things like "St.John":
    mloc = person.middleName.indexOf(".");
    lloc = person.lastName.indexOf(".");
    if (mloc != -1 && person.middleName.charAt(mloc + 1) != " ")
        pmn =
            person.middleName.substring(0, mloc + 1) +
            " " +
            person.middleName.substring(mloc + 1);
    else pmn = person.middleName;
    if (lloc != -1 && person.lastName.charAt(lloc + 1) != " ")
        pln =
            person.lastName.substring(0, lloc + 1) +
            " " +
            person.lastName.substring(lloc + 1);
    else pln = person.lastName;
    if (person.firstName !== "") html += person.firstName + " ";
    if (person.middleName !== "") html += pmn + " ";
    if (person.lastName !== " ") html += pln + " ";

    if (person.familyName !== "")
        html +=
            "</span><br><span id='born'>(born " +
            person.firstName +
            " " +
            person.middleName +
            " " +
            person.familyName +
            ")</span> ";
    else html += "</span>";

    //SET TITLE:
    if (person.firstName != "")
        document.title =
            "CWHP: " + person.lastName + ", " + person.firstName + "";
    else document.title = "CWHP: " + person.lastName;

   
    html += "</strong></div>";

    //add title and birth info:
    html +=
        "<strong><span class='person-title'>" +
        person.title +
        "</span></strong>";

    //add birth/death info:

    if (person.birthDate != "" || person.birthLocation != "") {
        if (person.birthDate == "") prefix = "born ";
        else prefix = "b. ";
        html +=
            "<div>" +
            formatDate(prefix, person.birthDate) +
            formatLocation(person.birthLocation) +
            "</div>";
    }

    if (person.deathDate != "" || person.deathLocation != "") {
        if (person.deathDate == "") prefix = "died ";
        else prefix = "d. ";
        dth = formatDate("d. ", person.deathDate);
        if (dth == "d. ") dth = "";
         if(forBook) addTo = "</span>";
    else addTo = "";
        html += "<div>" + dth + formatLocation(person.deathLocation) + addTo + "</div>";
    }
    if (forBook) bd = "0";
    else bd = "1";
    //has first image:
    if (person.photos[0] != "") {
        //set height of image or default:
        if (person.photoHeights.length != 0 && person.photoHeights[0] != "")
            height = person.photoHeights[0];
        else height = 300;
        if (forBook) height = 200;
        tbl = "<table align='right'><tr><td>";

        //has a title first image:
        if (person.photoTitles.length > 0 && person.photoTitles[0] != "")
            title =
                '<tr><td align="center" style="width:100px;"><i>' +
                person.photoTitles[0] +
                "</i></td></tr>";
        else title = "";

        pushPhoto = "";

        //adds line breaks to push photo down:
        if (person.photoPos != undefined && person.photoPos.length != 0)
            if (person.photoPos[0] != "") {
                pushPhoto = "";
                for (i = 0; i < parseInt(person.photoPos[0]); i++)
                    pushPhoto += "<br>";
            }

        html +=
            tbl +
            pushPhoto +
            '<img src="' +
            person.photos[0] +
            '" alt="" style="text-align:right"height="' +
            height +
            'vh"' +
            " border=" +
            bd +
            ' style="margin:20px;"></td></tr>' +
            title +
            "</table>";
    }

    //add narrative:
    narr = person.narrative;
    if (forBook) narr = "<span style='line-height:100%'>" + narr + "</span>";
    html += "<br>" + narr;

    //add possible second image:
    if (person.photos.length > 1 && person.photos[1] != "" && !forBook) {
        //go through all photos:
        tbl = "<table width='2vh'>";
        for (let i = 1; i < person.photos.length; i++) {
            if (person.photoHeights.length > i && person.photoHeights[i] != "")
                height = person.photoHeights[i];
            else height = 300;
            if (forBook) height = 120;
            tbl += "<tr><td>";
            //has a title for second image:
            if (person.photoTitles.length > i && person.photoTitles[i] != "")
                title =
                    '<tr><td align="center"><i>' +
                    person.photoTitles[i] +
                    "</i></td></tr>";
            else title = "";

            html +=
                tbl +
                '<img src="' +
                person.photos[i] +
                '" alt=""  height="' +
                height +
                'vh"' +
                " border=" +
                bd +
                ' style="margin:20px"></td></tr>' +
                title;
        }
        html += "</table>";
    }

    //add references & date updated:
    if (person.references.trim() !== "") {
        refIndent = "";

        refs = person.references.replaceAll("<Br>", "<br>");
        refs = refs.replaceAll("<BR>", "<br>");

        //split on BR so I can add references class to style each:
        refs = refs.split("<br>");

        refs.forEach((element) => {
            refIndent += "<span class='references'>" + element + "</span><Br>";
        });
        if (forBook)
            refIndent =
                "<span style='line-height:100%'>" + refIndent + "</span>";

        html +=
            "<br><br><strong>References & Sources:</strong><br>" + refIndent; //person.references;
    }

    //add link to open printable version:
    fileTitle = person.firstName + " " + person.lastName + " CWHP Profile";
    if (!forBook)
        html +=
            "<br><br><span id='printy'><a onclick='openWin(\"" +
            fileTitle +
            "\")'><u><b>&#x1F5A8; Printable Version</b></u></a></span>";

    //date created, last updated, author, editor:
    dt =
        "<div class='bottom-line'>Entry created: <B>" +
        formatDateSlash(person.dateCreated) +
        "</b>";

    lu = "";
    if (person.dateEdited !== "")
        lu = "Last updated: <B>" + formatDateSlash(person.dateEdited) + "</b>";

    atr = "";
    edtr = "";
    if (person.authors.trim() !== "")
        atr = "<div>Author(s):<B> " + person.authors + "</b></div>";
    if (person.editors.trim() !== "")
        edtr = "<div>Editor(s): <B>" + person.editors + "</b>";
    if (person.mostRecentEditNotes !== "")
        ren = "<Br>&nbsp;&nbsp;&nbsp;(" + person.mostRecentEditNotes + ")";
    else ren = "";
    //put it all together:
    if (!forBook)
        icon =
            "<br><img src='images_util/logo_xsm.jpg' style='width:10vw'><br>" +
            "<br><br><br><br><br><br><br></br>";
    else icon = "";
    if (forBook)
        dt = "<span style='line-height:100%'>" + dt+ "</span>";

    html +=
        "</div><br>" +
        dt +
        "<br>" +
        atr +
        "<br>" +
        lu +
        ren +
        "<br>" +
        edtr +
        icon;
    if (!forBook) document.getElementById("bio").innerHTML = html;

    //set style of selected on left side:
    if (!forBook && !initial && !topical & !search)
        for (let index = 0; index < bios.length; index++) {
            element = document.getElementById(
                "name-" + ltrIndex + "-" + indexOfPerson,
            );
            if (index == indexOfPerson) {
                element.className = "selected-ltr";
            } else {
                element.style.backgroundColor = "white";
                element.classList.remove("selected-ltr");
                element.classList.add("name-link");
            }
        }
    //reset scroll to top of bio when going to new bio:
    if (!forBook) {
        bioWindow = document.getElementById("bio");
        bioWindow.scrollTop = 0;
    }
    if (forBook) return html;
}
/**
 * Make bio based on click of name
 * @param {Integer} ltrIndex index of letter in alphabet
 * @param {Integer} indexOfPerson index of person within letter
 * @param {Integer} initial startup
 * @param {Boolan} search searching or not
 * @param {Boolean} topical topical vs. name
 */

function onclickForMakeBio(ltrIndex, indexOfPerson, initial, search, topical) {
    makeBio(ltrIndex, indexOfPerson, initial, search, topical, false);
    bios = getBios();

    //GET PERSON JSON:
    person = bios[ltrIndex][indexOfPerson];

    bioURL =
        "/" + getHref(person.lastName, person.middleName, person.firstName);

    window.history.pushState({}, "New Title", bioURL); //set URL, since page doesn't change

    setBoldInSideBar(bios, ltrIndex, indexOfPerson);
}
/**
 * Make bio based on click of letter
 * @param {Integer} ltrIndex index of letter in alphabet
 * @param {Integer} indexOfPerson index of person within letter
 * @param {Integer} initial startup
 * @param {Boolan} search searching or not
 * @param {Boolean} topical topical vs. name
 */
function onclickLetter(letterIndex, personIndex, stepping, topical, search) {
    makeSidebar(letterIndex, personIndex, stepping, topical, search);

    bios = getBios();
    //GET PERSON JSON:
    person = bios[letterIndex][personIndex];

    bioURL =
        "/" + getHref(person.lastName, person.middleName, person.firstName);
    window.history.pushState({}, "New Title", bioURL);
}
/**
 * Creates the left sidebar with the alphabetical list of women
 * @param {Integer} personIndex location of person within list of people,
 * where 0 = the template, so start at 1
 */

function makeSidebar(letterIndex, personIndex, stepping, topical, search) {
    //table heading:
    currLtr = "abcdefghijklmnopqrstuvwxyz".charAt(letterIndex);
    let html = "<table><tr><td></td></tr>";

    var all_bios = getBios();

    //fill array of names for left side:
    namesLists = [];
    strippedNamesList = [];

    all_bios.forEach((bioLetterList) => {
        names = [];
        strippedNames = [];
        bioLetterList.forEach((thename) => {
            //get name from bio:
            lName = stripName(thename.lastName);
            fName = stripName(thename.firstName);
            mName = stripName(thename.middleName);

            strippedNames.push([lName, mName, fName]);

            if (thename.firstName !== "") {
                if (
                    thename.middleName != "" &&
                    thename.middleName.charAt(0) != '"'
                )
                    mid = thename.middleName.charAt(0) + "."; //middle initial
                else if (
                    thename.familyName != "" &&
                    thename.familyName.charAt(0) != '"'
                )
                    mid = thename.familyName.charAt(0) + "."; //maiden initial
                else mid = "";

                names.push(
                    thename.lastName + ", " + thename.firstName + " " + mid,
                );
            } else names.push(thename.lastName);
        });
        namesLists.push(names);
        strippedNamesList.push(strippedNames);
    });

    //build each entry, clickable:
    if (!topical && !search) {
        for (i = 0; i < namesLists[letterIndex].length; i++) {
            //get name for display:
            firstCommaLast = namesLists[letterIndex][i].replaceAll("'", "");

            //build table entry:
            toAdd =
                "<tr><td class='name-link' id='name-" +
                letterIndex +
                "-" +
                i +
                "'>" +
                "<a title='" +
                firstCommaLast +
                "'onclick='onclickForMakeBio(" +
                letterIndex +
                ", " +
                i +
                ", false, true, true, false)'>" +
                firstCommaLast +
                "</a>" +
                "</td></tr>";

            html += toAdd;
        }
    }
    html += "</table>";

    //put the table in the left side:
    alpha = "abcdefghijklmnopqrstuvwxyz";
    ltr = alpha[letterIndex];

    if (!topical && !search)
        if (namesLists[letterIndex].length != 0) {
            document.getElementById("side-table").innerHTML = html;

            if (!stepping) makeBio(letterIndex, 0, true, false, false, false);
        } else {
            document.getElementById("side-table").innerHTML =
                "No entries for " + ltr.toUpperCase() + " yet";
            document.getElementById("bio").innerHTML =
                "<h1>No entries for " + ltr.toUpperCase() + " yet</h1>";
        }

    if (!topical) setBoldInSideBar(all_bios, letterIndex, personIndex);
}
/**
 * Eliminates bad characters from names, then makes link to bio from names
 * @param {String} l last name
 * @param {String} m  middle name
 * @param {String} f first name
 * @returns html of bio
 */
function getHref(l, m, f) {
    l = l.replaceAll(",", "");
    l = l.replaceAll("'", "");
    return (
        "bios.html?last=" +
        l.replaceAll(" ", "") +
        "&middle=" +
        m +
        "&first=" +
        f
    );
}
/**
 * General sorting algorithm based on up to 3 properties
 * @param  jsonArray array of JSON values
 * @param {String} prop1 sort by this property first
 * @param {String} prop2  sort by this property second
 * @param {String} prop3  sort by this property third
 * @returns sorted array
 */
function sortJsonByProperties(jsonArray, prop1, prop2, prop3) {
    jsonArray = jsonArray.sort((a, b) => {
        if (a[prop1] < b[prop1]) return -1;
        if (a[prop1] > b[prop1]) return 1;
        if (a[prop2] < b[prop2]) return -1;
        if (a[prop2] > b[prop2]) return 1;
        if (a[prop3] < b[prop3]) return -1;
        if (a[prop3] > b[prop3]) return 1;
        return 0;
    });
    return jsonArray;
}
let catArray = [];
/**
 * returns array of all bios files, sorted by name
 */
function getBios() {
    all_bios = [
        a_bios,
        b_bios,
        c_bios,
        d_bios,
        e_bios,
        f_bios,
        g_bios,
        h_bios,
        i_bios,
        j_bios,
        k_bios,
        l_bios,
        m_bios,
        n_bios,
        o_bios,
        p_bios,
        q_bios,
        r_bios,
        s_bios,
        t_bios,
        u_bios,
        v_bios,
        w_bios,
        x_bios,
        y_bios,
        z_bios,
    ];
    //sort each bio list by LN, MN, FN
    all_bios2 = [];
    all_bios.forEach((letter) => {
        all_bios2.push(
            sortJsonByProperties(letter, "lastName", "middleName", "firstName"),
        );
    });
    all_bios = all_bios2;
    return all_bios;
}
/**
 * Sets up page that sorts by category/topic
 */
function setupCategories() {
    document.getElementById("side-table").innerHTML = "NAMES:";

    document.getElementById("bio").innerHTML = "BIO:";

    var all_bios = getBios();

    allCats = {};

    for (let ltr = 0; ltr < all_bios.length; ltr++) {
        //get list of people for this letter:
        bio_for_ltr = all_bios[ltr];

        //go ghrough each person:
        for (
            let personIndex = 0;
            personIndex < bio_for_ltr.length;
            personIndex++
        ) {
            //get person:
            person = bio_for_ltr[personIndex];

            //get categories for this person:
            currentCat = person.categories;

            //go through all categories for this person:
            currentCat.forEach((cat) => {
                mid = "";
                //build name display:
                if (person.middleName != "") mid = person.middleName.charAt(0);
                nm = person.lastName + ", " + person.firstName + " " + mid;

                //if new category, add array with new name, and indices for ltr and namne:
                if (!allCats.hasOwnProperty(cat))
                    allCats[cat] = [[nm, ltr, personIndex]];
                else allCats[cat].push([nm, ltr, personIndex]); //just add name to exising array
            });
        }
    }
    //put lists of names into array instead of dictionary
    var options = Object.keys(allCats).sort();
    catArray = [];

    for (let index = 0; index < options.length; index++) {
        const element = options[index];
        catArray.push([options[index], allCats[options[index]]]);
    }
    //set topic selector:
    let html = "<table><tr><td>TOPIC:</td></tr>";

    //build each entry, clickable:
    for (i = 0; i < catArray.length; i++) {
        var opt = catArray[i];
        html +=
            "<tr><td class='name-link'><a id='topic" +
            i +
            "' onclick='showNamesForTopical(" +
            i +
            ")'>" +
            catArray[i][0] +
            "</a></td></tr>";
    }
    html += "</table>";

    //put the table in the left side:
    document.getElementById("side-table-cats").innerHTML = html;
}
/**
 *
 * @param {String} html html code to remove elements from
 * @param {String} el element to be removed
 * @returns original html with all parts of elements removed
 */
function removeElements(html, el) {
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, "text/html");

    doc.querySelectorAll(el).forEach((thing) => thing.remove());

    return doc.body.innerHTML;
}
function removeLinks(html) {
    let parser = new DOMParser();
    let doc = parser.parseFromString(html, "text/html");

    doc.querySelectorAll("a").forEach((link) => {
        link.replaceWith(...link.childNodes);
    });

    return doc.body.innerHTML;
}

/**
 *
 * @param {String} fn
 * @param {String} mn
 * @param {String} ln
 * @return 2-element array with letter index and location index of person specified
 */
function getLocation(ln, mn, fn) {
    indexofLetter = 0;
    indexOfPerson = 0;
    all_bios = getBios(); //all JSON bios
    //go through each letter:
    for (let i = 0; i < all_bios.length; i++) {
        bios = all_bios[i];

        //FIND INDEX OF PERSON:
        for (let personIndex = 0; personIndex < bios.length; personIndex++) {
            //stripped-down version to compare to URL version:
            fName = stripName(bios[personIndex].firstName);
            mName = stripName(bios[personIndex].middleName);
            lName = stripName(bios[personIndex].lastName);
            if (fn === fName && mn === mName && ln === lName) {
                indexofLetter = i;
                indexOfPerson = personIndex;
            }
        }
    }
    return [indexofLetter, indexOfPerson];
}
/**
 * Builds list of names for selected category (used for topical.html)
 * @param Integer option to get {name, letter index, name index within letter}
 */
var choice = "";
function showNamesForTopical(option) {
    choice = catArray[option];

    //bold the selected topic:
    for (i = 0; i < catArray.length; i++) {
        if (i == option)
            document.getElementById("topic" + i).style.fontWeight = "bold";
        else document.getElementById("topic" + i).style.fontWeight = "normal";
    }

    let html = "<table><tr><td></td></tr>";
    //build each entry, clickable:
    for (i = 0; i < choice.length; i++) {
        for (j = 0; j < choice[i].length; j++)
            if (choice[i][j][0].length > 1)
                html +=
                    "<tr><td class='name-link' id='name-" +
                    choice[i][j][1] + //letter
                    "-" +
                    choice[i][j][2] + //place in letter list
                    "'>" +
                    "<a onclick='makeBio(" +
                    choice[i][j][1] +
                    ", " +
                    choice[i][j][2] +
                    ", false, true, true, false)'>" +
                    choice[i][j][0] +
                    "</a>" +
                    "</td></tr>";
    }
    html += "</table>";

    //put the table in the left side:

    document.getElementById("side-table").innerHTML = html;
    makeBio(choice[1][0][1], choice[1][0][2], true, true, true, false);
}
/**
 *
 * Formats the date for display
 * @param date the date in the form MM.DD.YYYY
 * @returns formatted date (currently Month day, YEAR)
 */
function formatDate(prefix, date) {
    var months = [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December",
    ];
    if (
        date.substring(0, 2) == "ca" ||
        date.substring(0, 2) == "c." ||
        date.substring(0, 5) == "circa"
    ) {
        //circa
        d = date.substring(date.length - 4).trim();

        return prefix + "circa " + d;
    } else {
        //just the 4-digit year:
        if (date.length == 4) return prefix + " " + date;

        //no date:
        if (date == "" || date == "00.00.00") return prefix;

        //HAS SOME INFO ABOUT DATE:
        //separate the parts of the date:
        let [monthNum, dayNum, year] = date.split(".");

        //if only year:
        if (monthNum == "00" && dayNum == "00") return prefix + year;

        //has month, so get name of month:
        var monthName = months[parseInt(monthNum - 1)];

        //has only month, not day:
        if (dayNum == "00") return prefix + monthName + " " + year;
        //has all three:
        dayNum = dayNum.charAt(0) == "0" ? dayNum.charAt(1) : dayNum; //get rid of leading 0

        return prefix + monthName + " " + dayNum + ", " + year;
    }
}

/**
 *
 * @param {String} loc
 * @returns empty string or location with "in" before it
 */
function formatLocation(loc) {
    if (loc == "") return "";
    else return " in " + loc;
}
/**
 * Creates the menu bar at the top of each page
 * @param {Integer} whichOneGray the index of the menu item that will be set to grey
 */
function setMenu(whichOneGray) {
    if (whichOneGray != whichOneGray) recents = false;

    menu =
        '<a id="0" class="top-links" href="index.html">Home</a>' +
        '<a id="1" class="search-buttons" href="bios.html">Name Index</a>' +
        '<a id="2" class="search-buttons" href="topical.html">Subject Index</a>' +
        '<a id="3" class="top-links" href="search.html">Site Search &#x1F50E;</a>' +
        '<a id="4" class="search-buttons" href="firsts.html">Firsts</a>' +
        '<a id="5" class="search-buttons" href="funfacts.html">Fun Facts</a>' +
        '<a id="6" class="top-links" href="recents.html">Recently Added</a>' +
        '<a id="7" class="top-links" href="resources.html">Resources</a>' +
        '<a id="8" class="top-links" href="nominations.html">Nominations</a>' +
        '<a id="9" class="top-links" href="map.html">Map &#x1F4CD;</a>' +
        '<a id="10" class="top-links" href="about.html">About</a>' +
        '<a id="11" class="top-links" href="info.html">&#x24D8;</a>' +
        '<a href="javascript:void(0);" class="icon" onclick="resizeMenu()">' +
        '<i class="fa fa-bars"> <span id="menu-text">MENU</span></i>' +
        "</a>";
    document.getElementById("myTopnav").innerHTML = menu;
    document.getElementById("" + whichOneGray).style.backgroundColor =
        "rgb(115, 114, 114)";
}
/**
 * Make all bios arrays available and do counts
 */
function setTotals(about) {
    setMenu(10);
    recents = false;
    alph = "abcdefghijklmnopqrstuvwxyz";
    var all_bios = getBios();

    all_bios.forEach((peopleArray) => {
        personCounts.push(peopleArray.length);
        totalEntries += peopleArray.length;
    });

    if (about) {
        //used in About page
        document.getElementById("total-women").innerHTML = totalEntries;
        document.getElementById("total2").innerHTML = totalEntries;
    }

    // Collapsible function for main headers
    var collapsibles = document.getElementsByClassName("collapsible");
    for (var i = 0; i < collapsibles.length; i++) {
        collapsibles[i].addEventListener("click", function () {
            this.classList.toggle("active");
            var content = this.nextElementSibling;
            if (content.style.display === "block") {
                content.style.display = "none";
            } else {
                content.style.display = "block";
            }
        });
    }
}
function generateAndShuffleRange(start, end) {
    // 1. Create the initial ordered array (e.g., [1, 2, ..., 10])
    const range = Array.from({ length: end - start + 1 }, (_, i) => start + i);

    // 2. Apply the Fisher-Yates Shuffle algorithm
    let m = range.length,
        t,
        i;
    while (m) {
        // Pick a remaining element
        i = Math.floor(Math.random() * m--);
        // And swap it with the current element
        t = range[m];
        range[m] = range[i];
        range[i] = t;
    }
    return range;
}
var numInRandomList = 0;
var all_people = [];
/**
 * Sets up Subject Index page
 */
function startTopical() {
    setMenu(2);
    setupCategories();
    makeSidebar(0, 0, false, true, false);
    init(true, false);
}
/**
 * chooses a random person
 * Called by the Random button
 */
function ranPerson() {
    setTotals(false);
    ltrCount = 0;
    //count how many total people to choose from:
    if (all_people.length == 0)
        all_bios.forEach((bioLetterList) => {
            let personCount = 0;

            //go through each name for this letter:
            bioLetterList.forEach((thename) => {
                all_people.push([ltrCount, personCount]);
                personCount++;
            });
            ltrCount++;
        });

    //pick one:
    chosen = Math.floor(Math.random() * all_people.length);

    //get letter and person within letter:
    currentLetter2 = all_people[chosen][0];
    currentPersonIndex2 = all_people[chosen][1];

    makeSidebar(currentLetter2, currentPersonIndex2, false, false, false);

    setBoldInSideBar(all_bios, currentLetter2, currentPersonIndex2);

    makeBio(currentLetter2, currentPersonIndex2, false, false, false, false);
    //display:

    site = getHref(
        strippedNamesList[currentLetter2][currentPersonIndex2][0],
        strippedNamesList[currentLetter2][currentPersonIndex2][1],
        strippedNamesList[currentLetter2][currentPersonIndex2][2],
    );

    //ensures sidebar and URL match person selected:
    bioURL =
        "/" + getHref(person.lastName, person.middleName, person.firstName);
    window.history.pushState({}, "New Title", bioURL);
}
function setBoldInSideBar(bios, letter, loc) {
    for (let person = 0; person < bios[letter].length; person++) {
        document.getElementById(
            "name-" + letter + "-" + person,
        ).style.fontWeight = "normal";
    }
    document.getElementById("name-" + letter + "-" + loc).style.fontWeight =
        "bold";
}
// Handle forward/back buttons
window.addEventListener("popstate", (event) => {
    // If a state has been provided, we have a "simulated" page
    // update the current page.
    if (!recents) {
        console.log("popstate", window.location.href);
        //get URL params and reload page
        startBio();
    }
});
/**
 * Go to previous person (wraps to next letter when needed)
 * calle by Previous button
 */
function previous() {
    currentPersonIndex--;

    if (currentPersonIndex <= -1) {
        //go to previous letter and change sidebar
        currentLetter--;
        if (currentLetter == -1) currentLetter = 25;
        if (all_bios[currentLetter].length == 0) currentLetter--;

        currentPersonIndex = all_bios[currentLetter].length - 1;
        makeSidebar(currentLetter, currentPersonIndex, true, false, false);
    }
    site = getHref(
        strippedNamesList[currentLetter][currentPersonIndex][0],
        strippedNamesList[currentLetter][currentPersonIndex][1],
        strippedNamesList[currentLetter][currentPersonIndex][2],
    );
    makeBio(currentLetter, currentPersonIndex, true, false, false, false);
    document.getElementById(
        "name-" + currentLetter + "-" + currentPersonIndex,
    ).style.fontWeight = "bold";

    bioURL =
        "/" + getHref(person.lastName, person.middleName, person.firstName);
    window.history.pushState({}, "New Title", bioURL);
    console.log("prev:", bioURL);

    setBoldInSideBar(all_bios, currentLetter, currentPersonIndex);
}
/**
 * Go to nextperson (wraps to next letter when needed)
 * called by Next button
 */
function next() {
    currentPersonIndex++;

    if (currentPersonIndex >= all_bios[currentLetter].length) {
        //go to next letter and change sidebar
        currentLetter++;
        if (currentLetter == 26) currentLetter = 0;
        if (all_bios[currentLetter].length == 0) currentLetter++;
        if (currentLetter == 26) currentLetter = 0;

        currentPersonIndex = 0;
        makeSidebar(currentLetter, currentPersonIndex, true, false, false);
        document.getElementById(
            "name-" + currentLetter + "-" + currentPersonIndex,
        ).style.fontWeight = "bold";
    }
    site = getHref(
        strippedNamesList[currentLetter][currentPersonIndex][0],
        strippedNamesList[currentLetter][currentPersonIndex][1],
        strippedNamesList[currentLetter][currentPersonIndex][2],
    );
    makeBio(currentLetter, currentPersonIndex, false, false, false, false);
    bioURL =
        "/" + getHref(person.lastName, person.middleName, person.firstName);
    window.history.pushState({}, "New Title", bioURL);
    // console.log("next:", bioURL);

    setBoldInSideBar(bios, currentLetter, currentPersonIndex);
}
/**
 * Build clickable list of letters of alphabet, set up buttons on bio page
 * @param {Boolean} topical true if called from topical.html
 * @param {Boolean} search true if called from search.html
 */
function init(topical, search) {
    if (!search) localStorage.setItem("linkLetter", "A");

    //get rid of ltr after done with topics
    let alphaList = "<span id='select'>SELECT: </span>";

    //build all letter links:
    for (let index = 0; index < 26; index++) {
        const element = alphabet[index];

        alphaList +=
            '<a onclick="onclickLetter(' +
            index +
            ", 0, false, " +
            topical +
            ", false" +
            ')" class="letter-link letter-links">' +
            element.toUpperCase() +
            "</a>";
    }

    //add other divs to bio page:
    html =
        '<div style="margin: 0vh 5vw 0vh 5vw;">' +
        "<center>" +
        "<h1 id='the-heading'>" +
        '    <div id="opening-pictures">Cambridge Women\'s Heritage Project</div>';
    html +=
        '</Center><p style="font-size:2.5vh; margin-top:0.5vh; margin-bottom:0.5vh" align="center">';

    //add ALPHABET LIST:
    if (!topical && !search) html += alphaList;

    //add prev, random, next buttons:
    if (!topical && !search)
        html +=
            "<center>" +
            "<button onclick='previous()' class='random-button-sm' id='prev-btn'><< PREV</button>" +
            '<button class="random-button-sm"  id="rand-btn" role="button" onclick="ranPerson(1)">' +
            "RANDOM ENTRY</button>" +
            "<button onclick='next()' class='random-button-sm'  id='next-btn'>NEXT >></button>";

    if (!topical && !search) html += "<br></center>" + "</div>";
    else html += "</center></div>";

    document.getElementById("intro-HTML").innerHTML = html;

    //bottom of page:
    if (!topical && !search) html = '<div style="margin-bottom:50px"> </div>';
    else html = "";

    document.getElementById("end-HTML").innerHTML = html;
}
