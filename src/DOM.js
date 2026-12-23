const makeUI = function() {
    const displayProjects = function(projectList) {
        for (let i=0; i<projectList.length; i++) {
            let card = document.createElement("div");
            let title = document.createElement("h2");
            let description = document.createElement("p");
            let expand = document.createElement("button");
            title.textContent = projectList[i].title;
            description.textContent = projectList[i].description;
            expand.textContent = 'See Tasks';
            card.append(title);
            card.append(description);
            card.append(expand);
            card.classList.add("projectCard");
            const container = document.querySelector("#content");
            container.append(card);
        }
    }
    return {displayProjects};
}

let UI = makeUI();
export {UI};