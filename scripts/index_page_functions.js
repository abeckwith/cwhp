function setUpMainPage() {
    currentDate = new Date();
    recents = false;

    // Short format (e.g., "12/16/2025")

    currentDate = currentDate.toLocaleDateString("en-US");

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
    //go through each bio and check for match with today's date:
    endings = {
        0: "th",
        1: "st",
        2: "nd",
        3: "rd",
        4: "th",
        5: "th",
        6: "th",
        7: "th",
        8: "th",
        9: "th",
    };
    //get components of date:
    nums = currentDate.split("/");
    crMonth = nums[0];
    crDay = nums[1];
    crYear = nums[2];

    /*
     * Get most recent bios that have been added to the project and display them
     */
    //used to sort:
    recentYear = 0;
    recentMonth = 0;
    recentDay = 0;

    //go through every bio:
    all_bios.forEach((bioLtr) => {
        bioLtr.forEach((bio) => {
            //CHECK IF BIO BELONGS TO RECENTS:
            if (bio.dateCreated.indexOf(".") != -1) {
                found = false;
                //get year, month day:
                created = bio.dateCreated.split(".");
                y = parseInt(created[2]);
                m = parseInt(created[0]);
                d = parseInt(created[1]);

                //is it a recent enough year?
                if (y > recentYear) {
                    found = true;
                }
                //if it's the same as the most recent, check if it's a closer day or month:
                if (y == recentYear) {
                    if (m == recentMonth) {
                        if (d >= recentDay) found = true;
                    }
                    if (m > recentMonth) found = true;
                }

                //found a recent:
                if (found && !bio.workInProgress) {
                    recentYear = y;
                    recentMonth = m;
                    recentDay = d;
                    formattedDate = formatDate("", bio.dateCreated);
                    signUpURL = "https://forms.cloud.microsoft/pages/responsepage.aspx?id=54tqwHmEc02zUZO8m6gpXMWZUW_AkudMvWVRh761HltUNEhIODY2M0FKSVpLR0M4QjJNWDBLSzFJNi4u&route=shorturl"
                    mostRecentHMTL =
                        "<i><span id='latest-text'>Latest addition to the project:</span> </i><br>" +
                        "<span id='latest-link'><a  href='" +
                        getHref(bio.lastName, bio.middleName, bio.firstName) +
                        "'>" +
                        bio.firstName +
                        " " +
                        bio.lastName +
                        " (" +
                        bio.title.substring(0, 1).toLowerCase() +
                        bio.title.substring(1) +
                        ")</a></span><br><span id='small-date'>(added " +
                        formattedDate +
                        ")<Br><Br>";
                    mostRecentHMTL += "<button class='random-button-sm' onclick='window.open(\"" + signUpURL + "\", \"blank\")'>Receive EMAIL UPDATES when NEW Cambridge women profiles are available</button>";
                    // "<br>Other recent entries can be found under <b>Works in Progress</b> on our <span id='latest-link'><a href='info.html'>Info page</a></span></span>";

                    document.getElementById("most-recent").innerHTML =
                        mostRecentHMTL;
                }
            }
            //CHECK IF bio birthDATE match today's date - if so, display on main page:
            if (
                parseInt(bio.birthDate.substring(0, 2)) == crMonth &&
                parseInt(bio.birthDate.substring(3, 5)) == crDay
            ) {
                //make link to bio:
                link =
                    "<a id='dailybday' href='" +
                    getHref(bio.lastName, bio.middleName, bio.firstName) +
                    // add +
                    "'>";
                //get how old the person is:
                yrs = crYear - parseInt(bio.birthDate.substring(6, 10));
                //determine "th", "st" "rd":
                suffix = "" + endings[yrs % 10];
                //things like 112 don't end in "nd":
                if (yrs % 100 < 14 && yrs % 100 > 10) suffix = "th";
                //display birthday announcement:
                beforeName =
                    bio.title.substring(0, 1).toLowerCase() +
                    bio.title.substring(1);
                document.getElementById("bdaydisplay").innerHTML =
                    "<Center>&#x1F389; Today would be " +
                    beforeName +
                    " " +
                    link +
                    bio.firstName +
                    " " +
                    bio.lastName +
                    "</a>'s <b>" +
                    yrs +
                    suffix +
                    "</b> birthday! &#x1F381;<br>";
            }
        });
    });
    setMenu(0); //show the index page in grey in tabs at top

    displayRandomCard(); //show a random card from Fun Facts on main page

    /*
     *   CHOOSE RANDOM PHOTOS FOR INDEX PAGE:
     */
    displayPhotos = [];

    //chooses random number using seed - so: same numbers for each day
    function random() {
        var x = Math.sin(seed++) * 10000;
        return x - Math.floor(x);
    }
    //get the date and make it into one numerical value:
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth() + 1;
    const day = today.getDate();
    var seed = parseInt(day + "" + month + "" + year);
    var photoList = [];
    //go through every bio for carousel list:
    all_bios.forEach((bioLtr) => {
        bioLtr.forEach((bio) => {
            if (bio.carouselMember) {
                theLink =
                    "bios.html?lNm=" +
                    bio.lastName.replace(/\s/g, '') +
                    "&mNm=" +
                    bio.middleName.replace(/\s/g, '')  +
                    "&fNm=" +
                    bio.firstName.replace(/\s/g, '') ;
                photoList.push(theLink);
            }
        });
    });
    //get 25 random bio numbers:
    shuffledNumbers = [];

    //get 25 random bios:
    for (let index = 0; index < 25; index++) {
        chosen = true;
        while (chosen) {
            num = Math.floor(random() * photoList.length);
            chosen = false;
            //check if already chosen:
            shuffledNumbers.forEach((element) => {
                if (element == num) chosen = true;
            });
        }
        shuffledNumbers.push(num);
    }
    /**
     * gets bio for carousel photos on main page
     *
     * @param currentPerson URL
     * @returns the json bio data of the person
     */
    function buildBio(currentPerson) {
        //MAKE NAME FOR TITLE

        //last name:
        stripped = currentPerson.substring(currentPerson.indexOf("?") + 1);
        lastNamePhoto = stripped.substring(
            stripped.indexOf("=") + 1,
            stripped.indexOf("&"),
        );
        namePhoto = lastNamePhoto;

        lastNamePhoto= lastNamePhoto.replace(/\s/g, '');

        //middle name:
        stripped = stripped.substring(stripped.indexOf("&") + 1);
        middleNamePhoto = stripped.substring(
            stripped.indexOf("=") + 1,
            stripped.indexOf("&"),
        );
     

        //first name:
        stripped = stripped.substring(stripped.indexOf("&") + 1);
        firstNamePhoto = stripped.substring(stripped.indexOf("=") + 1);
           namePhoto = firstNamePhoto + " " + namePhoto;
        lastNamePhoto= lastNamePhoto.replace(/\s/g, '');

        maxNameLengthForCarousel = 25;
        if(namePhoto.length > maxNameLengthForCarousel )
            namePhoto = namePhoto.substring(0, maxNameLengthForCarousel ) + "...";
        //find bio:
        info = getLocation(lastNamePhoto, middleNamePhoto, firstNamePhoto);

        ltrIndex2 = info[0];
        personIndex2 = info[1];

        //find last name first letter to locate bio file:
        ltrIndex2 = "abcdefghijklmnopqrstuvwxyz".indexOf(
            lastNamePhoto.charAt(0).toLowerCase(),
        );

        bios = getBios();
        //get bio:
        person2 = bios[ltrIndex2][personIndex2];
        return person2;
    }
    /**
     * Builds the links to set up carousel on main page:
     * @param shift shifts by 5 at a time
     * @returns html wit lnks
     */
    function buildLinks(shift) {
        html = '<div class="scroll-container"><div class="carousel-primary">';

        //build array of 5 links, based on shift:

        links = [];

        for (i = shift; i < shift + 5; i++) {
            element = shuffledNumbers[i];
            currentPerson = photoList[element];
            person2 = buildBio(currentPerson);

            links.push(
                "<span class='container'><a href='" +
                    currentPerson +
                    "' target='_self'><img class='opening-images' src='" +
                    person2.photos[0] +
                    "' alt='" +
                    namePhoto +
                    "'' title='" +
                    namePhoto +
                    "'>" +
                    " <span class='caption-overlay'>" +
                    namePhoto +
                    "</span></span></a>",
            );
        }
        html += "</div></div>";

        for (i = 0; i < 5; i++) {
            html += links[i];
        }
        return html;
    }

    let shift = 0;
    html = buildLinks(shift);

    document.getElementById("random-intro-photos").innerHTML = html;

    /* rotate 5 photos at a time */
    function rotatePhotos() {
        shift += 1;
        // console.log(shift)
        if (shift == 20) shift = 0; //wrap
        html = buildLinks(shift);

        document.getElementById("random-intro-photos").innerHTML = html;
    }

    //SET UP THE TIMER TO ROTATE EVERY 4 SECONDS (4000 MILLISECONDS)
    //(first one after 7 second delay)
    function repeatedTask() {
        rotatePhotos();
    }
    // iniital rotate
    const initialTimerId = setTimeout(() => {
        rotatePhotos();

        // after initial rotate:
        setInterval(repeatedTask, 6000);
    }, 6000);
}
