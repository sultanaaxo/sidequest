// ==========================================
// SIDEQUEST — QUEST DATABASE
// ==========================================
const quests = [
    {
        name: "Music Video Challenge",
        missionTitle: "MAIN CHARACTER SYNDROME",
        description: "Pick a favourite, funny or random song and film your own music video. Plan scenes, outfits and choreography, then edit it together.",
        comment: "The vision is huge. The budget remains deeply concerning.",
        people: ["solo", "two", "small-group", "large-group"],
        setting: ["home", "out"],
        cost: 0,
        time: 4,
        energy: 4,
        creative: 5,
        competitive: 1,
        adventure: 2,
        social: 3,
        chill: 1,
        spontaneous: 3
    },

    {
        name: "Reality TV Episode",
        missionTitle: "PRODUCERS NEED DRAMA",
        description: "Invent your own reality show with characters, alliances, fake drama and confessionals, then film an episode.",
        comment: "Your friendship group has been waiting for producers.",
        people: ["small-group", "large-group"],
        setting: ["home"],
        cost: 0,
        time: 4,
        energy: 4,
        creative: 5,
        competitive: 2,
        adventure: 2,
        social: 5,
        chill: 1,
        spontaneous: 4
    },

    {
        name: "Tiny Film Challenge",
        missionTitle: "60 SECONDS OF CINEMA",
        description: "Make a film under 60 seconds using random requirements such as a specific prop, line or ending.",
        comment: "Hollywood remains deeply threatened.",
        people: ["solo", "two", "small-group", "large-group"],
        setting: ["home", "out"],
        cost: 0,
        time: 2,
        energy: 3,
        creative: 5,
        competitive: 2,
        adventure: 2,
        social: 3,
        chill: 2,
        spontaneous: 4
    },

    {
        name: "Friend Fashion Week",
        missionTitle: "VOGUE WOULD NEVER",
        description: "Pick a ridiculous theme, style outfits using clothes you already have, then hold a runway and judge the looks.",
        comment: "The fashion industry will be hearing about this.",
        people: ["two", "small-group", "large-group"],
        setting: ["home"],
        cost: 0,
        time: 2,
        energy: 3,
        creative: 5,
        competitive: 3,
        adventure: 1,
        social: 4,
        chill: 2,
        spontaneous: 3
    },

    {
        name: "PowerPoint Obsession Night",
        missionTitle: "DEFEND YOUR OBSESSION",
        description: "Each person makes a short presentation about something they know far too much about, serious or completely ridiculous, and presents it dramatically.",
        comment: "Finally. An audience for information nobody asked you to know.",
        people: ["two", "small-group", "large-group"],
        setting: ["home"],
        cost: 0,
        time: 2,
        energy: 2,
        creative: 5,
        competitive: 1,
        adventure: 1,
        social: 4,
        chill: 3,
        spontaneous: 2
    },

    {
        name: "Make a Magazine",
        missionTitle: "BECOME YOUR OWN EDITOR-IN-CHIEF",
        description: "Create your own mini magazine with a cover shoot, articles, interviews, rankings, advice columns and fake advertisements.",
        comment: "Circulation: currently several extremely important people.",
        people: ["solo", "two", "small-group", "large-group"],
        setting: ["home"],
        cost: 0,
        time: 4,
        energy: 2,
        creative: 5,
        competitive: 1,
        adventure: 1,
        social: 2,
        chill: 4,
        spontaneous: 2
    },

    {
        name: "Craft Attack",
        missionTitle: "ART SCHOOL DROPOUT",
        description: "Find a craft project you like and try to recreate it using materials you already have or cheap supplies.",
        comment: "The glue gun has been notified.",
        people: ["solo", "two", "small-group", "large-group"],
        setting: ["home"],
        cost: 1,
        time: 2,
        energy: 2,
        creative: 5,
        competitive: 1,
        adventure: 1,
        social: 2,
        chill: 4,
        spontaneous: 2
    },

    {
        name: "Learn It Tonight",
        missionTitle: "TEMPORARY EXPERT",
        description: "Pick something you cannot currently do, such as a dance, magic trick, origami, juggling or a sign-language phrase, and give yourself one hour to learn it.",
        comment: "Competence is optional. Commitment is not.",
        people: ["solo", "two", "small-group", "large-group"],
        setting: ["home"],
        cost: 0,
        time: 1,
        energy: 3,
        creative: 4,
        competitive: 2,
        adventure: 2,
        social: 2,
        chill: 3,
        spontaneous: 4
    },

    {
        name: "Mafia Remix",
        missionTitle: "TRUST ISSUES: THE GAME",
        description: "Play Mafia or Werewolf, but give players extra secret missions they must complete without the others noticing.",
        comment: "Trust was fragile anyway.",
        people: ["large-group"],
        setting: ["home"],
        cost: 0,
        time: 2,
        energy: 3,
        creative: 2,
        competitive: 5,
        adventure: 2,
        social: 5,
        chill: 2,
        spontaneous: 3
    },

    {
        name: "Group Chat Trivia",
        missionTitle: "THE RECEIPTS ARE OUT",
        description: "Turn old group-chat messages, photos, quotes and inside jokes into trivia such as 'Who said this?' and see who knows the group best.",
        comment: "Deleting messages would have been wise.",
        people: ["small-group", "large-group"],
        setting: ["home"],
        cost: 0,
        time: 1,
        energy: 2,
        creative: 3,
        competitive: 5,
        adventure: 1,
        social: 5,
        chill: 3,
        spontaneous: 3
    },

    {
        name: "Friends Olympics",
        missionTitle: "THE EXTREMELY UNOFFICIAL GAMES",
        description: "Invent ridiculous events such as backward races, blind drawing, bottle flipping or speed trivia. Keep scores and crown a champion.",
        comment: "Years of friendship. About to be destroyed by bottle flipping.",
        people: ["small-group", "large-group"],
        setting: ["home", "out"],
        cost: 0,
        time: 2,
        energy: 5,
        creative: 2,
        competitive: 5,
        adventure: 3,
        social: 5,
        chill: 1,
        spontaneous: 4
    },

    {
        name: "Chaos Kitchen",
        missionTitle: "CHEF, THIS IS CONCERNING",
        description: "Cook something together while each person has a different communication restriction. Keep any heat or sharp-tool tasks with someone who can safely see and communicate.",
        comment: "Dinner may survive. The group chat might not.",
        people: ["small-group", "large-group"],
        setting: ["home"],
        cost: 1,
        time: 2,
        energy: 4,
        creative: 4,
        competitive: 4,
        adventure: 2,
        social: 5,
        chill: 1,
        spontaneous: 4
    },

    {
        name: "Make a Game Show",
        missionTitle: "YOU ARE NOW PRIME-TIME TELEVISION",
        description: "Create a homemade game show with a host and several rounds including trivia, guessing games, physical challenges, music rounds or friend-specific questions.",
        comment: "Network executives are allegedly interested.",
        people: ["small-group", "large-group"],
        setting: ["home"],
        cost: 0,
        time: 4,
        energy: 4,
        creative: 5,
        competitive: 5,
        adventure: 2,
        social: 5,
        chill: 1,
        spontaneous: 3
    },

    {
        name: "Handshake Engineering",
        missionTitle: "UNNECESSARILY COMPLICATED GREETING",
        description: "Invent an absurdly complicated handshake and keep practising until you can perform the entire thing perfectly.",
        comment: "A normal hello was apparently beneath you.",
        people: ["two", "small-group", "large-group"],
        setting: ["home", "out"],
        cost: 0,
        time: 1,
        energy: 2,
        creative: 4,
        competitive: 2,
        adventure: 1,
        social: 4,
        chill: 3,
        spontaneous: 4
    },

    {
        name: "Horror Night",
        missionTitle: "SLEEP WAS OPTIONAL ANYWAY",
        description: "Turn off the lights, play creepy ambience and combine horror movies with safe scary games such as hide-and-seek in the dark.",
        comment: "Any suspicious noise is now somebody else's problem.",
        people: ["two", "small-group", "large-group"],
        setting: ["home"],
        cost: 1,
        time: 4,
        energy: 3,
        creative: 2,
        competitive: 2,
        adventure: 4,
        social: 4,
        chill: 2,
        spontaneous: 3
    },

    {
        name: "Name Place Animal Thing",
        missionTitle: "ALPHABET WARFARE",
        description: "Play Name, Place, Animal, Thing but add ridiculous categories such as celebrity, food, song, fictional character or inside jokes.",
        comment: "Friendships have ended over less.",
        people: ["two", "small-group", "large-group"],
        setting: ["home"],
        cost: 0,
        time: 1,
        energy: 2,
        creative: 3,
        competitive: 4,
        adventure: 1,
        social: 3,
        chill: 4,
        spontaneous: 3
    },

    {
        name: "Cinema Roulette",
        missionTitle: "THE SOLO PREMIERE",
        description: "Go to the cinema alone or together and choose a movie outside your normal taste instead of researching everything beforehand.",
        comment: "Research was cancelled. We're making decisions based on vibes.",
        people: ["solo", "two", "small-group", "large-group"],
        setting: ["out"],
        cost: 2,
        time: 4,
        energy: 1,
        creative: 1,
        competitive: 1,
        adventure: 3,
        social: 1,
        chill: 5,
        spontaneous: 5
    },

    {
        name: "Mystery Stop",
        missionTitle: "WHERE ARE WE EVEN GOING?",
        description: "Take public transport to an unfamiliar stop and explore wherever you end up instead of choosing the destination beforehand.",
        comment: "Planning has officially left the chat.",
        people: ["solo", "two", "small-group", "large-group"],
        setting: ["out"],
        cost: 1,
        time: 4,
        energy: 4,
        creative: 2,
        competitive: 1,
        adventure: 5,
        social: 2,
        chill: 2,
        spontaneous: 5
    },

    {
        name: "Tourist Impostors",
        missionTitle: "UNLICENSED TOUR GUIDE",
        description: "Visit a museum, gallery or attraction and take turns giving your own group hilariously invented commentary about what you're seeing.",
        comment: "Historical accuracy has left the building.",
        people: ["two", "small-group", "large-group"],
        setting: ["out"],
        cost: 0,
        time: 2,
        energy: 3,
        creative: 4,
        competitive: 2,
        adventure: 4,
        social: 4,
        chill: 2,
        spontaneous: 5
    },

    {
        name: "Book Cover Roulette",
        missionTitle: "JUDGE THE BOOK. IMMEDIATELY.",
        description: "Visit a bookstore or library, go to a section you normally ignore and choose something based on its cover or first page.",
        comment: "Today we judge books exactly how everyone told us not to.",
        people: ["solo", "two", "small-group", "large-group"],
        setting: ["out"],
        cost: 0,
        time: 2,
        energy: 1,
        creative: 2,
        competitive: 1,
        adventure: 2,
        social: 1,
        chill: 5,
        spontaneous: 4
    },

    {
        name: "Sunrise Sunset Mission",
        missionTitle: "BEAT THE SUN",
        description: "Pick a good viewing spot, bring a snack, playlist, book or camera and make an actual occasion out of watching the sunrise or sunset.",
        comment: "You voluntarily attended a time of day normally reserved for airport departures.",
        people: ["solo", "two", "small-group", "large-group"],
        setting: ["out"],
        cost: 0,
        time: 2,
        energy: 2,
        creative: 2,
        competitive: 1,
        adventure: 4,
        social: 2,
        chill: 5,
        spontaneous: 4
    },

    {
        name: "Bike Playlist Mission",
        missionTitle: "SOUNDTRACK THE COMMUTE NOBODY ASKED FOR",
        description: "Make a soundtrack, choose a route and go for an early-morning or evening bike ride just for the experience.",
        comment: "Transportation has become suspiciously cinematic.",
        people: ["solo", "two", "small-group", "large-group"],
        setting: ["out"],
        cost: 0,
        time: 2,
        energy: 5,
        creative: 1,
        competitive: 2,
        adventure: 5,
        social: 2,
        chill: 2,
        spontaneous: 4
    },

    {
        name: "Dress Code Violation",
        missionTitle: "DEEPLY OVERDRESSED",
        description: "Dress ridiculously formal or glamorous for an extremely ordinary outing, such as getting fast food or buying groceries.",
        comment: "The occasion did not deserve this outfit. You did it anyway.",
        people: ["solo", "two", "small-group", "large-group"],
        setting: ["out"],
        cost: 0,
        time: 2,
        energy: 3,
        creative: 4,
        competitive: 1,
        adventure: 4,
        social: 3,
        chill: 2,
        spontaneous: 5
    },

    {
        name: "Weird Photoshoot",
        missionTitle: "VOGUE WOULD NEVER",
        description: "Choose an outfit and location that make absolutely no sense together, then conduct a proper photoshoot.",
        comment: "The creative direction is questionable. That's why it works.",
        people: ["solo", "two", "small-group", "large-group"],
        setting: ["home", "out"],
        cost: 0,
        time: 2,
        energy: 3,
        creative: 5,
        competitive: 2,
        adventure: 4,
        social: 3,
        chill: 2,
        spontaneous: 5
    },

    {
        name: "Childhood Reboot",
        missionTitle: "UNLOCK THE OLD SAVE FILE",
        description: "Recreate something you loved doing as a child: roller skating, bikes, playground games, cartoons, childhood snacks, crafts or an old game.",
        comment: "Nostalgia has entered the server.",
        people: ["solo", "two", "small-group", "large-group"],
        setting: ["home", "out"],
        cost: 0,
        time: 4,
        energy: 2,
        creative: 3,
        competitive: 1,
        adventure: 2,
        social: 2,
        chill: 5,
        spontaneous: 2
    },

    {
        name: "Cuisine Roulette",
        missionTitle: "ORDER SOMETHING YOU CAN'T PRONOUNCE",
        description: "Pick a cuisine or dish you've never tried before and commit to trying it instead of ordering something familiar.",
        comment: "Your usual order has been placed on administrative leave.",
        people: ["solo", "two", "small-group", "large-group"],
        setting: ["out"],
        cost: 2,
        time: 2,
        energy: 2,
        creative: 1,
        competitive: 1,
        adventure: 4,
        social: 2,
        chill: 4,
        spontaneous: 5
    },

    {
        name: "Mystery Snack Ranking",
        missionTitle: "THE SNACKS ARE ON TRIAL",
        description: "Get several unfamiliar snacks or drinks and rank each one before seeing what comes next. Compare the final ranking at the end.",
        comment: "A completely unnecessary judging panel has been formed.",
        people: ["solo", "two", "small-group", "large-group"],
        setting: ["home"],
        cost: 1,
        time: 1,
        energy: 2,
        creative: 2,
        competitive: 4,
        adventure: 2,
        social: 3,
        chill: 4,
        spontaneous: 4
    },

    {
        name: "Random Recipe Challenge",
        missionTitle: "THE KITCHEN HAS QUESTIONS",
        description: "Pick an ingredient or recipe you've never used before and challenge yourself to make something new with it.",
        comment: "The recipe said trust the process. Concerning.",
        people: ["solo", "two", "small-group", "large-group"],
        setting: ["home"],
        cost: 1,
        time: 2,
        energy: 3,
        creative: 4,
        competitive: 2,
        adventure: 2,
        social: 2,
        chill: 3,
        spontaneous: 4
    },

    {
        name: "Rabbit Hole Hour",
        missionTitle: "ACCIDENTALLY BECOME AN EXPERT",
        description: "Choose a completely random topic you've always wondered about and spend exactly one hour becoming unnecessarily knowledgeable about it.",
        comment: "This information will almost certainly never be useful. Continue.",
        people: ["solo", "two", "small-group", "large-group"],
        setting: ["home"],
        cost: 0,
        time: 1,
        energy: 1,
        creative: 3,
        competitive: 1,
        adventure: 2,
        social: 1,
        chill: 5,
        spontaneous: 3
    },

    {
        name: "Future Me Time Capsule",
        missionTitle: "MESSAGE TO THE FUTURE",
        description: "Capture what your life is like now using photos, favourites, predictions and a letter or video to yourself, then choose a future date to open it.",
        comment: "Future you is about to receive some deeply questionable evidence.",
        people: ["solo", "two", "small-group", "large-group"],
        setting: ["home", "out"],
        cost: 0,
        time: 2,
        energy: 1,
        creative: 4,
        competitive: 1,
        adventure: 1,
        social: 1,
        chill: 5,
        spontaneous: 2
    },

    {
        name: "Challenge Deck",
        missionTitle: "DRAW A CARD. ACCEPT YOUR FATE.",
        description: "Create or draw several mini challenges such as blind drawing, guessing games, recreating photos and speed challenges, then complete the whole deck.",
        comment: "You made the rules. Unfortunately, they now apply to you.",
        people: ["two", "small-group", "large-group"],
        setting: ["home"],
        cost: 0,
        time: 2,
        energy: 3,
        creative: 4,
        competitive: 4,
        adventure: 2,
        social: 4,
        chill: 2,
        spontaneous: 5
    },

    {
        name: "Living Room Dancefloor",
        missionTitle: "NO ONE ASKED FOR CHOREOGRAPHY",
        description: "Put on a Just Dance, Zumba or dance-workout video, or forget choreography completely and put on your favourite songs and just dance.",
        comment: "The neighbours did not consent to this era.",
        people: ["solo", "two", "small-group", "large-group"],
        setting: ["home"],
        cost: 0,
        time: 1,
        energy: 5,
        creative: 3,
        competitive: 1,
        adventure: 1,
        social: 2,
        chill: 1,
        spontaneous: 5
    }
];

