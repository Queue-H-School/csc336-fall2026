let mainDiv = document.getElementById("mainDiv");
document.body.style.background = "#283618";

let EASY_SCORE = 1;
let MEDIUM_SCORE = 2;
let HARD_SCORE = 3;

let DEFAULT_DIFFICULTY = "";
let DEFAULT_NUM_QUESTIONS = 3;

let categories;

// fischer-yates shuffle helper method
// runs in O(n^2), which is fine for four elements
function fischerYatesShuffle(arr) {
    // start from last element and swap down to arr[1]
    for (let i = arr.length - 1; i > 0; i--) {
        // pick a random index to swap to
        let r = Math.floor(Math.random() * (i + 1));
        // swap index
        let temp = arr[r];
        arr[r] = arr[i];
        arr[i] = temp;
    }
    return arr;
}

// decode html entities in questions and answers (didn't see the note about innerHTML until 11/30)
// Source - https://stackoverflow.com/a/7394787
// Posted by Rob W, modified by community. See post 'Timeline' for change history
// Retrieved 2026-11-24, License - CC BY-SA 3.0
function decodeHtml(html) {
    let txt = document.createElement("textarea");
    txt.innerHTML = html;
    return txt.value;
}

// initiate user
let user;
let currCategory = {name: "", numCorrect: 0, numIncorrect: 0, score: 0};

// should work for both users and categories
function sortByScore(arr) {
    return arr.sort((a, b) => b.score - a.score);
}

function addCategory() {
    // if this is first category played, add category
    if (!user.categoriesPlayed) {
        user.categoriesPlayed = [currCategory];
    } else {
        // user has already played a category
        // check if they have already played currCategory
        let catInUser = user.categoriesPlayed.find(category => category.name === currCategory.name);
        if (catInUser) {
            catInUser.numCorrect += currCategory.numCorrect;
            catInUser.numIncorrect += currCategory.numIncorrect;
            catInUser.score += currCategory.score;
            // otherwise, add to user object
        } else {
            user.categoriesPlayed.push(currCategory);
        }
    }

    // add category info to user object
    user.numCorrect += currCategory.numCorrect;
    user.numIncorrect += currCategory.numIncorrect;
    user.score += currCategory.score;
}

// on form submit, move to category selection and create new user
let nameForm = document.getElementById("nameForm");
nameForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    name = document.getElementById("nameInput").value.trim();

    // check if user already exists
    let scoreboard = await fetch("/scoreboard");
    scoreboard = await scoreboard.json();
    let existingUser = scoreboard.filter(user => user.name === name);
    if (existingUser.length > 0) {
        user = existingUser[0];
    } else {

        // create new user
        let userRes = await fetch("/scoreboard", {
            method: "POST",
            headers: {"content-type": "application/json"},
            body: JSON.stringify({name: name})
        })
        user = await userRes.json();
    }

    // get categories
    let catRes = await fetch("/categories");
    catRes = await catRes.json();
    categories = catRes.trivia_categories;

    // create category tiles
    createCategories();
})

function createCategories() {
    // delete form
    mainDiv.innerHTML = "";

    let tileArrayDiv = mainDiv.appendChild(document.createElement("div"));
    tileArrayDiv.id = "tileArrayDiv";

    for (let x = 0; x < categories.length; x++) {

        // create div and label
        let tileDiv = tileArrayDiv.appendChild(document.createElement("div"));
        tileDiv.classList.add("tileDiv");
        let tileName = tileDiv.appendChild(document.createElement("p"));
        tileName.classList.add("tileName");

        let catName = categories[x].name;
        // remove topic from tile name
        tileName.innerHTML = catName.substring(catName.indexOf(":") + 1).trim(); // if no ":", indexOf will return -1

        // on click, start questions
        tileDiv.addEventListener("click", async e => {
            currCategory.name = e.target.textContent;
            let topicID = categories.find((element) => element.name.includes(currCategory.name)).id;

            await getQuestions(topicID);
        })
    }
}

