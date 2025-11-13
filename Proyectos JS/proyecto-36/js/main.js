window.addEventListener("load", (event) => {

    let btn = document.querySelector(".main__add");
    let notes = document.querySelector(".main__notes");

    btn.addEventListener("click", (e) => {

        //Agregar nota al dar click
        createNote("", "", true);
    });

    let createNote = (body = "", title = "", transition = true) => {

        //Creando el html de la nota
        let note = document.createElement('article');
        note.classList.add("notes__note");

        note.innerHTML += `
        <header class="note__header">
            <input type="text" class="header__input" value="${title}">
            <i class="note__ico fa-solid fa-trash"></i>
        </header>

        <textarea class="note__body" name="body">
            ${body}
        </textarea>
        `;

        //Elementos del dom a utilizar 

        let textarea = note.querySelector(".note__body");
        let input = note.querySelector(".header__input");
        let trash = note.querySelector(".note__ico");

        //Guardar datos de mis notas

        input.addEventListener("input", () => {

            update();

        })

        textarea.addEventListener("input", () => {

            update();

        })

        //Eliminar notas de la lista

        trash.addEventListener("click", () => {

            note.classList.remove("note--visible-no");
            note.classList.remove("note--visible");

            setTimeout(() => {

                note.remove();
                update();
            }, 300)


        })

        //Agregar nota al contenedor de notas
        notes.appendChild(note);

        if (transition) {

            setTimeout(() => {
                note.classList.add("note--visible");

            }, 10);

        } else {
            note.classList.add("note--visible-no");

        }
    }

    let update = () => {

        notesArray = [];
        let notesDom = document.querySelectorAll(".notes__note");

        notesDom.forEach(noteDom => {
            let noteInput = noteDom.querySelector(".header__input");
            let noteTextarea = noteDom.querySelector(".note__body");

            let noteF = {
                "title": noteInput.value,
                "body": noteTextarea.value
            };

            if (noteF.body.trim() != "" || noteF.title.trim() != "") {
                notesArray.push(noteF);
            }

        });

        //Persistir notas

        localStorage.setItem("notes", JSON.stringify(notesArray))
    }

    //Funcion para que se listen las notas

    let getNotes = () => {
        let notesStorage = JSON.parse(localStorage.getItem("notes"));

        if (notesStorage) {
            notesStorage.forEach(note => {
                createNote(note.body, note.title, false);
            })
        }
    }

    getNotes();

})