// ==========================================
// TURN DATABASE VALUES INTO HUMAN TEXT
// ==========================================

const peopleLabels = {
    solo: "SOLO FRIENDLY",
    two: "TWO PEOPLE",
    "small-group": "3–5 PEOPLE",
    "large-group": "6+ PEOPLE"
};

const settingLabels = {
    home: "AT HOME",
    out: "GO OUT",
    either: "HOME OR OUT"
};

const budgetLabels = {
    free: "FREE",
    low: "UNDER $20",
    flexible: "FLEXIBLE BUDGET"
};

const timeLabels = {
    short: "UNDER 1 HOUR",
    medium: "1–3 HOURS",
    long: "TAKE YOUR TIME"
};


// ==========================================
// GET PAGE ELEMENTS
// ==========================================

const findQuestButton = document.getElementById("findQuest");

const questResult = document.getElementById("questResult");
const questTitle = document.getElementById("questTitle");
const questDescription = document.getElementById("questDescription");
const questComment = document.getElementById("questComment");
const questTags = document.getElementById("questTags");

const acceptQuestButton = document.getElementById("acceptQuest");
const rerollQuestButton = document.getElementById("rerollQuest");

let currentQuest = null;


// ==========================================
// CALCULATE QUEST MATCHES
// ==========================================