// get array of questions to ask
async function getQuestions(topicID) {


    // clear screen
    mainDiv.innerHTML = "";

    let questionsPropertiesDiv = mainDiv.appendChild(document.createElement("div"));
    questionsPropertiesDiv.id = "questionsPropertiesDiv";

    // ask difficulty and number of question
    let questionPropertiesForm = questionsPropertiesDiv.appendChild(document.createElement("form"));
    questionPropertiesForm.id = "questionPropertiesForm";

    // difficulty radios
    let difficultyQuestion = questionPropertiesForm.appendChild(document.createElement("p"));
    difficultyQuestion.classList.add("questionPropertiesLabel");
    difficultyQuestion.innerHTML = "Choose question difficulty:";

    for (let x of ["Easy", "Medium", "Hard", "Any"]) {
        let difficultyLabel = questionPropertiesForm.appendChild(document.createElement("label"));
        difficultyLabel.innerText = x
        difficultyLabel.classList.add("difficultyLabel");
        let difficultyInput = difficultyLabel.appendChild(document.createElement("input"));
        difficultyInput.type = "radio";
        difficultyInput.name = "difficultyInput";
        difficultyInput.classList.add("difficultyInput");
        difficultyInput.id = x;
    }

    // number of question input
    let numberLabel = questionPropertiesForm.appendChild(document.createElement("p"));
    numberLabel.classList.add("questionPropertiesLabel");
    numberLabel.innerHTML = "Choose number of questions (between 1 and 10):";

    let numberQuestionInput = questionPropertiesForm.appendChild(document.createElement("input"));
    numberQuestionInput.id = "numberQuestionInput";
    numberQuestionInput.type = "number";
    numberQuestionInput.min = "1";
    numberQuestionInput.max = "10";
    numberQuestionInput.step = "1";
    numberQuestionInput.placeholder = DEFAULT_NUM_QUESTIONS + "";

    // submit button
    let submit = questionPropertiesForm.appendChild(document.createElement("input"));
    submit.type = "submit";
    submit.id = "questionPropertiesSubmit";
    submit.value = "Submit";

    questionPropertiesForm.addEventListener("submit", async e => {
        e.preventDefault();

        let difficulty = DEFAULT_DIFFICULTY;
        let diffcultyInput = document.querySelectorAll(".difficultyInput");
        for (let radio of diffcultyInput) {
            if (radio.checked) {
                difficulty = radio.id.toLowerCase();
                break;
            }
        }

        // change "any" difficulty to "" for query string purposes
        // i tried to do this exact statement server-side and it didn't work and i have no idea why
        if (difficulty === "any") {
            difficulty = "";
        }

        // get questions
        let numQuestions = DEFAULT_NUM_QUESTIONS;
        let numQuestionsInput = document.getElementById("numberQuestionInput");
        if (numQuestionsInput.value > 0) {
            numQuestions = Number(numQuestionsInput.value);
        }

        let qRes = await fetch("/questions", {
            method: "POST",
            headers: {"content-type": "application/json"},
            body: JSON.stringify({
                id: topicID,
                num: numQuestions,
                difficulty: difficulty
            })
        });
        let questions = (await qRes.json()).results;

        // show questions
        let qNum = 1;
        await generateQuestions(questions, qNum, numQuestions);

    });


}

