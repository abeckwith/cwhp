function extractHrefsFromString(htmlString) {
    // 1. Create a new DOMParser instance.
    const parser = new DOMParser();

    // 2. Parse the HTML string into a Document object.
    const doc = parser.parseFromString(htmlString, "text/html");

    // 3. Use querySelectorAll to find all 'a' (anchor) elements.
    const anchorElements = doc.querySelectorAll("a");

    // 4. Extract the 'href' attribute from each element.
    const urls = Array.from(anchorElements).map((anchor) => {
        // The .href property returns the absolute URL, even if the attribute is relative.
        return anchor.href;
        // Alternatively, use getAttribute('href') to get the exact value as written in the HTML string.
        // return anchor.getAttribute('href');
    });

    // 5. Return the list of URLs.
    return urls;
}
async function copyTextToClipboard() {
    try {
        // Check if the Clipboard API is available and the method exists
        if (navigator?.clipboard?.writeText) {
            await navigator.clipboard.writeText(
                allJustNames.replaceAll("<br>", ""),
            );
            console.log("Text successfully copied to clipboard");
            document.getElementById("copy-button").textContent =
                "COPIED TO CLIPBOARD!";
        } else {
            console.error("Clipboard API writeText not supported");
        }
    } catch (err) {
        console.error("Failed to copy text: ", err);
    }
}
function getNextLetter(char) {
    if (char === "z") return "a";
    if (char === "Z") return "A";
    return String.fromCharCode(char.charCodeAt(0) + 1);
}