function findBestQuest(excludedQuest = null) {

    const people = document.getElementById("people").value;
    const setting = document.getElementById("setting").value;
    const budget = document.getElementById("budget").value;
    const time = document.getElementById("time").value;
    const vibe = document.getElementById("vibe").value;

    // Convert the user's budget choice into a maximum cost level
    let maxCost = 2;

    if (budget === "free") {
        maxCost = 0;
    }
    else if (budget === "low") {
        maxCost = 1;
    }

    // Convert the user's time choice into a maximum time level
    let maxTime = 4;

    if (time === "short") {
        maxTime = 1;
    }
    else if (time === "medium") {
        maxTime = 2;
    }

    // First remove quests the person realistically cannot do
    let possibleQuests = quests.filter(function (quest) {

        const peopleMatch =
            quest.people.includes(people);

        const settingMatch =
            setting === "either" ||
            quest.setting.includes(setting);

        const budgetMatch =
            quest.cost <= maxCost;

        const timeMatch =
            quest.time <= maxTime;

        const notSameQuest =
            quest.name !== excludedQuest;

        return (
            peopleMatch &&
            settingMatch &&
            budgetMatch &&
            timeMatch &&
            notSameQuest
        );
    });

    // If reroll excluded the only suitable option,
    // allow that quest back into the pool
    if (possibleQuests.length === 0 && excludedQuest !== null) {

        possibleQuests = quests.filter(function (quest) {

            return (
                quest.people.includes(people) &&
                (setting === "either" || quest.setting.includes(setting)) &&
                quest.cost <= maxCost &&
                quest.time <= maxTime
            );
        });
    }

    // Final safety: if there are still no exact matches,
    // keep people and budget strict, but relax time slightly
    if (possibleQuests.length === 0) {

        possibleQuests = quests.filter(function (quest) {

            return (
                quest.people.includes(people) &&
                (setting === "either" || quest.setting.includes(setting)) &&
                quest.cost <= maxCost
            );
        });
    }

    // Score the remaining quests by vibe
    const scoredQuests = possibleQuests.map(function (quest) {

        let vibeScore = 0;

        if (vibe === "chaotic") {
            vibeScore =
                quest.energy +
                quest.spontaneous +
                quest.creative;
        }

        else if (vibe === "creative") {
            vibeScore = quest.creative;
        }

        else if (vibe === "adventure") {
            vibeScore = quest.adventure;
        }

        else if (vibe === "chill") {
            vibeScore = quest.chill;
        }

        else if (vibe === "social") {
            vibeScore = quest.social;
        }

        else if (vibe === "surprise") {
            vibeScore = Math.random() * 5;
        }

        return {
            quest: quest,
            score: vibeScore
        };
    });

    const highestScore = Math.max(
        ...scoredQuests.map(function (item) {
            return item.score;
        })
    );

    // Keep top matches so results still have some variety
    const bestMatches = scoredQuests.filter(function (item) {
        return item.score >= highestScore - 1;
    });

    const randomMatch =
        bestMatches[
            Math.floor(Math.random() * bestMatches.length)
        ];

    return randomMatch.quest;
}