// ask a question
async function generateQuestions(questions, qNum, qTotal) {

    // ask questions
    let question;
    if (qNum <= qTotal) {
        question = questions[qNum - 1];
        // when there are no more questions to ask, go to summary screen
    } else {
        await summaryScreen();
        return;
    }

    // clear screen
    mainDiv.innerHTML = "";

    // back button
    let backButton = mainDiv.appendChild(document.createElement("button"));
    backButton.id = "backButton";
    backButton.innerHTML = "Back";
    backButton.addEventListener("click", async e => {
        e.preventDefault();
        createCategories();
    })

    let questionDiv = mainDiv.appendChild(document.createElement("div"));
    questionDiv.id = "questionDiv";

    // question title
    let qTitle = questionDiv.appendChild(document.createElement("h3"));
    qTitle.id = "qTitle";
    qTitle.innerText = `Question ${qNum} of ${qTotal}`;

    // question text
    let qText = questionDiv.appendChild(document.createElement("p"));
    qText.id = "questionText";
    qText.innerText = decodeHtml(question.question);

    // create and shuffle option array
    let optionArr = question.incorrect_answers;
    optionArr.push(question.correct_answer);
    optionArr = fischerYatesShuffle(optionArr);

    // create form
    let optionForm = questionDiv.appendChild(document.createElement("form"));
    optionForm.id = "optionForm";

    // add option array to form
    for (let option of optionArr) {

        let optionLabel = optionForm.appendChild(document.createElement("label"));
        optionLabel.innerText = decodeHtml(option);         // decode html
        optionLabel.classList.add("optionLabel");
        let optionInput = optionLabel.appendChild(document.createElement("input"));
        optionInput.type = "radio";
        optionInput.name = "questionOption";

        // mark right answer
        if (decodeHtml(question.correct_answer) === optionLabel.innerText) {
            optionInput.id = "correctAnswer";
        }
    }
    // add submit button
    let submit = optionForm.appendChild(document.createElement("input"));
    submit.type = "submit";
    submit.id = "questionSubmit";
    submit.value = "Submit";

    optionForm.addEventListener("submit", async e => {
        e.preventDefault();
        // check correct answer
        let correctAnswer = document.getElementById("correctAnswer");


        // add to category object
        if (correctAnswer.checked) {
            currCategory.numCorrect++;

            if (question.difficulty === "easy") {
                currCategory.score += EASY_SCORE;
            } else if (question.difficulty === "medium") {
                currCategory.score += MEDIUM_SCORE;
            } else if (question.difficulty === "hard") {
                currCategory.score += HARD_SCORE;
            }
        } else {
            currCategory.numIncorrect++;
        }

        // go to next question
        await generateQuestions(questions, ++qNum, qTotal);
    });

}

async function summaryScreen() {
    mainDiv.innerHTML = "";

    // add category to user object
    addCategory();
    console.log(user)

    // update user
    let scoreReq = await fetch("/scoreboard/" + user.name, {
        method: "PUT",
        headers: {"content-type": "application/json"},
        body: JSON.stringify(user)
    });
    // returns updated scoreboard
    let scoreboard = await scoreReq.json();

    // title
    let summaryTitle = mainDiv.appendChild(document.createElement("h2"));
    summaryTitle.innerHTML = `Your Score: ${user.score} (${user.numCorrect}/${Number(user.numCorrect) + Number(user.numIncorrect)} correct)`;

    // subtitle
    let summarySubtitle = mainDiv.appendChild(document.createElement("h3"));
    summarySubtitle.id = "scoreboardSubtitle";
    summarySubtitle.innerHTML = "Scoreboard";

    // display scoreboard
    let displayBoard = [];
    console.log(user.categoriesPlayed)
    for (let user of scoreboard) {
        let catList = sortByScore(user.categoriesPlayed);
        let bestCat = "None";

        // if empty user???
        if (catList[0]) {
            bestCat = catList[0].name; // if there's a tie, i don't care

            console.log(catList)
            let displayUser = {
                name: user.name,
                score: user.score,
                bestCategory: bestCat
            }
            displayBoard.push(displayUser);
        }
    }
    displayBoard = sortByScore(displayBoard);

    // creating the scoreboard table
    // wow this is tedious :(
    let scoreboardTable = mainDiv.appendChild(document.createElement("table"));
    let headerRow = scoreboardTable.appendChild(document.createElement("tr"));
    // make header row
    for (let header of ["Name", "Score", "Best Category"]) {
        let headerCell = headerRow.appendChild(document.createElement("th"));
        headerCell.innerHTML = header;
        headerCell.classList.add("dataCell")
    }
    // add data row
    for (let u of displayBoard) {
        let dataRow = scoreboardTable.appendChild(document.createElement("tr"));
        for (let x of [u.name, u.score, u.bestCategory]) {
            let dataCell = dataRow.appendChild(document.createElement("td"));
            dataCell.innerHTML = x;
            dataCell.classList.add("dataCell")
        }
    }

    // play again
    let againButton = mainDiv.appendChild(document.createElement("button"));
    againButton.id = "playAgain"
    againButton.innerHTML = "Play Again";
    againButton.addEventListener("click", async e => {
        e.preventDefault();
        createCategories();
    })
}


