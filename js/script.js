function displayScore(score, totalScore){
    let scoreArea = document.querySelector(".score-area span");

    scoreArea.innerHTML = `${score} / ${totalScore}`;
}


function displayProposition(proposition){
    let propositionArea = document.querySelector(".proposition-area");

    propositionArea.innerHTML = proposition;
}


function emailValidation(email){
    let rexgex = new RegExp("[a-z0-9._-]@+[a-z0-9._-]+\\.[a-z0-9._-]+");
    
    let result = rexgex.test(email);
    if(result){
        return true;
    }
     else{
        return false;
     }
}


function sendScore(email, name, score){
    let mailto = `mailto:${email}?Subject=Partage de score&body=Bonjour je me nomme ${name} et je voudrais partager le score ${score} que j'ai obtenue à la fin du jeu.`;
    location.href = mailto;
}


function main(){
    //declare variables...
    let score = 0;
    let totalScore = 3;
    let proposition = "";
    let i = 0;

    //we disapear share button...
    const shareButton = document.getElementById("btn-share");
    shareButton.style.display = 'none';

    //user makes choice...
    const word = document.getElementById("word");
    const sentence = document.getElementById("sentence");

    word.addEventListener('click', () => {
        sentence.disabled = true;
        proposition = words;
        displayProposition(proposition[i]);
    });

    sentence.addEventListener('click', () => {
        word.disabled = true;
        proposition = sentences;
        displayProposition(proposition[i]);
    });

    //user makes proposition...
    const userProposition = document.getElementById('user-proposition');
    const buttonValidate = document.getElementById('btn-validate');

    buttonValidate.addEventListener("click", () => {
        if(userProposition.value === ""){
            alert("Veuillez entrer une proposition");
        }
        else if(userProposition.value === proposition[i]){
            score++;
            displayScore(score, totalScore);
            i++;
            displayProposition(proposition[i]);
            userProposition.value = "";
        }
         else{
            i++;
            displayProposition(proposition[i]);
            userProposition.value = "";
         }

        if(proposition[i] === undefined){
            displayProposition("Le jeu est terminé");
            userProposition.disabled = true;
            buttonValidate.disabled = true;
            shareButton.style.display = 'flex';
        }
    });


    /* opening and closing modal */

    const modal = document.querySelector(".modal");
    const buttonClose = document.getElementById("btn-close");

    shareButton.addEventListener("click", () => {
        modal.showModal();
    });

    buttonClose.addEventListener("click", () => {
        modal.close();
    });

    //sending score...
    const form = document.querySelector(".form");
    form.addEventListener("submit", (event) => {
        //we stop prevent default...
        event.preventDefault();

        //we getting user informations...
        const userName = document.getElementById("name").value;
        const email = document.getElementById("mail").value;
        const userScore = `${score} / ${totalScore}`;

        //we make verifications...
        if(emailValidation(email)){
            sendScore(email, userName, userScore);
        }
         else{
            alert("Entrez une adresse e-mail valide !");
         }
    })

    //display score...
    displayScore(score, totalScore);
}