// ==========================================
// DISPLAY THE QUEST
// ==========================================

function displayQuest(quest) {

    currentQuest = quest;

    questTitle.textContent = quest.missionTitle;
    questDescription.textContent = quest.description;
    questComment.textContent = quest.comment;


    const selectedPeople =
        document.getElementById("people").value;

    const selectedSetting =
        document.getElementById("setting").value;

    const selectedBudget =
        document.getElementById("budget").value;

    const selectedTime =
        document.getElementById("time").value;


    questTags.textContent =
        peopleLabels[selectedPeople] +
        " • " +
        settingLabels[selectedSetting] +
        " • " +
        budgetLabels[selectedBudget] +
        " • " +
        timeLabels[selectedTime];


    questResult.style.display = "block";


    questResult.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}


// ==========================================
// FIND MY SIDEQUEST
// ==========================================

findQuestButton.addEventListener("click", function () {
    questResult.style.display = "none";

    const loading = document.getElementById("questLoading");

    const loadingMessages = [
        "CONSULTING THE SIDEQUEST ORACLE...",
        "CHECKING THE LORE...",
        "CALCULATING CHAOS LEVELS...",
        "ASKING THE UNIVERSE...",
        "MAKING A QUESTIONABLE DECISION..."
    ];

    const randomMessage =
        loadingMessages[Math.floor(Math.random() * loadingMessages.length)];

    loading.textContent = randomMessage;
    loading.classList.add("show");

    const questToAvoid =
    currentQuest !== null ? currentQuest.name : null;

const chosenQuest = findBestQuest(questToAvoid);

setTimeout(function () {
    loading.classList.remove("show");
    displayQuest(chosenQuest);
}, 900);

});