function loadInfoPage(checkLinks) {
    setMenu(11);
    recents = false;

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

    recentObjects = []; //array of recent entries
    aliveObjects = []; //array of people likely still alive
    deathDateObjects = [];
    birthSort = [];
    deathSort = [];

    allNames = "";
    allOrgs = "";
    allJustNames = "";
    bio_count = 0; //total number of people bios
    org_count = 0; //total number of organizations
    noimgct = 0; //total with no image
    noqtct = 0; //total with no quote
    nbdct = 0; //total with no birthday
    nddct = 0; //total with no death date
    wip = 0; //# of works in progress
    wipList =
        "<table><Tr><th>Name</th><th>Title</th><Th>Date Created</th></tr>";
    pocct = 0; //total number of people of color
    pocList = "";

    currentDate = new Date();
    currentDate = currentDate.toLocaleDateString("en-US");

    nophotocount = 0;
    bDayCount = 0;

    //used in console..og
    noQuote = "";
    noImage = "";
    nobirthDate = "";

    let noAddress = "";
    noAddressCt = 0;
    womanCount = 0; //total number that are people
    orgcount = 0; //total number that are organizations
    output = "";
    linkCount = 0;
    //GET AND DISPLAY ALL INFO:
    if (checkLinks) {
        alpha = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        linkLetter = localStorage.getItem("linkLetter");

        if (alpha.indexOf(linkLetter) == -1) linkLetter = "A";

        letter = window.prompt("A-Z of last name: ", linkLetter).toUpperCase();
        ltr_index = alpha.indexOf(letter);
        bioLetterList = all_bios[ltr_index];
        //go through each name for this letter:
        bioLetterList.forEach((thename) => {
            //CHECK FOR DEAD LINKS
            //get all URLS in the references for this person:
            const foundUrls = extractHrefsFromString(thename.references);
            foundUrls.forEach((link) => {
                window.open(link, "_blank");
            });
        });
        localStorage.setItem("linkLetter", getNextLetter(letter));
    }
    all_bios.forEach((bioLetterList) => {
        //go through each name for this letter:
        bioLetterList.forEach((thename) => {
            //people of color count:
            if (thename.poc) {
                pocct++;
                pocList +=
                    pocct +
                    ". " +
                    thename.lastName +
                    ", " +
                    thename.firstName +
                    "\n";
            }
            //count organizations vs. people:
            if (thename.firstName == "") orgcount++;
            else womanCount++;
            ``;
        });
    });
    yrsTotal = 0;
    yrsCt = 0;
    //SET UP DISPLAY:

    topDisplay =
        "TOTAL in database: <B>" + (orgcount + womanCount) + "</b><br>";

    topDisplay += "# of Women: <B>" + womanCount + "</b><br>";
    topDisplay += "# of Organizations:<B> " + orgcount + "</b><br>";
    topDisplay += noAddress;

    all_bios.forEach((bioLetterList) => {
        //go through each name for this letter:
        bioLetterList.forEach((thename) => {
            //GET NAME AND MAKE LINK FOR THIS PERSON:
            lName = stripName(thename.lastName);
            fName = stripName(thename.firstName);
            mName = stripName(thename.middleName);
            theLink =
                "<a target='_blank' href='" +
                getHref(lName, mName, fName) +
                "'>" +
                thename.lastName +
                ", " +
                thename.firstName +
                "</a>";

            //ONLY for women that have died:
            yr = parseInt(thename.birthDate.slice(-4));
            currentYear = new Date().getFullYear();
            ageVal = currentYear - yr;

            likelyDead = ageVal > 95 || thename.deathDate != "";
            //check if no birthdate given:
            if (
                (thename.birthDate.slice(3, 5) == "00" ||
                    thename.birthDate == "") &&
                thename.firstName != "" &&
                likelyDead
            ) {
                nobirthDate += theLink + "<br>";
                nbdct++;
            }
            //check if ADDRESS found

            //if no address and there over 95 or do have a death date:
            if (
                !thename.addressFound &&
                likelyDead &&
                thename.firstName != ""
            ) {
                noAddress += theLink + "<br>";
                noAddressCt++;
            }
            //check if no deathdate given:

            if (thename.narrative.indexOf("blockquote") == -1) {
                //check if no quote yet:
                noQuote += theLink + "<br>";
                noqtct++;
            }
            //two photos and I'm not using the first one:
            if (thename.photos.length == 1 && thename.photos[0] == "") {
                noImage += theLink + "<br>";
                noimgct++;
            }

            //for sorting by birthyear:
            nameForSort = thename.firstName + " " + thename.lastName;
            dateForSort = thename.birthDate.slice(-4);
            theTitle = thename.title;
            //for sorting by deathyear:
            deathDateForSort = thename.deathDate.slice(-4);

            //if year has 4 digits, valid year:
            if (dateForSort.length == 4)
                birthSort.push({ theLink, dateForSort, theTitle });
            if (deathDateForSort.length == 4)
                deathSort.push({ theLink, deathDateForSort });

            //set up display for this person:
            nameBuild =
                // bio_count +
                // ". " +
                thename.lastName +
                ", " +
                thename.firstName +
                " " +
                thename.middleName;

            ///get rid extra comma that orgs will have:
            if (nameBuild.slice(-3) === ",  ")
                nameBuild = nameBuild.substring(0, nameBuild.length - 3);

            //add family name:
            if (thename.familyName != "")
                nameBuild += " (" + thename.familyName + ")";

            // nameBuild += "<br>";

            theLink =
                "<a target='_blank' href='" +
                getHref(lName, mName, fName) +
                "'>";

            if (thename.organization) {
                theLink += "" + nameBuild + "";
                justName = thename.lastName;
            } else {
                theLink += nameBuild;
            }

            //add in title for each person and add to html build:
            loc = thename.title.toLowerCase().indexOf("<br>");
            if (loc != -1) titleStripped = thename.title.substring(0, loc);
            else titleStripped = thename.title;

            if (!thename.organization) {
                bio_count++;

                allNames +=
                    bio_count +
                    ". " +
                    theLink +
                    "</a>, &nbsp;&nbsp; " +
                    titleStripped +
                    "<br>";
            } else{
                org_count++;
                allOrgs +=
                    org_count +
                    ". " +
                    theLink +
                    "</a>, &nbsp;&nbsp; " +
                    titleStripped +
                    "<br>";
            }
            allJustNames += nameBuild + "\n<br>";

            //check if has full date (as opposed to ca.2016)
            hasFullDate =
                thename.birthDate.substring(0, 2) != "00" &&
                thename.birthDate.indexOf("ca") == -1;
            hasFullDeathDate =
                thename.deathDate.substring(0, 2) != "00" &&
                thename.deathDate.indexOf("ca") == -1;
            // console.log(thename.lastName + ":" + thename.deathDate.substring(0, 2) )

            //has a full birthdate:
            if (thename.birthDate != "" && hasFullDate) {
                bDayCount++;

                year = parseInt(thename.birthDate.substring(6));
                dayNum = parseInt(thename.birthDate.substring(3, 5));
                monthNum = parseInt(thename.birthDate.substring(0, 2));

                yrs = parseInt(currentDate.slice(-4)) - year; //age of person

                lName = stripName(thename.lastName);
                fName = stripName(thename.firstName);
                mName = stripName(thename.middleName);

                //build BIRTHDAY table entry:
                html_build =
                    "<tr><td>" +
                    thename.birthDate.replaceAll(".", "/") +
                    "</b></td><td style='padding-left:10px;'><a target='_blank' href='" +
                    getHref(lName, mName, fName) +
                    "'>" +
                    thename.lastName +
                    ", " +
                    thename.firstName +
                    "</a></td><td style='text-align:right'>" +
                    yrs +
                    "</td><td style='text-align:right'>" +
                    // if (thename.birthLocation != "")
                    thename.birthLocation +
                    "</td>";
                html_build += "</tr>";

                recentObjects.push({ html_build, monthNum, year, dayNum });
            }
            //look for women that my still be alive:
            yr = parseInt(thename.birthDate.slice(-4));

            currentYear = new Date().getFullYear();
            if (currentYear - yr < 100 && thename.deathDate == "") {
                aliveObjects.push(thename);
            }
            //has a full deathdate:
            if (thename.deathDate != "" && hasFullDeathDate) {
                deathYear = parseInt(thename.deathDate.substring(6));
                if (thename.birthDate.indexOf("ca") != -1)
                    birthYear = parseInt(thename.birthDate.substring(3));
                else birthYear = parseInt(thename.birthDate.substring(6));
                // console.log(thename.lastName, deathYear, birthYear);
                dayNum = parseInt(thename.deathDate.substring(3, 5));
                monthNum = parseInt(thename.deathDate.substring(0, 2));

                yrs = deathYear - birthYear; //age of person
                //for avg:
                yrsTotal += yrs;
                yrsCt++;

                lName = stripName(thename.lastName);
                fName = stripName(thename.firstName);
                mName = stripName(thename.middleName);

                //build BIRTHDAY table entry:
                html_build =
                    "<tr><td>" +
                    thename.deathDate.replaceAll(".", "/") +
                    "</b></td><td style='padding-left:10px;'><a target='_blank' href='" +
                    getHref(lName, mName, fName) +
                    "'>" +
                    thename.lastName +
                    ", " +
                    thename.firstName +
                    "</a></td><td style='text-align:right'>" +
                    yrs +
                    "</td><td style='text-align:right'>" +
                    // if (thename.birthLocation != "")
                    thename.deathLocation +
                    "</td>";
                html_build += "</tr>";

                deathDateObjects.push({
                    html_build,
                    monthNum,
                    deathYear,
                    dayNum,
                });
            }
            if (thename.workInProgress) {
                wip++;
                wipList +=
                    "<Tr><Td style='padding:5px;'><a target='_blank' href='" +
                    getHref(lName, mName, fName) +
                    "'>" +
                    thename.lastName +
                    ", " +
                    thename.firstName +
                    "</a></td><td>" +
                    thename.title +
                    "</td><Td>" +
                    thename.dateCreated +
                    "</td></tr>";
            }
        });
        console.log(yrsTotal / yrsCt);
    });
    wipList += "</table>";
    allJustNames = (bio_count + org_count) + "\n" + allJustNames;

    //women that don't yet have birthdate and are no longer alive:
    disp = "" + "(" + nbdct + ")<br>" + nobirthDate;
    document.getElementById("nobirthday-display").innerHTML = disp;

    disp2 = "" + "(" + noimgct + ")<br>" + noImage;
    document.getElementById("image-display").innerHTML = disp2;

    disp3 = "" + "(" + noqtct + ")<br>" + noQuote;
    document.getElementById("quote-display").innerHTML = disp3;

    disp4 = "" + "(" + noAddressCt + ")<br>" + noAddress;
    document.getElementById("address-display").innerHTML = disp4;

    //SORT ALGORITHM: first by year, then month, then day:
    recentsSorted = recentObjects.sort((a, b) => {
        if (parseInt(a.monthNum) > parseInt(b.monthNum)) return 1;
        if (parseInt(a.monthNum) < parseInt(b.monthNum)) return -1;

        if (a.theDate != "none" && b.theDate != "none") {
            if (parseInt(a.dayNum) > parseInt(b.dayNum)) return 1;
            if (parseInt(a.dayNum) < parseInt(b.dayNum)) return -1;
        }

        return 0;
    });
    //SORT ALGORITHM: first by year, then month, then day:
    deathDateSorted = deathDateObjects.sort((a, b) => {
        if (parseInt(a.monthNum) > parseInt(b.monthNum)) return 1;
        if (parseInt(a.monthNum) < parseInt(b.monthNum)) return -1;

        if (a.theDate != "none" && b.theDate != "none") {
            if (parseInt(a.dayNum) > parseInt(b.dayNum)) return 1;
            if (parseInt(a.dayNum) < parseInt(b.dayNum)) return -1;
        }

        return 0;
    });
    //SORT ALGORITHM: first name:
    aliveList = aliveObjects.sort((a, b) => {
        if (a.lastName > b.lastName) return 1;
        if (a.lastName < b.lastName) return -1;
        return 0;
    });

    bDisplay =
        "<table><tr><th>Birthdate:</th><th>Name:</th><th>Age:</th><th>Born in:</th></tr>";
    dDisplay =
        "<table><tr><th>Deathdate:</th><th>Name:</th><th>Age:</th><th>Died in:</th></tr>";
    previous_month = "00";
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

    //sort by month:
    recentsSorted.forEach((bio) => {
        if (bio.monthNum > previous_month)
            bDisplay +=
                "<tr><td><b>" + months[bio.monthNum - 1] + "</b></td></tr>";
        bDisplay += bio.html_build;
        previous_month = bio.monthNum;
    });
    //sort by month:
    deathDateSorted.forEach((bio) => {
        if (bio.monthNum > previous_month)
            dDisplay +=
                "<tr><td><b>" + months[bio.monthNum - 1] + "</b></td></tr>";
        dDisplay += bio.html_build;
        previous_month = bio.monthNum;
    });

    bDisplay += "</table>";
    dDisplay += "</table>";
    //BUILD TABLE OF LIKELY ALIVE:
    aliveDisplay =
        "<table><Tr><th>Name</th><th>BrthYr</th><th>Age</th><th>Description</th></tr>";

    currentYear = new Date().getFullYear();
    aliveList.forEach((bio) => {
        lName = stripName(bio.lastName);
        fName = stripName(bio.firstName);
        mName = stripName(bio.middleName);
        aliveDisplay +=
            "<tr><td><a target='_blank' href='" +
            getHref(lName, mName, fName) +
            "'>" +
            bio.lastName +
            ", " +
            bio.firstName +
            "</a></td><td>&nbsp;&nbsp;" +
            bio.birthDate.slice(-4) +
            "</td><td style='text-align:right'>" +
            (currentYear - bio.birthDate.slice(-4)) +
            "&nbsp;&nbsp;</td><Td>" +
            bio.title +
            "</td></tr>";
    });
    aliveDisplay += "</table>";

    birthList = birthSort.sort((a, b) => {
        if (a.dateForSort > b.dateForSort) return 1;
        if (a.dateForSort < b.dateForSort) return -1;
        return 0;
    });
    //BUILD TABLE SORTED BY BIRTH YEAR
    birthDisplay =
        "In order of year of birth:<br><table><Tr><th>YEAR</th><th>Name</th><th>Description</th></tr>";

    birthList.forEach((bio) => {
        birthDisplay +=
            "<tr><td class='birthT'>&nbsp;&nbsp;" +
            bio.dateForSort +
            "&nbsp;&nbsp;</td><td>" +
            bio.theLink +
            "</td><td>" +
            bio.theTitle;
        ("</td></tr>");
    });

    document.getElementById("summary-numbers").innerHTML = topDisplay;

    document.getElementById("birthday-display").innerHTML =
        bDisplay + "<br>TOTAL Known Birthdays:" + bDayCount;
    document.getElementById("deathday-display").innerHTML = dDisplay;

    document.getElementById("alive-display").innerHTML = aliveDisplay + "<br>";

    document.getElementById("all-display").innerHTML = "<B>WOMEN:</B><BR>"+allNames + "<br><b>WOMEN'S ORGANIZATIONS:<BR></B>" + allOrgs;
    // document.getElementById("all-display-just-names").innerHTML = allJustNames;

    document.getElementById("birth-display").innerHTML = birthDisplay;

    document.getElementById("wip").innerHTML =
        "<br><i>Posted with partial profile:</i><Br>(" +
        wip +
        ")" +
        wipList +
        "";

    //set up preview popups for all links:
    const preview = document.getElementById("pagePreview");
    const frame = preview.querySelector("iframe");
    const links = document.querySelectorAll("a");
    // console.log(links);
    let hideTimer;

    links.forEach((link) => {
        link.addEventListener("mouseenter", () => {
            clearTimeout(hideTimer);

            // Only preview pages on this same website.
            const url = new URL(link.href, location.href);
            if (url.origin !== location.origin) return;

            // Place the preview below the link.
            const rect = link.getBoundingClientRect();
            const width = 600;
            const height = 520;

            let left = rect.left;
            let top = rect.bottom + 8;

            // Keep the preview inside the viewport.
            left = Math.max(8, Math.min(left, innerWidth - width - 8));

            if (top + height > innerHeight - 8) {
                top = rect.top - height - 8;
            }

            top = Math.max(8, top);

            preview.style.left = left + "px";
            preview.style.top = top + "px";
            preview.style.display = "block";

            // Avoid reloading the same page repeatedly.
            if (frame.src !== url.href) {
                frame.src = url.href;
            }
        });

        link.addEventListener("mouseleave", () => {
            hideTimer = setTimeout(() => {
                preview.style.display = "none";
            }, 150);
        });
    });
}
