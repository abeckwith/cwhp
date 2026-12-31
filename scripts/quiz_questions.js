const questions = [
    // {
    //     type: "multiple",
    //     question: `
    //      Match these three Cambridge women's organizations with their description:<Br>
    //     <Br><span style='font-weight:400'>
    //     A. Cambridge Neighborhood House<Br>
    //     B. Daughters of Bilitis<Br>
    //     C. Cambridge Women's Center<Br><Br>

    //     1. "Women took over a former industrial building at 888 Memorial Drive as a place for free child care and classes for women. They later moved to 46 Pleasant Street."
    //     <Br><Br>
    //     2. "Served as an educational, social, and recreational center for women for nearly a hundred years."
    //     <Br><Br>
    //     3. "Originally created to provide an alternative to the lesbian bar scene and eventually became a lesbian rights organization."</span>
    //     `,
    //     answers: [
    //         "A: 1,  B: 3,  C: 2",
    //         "A: 3,  B: 1,  C: 2",
    //         "A: 2,  B: 3,  C: 1",
    //         "A: 2,  B: 1,  C: 3",
    //         "A: 1,  B: 2,  C: 3",
    //     ],
    //     correct: 2,
    //     hint: "",
    //     explanation:
    //         '',
    // },

    {
        type: "multiple",
        question:
            "Kate Mattes opened the Boston area's first bookstore dedicated to mystery novels in North Cambridge on Friday, May 13th, in what year?",
        answers: ["1963", "1973", "1983", "1993"],
        correct: 2,
        hint: "Kate was born in 1946",
        explanation:
            '<a style="color:blue" href="https://cwhp.cambridgema.gov/bios.html?last=Mattes&middle=Shelly&first=Kate">Mattes</a> ran Kate\'s books from 1983 to 2009 at 2211 Mass. Ave.',
    },

    {
        type: "multiple",
        question: "In 1890, Lois Howe became the first woman...",
        answers: [
            "to study at Harvard",
            "elected to the Boston Society of Architects",
            "to join the Cambridge Trustees of the Library",
            "to head the local YWCA",
        ],
        correct: 1,
        hint: "From 1882 – 1886, Howe was a student at The School of the Museum of Fine Arts, Boston.",
        explanation:
            "<a style='color:blue' href='https://cwhp.cambridgema.gov/bios.html?last=Howe&middle=Lilley&first=Lois'>Howe</a> was also a founding member of MIT's first women students' group, Eta Sigma Mu.",
    },

    {
        type: "multiple",
        question:
            "Which Cambridge woman founded the Blacksmith House Poetry Center in Harvard Square?",
        answers: [
            "Gail Mazur (b.1937)",
            "Emily Balch (b.1867)",
            "Rosario Morales (b.1930)",
            "Louise Gluck (b.1943)",
        ],
        correct: 0,
        hint: "The Poetry Center was founded in the mid-1970s",
        explanation:
            '<a style="color:blue" href="https://cwhp.cambridgema.gov/bios.html?last=Mazur&middle=Lewis&first=Gail">Mazur</a> was introduced to poetry through the Grolier bookshop in Harvard Square. Blacksmith was located at 56 Brattle Street, the former home of Dexter Pratt, the blacksmith who inspired Henry Wadsworth Longfellow\'s poem "The Village Blacksmith."',
    },

    {
        type: "multiple",
        question:
            "In 1908-1909, Cambridge woman Gertrude Wright Morgan helped to found the Boston chapter of which organization?",
        answers: ["YWCA", "NOW", "Mass. Feminist Credit Union", "NAACP"],
        correct: 3,
        hint: "Morgan was a teacher and civil rights activist",
        explanation:
            "Learn more about Morgan <a style='color:blue' href='https://cwhp.cambridgema.gov/bios.html?last=Morgan&middle=&first=Gertrude'>here</a>",
    },

    {
        type: "multiple",
        question:
            "Which year was the first woman Massachusetts firefighter hired?",
        answers: ["1940", "1950", "1960", "1970", "1980", "1990"],
        correct: 4,
        hint: "It took a while...",
        explanation:
            'A Cambridge resident at the time, <a style="color:blue" href="https://cwhp.cambridgema.gov/bios.html?last=Pastreich&middle=&first=Ann">Ann Pastreich</a> was hired as a Lexington firefighter in 1980, the first in Massachusetts.',
    },

    {
        type: "multiple",
        question:
            "In 1971, Saundra Graham became the first African American woman to serve...",
        answers: [
            "as the Mayor of Cambridge",
            "on the Cambridge School Committee",
            "on the Cambridge City Council",
            "as the Cambridge City Manager",
        ],
        correct: 2,
        hint: "She later went on to become the Vice Mayor of Cambridge",
        explanation:
            '<a style="color:blue" href="https://cwhp.cambridgema.gov/bios.html?last=Graham&middle=Mae&first=Saundra">Graham</a> went on to serve as the Vice Mayor of Cambridge.',
    },

    {
        type: "multiple",
        question:
            "In 1971, Betty Butterfield started the long-running non-profit Bryn Mawr Books in what neighborhood?",
        answers: [
            "CambridgePort",
            "North Cambridge",
            "Old Cambridge",
            "West Cambridge",
        ],
        correct: 3,
        hint: "The store is at the intersection of Standish Street and a major Cambridge Street",
        explanation:
            'The <a style="color:blue" href="https://cwhp.cambridgema.gov/bios.html?last=Butterfield&middle=%22Betty%22&first=Elizabeth">store</a> is still there today, at 373 Huron Ave.',
    },

    {
        type: "multiple",
        question:
            "For more than 45 years, Rebecca Edelstein ran a Cambridge establishment she had opened in 1919 and that carried on for decades after her death. <Br>What establishment was it?",
        answers: [
            "S&S Deli",
            "Charlie's Kitchen",
            "Reading International",
            "The Central Square Theatre",
        ],
        correct: 0,
        hint: "It was on Cambridge Street",
        explanation:
            'The <a style="color:blue" href="https://cwhp.cambridgema.gov/bios.html?last=Edelstein&middle=&first=Rebecca">deli/restaurant</a> remained open for 107 years, closing in 2026.',
    },

    {
        type: "multiple",
        question:
            "Which of the following well-known women did NOT live in Cambridge?",
        answers: [
            "Joyce Chen (b.1917)",
            "Louisa May Alcott (b.1832)",
            "Margaret Fuller (b.1810)",
            "Harriet Jacobs (b.1813)",
        ],
        correct: 1,
        hint: "Her well-known father lived in Cambridge, but she did not.",
        explanation:
            '<a style="color:blue" href="https://en.wikipedia.org/wiki/Louisa_May_Alcott">Alcott</a> lived in Concord, Mass. <a href="https://cwhp.cambridgema.gov/bios.html?last=Chen&middle=&first=Joyce">Chen</a> was a restaurateur, <a href="https://cwhp.cambridgema.gov/bios.html?last=Fuller&middle=&first=Margaret">Fuller</a> was an author and transcendentalist, and <a href="https://cwhp.cambridgema.gov/bios.html?last=Jacobs&middle=A.&first=Harriet">Jacobs</a> was an escaped slave and abolitionist.',
    },
    {
        type: "multiple",
        question:
            "Who became the first Black woman Cambridge School Committee member in 1979?",
        answers: [
            "Saundra Graham",
            "Henrietta Attles",
            "E. Denise Simmons",
            "Adina White",
        ],
        correct: 1,
        hint: "",
        explanation:
            'Learn more about <a style="color:blue" href="https://cwhp.cambridgema.gov/bios.html?last=Attles&middle=S.&first=Henrietta">Henrietta Attles</a>.',
    },
    {
        type: "multiple",
        question:
            "Two of these Cambridge women worked at the Window Shop in Harvard Square, but the third was it's founder. Which was the founder?",
        answers: [
            "Annie Burrell (b.1915)",
            "Jeanne Burton (b.1929)",
            "Elsa Ulich (b.1888)",
        ],
        correct: 2,
        hint: "The shop employed refugees from war and the woman who founded it had worked during WWI caring for POWs",
        explanation:
            "Learn more about the <a href='https://cwhp.cambridgema.gov/bios.html?last=WindowShop&middle=&first='>Window Shop</a>, which employed war refugees, " +
            "and <a style='color:blue' href='https://cwhp.cambridgema.gov/bios.html?last=Ulich&middle=&first=Elsa'>Ulich</a>.",
    },

    {
        type: "multiple",
        question: 'Which "fact" about Harriet Jacobs is NOT true?',
        answers: [
            "She lived in an attic for seven years",
            "She wrote an autobiography",
            "She ran a boarding house",
            "She lived in Philadelphia before coming to Boston",
            "She was born into slavery",
        ],
        correct: 3,
        hint: "Jacobs wrote the book <i>Incidents in the Life of a Slave Girl, Written by Herself</i>",
        explanation:
            "<a style='color:blue' href='https://cwhp.cambridgema.gov/bios.html?last=Jacobs&middle=A.&first=Harriet'>Jacobs</a> was enslaved in North Carolina and then escaped to New York City before coming to Boston.",
    },

    {
        type: "multiple-select",
        question:
            "Three of these women ran businesses. The other two were educators. Which two were the educators?",
        answers: [
            "Margaret Hamilton (b.1936)",
            "Joanna Winship (b.1645)",
            "Louisa Solano (b.1941)",
            "Boomer Kennedy (b.1956)",
            "Olive Pierce (b.1925)",
        ],
        correct: [1, 5],
        hint: "One was the first schoolmistress in Massachusetts. The other taught photography.",
        explanation:
            '<a style="color:blue" href="https://cwhp.cambridgema.gov/bios.html?last=Winship&middle=&first=Joanna">Winship</a> was the first schoolmistress in Cambridge. ' +
            'and <a style="color:blue" href="https://cwhp.cambridgema.gov/bios.html?last=Pierce&middle=&first=Olive">Pierce</a> was a CRLS photography teacher. ' +
            "<a style='color:blue' href='https://cwhp.cambridgema.gov/bios.html?last=Hamilton&middle=Elaine&first=Margaret'>Hamilton</a> started a software company, " +
            "<a style='color:blue' href='https://cwhp.cambridgema.gov/bios.html?last=Solano&middle=&first=Louisa'>Solano</a> owned a bookshop, and " +
            "<a style='color:blue' href='https://cwhp.cambridgema.gov/bios.html?last=Kennedy&middle=Patricia&first=Boomer'>Kennedy</a> ran an auto shop.",
    },

    {
        type: "multiple-select",
        question:
            "Of the following women, which two of them were born OUTSIDE of the U.S.?",
        answers: [
            "Elizabeth Dunster (b.1600)",
            "Kitty Haas (b.1923)",
            "Ann Roe (b.1904)",
            "Gish Jen (b.1955)",
            "Sunksqa (b.1585)",
        ],
        correct: [0, 1, 4],
        hint: "A Massachusetts resident born before 1620 is either a Native American or European",
        explanation:
            "<a style='color:blue' href='https://cwhp.cambridgema.gov/bios.html?last=Dunster&middle=Glover&first=Elizabeth'>Elizabeth Dunster</a> was born in England," +
            " <a style='color:blue' href='https://cwhp.cambridgema.gov/bios.html?last=Haas&middle=&first=Kitty'>Kitty Haas</a> in Austria. " +
            "<a style='color:blue' href='https://cwhp.cambridgema.gov/bios.html?last=Roe&middle=&first=Anne'>Ann Roe</a> was born in Denver, Colorado; " +
            "<a style='color:blue' href='https://cwhp.cambridgema.gov/bios.html?last=Jen&middle=Gish&first=Lillian'>Gish Jen</a> in New York; and " +
            "<a style='color:blue' href='https://cwhp.cambridgema.gov/bios.html?last=Sunksqa&middle=&first='>Sunksqa</a> in Massachusetts.",
    },

    {
        type: "multiple-select",
        question: "Of the following women, which three were born in Cambridge?",
        answers: [
            "Florence Bibber, astronomer",
            "Marian Schlesinger, author",
            "Callie Crossley, journalist",
            "Louisa Solano, bookshop owner",
            "Kate Mattes, bookshop owner",
        ],
        correct: [0, 1, 3],
        hint: "Schlesinger wrote a memoir of growup up in Cambridge",
        explanation:
            "<a style='color:blue' href='https://cwhp.cambridgema.gov/bios.html?last=Bibber&middle=May&first=Florence'>Florence Bibber</a>," +
            " <a style='color:blue' href='https://cwhp.cambridgema.gov/bios.html?last=Schlesinger&middle=&first=Marian'>Marian Schlesinger</a>, and " +
            "<a style='color:blue' href='https://cwhp.cambridgema.gov/bios.html?last=Solano&middle=&first=Louisa'>Louisa Solano</a> were born in Cambridge.",
    },

    {
        type: "multiple",
        question:
            "Of the 238 women in the Cambridge Women's Heritage Project database (as of Jan. 1, 2027), what percentage of them were born in Cambridge?",
        answers: ["1-10%", "11-20%", "21-30%", "31-40%", "41-50%"],
        correct: 2,
        hint: "",
        explanation: "The actual number is 25.2%.",
    },

    {
        type: "multiple",
        question:
            "According to the 2008 Report on The Status of Women and Girls in Cambridge (compiled by the Cambridge Commission on the Status of Women), what percentage of Cambridge women had a Master's degree?",
        answers: [
            "10-19%",
            "20-29%",
            "30-39%",
            "40-49%",
            "50-60%",
            "Above 70%",
        ],
        correct: 2,
        hint: "",
        explanation:
            'The <a style="color:blue" href="https://icommunityhealth.org/wp-content/uploads/2008/04/cambridgewomengirls.pdf">actual number</a> is 36%.',
    },
    {
        type: "multiple",
        question:
            "In what year did the work of the Cambridge Women's Heritage Project committee begin?",
        answers: ["1976", "1986", "1996", "2006"],
        correct: 2,
        hint: "",
        explanation:
            "The Cambridge Women's Heritage Project grew out of a grassroots effort to establish a memorial to writer May Sarton, which was accomplished with the dedication of a tree and plaque in her honor at the Cambridge Public Library's main branch in 1996.",
    },
];