// ==========================================
// REROLL
// ==========================================

rerollQuestButton.addEventListener("click", function () {

    const questToAvoid =
        currentQuest !== null ? currentQuest.name : null;

    const newQuest = findBestQuest(questToAvoid);

    displayQuest(newQuest);
});

// ==========================================
// ACCEPT QUEST
// ==========================================

acceptQuestButton.addEventListener("click", function () {

    const completeQuestButton = document.getElementById("completeQuest");

    // Change the accepted button
    acceptQuestButton.textContent = "QUEST ACCEPTED ✓";
    acceptQuestButton.classList.add("accepted");

    // No rerolling once you've committed
    rerollQuestButton.style.display = "none";

    // Show completion button
    completeQuestButton.style.display = "block";

    // SideQuest commentary
    questComment.textContent =
        "Well. Now you actually have to do it.";
});

// ==========================================
// CHOICE BUTTONS
// ==========================================

document.querySelectorAll(".choice-grid").forEach(function (grid) {
    const inputId = grid.dataset.select;
    const hiddenInput = document.getElementById(inputId);

    grid.querySelectorAll(".choice").forEach(function (button) {
        button.addEventListener("click", function () {

            // Remove selected state from the other buttons
            grid.querySelectorAll(".choice").forEach(function (choice) {
                choice.classList.remove("active");
            });

            // Select the button that was clicked
            button.classList.add("active");

            // Update the hidden input used by the quest generator
            hiddenInput.value = button.dataset.value;
        });
    });
});
acceptQuestButton.addEventListener("click", function () {

    acceptQuestButton.textContent = "QUEST ACCEPTED ✓";
    acceptQuestButton.classList.add("accepted");

    questComment.textContent =
        "Well. Now you actually have to do it.";

    const completeQuestButton = document.getElementById("completeQuest");
    completeQuestButton.style.display = "block";
});

const completeQuestButton = document.getElementById("completeQuest");
const questComplete = document.getElementById("questComplete");

completeQuestButton.addEventListener("click", function () {

    questResult.style.display = "none";
    questComplete.style.display = "block";

    questComplete.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
});
let selectedFeedback = null;

const feedbackButtons = document.querySelectorAll(".feedback-options button");

feedbackButtons.forEach(function (button) {
    button.addEventListener("click", function () {

        feedbackButtons.forEach(function (btn) {
            btn.classList.remove("selected-feedback");
        });

        button.classList.add("selected-feedback");

       selectedFeedback = button.dataset.feedback;

console.log("Feedback:", selectedFeedback);
    });
});
const feedbackConfirmation = document.getElementById("feedbackConfirmation");

feedbackButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        feedbackConfirmation.style.display = "block";
    });
});
const saveQuestButton = document.getElementById("saveQuest");

saveQuestButton.addEventListener("click", function () {

    if (!currentQuest || !selectedFeedback) {
        return;
    }

    const savedQuest = {
        name: currentQuest.name,
        title: currentQuest.missionTitle,
        feedback: selectedFeedback,
        completedAt: new Date().toISOString()
    };

    const questLog =
        JSON.parse(localStorage.getItem("sideQuestLog")) || [];

    questLog.push(savedQuest);

    localStorage.setItem(
        "sideQuestLog",
        JSON.stringify(questLog)
    );
saveQuestButton.textContent = "SAVED TO QUEST LOG ✓";
saveQuestButton.disabled = true;

document.querySelector(".confirmation-title").textContent =
    "THE ARCHIVES HAVE BEEN UPDATED.";

document.querySelector(".confirmation-text").textContent =
    "Your quest has officially entered the lore.";
});